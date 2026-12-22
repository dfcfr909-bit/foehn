#!/usr/bin/env node
/* 地図の「山名（OSM）」レイヤーのデータを作る
 *
 *   Overpass API（OpenStreetMap）  →  data/peaks.json
 *
 * 都道府県ごと（ISO3166-2 の JP-01〜JP-47 の area・47回）に、名前のある山頂（natural=peak）を取り出す。
 * 国外（韓国・サハリンなど）は都道府県の area に入らないので落ちる。離島も都道府県の area に入る。
 * ⚠ 最初は日本の外接を 2°×2° の升目（208個）に分けていたが、大半が海のうえ、area と bbox の組み合わせが1升目に数分かかり、
 *   502 も出て Actions の上限（2時間）で打ち切られた（2026-12-21・run 50748661684）。都道府県の area だけで引く方が軽い
 * ランタイムでは Overpass を叩かない（生成物だけを読む）。
 *
 * ⚠ 開発環境からは Overpass に届かない。GitHub Actions「山名データ（OSM）を作る」で走らせる
 * ⚠ データは ODbL 1.0（© OpenStreetMap contributors）。出力にもライセンスを書き込む
 * ⚠ OSM の日本の山名は網羅が低い（docs/decisions.md）。件数が少なくても失敗にしない
 * ⚠ OSM の ele は検証していない値。表示だけに使い、判定（state.summitElev）には入れない（ADR-0006）
 *
 *   node scripts/buildPeaks.mjs            … 生成する
 *   node scripts/buildPeaks.mjs --dry-run  … 通信せず、県の数と問い合わせ文だけ出す
 */
import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
// ⚠ buildPoi.mjs は変えない（変えると poi.yml の push 条件に当たり、そのブランチで poi.json が作り直される）。export 済みのものだけ使う
import { checkOverpass } from './buildPoi.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_PATH = join(ROOT, 'data', 'peaks.json');

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const USER_AGENT = 'NagiNavi-buildPeaks/1.0 (+https://dfcfr909-bit.github.io/foehn/)';
const OVERPASS_INTERVAL_MS = 5000;   // 相手は公共の無料API。県ごとに間をあける
const RETRY_PAUSE_MS = 60000;        // 失敗した県は、全部を回ったあと1分おいてもう一度だけ
const COORD_DECIMALS = 5;            // 約1m

// 都道府県の ISO3166-2 の符号（JP-01 北海道 〜 JP-47 沖縄）
export const PREFS = Array.from({ length: 47 }, (_, i) => `JP-${String(i + 1).padStart(2, '0')}`);

/* 名前は name と name:ja の両方で拾う（name:ja だけの峰を落とさない）。
   ⚠ area そのものも出す（.a out ids）。area が見つからない符号で「0件」を成功と取り違えないため（hasArea） */
export function buildPeakQuery(pref) {
  return `[out:json][timeout:300];
area["ISO3166-2"="${pref}"][admin_level=4]->.a;
.a out ids;
(
  node["natural"="peak"]["name"](area.a);
  node["natural"="peak"]["name:ja"](area.a);
);
out;`;
}
/* 離島の多い県は area の判定が重く、Overpass が 502 を返し続けた（2026-12-22・run 50983614175 で JP-46・JP-47 だけ全滅。推測：境界の形が複雑）。
   この2県は area を使わず矩形（s,w,n,e）で引く。矩形に外国の陸地は入らない（沖縄の西端 122.9°E は台湾（東端 約 122.0°E）より東）。
   入ってくる隣の県の山は node id の重複で除かれる。⚠ 矩形を変えるときは、県の端の島を落とさないこと（smoke_peaks が百名山・端の島で見る） */
export const BBOX_PREFS = {
  'JP-46': [27.0, 128.3, 32.4, 131.3],    // 鹿児島：与論島〜獅子島・甑島〜種子島
  'JP-47': [24.0, 122.9, 27.95, 131.4],   // 沖縄：与那国島〜大東諸島
};
export function buildBboxQuery(box) {
  return `[out:json][timeout:300];
(
  node["natural"="peak"]["name"](${box.join(',')});
  node["natural"="peak"]["name:ja"](${box.join(',')});
);
out;`;
}
export function queryFor(pref) {
  return BBOX_PREFS[pref] ? buildBboxQuery(BBOX_PREFS[pref]) : buildPeakQuery(pref);
}
export function hasArea(json) {
  return !!(json && Array.isArray(json.elements) && json.elements.some(el => el.type === 'area'));
}

