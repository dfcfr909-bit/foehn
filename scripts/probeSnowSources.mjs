/* 積雪の情報源を調べる（#8・2026-12-04）。
 *
 * なぜ要るか:
 *   1. 新雪ランキングに夏油高原（スキー場）を入れたい。3回目の生成では osmArea「夏油」のスキー場の区域
 *      （landuse=winter_sports）が見つからず、範囲で拾った 483m は別の所だった。
 *      OSM でどんな印（タグ）で登録されているか、近くに索道があるかを見る。経塚山（BC）も同じく山頂が引けなかった
 *   2. 「いまの積雪の深さ」を山・スキー場で出したい。気象庁の解析積雪深（積雪変質モデル＋アメダスの補正・約5km・毎時）が
 *      ブラウザから取れるか（置き場と CORS）を見る。「今後の雪」のページが読んでいるデータの URL を、ページと JS から探す
 *
 *   ⚠ 開発環境から気象庁・Overpass へ到達できない。GitHub Actions「外部の情報源を調べる」の target `snow-sources` から手動実行する。
 *   ⚠ 調べるだけ。何も変えない。URL を推測で断定しない（候補を叩いて、返ってきたものから読む）
 *
 * 使い方: node scripts/probeSnowSources.mjs
 */
const OVERPASS = 'https://overpass-api.de/api/interpreter';
const UA = 'NagiNavi-probe/1.0 (+https://dfcfr909-bit.github.io/foehn/)';
const ORIGIN = 'https://dfcfr909-bit.github.io';
const JMA = 'https://www.jma.go.jp';
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function overpass(q) {
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch(OVERPASS, { method: 'POST', body: new URLSearchParams({ data: q }),
        headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(150000) });
      if (r.ok) return r.json();
      console.log(`  Overpass HTTP ${r.status}（再試行 ${i + 1}）`);
    } catch (e) { console.log(`  Overpass ${e.message}（再試行 ${i + 1}）`); }
    await sleep(20000 * (i + 1));
  }
  return null;
}

async function gsiElev(lat, lon) {
  try {
    const r = await fetch(`https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php?lon=${lon}&lat=${lat}&outtype=JSON`, { signal: AbortSignal.timeout(30000) });
    const j = await r.json();
    return Number.isFinite(Number(j.elevation)) ? Math.round(Number(j.elevation)) : null;
  } catch (e) { return null; }
}

/* ---------- 1. OSM：夏油・経塚 ---------- */
async function partOsm() {
  console.log('## 1. OSM の「夏油」「経塚」');
  const j = await overpass(`[out:json][timeout:120];
nwr["name"~"夏油|経塚"](38.9,140.4,39.5,141.3);
out center tags;`);
  if (!j) { console.log('  取得できない'); return; }
  const hits = (j.elements || []).map(e => ({ type: e.type, id: e.id, name: e.tags && e.tags.name,
    lat: e.lat ?? (e.center && e.center.lat), lon: e.lon ?? (e.center && e.center.lon),
    tags: Object.entries(e.tags || {}).filter(([k]) => !/^name:|^source|^wikidata|^wikipedia/.test(k)).map(([k, v]) => `${k}=${v}`).join(' ') }));
  for (const h of hits) console.log(`  ${h.type}/${h.id} ${h.name} (${h.lat?.toFixed(4)}, ${h.lon?.toFixed(4)}) ${h.tags}`);
  // スキー場らしいもの（夏油・スキー or winter_sports or leisure）の周り 5km の索道
  const ski = hits.filter(h => /夏油/.test(h.name || '') && /スキー|ski|winter|resort|leisure|landuse/i.test(`${h.name} ${h.tags}`) && h.lat);
  const centers = ski.length ? ski : hits.filter(h => /夏油高原/.test(h.name || '') && h.lat);
  for (const c of centers.slice(0, 3)) {
    await sleep(2000);
    console.log(`\n  「${c.name}」の周り 5km の索道`);
    const a = await overpass(`[out:json][timeout:90];
(node["aerialway"="station"](around:5000,${c.lat},${c.lon});way["aerialway"](around:5000,${c.lat},${c.lon}););
out geom;`);
    if (!a) { console.log('    取得できない'); continue; }
    const pts = [];
    for (const e of a.elements || []) {
      const nm = (e.tags && e.tags.name) || '（名前なし）';
      if (e.type === 'node') pts.push({ lat: e.lat, lon: e.lon, nm: `${nm}（駅）` });
      else if (e.geometry && e.geometry.length) {
        const g = e.geometry; pts.push({ lat: g[0].lat, lon: g[0].lon, nm }); pts.push({ lat: g[g.length - 1].lat, lon: g[g.length - 1].lon, nm });
      }
    }
    console.log(`    候補 ${pts.length}点`);
    const withEl = [];
    for (const p of pts.slice(0, 60)) { withEl.push({ ...p, el: await gsiElev(p.lat, p.lon) }); await sleep(250); }
    withEl.sort((x, y) => (y.el ?? -1) - (x.el ?? -1));
    for (const p of withEl.slice(0, 5)) console.log(`    ${p.el}m (${p.lat.toFixed(4)}, ${p.lon.toFixed(4)}) ${p.nm}`);
  }
  // 経塚山の山頂
  const peaks = hits.filter(h => /経塚/.test(h.name || '') && /natural=peak/.test(h.tags));
  for (const p of peaks) console.log(`\n  山頂 ${p.name} (${p.lat}, ${p.lon}) 国土地理院の標高 ${await gsiElev(p.lat, p.lon)}m`);
}

