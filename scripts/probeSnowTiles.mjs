/* 気象庁の解析積雪深・解析降雪量のタイルを、地点の座標で読めるかを調べる（#8・2026-12-04）。
 *
 * なぜ要るか:
 *   「いまの積雪の深さ」を山・スキー場で出したい。気象庁の解析積雪深（積雪変質モデル＋アメダスの補正・約5km・毎時）は
 *   jmatile/data/snow/targetTimes.json がブラウザから取れる（CORS *・probeSnowSources で確かめた）。
 *   画像（PNG）の色を値に直すので、凡例（色と値）と、タイルの URL の形と、地点の画素を確かめる。
 *   あわせて夏油高原（OSM）を、Overpass の別の窓口で引き直す（前回は全滅）。
 *
 *   ⚠ 開発環境から外へ届かない。Actions「外部の情報源を調べる」の target `snow-tiles` から手動実行する。
 *   ⚠ 調べるだけ。何も変えない。URL・色を推測で断定しない（返ってきたものから読む）
 *
 * 使い方: node scripts/probeSnowTiles.mjs
 */
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SPOTS = JSON.parse(readFileSync(join(ROOT, 'data', 'spots.json'), 'utf8')).spots;
const BASE = 'https://www.jma.go.jp/bosai/jmatile/data/snow';
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- PNG を読む（依存なし・パレット／RGB／RGBA） ---------- */
function decodePng(buf) {
  let p = 8, w, h, bitDepth, colorType, palette = null, trns = null; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString('ascii', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bitDepth = d[8]; colorType = d[9]; }
    else if (type === 'PLTE') palette = d;
    else if (type === 'tRNS') trns = d;
    else if (type === 'IDAT') idat.push(d);
    else if (type === 'IEND') break;
    p += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const ch = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType];
  if (bitDepth !== 8 && !(colorType === 3 && [1, 2, 4].includes(bitDepth))) throw new Error(`bitDepth ${bitDepth} は読まない（colorType ${colorType}）`);
  const bpp = Math.max(1, (ch * bitDepth) >> 3), stride = Math.ceil(w * ch * bitDepth / 8), out = Buffer.alloc(w * h * 4);
  const idx = new Uint8Array(w * h);
  let prev = Buffer.alloc(stride), q = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[q++], line = Buffer.from(raw.subarray(q, q + stride)); q += stride;
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? line[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      if (f === 1) line[i] = (line[i] + a) & 255;
      else if (f === 2) line[i] = (line[i] + b) & 255;
      else if (f === 3) line[i] = (line[i] + ((a + b) >> 1)) & 255;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c);
        line[i] = (line[i] + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 255; }
    }
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      if (colorType === 3) { const k = bitDepth === 8 ? line[x] : (line[(x * bitDepth) >> 3] >> (8 - bitDepth - ((x * bitDepth) & 7))) & ((1 << bitDepth) - 1); idx[y * w + x] = k; out[o] = palette[k * 3]; out[o + 1] = palette[k * 3 + 1]; out[o + 2] = palette[k * 3 + 2]; out[o + 3] = trns && k < trns.length ? trns[k] : 255; }
      else if (colorType === 6) { line.copy(out, o, x * 4, x * 4 + 4); }
      else if (colorType === 2) { out[o] = line[x * 3]; out[o + 1] = line[x * 3 + 1]; out[o + 2] = line[x * 3 + 2]; out[o + 3] = 255; }
      else { out[o] = out[o + 1] = out[o + 2] = line[x * ch]; out[o + 3] = ch === 2 ? line[x * 2 + 1] : 255; }
    }
    prev = line;
  }
  const pal = palette ? Array.from({ length: palette.length / 3 }, (_, k) => hex(palette[k * 3], palette[k * 3 + 1], palette[k * 3 + 2], trns && k < trns.length ? trns[k] : 255)) : null;
  return { w, h, rgba: out, colorType, bitDepth, idx, pal };
}
function tilePixel(lat, lon, z) {
  const n = 2 ** z, rad = lat * Math.PI / 180;
  const wx = (lon + 180) / 360 * n, wy = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
  const x = Math.floor(wx), y = Math.floor(wy);
  return { z, x, y, px: Math.min(255, Math.floor((wx - x) * 256)), py: Math.min(255, Math.floor((wy - y) * 256)) };
}
const hex = (r, g, b, a) => `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}${a === 255 ? '' : `/${a}`}`;

async function getTile(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) return { status: r.status };
  return { status: r.status, png: decodePng(Buffer.from(await r.arrayBuffer())) };
}

