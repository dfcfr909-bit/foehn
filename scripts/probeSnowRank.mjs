/* 新雪ランキングの答え合わせと、アメダスの補正が効かない原因を調べる（#8・2026-12-03）。
 *
 * なぜ要るか:
 *   利用者が 11/29（日）に西吾妻山（檜原側）へ行き、前日からの新雪を体感 20cm と言っている。
 *   アプリの新雪ランキングがその日に何を出したはずかを、アプリの計算（snowRanking.js）そのままで作り直して比べる。
 *   また、12/3 の画面で全地点が「近傍に積雪観測アメダスなし（補正なし）」「季節外」だった。
 *   見込み（未確認）：アメダスの 10 分ごとの map には積雪（snow）が無く、正時の map にしか無い。
 *   アプリは latest_time（10 分刻み）の map を読むので、たいてい 0 件になる。
 *
 *   ⚠ 開発環境から気象庁・Open-Meteo へ到達できない。GitHub Actions「外部の情報源を調べる」の
 *     target `snow-rank` から手動実行する。
 *
 * ⚠ 調べるだけ。何も変えない。
 *
 * やること:
 *   A. 最新の 10 分ごとの map と、その正時の map で、snow・snow24h が載っている地点の数を比べる
 *   B. 11/28 18:00・11/29 06:00・11/29 13:00（JST）に、アプリがどう並べたはずかを作り直す
 *      （「いま」をその時刻に・Open-Meteo を Historical Forecast API に・アメダスの map はその時刻のもの）。
 *      map が残っていない（404）ときは補正なしになり、その旨が notes に出る（アプリと同じ扱い）
 *   C. 西吾妻山に近い積雪観測アメダスの、その日の積雪・24時間降雪の実測（point データ・残っていれば）
 *
 * 使い方: node scripts/probeSnowRank.mjs
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const sr = require(join(ROOT, 'snowRanking.js'));
const SPOTS = JSON.parse(readFileSync(join(ROOT, 'data', 'spots.json'), 'utf8')).spots;

const AMEDAS = 'https://www.jma.go.jp/bosai/amedas';
const OM_FORECAST = 'https://api.open-meteo.com/v1/forecast';
const OM_HIST = 'https://historical-forecast-api.open-meteo.com/v1/forecast';
const TARGET_ID = 'nishiazuma';
const TIMES = ['2026-11-28T18:00', '2026-11-29T06:00', '2026-11-29T13:00'];   // JST
const pad = n => String(n).padStart(2, '0');

async function getJson(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
const countSnow = map => {
  let snow = 0, snow24h = 0;
  for (const v of Object.values(map || {})) {
    if (Array.isArray(v.snow) && v.snow[0] != null) snow++;
    if (Array.isArray(v.snow24h) && v.snow24h[0] != null) snow24h++;
  }
  return { stations: Object.keys(map || {}).length, snow, snow24h };
};

/* ---------- A. 10 分ごとの map と正時の map ---------- */
async function partA(table) {
  console.log('## A. アメダスの map に積雪が載っているか（10 分ごと と 正時）');
  const latest = (await (await fetch(`${AMEDAS}/data/latest_time.txt`)).text()).trim();
  const stamp = sr.parseLatestTime(latest);
  console.log(`latest_time: ${latest} → ${stamp}`);
  const hourStamp = stamp.slice(0, 10) + '0000';
  const prevHour = (() => {   // 1 つ前の正時（正時の map がまだ出ていないときの比べ用）
    const d = new Date(Date.UTC(+stamp.slice(0, 4), +stamp.slice(4, 6) - 1, +stamp.slice(6, 8), +stamp.slice(8, 10) - 1));
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}${pad(d.getUTCHours())}0000`;
  })();
  for (const [label, s] of [['最新（アプリが読む）', stamp], ['その正時', hourStamp], ['1つ前の正時', prevHour]]) {
    try {
      const map = await getJson(`${AMEDAS}/data/map/${s}.json`);
      const c = countSnow(map);
      const st = sr.snowStations(map, table);
      console.log(`  ${label} ${s}: 地点 ${c.stations}・snow あり ${c.snow}・snow24h あり ${c.snow24h}・snowStations() ${st.length}`);
      const sample = Object.entries(map).find(([, v]) => Array.isArray(v.snow));
      console.log(`    ある地点の項目: ${Object.keys((sample || Object.entries(map)[0])[1]).join(',')}`);
    } catch (e) {
      console.log(`  ${label} ${s}: 取得失敗（${e.message}）`);
    }
  }
}

/* ---------- B. その時刻にアプリが並べたはずの順位 ---------- */
async function partB(time) {
  const now = new Date(`${time}:00+09:00`);
  const stamp = time.replace(/[-T:]/g, '') + '00';
  const day = d => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  const jst = new Date(now.getTime() + 9 * 3600e3);
  const start = new Date(jst.getTime() - 2 * 86400e3), end = new Date(jst.getTime() + 1 * 86400e3);
  let omUrl = '';
  const fetchImpl = async (url, init) => {
    if (url.endsWith('/data/latest_time.txt')) {
      return new Response(`${time}:00+09:00`, { status: 200 });
    }
    if (url.startsWith(OM_FORECAST)) {
      // アプリと同じ問い合わせを、過去の予報の保存版へ向ける（past_days / forecast_days を日付に替える）
      const u = new URL(url);
      u.searchParams.delete('past_days'); u.searchParams.delete('forecast_days');
      u.searchParams.set('start_date', day(start)); u.searchParams.set('end_date', day(end));
      omUrl = `${OM_HIST}?${u.searchParams.toString()}`;
      return fetch(omUrl, init);
    }
    return fetch(url, init);
  };
  const res = await sr.fetchSnowRanking(SPOTS, { fetch: fetchImpl, storage: null, now });
  console.log(`\n## B. ${time}（JST）にアプリが出したはずの新雪ランキング（map ${stamp}）`);
  for (const n of res.notes || []) console.log(`  注: ${n}`);
  const rows = res.rows || [];
  rows.forEach((r, i) => {
    const mark = r.id === TARGET_ID ? ' ◀' : '';
    console.log(`  ${String(i + 1).padStart(2)} ${r.name}（${r.elevation}m）合計 ${r.totalCm}cm＝24h ${r.past24hCm}＋12h ${r.next12hCm}` +
      `・${r.slrLabel || '—'} SLR${r.avgSlr ?? '—'}・${r.avgTemp ?? '—'}℃・k=${r.k}・基準点 ${r.stationName ? `${r.stationName} ${r.stationDistKm}km 差${r.stationAltDiff}m` : 'なし'}${mark}`);
  });
  return { time, rows };
}

/* ---------- C. 近くの積雪観測アメダスの実測 ---------- */
async function partC(table) {
  console.log('\n## C. 西吾妻山に近い積雪観測アメダスの実測（point データ）');
  const spot = SPOTS.find(s => s.id === TARGET_ID);
  // 正時の map で積雪を観測している地点を拾い、近い順に 4 つ
  let map = null;
  for (const s of ['20261129060000', '20261129000000']) {
    try { map = await getJson(`${AMEDAS}/data/map/${s}.json`); console.log(`  積雪観測の地点は map ${s} で選んだ`); break; } catch (e) { console.log(`  map ${s}: ${e.message}`); }
  }
  if (!map) {
    const latest = (await (await fetch(`${AMEDAS}/data/latest_time.txt`)).text()).trim();
    const hs = sr.parseLatestTime(latest).slice(0, 10) + '0000';
    map = await getJson(`${AMEDAS}/data/map/${hs}.json`);
    console.log(`  （11/29 の map は残っていない。積雪観測の地点は最新の正時 ${hs} で選んだ）`);
  }
  const near = sr.snowStations(map, table)
    .map(s => ({ ...s, km: Math.hypot((s.lat - spot.lat) * 111, (s.lon - spot.lon) * 111 * Math.cos(spot.lat * Math.PI / 180)) }))
    .sort((a, b) => a.km - b.km).slice(0, 4);
  for (const st of near) {
    console.log(`  ${st.name}（${st.id}・${st.alt}m・${st.km.toFixed(1)}km）`);
    for (const blk of ['20261128_18', '20261128_21', '20261129_00', '20261129_03', '20261129_06', '20261129_09', '20261129_12']) {
      try {
        const pt = await getJson(`${AMEDAS}/data/point/${st.id}/${blk}.json`);
        const keys = Object.keys(pt).sort();
        const last = pt[keys[keys.length - 1]] || {};
        const v = k => (Array.isArray(last[k]) ? last[k][0] : '—');
        console.log(`    ${keys[keys.length - 1]}: 積雪 ${v('snow')}cm・24h降雪 ${v('snow24h')}cm・気温 ${v('temp')}℃`);
      } catch (e) {
        console.log(`    ${blk}: ${e.message}`);
      }
    }
  }
}

async function main() {
  const table = await getJson(`${AMEDAS}/const/amedastable.json`);
  await partA(table);
  for (const t of TIMES) {
    try { await partB(t); } catch (e) { console.log(`\n## B. ${t}: 失敗（${e.message}）`); }
  }
  try { await partC(table); } catch (e) { console.log(`\n## C. 失敗（${e.message}）`); }
  console.log('\n（利用者の体感：11/29 西吾妻山・檜原側の樹林帯で、前日からの新雪 約20cm）');
}
main().catch(e => { console.error(e); process.exit(1); });