/* ---------- 2. 気象庁の解析積雪深 ---------- */
async function head(url) {
  try {
    const r = await fetch(url, { headers: { Origin: ORIGIN }, signal: AbortSignal.timeout(20000) });
    const ct = r.headers.get('content-type') || '';
    const acao = r.headers.get('access-control-allow-origin');
    const body = /json|text|javascript/.test(ct) ? (await r.text()) : '';
    return { status: r.status, ct, acao, body };
  } catch (e) { return { status: 0, err: e.message }; }
}
async function partJma() {
  console.log('\n## 2. 気象庁の解析積雪深・解析降雪量（「今後の雪」）');
  // ページと JS から、データの置き場を探す（推測で断定しない）
  const pages = [`${JMA}/bosai/snow/`, `${JMA}/bosai/snow/index.html`];
  const found = new Set();
  for (const p of pages) {
    const r = await head(p);
    console.log(`  ${p} → ${r.status} ${r.ct || r.err || ''}`);
    if (!r.body) continue;
    const scripts = [...r.body.matchAll(/src="([^"]+\.js[^"]*)"/g)].map(m => new URL(m[1], p).href);
    console.log(`    JS ${scripts.length}本: ${scripts.slice(0, 8).join(' ')}`);
    for (const s of scripts.slice(0, 12)) {
      const js = await head(s);
      for (const m of (js.body || '').matchAll(/["'`](\/?bosai\/[a-zA-Z0-9_\/.\-{}$]*snow[a-zA-Z0-9_\/.\-{}$]*)["'`]/g)) found.add(m[1]);
      for (const m of (js.body || '').matchAll(/["'`]([a-zA-Z0-9_\/.\-{}$]*jmatile[a-zA-Z0-9_\/.\-{}$]*)["'`]/g)) found.add(m[1]);
    }
  }
  console.log(`  JS に出てくるデータの置き場らしき文字列: ${[...found].slice(0, 30).join('  ') || '（なし）'}`);
  // 候補（雨雲のナウキャストと同じ形の時刻表を想定。当たったものだけ読む）
  const cands = [
    `${JMA}/bosai/jmatile/data/snow/targetTimes.json`,
    `${JMA}/bosai/jmatile/data/snow/targetTimes_N1.json`,
    `${JMA}/bosai/jmatile/data/snowf/targetTimes.json`,
    `${JMA}/bosai/snow/data/targetTimes.json`,
    `${JMA}/bosai/jmatile/data/nowc/targetTimes_N1.json`,   // 対照（アプリが使用中）
  ];
  for (const u of cands) {
    const r = await head(u);
    console.log(`  ${u} → ${r.status} acao=${r.acao ?? '—'} ${r.body ? r.body.slice(0, 300).replace(/\s+/g, ' ') : r.err || ''}`);
  }
}

async function main() {
  await partOsm();
  await partJma();
}
main().catch(e => { console.error(e); process.exit(1); });