/* ---------- 1. 凡例（気象庁の地図の JS から） ---------- */
async function partLegend() {
  console.log('## 1. 凡例（気象庁の地図の JS の中の snowd / snowf）');
  const page = await (await fetch('https://www.jma.go.jp/bosai/snow/')).text();
  const scripts = [...page.matchAll(/src="([^"]+\.js[^"]*)"/g)].map(m => new URL(m[1], 'https://www.jma.go.jp/bosai/snow/').href)
    .filter(u => /jmatile|bosai\/snow/.test(u));
  for (const s of scripts) {
    const js = await (await fetch(s)).text();
    const idx = [...js.matchAll(/snowd|snowf24h|snowf/g)].map(m => m.index).slice(0, 6);
    console.log(`  ${s}（${js.length} 文字・snow の出現 ${idx.length}）`);
    for (const i of idx) console.log(`    …${js.slice(Math.max(0, i - 250), i + 400).replace(/\s+/g, ' ')}…`);
  }
  for (const u of ['https://www.data.jma.go.jp/stats/mdrr/snc_rct/legend.html']) {
    try { const t = await (await fetch(u, { signal: AbortSignal.timeout(20000) })).text();
      console.log(`  ${u}：${t.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 1500)}`);
      for (const m of t.matchAll(/(?:bgcolor|background(?:-color)?)\s*[:=]\s*["']?(#[0-9a-fA-F]{6}|rgb\([^)]+\))/g)) console.log(`    色 ${m[1]}`);
    } catch (e) { console.log(`  ${u} → ${e.message}`); }
  }
  // 凡例の画像・JSON の置き場の候補
  for (const u of ['https://www.jma.go.jp/bosai/snow/const/legend.json', 'https://www.jma.go.jp/bosai/jmatile/const/legend.json',
    'https://www.jma.go.jp/bosai/snow/images/legend_snowd.png', 'https://www.jma.go.jp/bosai/snow/data/legend.json']) {
    try { const r = await fetch(u, { signal: AbortSignal.timeout(15000) }); console.log(`  ${u} → ${r.status} ${(r.headers.get('content-type') || '')}`); } catch (e) { console.log(`  ${u} → ${e.message}`); }
  }
}

/* ---------- 2. タイルを地点で読む ---------- */
async function partTiles() {
  console.log('\n## 2. タイル（URL の形・色・地点の画素）');
  const times = await (await fetch(`${BASE}/targetTimes.json`)).json();
  const obs = times.filter(t => t.basetime === t.validtime).sort((a, b) => (a.validtime < b.validtime ? 1 : -1))[0] || times[0];
  console.log(`  時刻表 ${times.length}件・basetime 一覧 ${[...new Set(times.map(t => t.basetime))].slice(0, 5).join(' ')}`);
  console.log(`  実況らしい組（basetime=validtime）：${JSON.stringify(obs)}`);
  const kinds = ['snowd', 'snowf24h', 'snowf12h'];
  for (const el of kinds) {
    for (const z of [10, 8, 6]) {
      const sp = SPOTS.find(s => s.id === 'nishiazuma');
      const t = tilePixel(sp.lat, sp.lon, z);
      const url = `${BASE}/${obs.basetime}/none/${obs.validtime}/surf/${el}/${z}/${t.x}/${t.y}.png`;
      const r = await getTile(url);
      console.log(`  ${el} z${z} → ${r.status} ${url}`);
      if (!r.png) continue;
      const counts = new Map();
      for (let i = 0; i < r.png.rgba.length; i += 4) {
        const k = hex(r.png.rgba[i], r.png.rgba[i + 1], r.png.rgba[i + 2], r.png.rgba[i + 3]);
        counts.set(k, (counts.get(k) || 0) + 1);
      }
      if (r.png.pal) console.log(`    パレット（番号順）：${r.png.pal.map((c, k) => `${k}:${c}`).join(' ')}`);
      console.log(`    色の種類 ${counts.size}（colorType ${r.png.colorType}・${r.png.bitDepth}bit）：${[...counts].sort((a, b) => b[1] - a[1]).slice(0, 16).map(([k, n]) => `${k}×${n}`).join(' ')}`);
      // 25 地点の画素（同じズームでタイルが違えば取り直す）
      const cache = new Map();
      const rows = [];
      for (const s of SPOTS) {
        const tp = tilePixel(s.lat, s.lon, z), key = `${tp.x}/${tp.y}`;
        if (!cache.has(key)) { cache.set(key, await getTile(`${BASE}/${obs.basetime}/none/${obs.validtime}/surf/${el}/${z}/${key}.png`)); await sleep(150); }
        const tile = cache.get(key);
        if (!tile.png) { rows.push(`${s.name}=—`); continue; }
        const o = (tp.py * tile.png.w + tp.px) * 4, d = tile.png.rgba;
        rows.push(`${s.name}=${tile.png.pal ? `[${tile.png.idx[tp.py * tile.png.w + tp.px]}]` : ''}${hex(d[o], d[o + 1], d[o + 2], d[o + 3])}`);
      }
      console.log(`    地点の色：${rows.join(' ')}`);
      // 時系列：同じ地点（西吾妻山）の過去の実況の色（解析の値が時間とともにどう変わるか）
      break;   // 取れたズームで止める
    }
  }
}

/* ---------- 3. 夏油（Overpass の別の窓口） ---------- */
async function partGeto() {
  console.log('\n## 3. OSM の「夏油」「経塚」（窓口を替えて）');
  const q = `[out:json][timeout:120];
nwr["name"~"夏油|経塚"](38.9,140.4,39.5,141.3);
out center tags;`;
  for (const ep of ['https://overpass.kumi.systems/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter', 'https://overpass-api.de/api/interpreter']) {
    try {
      const r = await fetch(ep, { method: 'POST', body: new URLSearchParams({ data: q }),
        headers: { 'User-Agent': 'NagiNavi-probe/1.0 (+https://dfcfr909-bit.github.io/foehn/)' }, signal: AbortSignal.timeout(150000) });
      console.log(`  ${ep} → ${r.status}`);
      if (!r.ok) continue;
      const j = await r.json();
      for (const e of j.elements || []) {
        const lat = e.lat ?? (e.center && e.center.lat), lon = e.lon ?? (e.center && e.center.lon);
        const tags = Object.entries(e.tags || {}).filter(([k]) => !/^name:|^source|^wiki/.test(k)).map(([k, v]) => `${k}=${v}`).join(' ');
        console.log(`    ${e.type}/${e.id} (${lat?.toFixed(4)}, ${lon?.toFixed(4)}) ${tags}`);
      }
      // 夏油高原スキー場らしい点の周り 5km の索道（標高は国土地理院）
      const center = (j.elements || []).find(e => /夏油高原/.test((e.tags && e.tags.name) || '') && /スキー|ski|winter/i.test(JSON.stringify(e.tags)))
        || (j.elements || []).find(e => /夏油高原/.test((e.tags && e.tags.name) || ''));
      if (center) {
        const lat = center.lat ?? center.center.lat, lon = center.lon ?? center.center.lon;
        await sleep(3000);
        const r2 = await fetch(ep, { method: 'POST', body: new URLSearchParams({ data: `[out:json][timeout:90];
(node["aerialway"="station"](around:5000,${lat},${lon});way["aerialway"](around:5000,${lat},${lon}););
out geom;` }), headers: { 'User-Agent': 'NagiNavi-probe/1.0 (+https://dfcfr909-bit.github.io/foehn/)' }, signal: AbortSignal.timeout(150000) });
        const a = r2.ok ? await r2.json() : { elements: [] };
        const pts = [];
        for (const e of a.elements || []) {
          const nm = (e.tags && e.tags.name) || '（名前なし）';
          if (e.type === 'node') pts.push([e.lat, e.lon, `${nm}（駅）`]);
          else if (e.geometry && e.geometry.length) { const g = e.geometry; pts.push([g[0].lat, g[0].lon, nm], [g[g.length - 1].lat, g[g.length - 1].lon, nm]); }
        }
        console.log(`  「${center.tags.name}」の周り 5km の索道の候補 ${pts.length}点`);
        const el = [];
        for (const [la, lo, nm] of pts.slice(0, 60)) {
          try { const g = await (await fetch(`https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=${lo}&lat=${la}&outtype=JSON`)).json(); el.push([Math.round(Number(g.elevation)), la, lo, nm]); } catch (e) { /* 次へ */ }
          await sleep(250);
        }
        el.sort((x, y) => y[0] - x[0]);
        for (const [e1, la, lo, nm] of el.slice(0, 5)) console.log(`    ${e1}m (${la.toFixed(4)}, ${lo.toFixed(4)}) ${nm}`);
      }
      return;
    } catch (e) { console.log(`  ${ep} → ${e.message}`); }
  }
}

async function partGsiName() {
  console.log('\n## 4. 国土地理院の地名検索「経塚山」「夏油高原」');
  for (const q of ['経塚山', '夏油高原', '夏油高原スキー場']) {
    try {
      const j = await (await fetch(`https://msearch.gsi.go.jp/address-search/AddressSearch?q=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(20000) })).json();
      for (const f of (j || []).slice(0, 12)) {
        const [lon, lat] = f.geometry.coordinates;
        let el = null;
        try { const g = await (await fetch(`https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=${lon}&lat=${lat}&outtype=JSON`)).json(); el = Math.round(Number(g.elevation)); } catch (e) { /* 無い */ }
        console.log(`  ${q}：${f.properties.title}（${lat}, ${lon}）標高 ${el}m`);
        await sleep(250);
      }
    } catch (e) { console.log(`  ${q} → ${e.message}`); }
  }
}

/* ---------- 5. 色の段階 → cm を、アメダスの実測と突き合わせて割り出す ----------
 * 凡例の置き場が見つからない。アメダスの観測点の上の画素（amds_* は観測そのものの点・snowd は解析の格子）の段階と、
 * 同じ時刻の正時の map の snow / snow24h を並べ、段階ごとの実測の最小〜最大を出す（境界の推定。推測で断定しない） */
async function partCalib() {
  console.log('\n## 5. 色の段階と実測（アメダス）の対応');
  const times = await (await fetch(`${BASE}/targetTimes.json`)).json();
  const obs = times.filter(t => t.basetime === t.validtime).sort((a, b) => (a.validtime < b.validtime ? 1 : -1))[0];
  // 時刻表は UTC。アメダスの map は JST
  const u = obs.validtime, d = new Date(Date.UTC(+u.slice(0, 4), +u.slice(4, 6) - 1, +u.slice(6, 8), +u.slice(8, 10)) + 9 * 3600e3);
  const p2 = n => String(n).padStart(2, '0');
  const jst = `${d.getUTCFullYear()}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}${p2(d.getUTCHours())}0000`;
  const table = await (await fetch('https://www.jma.go.jp/bosai/amedas/const/amedastable.json')).json();
  const map = await (await fetch(`https://www.jma.go.jp/bosai/amedas/data/map/${jst}.json`)).json();
  console.log(`  タイル ${u}（UTC）↔ アメダス ${jst}（JST）`);
  const sts = Object.entries(map).filter(([, v]) => Array.isArray(v.snow) && v.snow[0] != null).map(([id, v]) => {
    const t = table[id]; return { id, name: t.kjName, lat: t.lat[0] + t.lat[1] / 60, lon: t.lon[0] + t.lon[1] / 60, alt: t.alt,
      snow: v.snow[0], snow24h: Array.isArray(v.snow24h) ? v.snow24h[0] : null };
  });
  console.log(`  積雪の実測がある地点 ${sts.length}・うち積雪 1cm 以上 ${sts.filter(s => s.snow >= 1).length}`);
  const cache = new Map();
  const classAt = async (el, s, z) => {
    const tp = tilePixel(s.lat, s.lon, z), key = `${el}/${tp.x}/${tp.y}`;
    if (!cache.has(key)) { cache.set(key, await getTile(`${BASE}/${obs.basetime}/none/${obs.validtime}/surf/${el}/${z}/${tp.x}/${tp.y}.png`)); await sleep(100); }
    const t = cache.get(key);
    return t.png ? t.png.idx[tp.py * t.png.w + tp.px] : null;
  };
  for (const [el, key] of [['amds_snowd', 'snow'], ['snowd', 'snow'], ['amds_snowf24h', 'snow24h'], ['snowf24h', 'snow24h']]) {
    const by = new Map(), pairs = [];
    for (const s of sts) {
      if (s[key] == null) continue;
      // amds_* は点で描かれるので、周り 1 画素も見て、透明でない段階を拾う
      const c = await classAt(el, s, 10);
      if (c == null) continue;
      if (!by.has(c)) by.set(c, []);
      by.get(c).push(s[key]); pairs.push(`${s.name}${s[key]}cm→[${c}]`);
    }
    console.log(`  ${el}（${key}）`);
    for (const c of [...by.keys()].sort((a, b) => a - b)) {
      const v = by.get(c).sort((a, b) => a - b);
      console.log(`    段階[${c}]：${v.length}地点・実測 ${v[0]}〜${v[v.length - 1]}cm（${v.slice(0, 30).join(',')}）`);
    }
    console.log(`    例：${pairs.filter(x => !/→\[[0-3]\]/.test(x) || /[1-9]\d*cm/.test(x)).slice(0, 40).join(' ')}`);
  }
}

/* ---------- 0. タイルの CORS（ブラウザの canvas で画素を読めるか） ----------
 * 時刻表（JSON）の Access-Control-Allow-Origin は確かめたが、タイル（PNG）は未確認だった（2026-12-19 のレビューの指摘）。
 * アプリは fetch → blob → createImageBitmap で読むので、PNG に ACAO が無いとブラウザでは読めない */
async function partCors() {
  console.log('## 0. タイルの CORS・パレット');
  const times = await (await fetch(`${BASE}/targetTimes.json`)).json();
  const obs = times.filter(t => t.basetime === t.validtime).sort((a, b) => (a.validtime < b.validtime ? 1 : -1))[0];
  console.log(`  実況 ${obs.validtime}（UTC）`);
  const sp = SPOTS.find(x => x.id === 'nishiazuma') || SPOTS[0];
  for (const el of ['snowd', 'snowf24h']) {
    for (const z of [10, 8]) {
      const t = tilePixel(sp.lat, sp.lon, z);
      const url = `${BASE}/${obs.basetime}/none/${obs.validtime}/surf/${el}/${z}/${t.x}/${t.y}.png`;
      try {
        const r = await fetch(url, { headers: { Origin: 'https://dfcfr909-bit.github.io' }, signal: AbortSignal.timeout(20000) });
        const h = k => r.headers.get(k) ?? '—';
        console.log(`  ${el} z${z} → ${r.status} acao=${h('access-control-allow-origin')} type=${h('content-type')} len=${h('content-length')} cache=${h('cache-control')}`);
        if (r.ok && z === 10) {
          const png = decodePng(Buffer.from(await r.arrayBuffer()));
          console.log(`    パレット：${(png.pal || []).map((c, k) => `${k}:${c}`).join(' ')}`);
        }
      } catch (e) { console.log(`  ${el} z${z} → ${e.message}`); }
    }
  }
}

/* ---------- 0b. 雪の無い所のタイルは 404 か（2026-12-19 のレビューの指摘） ----------
 * 突き合わせの地点数が 333 に届かない（積雪 215・24h 183）。タイルの取れなかった地点を黙って飛ばしていたため。
 * 「雪の無いタイルは配信されない（404）」なら、アプリは 404 を「なし」と扱う必要がある */
async function partStatus() {
  console.log('\n## 0b. タイルの応答の状態（雪の無い所・全地点）');
  const times = await (await fetch(`${BASE}/targetTimes.json`)).json();
  const obs = times.filter(t => t.basetime === t.validtime).sort((a, b) => (a.validtime < b.validtime ? 1 : -1))[0];
  const places = [['東京', 35.68, 139.77], ['房総沖の海', 34.5, 141.5], ['宇都宮', 36.56, 139.88], ['那覇', 26.21, 127.68]]
    .concat(SPOTS.map(s => [s.name, s.lat, s.lon]));
  for (const el of ['snowd', 'snowf24h']) {
    const seen = new Map(), counts = {};
    for (const [name, lat, lon] of places) {
      const t = tilePixel(lat, lon, 10), key = `${t.x}/${t.y}`;
      if (!seen.has(key)) {
        try {
          const r = await fetch(`${BASE}/${obs.basetime}/none/${obs.validtime}/surf/${el}/10/${key}.png`, { signal: AbortSignal.timeout(20000) });
          let note = '';
          if (r.ok) { const png = decodePng(Buffer.from(await r.arrayBuffer())); note = `段階 ${png.idx[t.py * png.w + t.px]}`; }
          seen.set(key, `${r.status}${note ? ' ' + note : ''}`);
        } catch (e) { seen.set(key, `ERR ${e.message}`); }
        await sleep(100);
      }
      const v = seen.get(key); counts[v.split(' ')[0]] = (counts[v.split(' ')[0]] || 0) + 1;
      console.log(`  ${el} ${name}（${key}）→ ${v}`);
    }
    console.log(`  ${el} の状態の内訳：${JSON.stringify(counts)}`);
  }
}

async function main() {
  try { await partCors(); } catch (e) { console.log(`CORS：失敗（${e.message}）`); }
  try { await partStatus(); } catch (e) { console.log(`状態：失敗（${e.message}）`); }
  if (!process.argv.includes('--all')) return;   // 以下は 2026-12-04 に実施済み（時間がかかる）。要るときだけ --all
  try { await partCalib(); } catch (e) { console.log(`対応：失敗（${e.message}）`); }

}
main().catch(e => { console.error(e); process.exit(1); });