/* ele の読み取り。数字と、付いていれば m だけを受ける（"1885" "1885 m" "1885.3m"）。
   ft・カンマ・複数値（;）・概数（~）などは読み違えると危ない（ft を m と読むと約3.3倍）ので null。
   0 以下・9000 超も null */
export function parseEle(v) {
  if (typeof v !== 'string') return null;
  const m = v.match(/^\s*(\d+(?:\.\d+)?)\s*(m)?\s*$/);
  if (!m) return null;
  const n = Math.round(Number(m[1]));
  return n > 0 && n <= 9000 ? n : null;
}

/* Overpass の結果を [lat, lon, ele|null, name] に。seen（node id）で県境の重複を除く */
export function extractPeaks(json, seen) {
  const out = [];
  for (const el of (json && json.elements) || []) {
    if (el.type !== 'node' || typeof el.lat !== 'number' || typeof el.lon !== 'number') continue;
    if (seen.has(el.id)) continue;
    const t = el.tags || {};
    const name = (t['name:ja'] || t.name || '').trim();
    if (!name) continue;
    seen.add(el.id);
    const r = v => Number(v.toFixed(COORD_DECIMALS));
    out.push([r(el.lat), r(el.lon), parseEle(t.ele), name]);
  }
  return out;
}

/* ---------------- 通信 ---------------- */

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchOverpass(pref, tries = 4) {
  const body = new URLSearchParams({ data: queryFor(pref) });
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(OVERPASS_URL, { method: 'POST', body, headers: { 'User-Agent': USER_AGENT } });
      if (res.ok) return checkOverpass(await res.json());
      last = new Error(`HTTP ${res.status}`);
      await sleep((res.status === 429 || res.status === 504 ? 30000 : 5000) * (i + 1));
    } catch (e) {
      last = e;
      await sleep(5000 * (i + 1));
    }
  }
  throw last;
}

/* ---------------- 本体 ---------------- */

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  if (dryRun) { console.log(`県 ${PREFS.length}`); console.log(buildPeakQuery(PREFS[0])); return; }

  const seen = new Set();
  const items = [];
  const one = async pref => {
    const json = await fetchOverpass(pref);
    if (!BBOX_PREFS[pref] && !hasArea(json)) throw new Error('area が見つからない');
    const got = extractPeaks(json, seen);
    items.push(...got);
    console.log(`${pref}\t${got.length}件`);
  };
  let failed = [];
  for (const pref of PREFS) {
    try { await one(pref); } catch (e) { failed.push(pref); console.log(`${pref}\t✗ ${e.message}`); }
    await sleep(OVERPASS_INTERVAL_MS);
  }
  if (failed.length) {
    console.log(`\n失敗した県をもう一度: ${failed.join(' / ')}`);
    await sleep(RETRY_PAUSE_MS);
    const again = [];
    for (const pref of failed) {
      try { await one(pref); } catch (e) { again.push(pref); console.log(`${pref}\t✗ ${e.message}`); }
      await sleep(OVERPASS_INTERVAL_MS);
    }
    failed = again;
  }
  // ⚠ 欠けたデータはコミットしない
  if (failed.length) {
    console.log(`\n✗ 取得に失敗した県: ${failed.join(' / ')}`);
    process.exit(1);
  }

  // 表示は標高の高い順に間引くので、ここで並べておく（標高不明は後ろ）
  items.sort((a, b) => (b[2] ?? -1) - (a[2] ?? -1) || a[0] - b[0] || a[1] - b[1]);
  const out = {
    source: 'OpenStreetMap（Overpass API）',
    license: 'ODbL 1.0（https://opendatacommons.org/licenses/odbl/1-0/）',
    attribution: '© OpenStreetMap contributors',
    generated: new Date().toISOString().slice(0, 10),
    note: '日本の名前のある山頂（natural=peak・都道府県の area ごと）。scripts/buildPeaks.mjs で作る。items は [緯度, 経度, 標高m（読めなければ null）, 名前]。標高の高い順',
    items,
  };
  const text = JSON.stringify(out);
  await writeFile(OUT_PATH, text + '\n');

  const withEle = items.filter(i => i[2] != null).length;
  console.log(`\n合計 ${items.length}件（標高あり ${withEle}）`);
  const kb = n => (n / 1024).toFixed(1) + ' KB';
  console.log(`大きさ: ${kb(Buffer.byteLength(text))}（gzip 後 ${kb(gzipSync(text).length)}）`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(e => { console.error(e); process.exit(1); });
}
