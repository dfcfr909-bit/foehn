#!/usr/bin/env node
/* 新雪ランキングの地点座標を確定させるビルドスクリプト
 *
 *   data/spots.seed.json  →  data/spots.json
 *
 * 座標をハードコードしないための工程。resort は OpenStreetMap の索道から
 * 「索道最上部」を、bc は与えた座標をそのまま使い、いずれも標高は国土地理院で取る。
 * ランタイムではこの2つのAPIを叩かない（生成物だけを読む）。
 *
 *   node scripts/buildSpots.mjs            … 生成する
 *   node scripts/buildSpots.mjs --dry-run  … 通信せずシードの妥当性だけ見る
 *
 * 名前で引く（2026-11-28・#8）：
 *   resort に osmArea（名前の正規表現）があれば、その名前のスキー場の区域（landuse=winter_sports）を
 *   bbox を広げた範囲で探し、区域の中の索道だけを拾う。隣のスキー場の索道を拾う取り違え
 *   （初回・2回目の 神立＝岩原・オグナ＝岩鞍、蔵王温泉が宮城側の刈田リフト）を防ぐ。区域が見つからなければ bbox で拾い ⚠ を出す。
 *   bc に osmPeak（名前の正規表現）があれば、coord から PEAK_RADIUS_M 以内の同じ名前の山頂（natural=peak）を引き、
 *   想定標高に近いものの座標を採る（経塚山・前武尊の概算座標が山頂でなかった）。見つからなければ coord のまま ⚠ を出す。
 *
 * 実行後は必ず出力を目視すること。特に:
 *   ・湯沢周辺（かぐら/神立/岩原/中里）が別々の座標になっているか
 *   ・「索道データなし」の地点（シードに coord を足して手動指定する）
 *   ・bcの標高乖離警告（座標が間違っている可能性が高い）
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SEED_PATH = join(ROOT, 'data', 'spots.seed.json');
const OUT_PATH = join(ROOT, 'data', 'spots.json');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
// 誰が叩いているかを名乗る（buildPoi.mjs と同じ形）。
// ⚠ 予防として付けている。既定の User-Agent が弾かれるという報告はあるが、ここでは未検証
const USER_AGENT = 'NagiNavi-buildSpots/1.0 (+https://dfcfr909-bit.github.io/foehn/)';
const GSI_URL = 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php';

// レート制限（相手は公共の無料API。詰めすぎない）
const GSI_INTERVAL_MS = 250;
const OVERPASS_INTERVAL_MS = 1200;
const FETCH_TIMEOUT_MS = 30000;        // 国土地理院の標高API 1回あたり
const OVERPASS_TIMEOUT_MS = 150000;    // Overpass 1回あたり（問い合わせ側の時間切れは90秒）

// 1地点あたりの標高問い合わせ上限。
// ⚠ 60 では足りなかった（2026-11-12 の初回実行で 蔵王・ネコマ・神立・岩原 が上限に当たった）。
//   Overpass の並び順のまま切るので、切れると最上部が候補から漏れうる。切ったら ⚠ を出す
const MAX_CANDIDATES = 200;
const COORD_DECIMALS = 4;       // 約11m。これで重複を潰す
const ALT_TOLERANCE_M = 100;    // bcの標高乖離警告のしきい値
const AREA_PAD_DEG = 0.15;      // osmArea で区域を探すときに bbox を広げる幅（約15km。bbox が概算でずれていても拾う）
const PEAK_RADIUS_M = 6000;     // osmPeak で山頂を探す半径

/* ---------------- 純粋関数（テストから使う） ---------------- */

// 索道の種類。ロープウェー・ゴンドラ・リフト・T/J/皿バー・ロープトゥ
export const AERIALWAY_RE = '^(chair_lift|gondola|cable_car|mixed_lift|t-bar|j-bar|platter|rope_tow)$';

export function buildOverpassQuery(bbox) {
  const [s, w, n, e] = bbox;
  return `[out:json][timeout:90];
(
  node["aerialway"="station"](${s},${w},${n},${e});
  way["aerialway"~"${AERIALWAY_RE}"](${s},${w},${n},${e});
);
out geom;`;
}

