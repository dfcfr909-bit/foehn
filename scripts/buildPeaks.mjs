#!/usr/bin/env node
/* 地図の「山名（OSM）」レイヤーのデータを作る
 *
 *   Overpass API（OpenStreetMap）  →  data/peaks.json
 *
 * 日本の範囲を 2°×2° の升目に分け、名前のある山頂（natural=peak）を取り出す。
 * 国外（韓国・サハリンなど）は Overpass の area（ISO3166-1=JP）で落とす。手で作る升目の表は持たない（離島を落とさないため）。
 * ランタイムでは Overpass を叩かない（生成物だけを読む）。
 *
 * ⚠ 開発環境からは Overpass に届かない。GitHub Actions「山名データ（OSM）を作る」で走らせる
 * ⚠ データは ODbL 1.0（© OpenStreetMap contributors）。出力にもライセンスを書き込む
 * ⚠ OSM の日本の山名は網羅が低い（docs/decisions.md）。件数が少なくても失敗にしない
 * ⚠ OSM の ele は検証していない値。表示だけに使い、判定（state.summitElev）には入れない（ADR-0006）
 *
 *   node scripts/buildPeaks.mjs            … 生成する
 *   node scripts/buildPeaks.mjs --dry-run  … 通信せず、升目の数と問い合わせ文だけ出す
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
const OVERPASS_INTERVAL_MS = 3000;   // 相手は公共の無料API。升目ごとに間をあける
const COORD_DECIMALS = 5;            // 約1m

// 日本の外接（沖ノ鳥島〜宗谷・与那国〜南鳥島）。升目は 2°×2°
const JP_BOX = { s: 20, n: 46, w: 122, e: 154 };
const CELL_DEG = 2;

/* ---------------- 純粋関数 ---------------- */

export function cells(box = JP_BOX, step = CELL_DEG) {
  const out = [];
  for (let s = box.s; s < box.n; s += step)
    for (let w = box.w; w < box.e; w += step) out.push([s, w, Math.min(s + step, box.n), Math.min(w + step, box.e)]);
  return out;
}

// 名前は name と name:ja の両方で拾う（name:ja だけの峰を落とさない）。国外は area で落とす
export function buildPeakQuery(cell) {
  const b = cell.join(',');
  return `[out:json][timeout:180];
area["ISO3166-1"="JP"][admin_level=2]->.jp;
(
  node["natural"="peak"]["name"](area.jp)(${b});
  node["natural"="peak"]["name:ja"](area.jp)(${b});
);
out;`;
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

/* Overpass の結果を [lat, lon, ele|null, name] に。seen（node id）で升目をまたぐ重複を除く */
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

async function fetchOverpass(cell, tries = 4) {
  const body = new URLSearchParams({ data: buildPeakQuery(cell) });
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
  const all = cells();
  if (dryRun) { console.log(`升目 ${all.length}`); console.log(buildPeakQuery(all[0])); return; }

  const seen = new Set();
  const items = [];
  const failed = [];
  for (const c of all) {
    try {
      const got = extractPeaks(await fetchOverpass(c), seen);
      items.push(...got);
      if (got.length) console.log(`${c.join(',')}\t${got.length}件`);
    } catch (e) {
      failed.push(c.join(','));
      console.log(`${c.join(',')}\t✗ ${e.message}`);
    }
    await sleep(OVERPASS_INTERVAL_MS);
  }
  // ⚠ 欠けたデータはコミットしない
  if (failed.length) {
    console.log(`\n✗ 取得に失敗した升目: ${failed.join(' / ')}`);
    process.exit(1);
  }

  // 表示は標高の高い順に間引くので、ここで並べておく（標高不明は後ろ）
  items.sort((a, b) => (b[2] ?? -1) - (a[2] ?? -1) || a[0] - b[0] || a[1] - b[1]);
  const out = {
    source: 'OpenStreetMap（Overpass API）',
    license: 'ODbL 1.0（https://opendatacommons.org/licenses/odbl/1-0/）',
    attribution: '© OpenStreetMap contributors',
    generated: new Date().toISOString().slice(0, 10),
    note: '日本の名前のある山頂（natural=peak）。scripts/buildPeaks.mjs で作る。items は [緯度, 経度, 標高m（読めなければ null）, 名前]。標高の高い順',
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