/** 名前で引いたスキー場の区域の中の索道（osmArea）。区域そのものも tags だけ返す（どの区域を拾ったかの目視用）。
 *  ⚠ 正規表現は種（リポジトリの中のファイル）から来る。外からの入力ではない */
export function buildAreaQuery(bbox, nameRe, pad = AREA_PAD_DEG) {
  const [s, w, n, e] = bbox;
  const b = `${(s - pad).toFixed(4)},${(w - pad).toFixed(4)},${(n + pad).toFixed(4)},${(e + pad).toFixed(4)}`;
  const re = String(nameRe).replace(/"/g, '');
  return `[out:json][timeout:90];
(
  way["landuse"="winter_sports"]["name"~"${re}"](${b});
  relation["landuse"="winter_sports"]["name"~"${re}"](${b});
)->.r;
.r out tags;
.r map_to_area->.a;
(
  node["aerialway"="station"](area.a);
  way["aerialway"~"${AERIALWAY_RE}"](area.a);
);
out geom;`;
}

/** 名前で引く山頂（osmPeak）。coord から半径 radius m 以内 */
export function buildPeakQuery(coord, nameRe, radius = PEAK_RADIUS_M) {
  const [lat, lon] = coord;
  const re = String(nameRe).replace(/"/g, '');
  return `[out:json][timeout:60];
node["natural"="peak"]["name"~"${re}"](around:${radius},${lat},${lon});
out;`;
}

/** 区域の問い合わせの結果を、区域（名前）と索道（extractNamedCandidates に渡す形）に分ける */
export function splitAreaResult(json) {
  const els = (json && json.elements) || [];
  const areas = [], aerial = [];
  for (const el of els) {
    if (el && el.tags && el.tags.landuse === 'winter_sports') areas.push(el.tags.name || '（名前なし）');
    else aerial.push(el);
  }
  return { areas, aerial: { elements: aerial } };
}

/** 2点の距離（km・純関数） */
export function distKm(a, b) {
  const r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** 山頂の候補から1つ選ぶ。標高（ele タグ）があれば想定標高に近いもの、無ければ近いもの。
 *  返すのは { lat, lon, name, ele, km } か null */
export function pickPeak(json, coord, expectedAlt) {
  const els = ((json && json.elements) || []).filter(el => el && el.type === 'node' &&
    typeof el.lat === 'number' && typeof el.lon === 'number');
  if (!els.length) return null;
  const cand = els.map(el => {
    const raw = el.tags && el.tags.ele != null ? String(el.tags.ele).replace(/[^0-9.\-]/g, '') : '';
    const ele = /[0-9]/.test(raw) ? Number(raw) : NaN;   // ⚠ 空・数字なしは「標高なし」（Number('') は 0 になる）
    return { lat: el.lat, lon: el.lon, name: (el.tags && el.tags.name) || '', ele: Number.isFinite(ele) ? ele : null,
      km: distKm(coord, [el.lat, el.lon]) };
  });
  const score = c => (typeof expectedAlt === 'number' && c.ele != null ? Math.abs(c.ele - expectedAlt) : 1e6) + c.km;
  cand.sort((a, b) => score(a) - score(b));
  return cand[0];
}

export function roundCoord(v) {
  return Number(v.toFixed(COORD_DECIMALS));
}

/** Overpassの結果から標高を問い合わせる候補点を、索道の名前つきで取り出す。
 *  索道駅ノードと、各索道線の両端（＝山頂側の駅がここに入る）。
 *  返すのは { points: [{lat, lon, names:[…]}], total: 切る前の数 }。
 *  名前は「どの索道を拾ったか」を人が目で確かめるためのもの（出力には入れない）。 */
export function extractNamedCandidates(overpassJson, max = MAX_CANDIDATES) {
  const els = (overpassJson && overpassJson.elements) || [];
  const out = [];
  const byKey = new Map();
  const push = (lat, lon, name) => {
    if (typeof lat !== 'number' || typeof lon !== 'number') return;
    const p = [roundCoord(lat), roundCoord(lon)];
    const key = `${p[0]},${p[1]}`;
    let c = byKey.get(key);
    if (!c) { c = { lat: p[0], lon: p[1], names: [] }; byKey.set(key, c); out.push(c); }
    if (name && !c.names.includes(name)) c.names.push(name);
  };
  for (const el of els) {
    const name = el.tags && typeof el.tags.name === 'string' ? el.tags.name.trim() : '';
    if (el.type === 'node') {
      push(el.lat, el.lon, name);
    } else if (el.type === 'way' && Array.isArray(el.geometry) && el.geometry.length) {
      // 線の両端だけ。中間点は標高を問い合わせるだけ無駄
      const g = el.geometry.filter(p => p && typeof p.lat === 'number');
      if (!g.length) continue;
      push(g[0].lat, g[0].lon, name);
      push(g[g.length - 1].lat, g[g.length - 1].lon, name);
    }
  }
  return { points: out.slice(0, max), total: out.length };
}

/** 候補点を [lat, lon] の並びで返す（従来の形）。 */
export function extractCandidates(overpassJson) {
  return extractNamedCandidates(overpassJson).points.map(c => [c.lat, c.lon]);
}

/** 標高の高い順に上位 n 点（名前つき）。どの索道を拾ったかの目視用。 */
export function topCandidates(named, elevations, n = 3) {
  return named
    .map((c, i) => ({ ...c, elevation: elevations[i] }))
    .filter(c => typeof c.elevation === 'number' && Number.isFinite(c.elevation))
    .sort((a, b) => b.elevation - a.elevation)
    .slice(0, n);
}

/** 候補点と標高から索道最上部を選ぶ。標高が取れなかった点は捨てる。 */
export function pickHighest(points, elevations) {
  let best = null;
  for (let i = 0; i < points.length; i++) {
    const el = elevations[i];
    if (typeof el !== 'number' || !Number.isFinite(el)) continue;
    if (!best || el > best.elevation) best = { lat: points[i][0], lon: points[i][1], elevation: el };
  }
  return best;
}

/** Overpass は時間切れでも 200 で空の elements と remark を返す。それを成功と見なさない
 *  （buildPoi.mjs の checkOverpass と同じ。見なすと「OSMに索道データなし」と取り違える）。 */
export function checkOverpass(json) {
  if (!json || !Array.isArray(json.elements)) throw new Error('応答の形が違う');
  if (json.remark && /error|timeout|timed out|runtime/i.test(json.remark)) throw new Error(`remark: ${json.remark}`);
  return json;
}

/** Overpass の再試行までの待ち（ms）。相手が混んでいるとき（429・502・503・504）は長めに。
 *  status は HTTP の番号（通信そのものの失敗は 0）、attempt は 0 始まり。 */
export function overpassRetryWaitMs(status, attempt) {
  return ([429, 502, 503, 504].includes(status) ? 20000 : 5000) * (attempt + 1);
}

/** GSI標高APIのレスポンスを数値にする。「-----」（データ無し）はnull。 */
export function parseElevation(json) {
  if (!json) return null;
  const v = json.elevation;
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** シードの静的な妥当性チェック（通信不要）。問題の説明を配列で返す。 */
export function validateSeed(seed) {
  const problems = [];
  const spots = (seed && seed.spots) || [];
  if (!spots.length) problems.push('spots が空');
  const ids = new Set();
  for (const s of spots) {
    const at = `[${s.id || '?'}]`;
    if (!s.id) problems.push(`${at} id がない`);
    else if (ids.has(s.id)) problems.push(`${at} id が重複`);
    ids.add(s.id);
    if (!s.name) problems.push(`${at} name がない`);
    if (!s.area) problems.push(`${at} area がない`);
    if (s.type !== 'resort' && s.type !== 'bc') problems.push(`${at} type は resort か bc`);
    if (s.type === 'bc' && !Array.isArray(s.coord)) problems.push(`${at} bc には coord が要る`);
    if (s.osmArea != null && (s.type !== 'resort' || !Array.isArray(s.bbox))) problems.push(`${at} osmArea は bbox のある resort だけ`);
    if (s.osmArea != null && s.type === 'resort' && Array.isArray(s.coord)) problems.push(`${at} osmArea と coord は併用しない（coord が優先され osmArea が黙って無視される）`);
    if (s.osmPeak != null && s.type !== 'bc') problems.push(`${at} osmPeak は bc だけ`);
    for (const k of ['osmArea', 'osmPeak']) {
      if (s[k] == null) continue;
      // ⚠ Overpass の問い合わせに文字列のまま入るので、文字列を壊す " と \ と改行は入れない
      if (typeof s[k] !== 'string' || !s[k] || /["\\\n\r]/.test(s[k])) problems.push(`${at} ${k} は空でない文字列（" \\ 改行を含めない）`);
      else { try { new RegExp(s[k]); } catch (e) { problems.push(`${at} ${k} が正規表現として読めない`); } }
    }
    if (s.type === 'resort' && !Array.isArray(s.bbox) && !Array.isArray(s.coord)) {
      problems.push(`${at} resort には bbox（か手動指定の coord）が要る`);
    }
    if (Array.isArray(s.bbox)) {
      const [sLat, wLon, nLat, eLon] = s.bbox;
      if (s.bbox.length !== 4) problems.push(`${at} bbox は [南,西,北,東] の4要素`);
      else if (!(sLat < nLat && wLon < eLon)) problems.push(`${at} bbox の南北・東西が逆`);
    }
    if (Array.isArray(s.coord)) {
      const [lat, lon] = s.coord;
      if (!(lat > 24 && lat < 46 && lon > 122 && lon < 154)) problems.push(`${at} coord が日本の範囲外`);
    }
  }
  return problems;
}

/* ---------------- 通信 ---------------- */

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchJson(url, init, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      // ⚠ 返事が来ないまま待ち続けない（1点が止まるとジョブの上限まで引きずる）
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      if (i < tries - 1) await sleep(1000 * Math.pow(2, i));   // 1s, 2s
    }
  }
  throw lastErr;
}

// ⚠ 相手が混んでいるときは長めに待ち、「200 だが時間切れ」も失敗として再試行する。
//   2026-11-12 の初回実行で 会津だいくら が HTTP 502 のまま3回・計3秒で諦めていた（buildPoi.mjs と同じ考え）
async function fetchOverpass(bbox, tries = 4) {
  return fetchOverpassQuery(buildOverpassQuery(bbox), tries);
}
async function fetchOverpassQuery(query, tries = 4) {
  const body = new URLSearchParams({ data: query });
  let last;
  for (let i = 0; i < tries; i++) {
    let status = 0;
    try {
      const res = await fetch(OVERPASS_URL, {
        method: 'POST', body, headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(OVERPASS_TIMEOUT_MS),
      });
      status = res.status;
      if (res.ok) return checkOverpass(await res.json());
      last = new Error(`HTTP ${res.status}`);
      if (res.status === 400) break;   // 問い合わせの文法の誤り。何度送っても同じなので再試行しない
    } catch (e) {
      last = e;
    }
    if (i < tries - 1) await sleep(overpassRetryWaitMs(status, i));
  }
  throw last;
}

async function fetchElevation(lat, lon) {
  const url = `${GSI_URL}?lon=${lon}&lat=${lat}&outtype=JSON`;
  try {
    return parseElevation(await fetchJson(url, undefined, 2));
  } catch (e) {
    return null;
  }
}

/* ---------------- 本体 ---------------- */

async function resolveResort(spot, log) {
  // 手動指定があれば通信しない（OSMに索道が無い地点の逃げ道）
  if (Array.isArray(spot.coord)) {
    const [lat, lon] = spot.coord;
    const elevation = await fetchElevation(lat, lon);
    log.push(`  手動指定の座標を使用 (${lat}, ${lon}) 標高${elevation ?? '不明'}m`);
    return elevation == null ? null : { lat: roundCoord(lat), lon: roundCoord(lon), elevation: Math.round(elevation) };
  }
  let overpass;
  // 名前で引いたスキー場の区域の中だけを見る。見つからなければ bbox に戻る
  /* ⚠ 区域が見つかったら bbox に戻さない（戻すと、直したかった「隣のスキー場の索道を拾う」がそのまま起きる）。
       索道が0件・問い合わせの失敗（文法の誤りを含む）は未確定にして ⚠ を出す。
       bbox に戻るのは「その名前の区域が本当に無かった」ときだけ（⚠ を出す） */
  if (spot.osmArea) {
    let res;
    try {
      res = splitAreaResult(await fetchOverpassQuery(buildAreaQuery(spot.bbox, spot.osmArea)));
    } catch (e) {
      log.push(`  ⚠ 区域の問い合わせに失敗（${e.message}）→ 未確定（bbox には戻さない）`);
      return null;
    } finally {
      await sleep(OVERPASS_INTERVAL_MS);
    }
    const { areas, aerial } = res;
    if (areas.length && aerial.elements.length) {
      log.push(`  区域「${areas.join('」「')}」の中の索道を拾う（osmArea: ${spot.osmArea}）`);
      overpass = aerial;
    } else if (areas.length) {
      log.push(`  ⚠ 区域「${areas.join('」「')}」はあるが中に索道が無い（osmArea: ${spot.osmArea}）→ 未確定（bbox には戻さない。coord で手動指定）`);
      return null;
    } else {
      log.push(`  ⚠ 区域（osmArea: ${spot.osmArea}）が見つからない → bbox で拾う（下の索道名で取り違えを目視）`);
    }
  }
  if (!overpass) {
    try {
      overpass = await fetchOverpass(spot.bbox);
    } catch (e) {
      log.push(`  ⚠ Overpass失敗: ${e.message}`);
      return null;
    }
  }
  const { points: named, total } = extractNamedCandidates(overpass);
  const points = named.map(c => [c.lat, c.lon]);
  if (!points.length) {
    log.push('  ⚠ OSMに索道データなし → シードに coord を足して手動指定すること');
    return null;
  }
  log.push(`  索道の候補点 ${points.length}箇所の標高を取得中…`);
  if (total > points.length) {
    log.push(`  ⚠ 候補が ${total}箇所あり、上限の ${points.length}箇所だけ調べた（最上部が漏れている可能性。bbox を狭めるか coord で手動指定）`);
  }
  const elevations = [];
  for (const [lat, lon] of points) {
    elevations.push(await fetchElevation(lat, lon));
    await sleep(GSI_INTERVAL_MS);
  }
  const best = pickHighest(points, elevations);
  if (!best) {
    log.push('  ⚠ 標高がひとつも取れなかった');
    return null;
  }
  const got = elevations.filter(e => e != null).length;
  log.push(`  索道最上部 (${best.lat}, ${best.lon}) 標高${Math.round(best.elevation)}m　[${got}/${points.length}点で標高取得]`);
  // どの索道を拾ったかを目視できるように、標高の上位を名前つきで出す（出力には入れない）
  for (const c of topCandidates(named, elevations)) {
    log.push(`    ${Math.round(c.elevation)}m (${c.lat}, ${c.lon}) ${c.names.length ? c.names.join(' / ') : '（名前なし）'}`);
  }
  return { lat: best.lat, lon: best.lon, elevation: Math.round(best.elevation) };
}

async function resolveBc(spot, log) {
  let [lat, lon] = spot.coord;
  // 名前で山頂を引く（見つからなければ種の座標のまま）
  if (spot.osmPeak) {
    try {
      const peak = pickPeak(await fetchOverpassQuery(buildPeakQuery(spot.coord, spot.osmPeak)), spot.coord, spot.expectedAlt);
      if (peak) {
        log.push(`  山頂「${peak.name}」${peak.ele != null ? ` ${peak.ele}m` : ''}（種の座標から ${peak.km.toFixed(2)}km）の座標を使う（osmPeak: ${spot.osmPeak}）`);
        lat = peak.lat; lon = peak.lon;
      } else {
        log.push(`  ⚠ 山頂（osmPeak: ${spot.osmPeak}）が ${PEAK_RADIUS_M / 1000}km 以内に見つからない → 種の座標のまま`);
      }
    } catch (e) {
      log.push(`  ⚠ 山頂の問い合わせに失敗（${e.message}）→ 種の座標のまま`);
    }
    await sleep(OVERPASS_INTERVAL_MS);
  }
  const elevation = await fetchElevation(lat, lon);
  if (elevation == null) {
    log.push('  ⚠ 標高が取れなかった');
    return null;
  }
  const rounded = Math.round(elevation);
  if (typeof spot.expectedAlt === 'number') {
    const diff = rounded - spot.expectedAlt;
    if (Math.abs(diff) >= ALT_TOLERANCE_M) {
      log.push(`  ⚠ 標高乖離 ${diff > 0 ? '+' : ''}${diff}m（実測${rounded}m / 想定${spot.expectedAlt}m）→ 座標ミスの疑い`);
    } else {
      log.push(`  標高${rounded}m（想定${spot.expectedAlt}m、差${diff > 0 ? '+' : ''}${diff}m）`);
    }
  } else {
    log.push(`  標高${rounded}m`);
  }
  return { lat: roundCoord(lat), lon: roundCoord(lon), elevation: rounded };
}

/** 出力を目視するための後処理チェック。 */
export function auditSpots(spots) {
  const warns = [];
  // 別々のスキー場が同じ索道を拾っていないか（近すぎる組を疑う）
  for (let i = 0; i < spots.length; i++) {
    for (let j = i + 1; j < spots.length; j++) {
      const a = spots[i], b = spots[j];
      const dLat = Math.abs(a.lat - b.lat), dLon = Math.abs(a.lon - b.lon);
      if (dLat < 0.004 && dLon < 0.004) {
        warns.push(`⚠ ${a.name} と ${b.name} の座標がほぼ同一（同じ索道を拾った可能性）`);
      }
    }
  }
  return warns;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const seed = JSON.parse(await readFile(SEED_PATH, 'utf8'));

  const problems = validateSeed(seed);
  if (problems.length) {
    console.error('シードに問題があります:');
    for (const p of problems) console.error('  ' + p);
    process.exit(1);
  }
  console.log(`シード ${seed.spots.length}地点を読み込みました。`);
  if (dryRun) { console.log('--dry-run のため通信しません。'); return; }

  const resolved = [];
  const failed = [];
  const allWarns = [];
  for (let i = 0; i < seed.spots.length; i++) {
    const spot = seed.spots[i];
    const log = [];
    console.log(`\n[${i + 1}/${seed.spots.length}] ${spot.name} (${spot.id}) ${spot.type}`);
    const got = spot.type === 'bc' ? await resolveBc(spot, log) : await resolveResort(spot, log);
    for (const line of log) {
      console.log(line);
      if (line.includes('⚠')) allWarns.push(`${spot.name}: ${line.trim()}`);
    }
    if (got) {
      resolved.push({ id: spot.id, name: spot.name, area: spot.area, type: spot.type, ...got });
    } else {
      failed.push(spot.id);
    }
    // Overpassを叩いた地点のあとだけ長めに待つ
    if (spot.type === 'resort' && !spot.coord && i < seed.spots.length - 1) await sleep(OVERPASS_INTERVAL_MS);
  }

  for (const w of auditSpots(resolved)) { console.log(w); allWarns.push(w); }

  await mkdir(dirname(OUT_PATH), { recursive: true });
  await writeFile(OUT_PATH, JSON.stringify({
    generatedAt: new Date().toISOString(),
    spots: resolved,
  }, null, 2) + '\n', 'utf8');

  console.log(`\n──────── 結果 ────────`);
  console.log(`確定 ${resolved.length} / ${seed.spots.length} 地点 → ${OUT_PATH}`);
  if (failed.length) console.log(`未確定: ${failed.join(', ')}（シードに coord を足して再実行）`);
  if (allWarns.length) {
    console.log(`\n要確認 ${allWarns.length}件:`);
    for (const w of allWarns) console.log('  ' + w);
  }
  console.log('\n出力の目視を忘れずに（湯沢周辺が別座標か／標高乖離が無いか）。');
}

// テストから import されたときは実行しない
if (process.argv[1] && process.argv[1].endsWith('buildSpots.mjs')) {
  main().catch(e => { console.error(e); process.exit(1); });
}
