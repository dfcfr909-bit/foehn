/* 3Dで見る（段1・v4.193.0・ADR-0021）。
 *
 * ⚠⚠ MapLibre は「3D」を押したときだけ読む。起動で vendor/maplibre を取りに行かない・sw.js の PRECACHE に入れない（#227）。
 * ⚠⚠ 地形の源の選び方は csRenderTile と同じ（ADR-0018）：z13〜15 は DEM5A をいつも取る／404 は記録して DEM10B／
 *    通信の失敗（504）のときだけ、記録（csMissAny・areaMissHas）があれば DEM10B、無ければ reject（偽の平地を覚えさせない）。
 *    DEM10B の 404 は 0m の面（海）。z15 の DEM10B は z14 の親を切り出す。
 * ⚠ タイルはすべて addProtocol（メインの fetch）を通す＝sw.js の箱を通る。下地は地理院の3つと OSM のベクトル地図（v4.203.0・ADR-0022）。
 * ⚠ 閉じたら map.remove()（WebGL の文脈を返す）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const SW = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const NM = path.join(ROOT, 'tests/node_modules');
const UPLOT_JS = fs.readFileSync(NM + '/uplot/dist/uPlot.iife.min.js', 'utf8');
const UPLOT_CSS = fs.readFileSync(NM + '/uplot/dist/uPlot.min.css', 'utf8');
const LEAFLET_JS = fs.readFileSync(NM + '/leaflet/dist/leaflet.js', 'utf8');
const LEAFLET_CSS = fs.readFileSync(NM + '/leaflet/dist/leaflet.css', 'utf8');
const ML = NM + '/maplibre-gl/dist/';

const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };

/* ============ 0. 静的な検査 ============ */
ok(!/maplibre/i.test(SW), '★★sw.js の PRECACHE に maplibre を入れない（遅延の方針・ADR-0021）');
ok(!/<script[^>]+maplibre/i.test(HTML) && !/<link[^>]+maplibre/i.test(HTML), '★★本体の <script>・<link> で maplibre を読まない（押したときだけ import）');
ok(['maplibre-gl.mjs', 'maplibre-gl-worker.mjs', 'maplibre-gl.css'].every(f =>
  fs.readFileSync(path.join(ROOT, 'vendor/maplibre', f)).equals(fs.readFileSync(ML + f))), '★同梱の maplibre はテストの npm と同じ中身');
ok(fs.existsSync(path.join(ROOT, 'vendor/maplibre/LICENSE.txt')), '★BSD の著作権表示（LICENSE.txt）を同梱');

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });

/* ---- 作り物の標高タイル（平らな 1000m・地理院の符号化 0.01m） ---- */
const gen = await ctx.newPage();
await gen.setContent('<canvas id="c" width="256" height="256"></canvas>');
const pngCache = new Map();
async function demPng(h) {
  if (pngCache.has(h)) return pngCache.get(h);
  const buf = Buffer.from(await gen.evaluate(h => {
    const c = document.getElementById('c'), g = c.getContext('2d'), img = g.createImageData(256, 256), d = img.data;
    const v = Math.round(h * 100);
    for (let k = 0; k < d.length; k += 4) { d[k] = (v >> 16) & 255; d[k + 1] = (v >> 8) & 255; d[k + 2] = v & 255; d[k + 3] = 255; }
    g.putImageData(img, 0, 0);
    return c.toDataURL('image/png').split(',')[1];
  }, h), 'base64');
  pngCache.set(h, buf);
  return buf;
}
const basePng = await demPng(0);

const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const reqs = [];   // { kind, z, x, y } と url
let mode5a = 'ok', mode10b = 'ok', parentZ = -1, demFlat = false;
// 地図の中心（36.9, 139.2）の北に2つ（近いと間引かれるので離す）。標高の無い山も1つ
const PEAKS = [[36.915, 139.2, 2000, '甲山'], [37.0, 139.1, null, '乙山<b>']];
/* ---- 作り物のベクトルタイル（MVT）。点だけ。医療施設の名前は架空 ---- */
const vi = n => { const o = []; while (n > 127) { o.push((n & 127) | 128); n = Math.floor(n / 128); } o.push(n); return Buffer.from(o); };
const fld = (no, b) => Buffer.concat([vi(no * 8 + 2), vi(b.length), b]);
const num = (no, n) => Buffer.concat([vi(no * 8), vi(n)]);
function mvtLayer(name, feats) {   // feats: [{ x, y, p }]（0〜4095）
  const keys = [], vals = [], fs2 = feats.map((f, i) => {
    const tags = Object.entries(f.p).flatMap(([k, v]) => {
      if (!keys.includes(k)) keys.push(k); if (!vals.includes(v)) vals.push(v);
      return [vi(keys.indexOf(k)), vi(vals.indexOf(v))]; });
    return fld(2, Buffer.concat([num(1, i + 1), fld(2, Buffer.concat(tags)), num(3, 1), fld(4, Buffer.concat([vi(9), vi(f.x * 2), vi(f.y * 2)]))]));
  });
  return fld(3, Buffer.concat([num(15, 2), fld(1, Buffer.from(name)), ...fs2, ...keys.map(k => fld(3, Buffer.from(k))),
    ...vals.map(v => fld(4, typeof v === 'number' ? num(5, v) : fld(1, Buffer.from(v)))), num(5, 4096)]));
}
const MVT = Buffer.concat([mvtLayer('poi', [
  { x: 1000, y: 1000, p: { class: 'school', name: 'テスト学校', rank: 1 } },
  { x: 2000, y: 1000, p: { class: 'hospital', name: 'テスト施設', rank: 1 } },
  { x: 3000, y: 1000, p: { class: 'parking', name: 'テスト内科駐車場', rank: 1 } },
  { x: 1000, y: 2000, p: { class: 'parking', name: 'テスト駐車場', rank: 1 } },
  { x: 2000, y: 2000, p: { class: 'parking', rank: 1 } },
  { x: 1000, y: 3000, p: { class: 'place_of_worship', subclass: 'shinto', name: 'テスト神社', rank: 1 } },
  { x: 2000, y: 3000, p: { class: 'cafe', name: 'Test Clinic', rank: 1 } },
  { x: 2600, y: 2000, p: { class: 'railway', subclass: 'station', name: 'テスト駅', rank: 1 } },
  { x: 1500, y: 1500, p: { class: 'shop', subclass: 'optician', name: 'テスト眼鏡', rank: 1 } },
  { x: 3000, y: 3000, p: { class: 'cafe', 'name:ja': 'テスト喫茶', name: 'Test Hospital Cafe', rank: 1 } }])]);
let modeOfm = 'ok', modeSlope = 'ok';
const routeAll = async route => {
  const url = route.request().url();
  reqs.push(url);
  if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
  if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
  if (url.includes('uPlot.min.css')) return route.fulfill({ contentType: 'text/css', body: UPLOT_CSS });
  if (url.includes('/vendor/leaflet/') && url.endsWith('.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
  if (url.includes('/vendor/leaflet/') && url.endsWith('.css')) return route.fulfill({ contentType: 'text/css', body: LEAFLET_CSS });
  const mm = url.match(/\/vendor\/maplibre\/([\w.-]+?)(\?|$)/);
  if (mm) {
    const f = ML + mm[1];
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ contentType: f.endsWith('.css') ? 'text/css' : 'application/javascript', body: fs.readFileSync(f) });
  }
  if (url.endsWith('/data/poi.json')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ generated: '2026-10-10', types: [{ id: 0, key: 'hut', name: '山小屋' }, { id: 5, key: 'onsen', name: '温泉' }],
    items: [[36.9, 139.2, 5, 'テスト温泉'], [36.91, 139.21, 5, 'テスト療養所の湯'], [36.91, 139.19, 5], [36.89, 139.2, 0, 'テスト小屋']] }) });
  if (url.endsWith('/data/peaks.json')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ generated: '2026-12-22', items: PEAKS }) });
  if (url === 'https://tiles.openfreemap.org/planet') return route.fulfill({ contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ tiles: ['https://tiles.openfreemap.org/planet/20990101_pt/{z}/{x}/{y}.pbf'] }) });
  if (url.startsWith('https://tiles.openfreemap.org/')) {
    if (modeOfm === 'slow' && /\/latest\//.test(url)) {   // 端（z14/1/*）はすぐ失敗・ほかは3秒かけて届く
      if (/\/14\/1\//.test(url)) return route.fulfill({ status: 504, body: '' });
      await new Promise(r => setTimeout(r, 3000));
    }
    if (modeOfm === 'off') return route.fulfill({ status: 504, body: '' });
    if (modeOfm === 'nolatest' && url.includes('/latest/')) return route.fulfill({ status: 404, headers: { 'Access-Control-Allow-Origin': '*' }, body: '' });
    return route.fulfill({ contentType: 'application/vnd.mapbox-vector-tile', headers: { 'Access-Control-Allow-Origin': '*' }, body: MVT });
  }
  if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: '{}' });
  const m = url.match(/xyz\/(dem5a_png|dem_png)\/(\d+)\/(\d+)\/(\d+)\.png/);
  if (m) {
    const mode = m[1] === 'dem5a_png' ? mode5a : mode10b;
    if (mode === 'off') return route.fulfill({ status: 504, body: '' });
    if (mode === 'none') return route.fulfill({ status: 404, body: '' });
    if (mode === 'parentOnly' && +m[2] !== parentZ) return route.fulfill({ status: 404, body: '' });
    return route.fulfill({ contentType: 'image/png', body: await demPng(m[1] === 'dem5a_png' && !demFlat ? 1500 : 1000), headers: { 'Access-Control-Allow-Origin': '*' } });
  }
  if (/csmap\//.test(url)) return route.fulfill({ status: 403, headers: { 'Access-Control-Allow-Origin': '*' }, body: '' });
  if (/slopemap\//.test(url) && modeSlope === 'off') return route.fulfill({ status: 504, headers: { 'Access-Control-Allow-Origin': '*' }, body: '' });
  if (/xyz\/(std|pale|seamlessphoto|slopemap|relief)\/|World_Imagery/.test(url)) return route.fulfill({ contentType: 'image/png', body: basePng, headers: { 'Access-Control-Allow-Origin': '*' } });
  return route.fulfill({ status: 404, body: '' });
};
await page.route('**/*', routeAll);
await page.addInitScript(() => {
  localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.9, lon: 139.2, name: 'テスト' }));
});
await page.goto('https://sotoki.test/');
await page.waitForTimeout(900);
await page.evaluate(() => { openMap(); });
await page.waitForTimeout(500);
ok(!reqs.some(u => u.includes('maplibre')), '★★起動と地図を開いただけでは vendor/maplibre を取りに行かない', reqs.filter(u => u.includes('maplibre')));

/* ============ 1. 純関数 ============ */
const pure = await page.evaluate(() => {
  const back = (d, i) => d[i * 4] * 256 + d[i * 4 + 1] + d[i * 4 + 2] / 256 - 32768;
  const e = new Float32Array([0, 1234.56, -5.12, NaN]);
  const t = gsiToTerrarium(e, 2);
  const tn = gsiToTerrarium(null, 1);
  // 親の 1/2 の切り出し：左上・右上・左下・右下で値の違う面
  const n = 256, src = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) src[y * n + x] = (y >= 128 ? 2 : 0) + (x >= 128 ? 1 : 0);
  const tr = map3dCropElev(src, n, 2, 1, 0), bl = map3dCropElev(src, n, 2, 0, 1);
  return {
    vals: [0, 1, 2, 3].map(i => Math.round(back(t, i) * 100) / 100), alpha: t[3], nullTile: back(tn, 0),
    crop: [tr[128 * n + 128], bl[128 * n + 128]],
    bases: Object.keys(MAP3D_BASES),
    lake: (() => { const e = new Float32Array(n * n).fill(514); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (Math.hypot(x - 128, y - 128) < 60) e[y * n + x] = NaN;
      e[0] = 700; const left = map3dFillGaps(e, n); return [left, e[128 * n + 128]]; })(),
    sea: (() => { const e = new Float32Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) e[y * n + x] = x < 128 ? NaN : 2 + (x - 128) * 2;
      map3dFillGaps(e, n); return [e[100 * n + 10], e[100 * n + 200]]; })(),
    // 斜面（右へ 4m ずつ上がる）の 5A が半分欠け、10B は 12m 低い。中に 10B も欠けた池（v4.225.0・西吾妻の崖）
    patch: (() => { const e = new Float32Array(n * n), ten = new Float32Array(n * n);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; ten[i] = 1000 + x * 4; e[i] = x < 100 ? ten[i] + 12 : NaN; }
      const pond = 100 * n + 200; ten[pond] = NaN;
      const plain = Float32Array.from(e); map3dFillGaps(plain, n); const keep = Float32Array.from(e);
      map3dPatchGaps(e, ten, n);
      let step = 0, same = true; for (let y = 0; y < n; y++) for (let x = 1; x < n; x++) { const i = y * n + x, d = Math.abs(e[i] - e[i - 1]); if (d > step) step = d; if (x < 100 && e[i] !== keep[i]) same = false; }
      return { step, same, far: e[50 * n + 180] - ten[50 * n + 180], pond: Number.isNaN(e[pond]), old: Math.abs(plain[50 * n + 255] - ten[50 * n + 255]) }; })(),
    island: (() => { const e = new Float32Array(n * n).fill(NaN); const left = map3dFillGaps(e, n); return [left, Number.isNaN(e[0])]; })(),
    untouched: (() => { const e = new Float32Array(n * n).fill(321); e[5] = 900; const left = map3dFillGaps(e, n); return [left, e[5], e[6]]; })(),
  };
});
ok(JSON.stringify(pure.vals) === JSON.stringify([0, 1234.56, -5.12, 0]), '★★地理院の標高 → terrarium（正・負・欠けは 0m）', pure.vals);
ok(pure.alpha === 255 && pure.nullTile === 0, '★null（全部欠け・10B の 404）は 0m の面', pure);
ok(pure.crop[0] === 1 && pure.crop[1] === 2, '★z15 の 10B は z14 の親の自分の 1/4 を切り出す', pure.crop);
ok(pure.lake[0] === 0 && pure.lake[1] === 514, '★★湖（欠けの塊）は岸の陸の最低で埋める（0m に落とさない＝岸に崖を立てない）', pure.lake);
ok(pure.patch.old > 500 && pure.patch.step < 6, '★★斜面の 5A の欠けを 10B で補い、縁に崖も段も作らない', pure.patch);
ok(pure.patch.same && pure.patch.far === 0 && pure.patch.pond, '★★5A のある所は変えない・縁から離れたら 10B のまま・10B も欠けた所（湖）は残す', pure.patch);
ok(pure.sea[0] === 2 && pure.sea[1] === 146, '★海の欠けは浜の高さ（接している陸の最低）・陸は変えない', pure.sea);
ok(pure.island[0] === 256 * 256 && pure.island[1], '★陸に接しない欠けは埋めずに残す（親で埋める）', pure.island);
ok(pure.untouched[0] === 0 && pure.untouched[1] === 900 && pure.untouched[2] === 321, '欠けの無いタイルは変わらない', pure.untouched);
ok(JSON.stringify(pure.bases) === JSON.stringify(['std', 'pale', 'photo', 'esri', 'osm']), '★★3D の下地は地理院の3つ・衛星画像・OSM のベクトル地図', pure.bases);

/* ============ 2. 源の選び方（protocol の中身を直に呼ぶ） ============ */
async function demAt(z, x, y) {
  return page.evaluate(async ([z, x, y]) => {
    map3dDemCache.clear();
    try {
      const r = await map3dDemTile({ url: `gsidem://${z}/${x}/${y}` }, new AbortController());
      const c = document.createElement('canvas'); c.width = c.height = 256;
      const g = c.getContext('2d'); g.drawImage(r.data, 0, 0);
      const d = g.getImageData(128, 128, 1, 1).data;
      return { h: Math.round(d[0] * 256 + d[1] + d[2] / 256 - 32768) };
    } catch (e) { return { err: e.message, network: !!e.network }; }
  }, [z, x, y]);
}
const count = re => reqs.filter(u => re.test(u)).length;
const clearMiss = () => page.evaluate(() => { localStorage.removeItem('demMiss5a'); localStorage.removeItem('sotoki.areas'); storeSavedAreas([]); });

await clearMiss();
mode5a = 'ok'; mode10b = 'ok';
let r = await demAt(14, 14514, 6440);
ok(r.h === 1500, '★★z13〜15 は DEM5A', r);
r = await demAt(12, 3628, 1610);
ok(r.h === 1000 && count(/dem5a_png\/12\//) === 0, '★z12 以下は DEM10B（5A を取りに行かない）', r);

mode5a = 'none';
r = await demAt(14, 14514, 6441);
const marked = await page.evaluate(() => csMissAny([ciTileKey(14, 14514, 6441, 'gsi5a')]));
ok(r.h === 1000 && marked, '★★5A が 404 なら記録して DEM10B', [r, marked]);

// 圏外（504）：記録のある所だけ 10B、無い所は reject
mode5a = 'off'; mode10b = 'ok';
const before5a = count(/dem5a_png\/14\/14514\/6441/);
r = await demAt(14, 14514, 6441);
ok(r.h === 1000, '★★圏外でも、5A が無いと記録した所は DEM10B', r);
ok(count(/dem5a_png\/14\/14514\/6441/) > before5a, '★★記録があっても 5A をまず取りに行く（圏内はいつも取る・ADR-0018）');
r = await demAt(14, 14514, 6442);
ok(r.err && r.network, '★★圏外で記録の無い所は reject（偽の平地を返さない）', r);
// 保存した山域の 404 の記録（期限なし）も根拠にする
await page.evaluate(() => storeSavedAreas([{ id: 'x', lat: 36.9, lon: 139.2, name: 't', miss: [ciTileKey(14, 14514, 6443, 'gsi5a')] }]));
r = await demAt(14, 14514, 6443);
ok(r.h === 1000, '★保存した山域の 404 の記録があれば、圏外でも DEM10B', r);

// z15 で 10B：z14 の親を取る（z15 の 10B は配信されない）
await clearMiss();
mode5a = 'none'; mode10b = 'ok';
r = await demAt(15, 29028, 12882);
ok(r.h === 1000 && count(/dem_png\/15\//) === 0 && count(/dem_png\/14\/14514\/6441/) > 0, '★z15 の 10B は z14 の親から（z15 の 10B は取りに行かない）', r);

// 10B の 404 は 0m、10B の失敗は reject
mode5a = 'none'; mode10b = 'none';
r = await demAt(12, 3600, 1600);
ok(r.h === 0, '★10B の 404 で、6 段さかのぼっても陸が無ければ 0m（外洋）', r);
// 全部欠け（404）のタイルは親（10B）で埋める：z12 は 404・z10 だけ 1000m
mode5a = 'none'; mode10b = 'parentOnly'; parentZ = 10;
await page.evaluate(() => { map3dParentCache.clear(); map3dTenCache.clear(); });
r = await demAt(12, 3602, 1600);
ok(r.h === 1000, '★★全部欠けのタイルは、さかのぼった親の値で埋める（湖の真ん中を 0m にしない）', r);
mode10b = 'off';
await page.evaluate(() => { map3dParentCache.clear(); map3dTenCache.clear(); });
r = await demAt(12, 3601, 1600);
ok(r.err && r.network, '★10B の通信の失敗は reject', r);

/* ============ 3. 画面を開く・閉じる ============ */
await clearMiss();
mode5a = 'ok'; mode10b = 'ok';
await page.evaluate(() => { mapPrefs.base = 'osm'; });
await page.click('#btn-map3d');
await page.waitForFunction(() => !!map3dState.map || /できません|作れません|読み込めません/.test(document.getElementById('map3d-msg').textContent), null, { timeout: 15000 }).catch(() => {});
const opened = await page.evaluate(() => ({
  open: isMap3dOpen(), map: !!map3dState.map, msg: document.getElementById('map3d-msg').textContent,
  base: map3dState.base, css: !!document.getElementById('map3d-css'),
  pitch: map3dState.map && map3dState.map.getPitch(),
  zoom: map3dState.map && map3dState.map.getZoom(), lz: leafletMap.getZoom(),
  terrain: map3dState.map && map3dState.map.getTerrain && map3dState.map.getTerrain(),
  tiles: map3dState.map && map3dState.map.getStyle().sources.base.tiles[0],
}));
ok(opened.open, '★★3D ボタンでかぶせ画面が開く', opened);
ok(reqs.some(u => u.includes('/vendor/maplibre/maplibre-gl.mjs')), '★★押したときに vendor/maplibre を読む');
if (opened.map) {
  ok(opened.base === 'std' && /^gsimap:\/\/std\//.test(opened.tiles), '★★2D の下地が OSM なら 3D は標準地図（保存した山域にあるのは std だけ）', opened);
  ok(opened.pitch === 70 && Math.abs(opened.zoom - (opened.lz - 1)) < 0.01, '★傾き 70°・縮尺は Leaflet の −1（512px の世界）', opened);
  ok(opened.terrain && opened.terrain.source === 'dem', '★地形は dem の源', opened.terrain);
  await page.waitForTimeout(2500);
  ok(!reqs.some(u => /tile\.openstreetmap|arcgisonline/.test(u)), '★★3D は OSM・Esri のタイルを取りに行かない');
  ok(reqs.some(u => /xyz\/std\//.test(u)) && reqs.some(u => /xyz\/(dem5a_png|dem_png)\//.test(u)), '★★下地と地形のタイルが protocol 経由（メインの fetch）で取られる');
  // 山名（v4.202.0）：OSM の山頂に▲と名前。文字は端末のフォント（glyphs を取りに行かない）
  await page.waitForFunction(() => map3dState.map.getLayer('peaks') && map3dState.map.queryRenderedFeatures({ layers: ['peaks'] }).length >= 2, null, { timeout: 15000 }).catch(() => {});
  const pk = await page.evaluate(() => { const m = map3dState.map; return {
    names: m.getLayer('peaks') ? [...new Set(m.queryRenderedFeatures({ layers: ['peaks'] }).map(f => f.properties.name + '|' + f.properties.ele))].sort() : null,
    glyphs: m.getStyle().glyphs, credit: document.getElementById('map3d-foot').textContent }; });
  await page.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_peaks.png') });
  ok(JSON.stringify(pk.names) === JSON.stringify(['乙山<b>|', '甲山|2000m']), '★★見えている山頂に山名と標高が出る（標高の無い山は名前だけ）', pk);
  ok(!pk.glyphs && !reqs.some(u => /\.pbf/.test(u)), '★★文字の部品を外へ取りに行かない', pk.glyphs);
  ok(/OpenStreetMap contributors/.test(pk.credit), '★★山名を出している間は OSM の出典を出す', pk.credit);
  const row = await page.evaluate(() => ({ r: document.getElementById('btn-map3d-reset').getBoundingClientRect().right, w: innerWidth }));
  ok(row.r <= row.w, '★下の行のボタンが画面からはみ出さない', row);
  await page.click('#btn-map3d-peaks');
  const pk2 = await page.evaluate(() => ({ v: map3dState.map.getLayoutProperty('peaks', 'visibility'), credit: document.getElementById('map3d-foot').innerText,
    saved: JSON.parse(localStorage.getItem('sotoki.map3d')).peaks }));
  ok(pk2.v === 'none' && !/OpenStreetMap/.test(pk2.credit) && pk2.saved === false, '★「山名」で消せる・端末に覚える', pk2);
  await page.click('#btn-map3d-peaks');
  // 下地の切り替え・高さの強調
  await page.click('.map3d-base[data-base="photo"]');
  await page.evaluate(() => setMap3dExag(1.6));
  const sw = await page.evaluate(() => ({
    tiles: map3dState.map.getStyle().sources.base.tiles[0], ex: map3dState.map.getTerrain().exaggeration,
    saved: JSON.parse(localStorage.getItem('sotoki.map3d')).exag, credit: document.getElementById('map3d-credit-base').textContent }));
  ok(/^gsimap:\/\/photo\//.test(sw.tiles) && sw.credit === '航空写真', '★下地を写真に替える・出典も替わる', sw);
  ok(Math.abs(sw.ex - 1.6) < 1e-6 && sw.saved === 1.6, '★高さの強調を替える・端末に覚える', sw);
  // OSM のベクトル地図（v4.203.0・ADR-0022）
  ok(!reqs.some(u => /openfreemap/.test(u)), '★★3D で OSM を選ぶまで OpenFreeMap へ取りに行かない');
  await page.click('.map3d-base[data-base="osm"]');
  await page.evaluate(() => { const m = map3dState.map, c = m.getCenter(), n = 4096, x = Math.floor((c.lng + 180) / 360 * n) + 0.5, r = c.lat * Math.PI / 180;
    const y = Math.floor((1 - Math.asinh(Math.tan(r)) / Math.PI) / 2 * n) + 0.5;   // z12 のタイルの真ん中（作り物の点が全部画面に入る）
    m.jumpTo({ zoom: 12.2, pitch: 0, bearing: 0, center: [x / n * 360 - 180, Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI] }); });
  await page.waitForFunction(() => { const m = map3dState.map; return m.getLayer('o-poi') && m.getLayer('peaks') && m.queryRenderedFeatures({ layers: ['o-poi'] }).length >= 3; }, null, { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => new Promise(r => { const m = map3dState.map; m.once('idle', r); m.triggerRepaint(); setTimeout(r, 15000); }));   // 描き終わってから数える
  const osm = await page.evaluate(() => { const m = map3dState.map; return {
    names: m.getLayer('o-poi') ? [...new Set(m.queryRenderedFeatures({ layers: ['o-poi'] }).map(f => f.properties.name || '（名前なし）'))].sort() : null,
    onScreen: [...new Set(m.querySourceFeatures('osm', { sourceLayer: 'poi' }).filter(f => { const q = m.project(f.geometry.coordinates), c = m.getCanvas(); return q.x > 0 && q.y > 0 && q.x < c.clientWidth && q.y < c.clientHeight; }).map(f => f.properties.name || '（名前なし）'))].length, peaks: !!m.getLayer('peaks'), terrain: m.getTerrain() && m.getTerrain().exaggeration,
    icons: Object.keys(MAP3D_POI).every(k => m.hasImage('poi-' + k)), glyphs: m.getStyle().glyphs, sprite: m.getStyle().sprite,
    foot: document.getElementById('map3d-foot').innerText, links: [...document.querySelectorAll('#map3d-credit-osm a')].map(a => a.href),
    saved: JSON.parse(localStorage.getItem('sotoki.map3d')).osm, msg: document.getElementById('map3d-msg').textContent }; });
  await page.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_osm.png') });
  ok(JSON.stringify(osm.names) === JSON.stringify(['テスト学校', 'テスト神社', 'テスト駅', 'テスト駐車場']), '★★駅を出す・医療施設は種別でも名前（日本語名と元の名前の両方）でも出さない・名前の無い駐車場も出さない', osm);
  ok(osm.onScreen === 10, '★検査の点は医療施設も含めて画面の中にある（出ないのは落としたから）', osm.onScreen);
  const words = await page.evaluate(() => MAP3D_MEDICAL_WORDS), src = fs.readFileSync(path.join(ROOT, 'scripts/buildPoi.mjs'), 'utf8').match(/MEDICAL_RE = \/([^/]+)\//)[1].split('|');
  ok(src.length > 5 && src.every(w => words.some(k => w.includes(k))), '★★医療の語は施設データ（buildPoi）の語をすべて含む', { src, words });
  ok(osm.icons && !osm.glyphs && !osm.sprite, '★★記号と文字は端末で描く（外へ取りに行かない）', osm);
  ok(osm.peaks && Math.abs(osm.terrain - 1.6) < 1e-6, '★★OSM に替えても山名と高さの強調は残る', osm);
  ok(/OpenFreeMap/.test(osm.foot) && !/航空写真/.test(osm.foot) && osm.links.some(h => /openmaptiles\.org/.test(h)) && osm.links.some(h => /openstreetmap\.org\/copyright/.test(h)), '★★出典を出す（OpenMapTiles・OpenStreetMap へのリンク）', osm);
  ok(osm.saved === true, '★OSM を選んだことを端末に覚える', osm);
  // 施設を押すと、地形の上の吹き出しに Google マップへのリンクが出る（v4.235.0・#210）
  const tapPoi = async (layer, name) => { const q = await page.evaluate(([layer, name]) => { const m = map3dState.map, f = m.queryRenderedFeatures({ layers: [layer] }).find(f => f.properties.name === name); if (!f) return null;
    const a = m.project(f.geometry.coordinates), r = m.getCanvas().getBoundingClientRect(); return { x: r.x + a.x, y: r.y + a.y, at: f.geometry.coordinates }; }, [layer, name]);
    if (q) await page.mouse.click(q.x, q.y);
    return q; };
  const nReq = reqs.filter(u => /google/.test(u)).length, was = await page.evaluate(() => [state.lat, state.lon].join()), at = await tapPoi('o-poi', 'テスト駐車場');
  const spot = await page.evaluate(() => { const e = document.querySelector('.maplibregl-popup'), as = e ? [...e.querySelectorAll('.map3d-spot a')] : []; return { n: document.querySelectorAll('.maplibregl-popup').length, t: e && e.innerText, href: as.map(a => a.href),
    hit: as.every(a => { const b = a.getBoundingClientRect(); return b.height >= 44 && b.left >= 0 && b.right <= innerWidth && document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2) === a; }) }; });
  ok(at && spot.n === 1 && /テスト駐車場/.test(spot.t) && /駐車場・© OpenStreetMap/.test(spot.t), '★★施設を押すと名前の吹き出しが出る', { at, spot });
  const ll = at ? `${at.at[1].toFixed(6)},${at.at[0].toFixed(6)}` : '';
  ok(spot.href[0] === `https://www.google.com/maps/search/${encodeURIComponent('テスト駐車場')}/@${ll},18z` && spot.href[1] === `https://www.google.com/maps/dir/?api=1&destination=${ll}&travelmode=driving` && spot.hit, '★★Google マップとナビのリンクが、その場所を指し、押せる', spot);
  ok(reqs.filter(u => /google/.test(u)).length === nReq && await page.evaluate(() => [state.lat, state.lon].join()) === was, '★★リンクを押すまで Google へ取りに行かない・選択地点は変えない');
  const leave = await page.evaluate(() => { const c = window.confirm, run = recState.running, a = document.querySelector('.map3d-spot a'); let asked = 0, went; window.confirm = () => { asked++; return false; }; recState.running = true;
    const h = e => { went = !e.defaultPrevented; e.preventDefault(); }; document.addEventListener('click', h); a.click(); document.removeEventListener('click', h); recState.running = run; window.confirm = c; return { asked, went }; });
  ok(leave.asked === 1 && leave.went === false, '★★記録中は、Google マップへ移る前に確かめる', leave);
  ok(await page.evaluate(() => { map3dShowSpot({ layer: { id: 'o-poi' }, properties: { class: 'fuel' }, geometry: { coordinates: map3dState.map.getCenter().toArray() } }); const e = document.querySelector('.map3d-spot'); return document.querySelectorAll('.maplibregl-popup').length === 1 && e.querySelector('b').textContent === 'ガソリンスタンド' && /maps\/search\/\?api=1&query=[\d.]+,[\d.]+$/.test(e.querySelector('a').href); }), '★★名前の無い施設は、種類の名前を出し、座標だけで開く・吹き出しは1つ');
  ok(await page.evaluate(() => { const has = k => MAP3D_KIND[k]; return Object.keys(MAP3D_POI).every(has); }), '★どの種類の施設にも日本語の種類名がある');
  await page.evaluate(() => { const b = document.querySelector('.maplibregl-popup-close-button'); if (b) b.click(); });
  ok(await page.evaluate(() => !document.querySelector('.maplibregl-popup')), '★✕ で吹き出しを閉じる');
  // 温泉（data/poi.json から）・絵柄・源の分け方・空（v4.204.0・ADR-0023）
  const st = await page.evaluate(() => { const m = map3dState.map, y = m.getStyle(); return {
    onsen: m.getSource('onsen') ? m.querySourceFeatures('onsen').map(f => f.properties.name) : null,
    shown: [...new Set(m.querySourceFeatures('onsen', { filter: m.getFilter('o-onsen') }).map(f => f.properties.name))],
    mixed: y.layers.filter(l => l.type === 'symbol' && l.source === 'osm' || l.type !== 'symbol' && l.source === 'osmSym').map(l => l.id),
    noMed: y.layers.filter(l => /^o-/.test(l.id) && l.type === 'symbol' && !JSON.stringify(l.filter || '').includes('療養所')).map(l => l.id),
    hosp: Object.keys(MAP3D_POI).filter(k => /hospital|doctor|dentist|pharmacy|clinic/.test(k)),
    paths: Object.entries(MAP3D_POI).filter(([, d]) => !MAP3D_ICON_PATHS[d[0]] || !MAP3D_TONES[d[1]]).map(([k]) => k), sky: !!y.sky }; });
  ok(JSON.stringify(st.shown) === JSON.stringify(['テスト温泉']), '★★温泉は施設データから出す（医療の語・名前なし・ほかの種類は出さない）', st);
  ok(!st.mixed.length && !st.noMed.length && !st.hosp.length, '★★文字と記号は地面と別の源・どの文字の層にも医療の除外がある・病院の記号は持たない', st);
  ok(!st.paths.length && st.sky, '★どの種類にも絵柄と色がある・空を付ける', st);
  // latest が無くなったら TileJSON から今の URL を引く／通信の失敗は理由を出す
  modeOfm = 'nolatest';
  const fb = await page.evaluate(async () => { const r = await map3dOsmTile({ url: 'ofm://14/1/1' }, new AbortController()); return { n: r.data.byteLength, t: ofmTemplate }; });
  ok(fb.n === MVT.length && /20990101_pt/.test(fb.t), '★★固定の口が 404 なら TileJSON の URL に乗り換える', fb);
  // 2つの源が同じタイルを取りに行くのは1回だけ・渡したデータは別の写し
  const dup = await page.evaluate(async () => { const [a, b] = await Promise.all([1, 2].map(() => map3dOsmTile({ url: 'ofm://14/1/5' }))); return { n: [a.data.byteLength, b.data.byteLength], same: a.data === b.data }; });
  ok(count(/openfreemap.*\/14\/1\/5\.pbf/) === 1 && dup.n[0] === MVT.length && dup.n[1] === MVT.length && !dup.same, '★★同じタイルは1回だけ取り、写しを渡す', dup);
  // 端の1枚が取れないだけなら替えない（中心は出ている）
  modeOfm = 'off';
  const ng = await page.evaluate(async () => { try { await map3dOsmTile({ url: 'ofm://14/1/2' }); } catch (e) { }
    await new Promise(r => setTimeout(r, MAP3D_OSM_FAIL_MS + 300)); return { base: map3dState.base, msg: document.getElementById('map3d-msg').textContent }; });
  ok(ng.base === 'osm' && /一部を取得できません/.test(ng.msg), '★★中心が出ていれば下地は替えず、理由だけ出す', ng);
  // 前に OSM を選んでいて、繋がらない所で開く：標準地図に替え、理由は開き終わっても残る。選んだことは忘れない
  const reopenOff = () => page.evaluate(async () => {
    closeMap3d(); await openMap3d(); const first = map3dState.base;
    for (let k = 0; k < 150 && map3dState.base === 'osm'; k++) await new Promise(r => setTimeout(r, 100));
    const m = map3dState.map; if (!m.loaded()) await new Promise(r => { m.once('idle', r); setTimeout(r, 15000); });
    await new Promise(r => setTimeout(r, 300));
    return { first, base: map3dState.base, src: !!m.getSource('base') && !m.getSource('osm'), lit: document.querySelector('.map3d-base[data-base="std"]').classList.contains('active'),
      saved: JSON.parse(localStorage.getItem('sotoki.map3d')).osm, msg: document.getElementById('map3d-msg').textContent }; });
  const re = await reopenOff();
  ok(re.first === 'osm' && re.base === 'std' && re.src && re.lit, '★★繋がらないときは標準地図に替わる', re);
  ok(/標準地図に替えました/.test(re.msg) && re.saved === true, '★★替えた理由が残る・OSM を選んだことは忘れない', re);
  // 替わった後に「標準地図」を押したら、それを選んだことにする
  await page.click('.map3d-base[data-base="std"]');
  const pick = await page.evaluate(() => ({ saved: JSON.parse(localStorage.getItem('sotoki.map3d')).osm, msg: document.getElementById('map3d-msg').textContent }));
  ok(pick.saved === false && pick.msg === '', '★★替わった後に「標準地図」を押せば、次からも標準地図', pick);
  // 「OSM」を押し直せばまた試す
  // TileJSON の応答が来なくても、時間切れで失敗になる（待ったまま止まらない）
  const hang = await page.evaluate(async () => {
    const f0 = window.fetch, s0 = window.setTimeout, t0 = ofmTemplate; ofmJson = null; map3dOsmCache.clear();
    window.setTimeout = (fn, ms, ...a) => s0(fn, ms === MAP3D_OSM_TIMEOUT_MS ? 200 : ms, ...a);
    window.fetch = (u, o) => String(u) === OFM_BASE ? new Promise((_, no) => { if (o && o.signal) o.signal.addEventListener('abort', () => no(o.signal.reason)); }) : Promise.resolve(new Response('', { status: 404 }));
    const r = await Promise.race([map3dOsmTile({ url: 'ofm://14/1/9' }).then(() => 'ok', () => 'reject'), new Promise(r => s0(() => r('止まった'), 5000))]);
    window.fetch = f0; window.setTimeout = s0; ofmTemplate = t0; return { r, json: ofmJson }; });
  ok(hang.r === 'reject' && hang.json === null, '★★URL の引き直しの応答が来なくても、時間切れで失敗になる', hang);
  modeOfm = 'slow';
  await page.evaluate(() => { map3dOsmCache.clear(); ofmTemplate = 'https://tiles.openfreemap.org/planet/latest/{z}/{x}/{y}.pbf'; });
  await page.click('.map3d-base[data-base="osm"]');
  const slow = await page.evaluate(async () => {
    const m = map3dState.map, wait = ms => new Promise(r => setTimeout(r, ms));
    for (let k = 0; k < 100 && !map3dOsmCovers(m, map3dOsmBusy); k++) await wait(20);
    const busy = map3dOsmCovers(m, map3dOsmBusy);
    await map3dOsmTile({ url: 'ofm://14/1/7' }).catch(() => {});                    // 端の1枚が先に失敗
    await wait(MAP3D_OSM_FAIL_MS + 400); const mid = map3dState.base, had = map3dOsmCovers(m);
    for (let k = 0; k < 100 && !map3dOsmCovers(m); k++) await wait(100);
    await wait(MAP3D_OSM_FAIL_MS + 400); return { busy, mid, had, end: map3dState.base }; });
  ok(slow.busy && !slow.had && slow.mid === 'osm' && slow.end === 'osm', '★★中心が遅いだけなら、端が失敗しても標準地図に替えない', slow);
  // 前の回の失敗が、開き直した後に届いても数えない
  const late = await page.evaluate(async () => { const keep = map3dOsmGet, fire = {}; map3dOsmGet = () => new Promise((_, no) => { fire.no = no; });
    const t = map3dOsmTile({ url: 'ofm://14/1/8' }).catch(() => {}); map3dOsmGet = keep; const m = map3dState.map; map3dState.map = { fake: 1 }; fire.no(new Error('x')); await t; const n = map3dOsmTimer; map3dState.map = m; return n; });
  ok(late === null, '★★閉じる前の取得の失敗は、開き直した後に数えない', late);
  modeOfm = 'ok';
  await page.waitForFunction(() => map3dState.map.getLayer('o-poi') && map3dOsmCovers(map3dState.map), null, { timeout: 15000 }).catch(() => {});
  ok(await page.evaluate(() => map3dState.base === 'osm' && map3dOsmCovers(map3dState.map)), '★★「OSM」を押し直せばまた取りに行く');
  modeOfm = 'ok';
  await page.click('.map3d-base[data-base="std"]');
  await page.waitForFunction(() => { const m = map3dState.map; return m.getSource('base') && m.getLayer('peaks') && !m.getLayer('o-poi'); }, null, { timeout: 10000 }).catch(() => {});
  const back = await page.evaluate(() => { const m = map3dState.map; return { base: !!m.getSource('base'), osm: !!m.getSource('osm'), peaks: !!m.getLayer('peaks'), saved: JSON.parse(localStorage.getItem('sotoki.map3d')).osm, hidden: document.getElementById('map3d-credit-osm').hidden }; });
  ok(back.base && !back.osm && back.peaks && back.saved === false && back.hidden, '★★地理院へ戻しても山名が残り、OSM の地図の出典は消える', back);
} else {
  // ヘッドレスで WebGL が無いときは「作られる直前まで」を見る（実機確認に回す）
  console.log('  ⚠ ヘッドレスで 3D の地図を作れませんでした（' + opened.msg + '）。作る直前までを検査');
  ok(/WebGL|作れません/.test(opened.msg), '★作れないときは理由を出す（黙らない）', opened);
}
await page.click('#btn-map3d-close');
const closed = await page.evaluate(() => ({ open: isMap3dOpen(), map: map3dState.map, children: document.getElementById('map3d-stage').querySelectorAll('canvas').length }));
ok(!closed.open && closed.map === null && closed.children === 0, '★★閉じたら map.remove()（WebGL の文脈を返す）', closed);
// 読み込み中に閉じて押し直しても開く（電波が弱いと 1.6MB の読み込み中に起きやすい）
const reopen = await page.evaluate(async () => {
  map3dState.opening = true;
  closeMap3d(); openMap3d();
  const r = { open: isMap3dOpen(), msg: document.getElementById('map3d-msg').textContent };
  map3dState.opening = false; closeMap3d();
  return r;
});
ok(reopen.open && /読み込み中/.test(reopen.msg), '★読み込み中に閉じて押し直すと、画面が開いて待つ', reopen);
/* ============ 4. 追従とヘディングアップ（v4.195.0） ============ */
// 地形を同じ高さの平地にする。5A（1500m）と 10B（1000m）が混ざると、読み込みの順でカメラが地面に潜り、MapLibre が傾きと縮尺を変えてしまう
demFlat = true; await page.evaluate(() => map3dDemCache.clear());
await page.evaluate(() => {
  // 測位と方位センサーは作り物（watchPosition は何も返さない・enableHeading は許可されたことにする）
  navigator.geolocation.watchPosition = () => 1; navigator.geolocation.clearWatch = () => {};
  window.__enableCalls = 0;
  enableHeading = async () => { window.__enableCalls++; return true; };
});
await page.click('#btn-map3d');
await page.waitForFunction(() => !!map3dState.map, null, { timeout: 15000 }).catch(() => {});
const hasMap = await page.evaluate(() => !!map3dState.map);
if (hasMap) {
  // 方位センサーの許可を待つ間に閉じたら追従に入らない・二度押ししてもリスナーを重ねない
  const w = await page.evaluate(async () => {
    const orig = enableHeading; let n = 0, done; enableHeading = () => { n++; return new Promise(r => { done = r; }); };
    const a = toggleMap3dFollow(), b = toggleMap3dFollow(); closeMap3d(); done(true); await a; await b;
    enableHeading = orig; const r = { n, follow: map3dState.follow, asking: map3dState.asking }; stopTracking(); return r; });
  ok(w.n === 1 && !w.follow && !w.asking, '★★許可を待つ間の二度押し・閉じる操作で状態が狂わない', w);
  await page.click('#btn-map3d');
  await page.waitForFunction(() => !!map3dState.map, null, { timeout: 15000 }).catch(() => {});
  await page.click('#btn-map3d-follow');
  await page.waitForTimeout(200);
  const f0 = await page.evaluate(() => ({ follow: map3dState.follow, mode: locateMode, hu: mapHeadingUp, calls: window.__enableCalls,
    pressed: document.getElementById('btn-map3d-follow').getAttribute('aria-pressed') }));
  ok(f0.follow && f0.mode === 'follow' && f0.hu && f0.calls === 1 && f0.pressed === 'true', '★★追従を押すと 2D の追跡とヘディングアップを使う', f0);
  // 動いている：GPS の進む向き 90°
  await page.evaluate(() => onGeoUpdate({ coords: { latitude: 36.95, longitude: 139.25, accuracy: 5, heading: 90, speed: 5 } }));
  // ⚠ 時間で待たず、カメラの動き（easeTo 500ms）が止まるまで待つ。CI のソフトウェア描画は遅く、900ms では動きの途中を読んだ（#274）
  const settled = () => page.waitForFunction(() => { const m = map3dState.map; return m && !m.isMoving() && !map3dState.camTimer; }, null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(100); await settled();
  const f1 = await page.evaluate(() => { const m = map3dState.map, c = m.getCenter(); return { lat: c.lat, lng: c.lng, b: m.getBearing(), z: m.getZoom(), me: !!map3dState.me, dot: map3dState.meDot }; });
  ok(Math.abs(f1.lat - 36.95) < 1e-3 && Math.abs(f1.lng - 139.25) < 1e-3, '★★カメラが現在地を追う', f1);
  ok(Math.abs(f1.b - 90) < 0.5, '★★向きは進む向き（ヘディングアップ）', f1);
  ok(f1.z >= 14.99 - 0.01, '★入ったとき縮尺を z15 まで寄せる', f1);
  // 寄せている途中に次の寄せ（縮尺を持たない）が来ても、途中の縮尺で止めない（CI の遅い描画で z14.89 で止まった）
  const fz = await page.evaluate(async () => {
    const m = map3dState.map;
    map3dSetFollow(false); m.jumpTo({ zoom: 10 }); map3dSetFollow(true);           // 寄せ始め
    await new Promise(r => setTimeout(r, 120));
    map3dState.camAt = -Infinity; map3dSyncCamera(false);                          // 途中で次の寄せ
    for (let k = 0; k < 100 && (m.isMoving() || map3dState.camTimer); k++) await new Promise(r => setTimeout(r, 100));
    return { z: m.getZoom(), target: map3dState.zoomTarget };
  });
  ok(fz.z >= 14.98, '★★寄せの途中に次の寄せが来ても z15 まで届く', fz);
  ok(f1.me && f1.dot === false, '★自分の位置は矢尻', f1);
  // 方位の小さな揺れでは動かさない／1秒以内は間引く
  const f2 = await page.evaluate(() => { const before = map3dState.camAt; setHeading(91); return map3dState.camAt === before; });
  ok(f2, '★向きの小さな揺れ（3°未満）ではカメラを動かさない');
  // 自分の位置は傾けても潰れない大きさ（v4.202.0。地面に貼っていて高さ 7px ほどになっていた）
  const fm = await page.evaluate(() => { const b = map3dState.me.getElement().querySelector('svg').getBoundingClientRect(); return { w: b.width, h: b.height, pitch: map3dState.map.getPitch() }; });
  await page.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_follow.png') });
  ok(Math.abs(fm.pitch - 70) < 0.5 && fm.w >= 50 && fm.w <= 62 && fm.h >= 28 && fm.h < fm.w * 0.8, '★★自分の位置は小さめ（幅 56px）・地面に沿って寝るが、潰れない（高さ 28px 以上）', fm);
  // 矢印だけ回す（進む向き − 地図の向き）。動きは付けない
  const lift = await page.evaluate(() => { const el = map3dState.me.getElement(); map3dState.map.jumpTo({ bearing: 30 });
    const a = Math.round(+el.querySelector('svg').style.transform.match(/rotate\((-?[\d.]+)/)[1]); map3dState.map.jumpTo({ bearing: 90 });
    return { a, h: Math.round(headingDeg), outer: el.style.transform, anim: el.getAnimations({ subtree: true }).length }; });
  ok(lift.a === lift.h - 30 && /rotateZ\(0(deg)?\)|^(?!.*rotateZ)/.test(lift.outer) && lift.anim === 0, '★★印そのものは回さず、中の矢印だけ回す・動きは付けない', lift);
  // 自分の位置の近くの山名は薄くし、離れたもの・追跡を止めた後・下地を替えた後も正しい
  const flat = await page.evaluate(() => { const m = map3dState.map, h = p => { m.jumpTo({ pitch: p }); return map3dState.me.getElement().querySelector('svg').getBoundingClientRect().height; };
    const r = [h(0), h(80)]; m.jumpTo({ pitch: MAP3D_PITCH }); return r; });
  ok(flat[0] >= 54 && flat[1] >= 28, '★★真上からは丸・いちばん傾けても潰れない', flat);
  const fade = await page.evaluate(async () => {
    const m = map3dState.map, wait = ms => new Promise(r => setTimeout(r, ms));
    for (let k = 0; k < 100 && !m.getSource('peaks'); k++) await wait(100);
    const keep = m.getSource('peaks').serialize().data, sp = map3dState.follow;
    const put = async () => { const s = m.getSource('peaks'); const c = [myPos.lon, myPos.lat];
      const q = { lng: c[0], lat: c[1] + 0.0024 };   // z15・東向きの画面で左へ約 140px
      s.setData({ type: 'FeatureCollection', features: [c, [q.lng, q.lat]].map((p, i) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: { name: 'N' + i, ele: '', rank: i } })) });
      for (let k = 0; k < 40; k++) {   // 差し替えた点が置かれるまで待つ（置き直しは描画のたびなので、描かせながら）
        await new Promise(r => { m.once('idle', r); m.triggerRepaint(); setTimeout(r, 1000); });
        if (new Set(m.queryRenderedFeatures({ layers: ['peaks'] }).map(f => f.properties.name).filter(n => /^N\d/.test(n))).size === 2) return;
        await wait(100);
      } };
    const read = () => [0, 1].map(id => { const o = m.getFeatureState({ source: 'peaks', id }).o; return o === undefined ? 1 : o; });
    map3dState.follow = false; m.jumpTo({ pitch: 0, bearing: 90 }); await put(); map3dFadeNow(); const std = read();
    let n = 0; const orig = m.setFeatureState.bind(m); m.setFeatureState = (...a) => { n++; return orig(...a); }; map3dFadeNow(); map3dFadeNow(); m.setFeatureState = orig;
    setMap3dBase('osm'); for (let k = 0; k < 100 && !(m.getLayer('o-poi') && m.getSource('peaks')); k++) await wait(100);
    await put(); map3dFadeNow(); const osm = read();
    const me = map3dState.me; map3dState.me = null; map3dFadeNow(); const gone = read(); map3dState.me = me;
    setMap3dBase('std'); for (let k = 0; k < 100 && !(m.getSource('base') && m.getSource('peaks')); k++) await wait(100);
    m.getSource('peaks').setData(keep); m.jumpTo({ pitch: MAP3D_PITCH }); map3dState.follow = sp; map3dSyncCamera(true);
    return { std, osm, gone, n }; });
  ok(fade.std[0] === 0 && fade.std[1] === 1, '★★自分の位置に重なる山名を消し、離れた山名はそのまま', fade);
  ok(fade.osm[0] === 0 && fade.osm[1] === 1, '★★下地を替えた後も効く', fade);
  ok(fade.gone[0] === 1 && fade.gone[1] === 1, '★★自分の位置が消えたら元に戻す', fade);
  ok(fade.n === 0, '★★値が変わらなければ書かない（描き直しが回り続けない）', fade.n);
  await page.waitForTimeout(100); await settled();
  // 本物の操作（マウスの右ドラッグ＝回転）では追従が外れない。向きは保ち、現在地へ戻る
  const box = await page.locator('#map3d-stage').boundingBox();
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy); await page.mouse.down({ button: 'right' });
  await page.mouse.move(cx + 60, cy, { steps: 6 });
  const mid = await page.evaluate(async () => {   // 指を置いたまま測位が来ても、カメラを寄せない
    const at = map3dState.camAt; onGeoUpdate({ coords: { latitude: 36.951, longitude: 139.251, accuracy: 5, heading: 90, speed: 5 } });
    await new Promise(r => setTimeout(r, 1300)); return { held: map3dState.camAt === at, active: map3dGestureActive(map3dState.map) }; });
  ok(mid.held && mid.active, '★★操作の途中はカメラを寄せない', mid);
  await page.mouse.up({ button: 'right' });
  const f3 = await page.evaluate(() => ({ follow: map3dState.follow, mode: locateMode, hu: mapHeadingUp, mb: map3dState.manualBearing,
    btn: !document.getElementById('btn-map3d-heading').hidden, label: document.getElementById('btn-map3d-follow').textContent }));
  ok(f3.follow && f3.mode === 'follow' && f3.hu, '★★回しても追従は外れない', f3);
  ok(f3.mb !== null && f3.btn && /やめる/.test(f3.label), '★回した向きを覚え、「進行方向を上に」を出す', f3);
  // 左ドラッグ（地図をずらす）でも外れず、手を離してしばらくで現在地へ戻る
  await page.mouse.move(cx, cy); await page.mouse.down(); await page.mouse.move(cx + 80, cy + 60, { steps: 6 }); await page.mouse.up();
  const off = await page.evaluate(() => { const c = map3dState.map.getCenter(); return Math.hypot(c.lat - 36.951, c.lng - 139.251); });
  await page.waitForTimeout(3200); await settled();
  const f3b = await page.evaluate(() => { const m = map3dState.map, c = m.getCenter(); return { follow: map3dState.follow, d: Math.hypot(c.lat - 36.951, c.lng - 139.251), b: m.getBearing(), mb: map3dState.manualBearing }; });
  ok(off > 1e-3 && f3b.follow && f3b.d < 1e-4, '★★ずらしても、しばらくすると現在地へ戻る', [off, f3b]);
  ok(Math.abs(f3b.b - f3b.mb) < 0.5 && Math.abs(f3b.b - 90) > 10, '★★戻るとき、手で回した向きを保つ', f3b);
  await page.click('#btn-map3d-heading'); await page.waitForTimeout(100); await settled();
  const f3c = await page.evaluate(() => ({ b: map3dState.map.getBearing(), hidden: document.getElementById('btn-map3d-heading').hidden }));
  ok(Math.abs(f3c.b - 90) < 0.5 && f3c.hidden, '★★「進行方向を上に」で進行方向へ戻る', f3c);
  // 北・70° は追従を外さず、北に固定する
  await page.click('#btn-map3d-reset'); await page.waitForTimeout(3700); await settled();
  const f3d = await page.evaluate(() => { setHeading(180); return { follow: map3dState.follow, b: map3dState.map.getBearing(), p: map3dState.map.getPitch() }; });
  ok(f3d.follow && Math.abs(f3d.b) < 0.5 && Math.abs(f3d.p - 70) < 0.5, '★「北・70°」は追従を外さず北を上に保つ', f3d);
  // 追従中は赤いピンを出さない・空の下の方が透けても同じ色（v4.205.0）
  const pin = () => page.evaluate(() => ({ n: document.querySelectorAll('#map3d-stage .maplibregl-marker:not(.map3d-me)').length, pin: !!map3dState.pin }));
  const p1 = await pin();
  ok(p1.n === 0 && !p1.pin, '★★追従中は選択地点の赤いピンを出さない', p1);
  const bg = await page.evaluate(() => { const c = document.createElement('i'); c.style.color = MAP3D_SKY['sky-color']; return [getComputedStyle(document.getElementById('map3d-wrap')).backgroundColor, c.style.color]; });
  ok(bg[0] === bg[1], '★地図の入れ物の背景は空と同じ色', bg);
  // 山名を押すとその山へ移る：地点が替わり、追従が外れ、ピンが付く。何も無い所を押しても何も起きない
  await page.evaluate(() => { map3dSetFollow(false); map3dState.map.jumpTo({ center: [139.2, 36.915], zoom: 11, pitch: 0, bearing: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 } }); });
  await page.waitForFunction(() => map3dState.map.queryRenderedFeatures({ layers: ['peaks'] }).some(f => f.properties.name === '甲山'), null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => { map3dState.follow = true; map3dDrawPin(); state.locationName = '前の地点'; });
  const at = await page.evaluate(() => { const b = map3dState.map.getCanvas().getBoundingClientRect(), q = map3dState.map.project([139.2, 36.915]); return { x: b.left + q.x, y: b.top + q.y }; });
  await page.mouse.click(at.x - 110, at.y + 90);
  const miss = await page.evaluate(() => ({ name: state.locationName, follow: map3dState.follow }));
  ok(miss.name === '前の地点' && miss.follow, '★★山名の無い所を押しても何も起きない', miss);
  await page.waitForTimeout(500);   // 続けて押すと2度押し（拡大）になる
  await page.mouse.click(at.x + 4, at.y - 6);
  const hit = await page.evaluate(() => ({ name: state.locationName, lat: state.lat, lon: state.lon, ele: state.summitElev, follow: map3dState.follow, msg: document.getElementById('map3d-msg').textContent }));
  ok(hit.name === '甲山' && Math.abs(hit.lat - 36.915) < 1e-3 && Math.abs(hit.lon - 139.2) < 1e-3 && hit.ele === null, '★★山名を押すとその山を地点に選ぶ（標高は判定に渡さない）', hit);
  ok(!hit.follow && /甲山 2000m/.test(hit.msg), '★★追従を外す・選んだ山を出す', hit);
  await page.waitForTimeout(100); await settled();
  const p2 = await pin(), jumped = await page.evaluate(() => { const m = map3dState.map, c = m.getCenter(); return { d: Math.hypot(c.lat - 36.915, c.lng - 139.2), z: m.getZoom() }; });
  ok(jumped.d < 1e-3 && jumped.z >= 12.99 && p2.n === 1, '★★地図がその山へ寄り、赤いピンが付く', [jumped, p2]);
  await page.waitForTimeout(4200);
  ok(await page.evaluate(() => document.getElementById('map3d-msg').textContent === ''), '★選んだ山の表示はしばらくで消える');
  await page.evaluate(() => { onGeoUpdate({ coords: { latitude: 36.951, longitude: 139.251, accuracy: 5, heading: 90, speed: 5 } }); });
  await page.click('#btn-map3d-follow'); await page.waitForTimeout(100); await settled();
  ok(await page.evaluate(() => map3dState.follow && locateMode === 'follow'), '★★移った後も「現在地を追従」で戻れる');
  // 地点を選ぶと方位センサーは外れる（releaseFollow）ので、戻るときに付け直すのは正しい。下の検査のために数え直す
  ok(await page.evaluate(() => { const n = window.__enableCalls; window.__enableCalls = 1; return n === 2; }), '★付け直しは1回だけ');
  // 専用のボタンで外す。押し直しても方位センサーのリスナーを重ねない
  await page.click('#btn-map3d-follow');
  const f3e = await page.evaluate(() => ({ follow: map3dState.follow, mode: locateMode }));
  ok(!f3e.follow && f3e.mode === 'follow', '★★追従は専用のボタンで外す（2D の追跡は残す）', f3e);
  await page.click('#btn-map3d-follow');
  const f4 = await page.evaluate(() => ({ follow: map3dState.follow, calls: window.__enableCalls }));
  ok(f4.follow && f4.calls === 1, '★★ヘディングアップ中に押し直しても enableHeading を呼ばない（リスナーを重ねない）', f4);
  // 閉じて開き直す：2D が追跡中なら最初から追従
  await page.evaluate(() => closeMap3d());
  const f5 = await page.evaluate(() => ({ follow: map3dState.follow, me: map3dState.me, mode: locateMode }));
  ok(!f5.follow && f5.me === null && f5.mode === 'follow', '★閉じたら 3D の追従とマーカーだけ外す', f5);
  await page.click('#btn-map3d');
  await page.waitForFunction(() => !!map3dState.map, null, { timeout: 15000 }).catch(() => {});
  ok(await page.evaluate(() => map3dState.follow), '★★2D で追跡中なら、開いた時点で追従');
  // 下地・強調を変えても追従ボタンの点灯が消えない（.map3d-base を共有しているため）
  const f6 = await page.evaluate(() => { setMap3dBase('pale'); setMap3dExag(1.5); setMap3dBase('std');
    return document.getElementById('btn-map3d-follow').classList.contains('active'); });
  ok(f6, '★下地・強調を変えても追従ボタンは点いたまま');
  // 1秒以内の測位は捨てずに後追いで寄せる
  const f7 = await page.evaluate(async () => {
    onGeoUpdate({ coords: { latitude: 36.95, longitude: 139.25, accuracy: 5, heading: 90, speed: 5 } });
    await new Promise(r => setTimeout(r, 1300));
    onGeoUpdate({ coords: { latitude: 36.96, longitude: 139.26, accuracy: 5, heading: 90, speed: 5 } });
    onGeoUpdate({ coords: { latitude: 36.97, longitude: 139.27, accuracy: 5, heading: 90, speed: 5 } });   // 間引かれる
    await new Promise(r => setTimeout(r, 1800));
    // 動きが止まるまで待つ（上と同じ理由）
    for (let k = 0; k < 100 && (map3dState.map.isMoving() || map3dState.camTimer); k++) await new Promise(r => setTimeout(r, 100));
    const c = map3dState.map.getCenter(); return { lat: c.lat, lng: c.lng };
  });
  ok(Math.abs(f7.lat - 36.97) < 1e-3 && Math.abs(f7.lng - 139.27) < 1e-3, '★間引いた測位も後追いで寄せる（捨てない）', f7);
  // 2D の追跡が止まったら 3D の追従とマーカーも外す（GPS の失敗など）
  const f8 = await page.evaluate(() => { stopTracking(); return { follow: map3dState.follow, me: map3dState.me,
    lit: document.getElementById('btn-map3d-follow').classList.contains('active') }; });
  ok(!f8.follow && f8.me === null && !f8.lit, '★★2D の追跡が止まったら 3D の追従も外す', f8);
  await page.evaluate(() => { closeMap3d(); });
  // 閉じている間の測位・方位は何もしない（落ちない）
  await page.evaluate(() => { map3dOnGeo(); map3dOnHeading(); map3dSyncCamera(true); });
}
// もう一度開ける
await page.click('#btn-map3d');
await page.waitForTimeout(800);
const again = await page.evaluate(() => isMap3dOpen());
ok(again, '★閉じたあともう一度開ける');
await page.evaluate(() => closeMap3d());

/* ============ 4.9 縦向き：地図は上下いっぱい、操作は浮かせる（v4.218.0） ============ */
{
  const ctxP = await browser.newContext({ viewport: { width: 393, height: 800 }, screen: { width: 393, height: 852 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  const pp = await ctxP.newPage(); pp.on('pageerror', e => errors.push('縦向き: ' + e.message));
  await pp.route('**/*', routeAll);
  await pp.addInitScript(() => { Object.defineProperty(navigator, 'standalone', { value: true }); localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.9, lon: 139.2, name: 'テスト' })); });
  await pp.goto('https://sotoki.test/'); await pp.waitForTimeout(900);
  await pp.addStyleTag({ content: ':root { --sa-top: 59px !important; --sa-bottom: 34px !important; }' });
  await pp.evaluate(() => { openMap(); openMap3d(); });
  await pp.waitForFunction(() => !!map3dState.map, null, { timeout: 15000 }).catch(() => {});
  await pp.evaluate(() => { ['roads', 'ciMapTochigi', 'csmapTochigi', 'csLike', 'relief', 'slope'].forEach(toggleMap3dOv); setMap3dBase('osm'); }); await pp.waitForTimeout(1500);   // 出典がいちばん長い
  const M = await pp.evaluate(() => {
    const sels = ['#btn-map3d-close', '.map3d-base[data-base=std]', '.map3d-base[data-base=osm]', '.map3d-base[data-base=esri]', '#btn-map3d-ov', '#btn-pano', '#btn-map3d-follow', '#map3d-exag', '#btn-map3d-peaks', '#btn-map3d-reset', '.maplibregl-ctrl-zoom-in', '.maplibregl-ctrl-compass', '#map3d-credit-osm a'];
    const hit = sels.filter(q => { const e = document.querySelector(q), b = e.getBoundingClientRect(), t = document.elementFromPoint(b.left + Math.min(b.width / 2, 12), b.top + b.height / 2); return !(t && (t === e || e.contains(t)) && b.top >= 59 && b.bottom <= innerHeight - 30); });
    const c = document.querySelector('#map3d-stage canvas').getBoundingClientRect(), mid = document.elementFromPoint(innerWidth / 2, innerHeight * 0.35), foot = document.getElementById('map3d-foot').getBoundingClientRect(), row = document.getElementById('map3d-exag-row').getBoundingClientRect(), pano = document.getElementById('btn-pano').getBoundingClientRect();
    return { hit, c: [c.top, c.bottom, c.left, c.right], vh: innerHeight, mid: mid && mid.tagName, foot: [foot.top, foot.bottom], row: [row.top, row.bottom], pano: pano.bottom };
  });
  await pp.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_portrait.png') });
  ok(M.c[0] <= 0.5 && Math.abs(M.c[1] - 852) < 1 && M.c[2] <= 0.5 && M.c[3] >= 392.5, '★★縦向きの 3D の地図は、上は時計の裏から下は端末の下端まで（画面の高さが短く扱われたぶんも）', M);
  ok(M.hit.length === 0 && M.mid === 'CANVAS', '★★浮かせた操作と出典のリンクは全部押せて、地図の真ん中は指で動かせる', M);
  ok(M.pano <= M.row[0] && M.row[1] <= M.foot[0] + 0.5, '★下の操作・強調・出典が重ならない', M);
  await pp.evaluate(() => closeMap3d()); ok(await pp.evaluate(() => !document.documentElement.classList.contains('map3d-on')), '★閉じたら背景の色を戻す');
  await ctxP.close();
  // PC・タブレットは上下の帯のまま（題名が見え、柱の両側を塗らない）
  const pc = await browser.newPage({ viewport: { width: 1280, height: 800 } }); await pc.route('**/*', routeAll); await pc.goto('https://sotoki.test/'); await pc.waitForTimeout(600);
  const D = await pc.evaluate(() => { const bg = () => getComputedStyle(document.documentElement).backgroundColor, a = bg(); openMap(); openMap3d(); const w = document.getElementById('map3d-wrap').getBoundingClientRect(); return { same: a === bg(), h2: document.querySelector('#map3d-header h2').offsetHeight, top: w.top, bottom: w.bottom }; });
  ok(D.same && D.h2 > 0 && D.top > 60 && D.bottom < 740, '★★PC の 3D は変えない', D);
  await pc.close();
}

/* ============ 4.95 重ねる図と衛星画像（v4.222.0・ADR-0027） ============ */
{
  const po = await browser.newPage({ viewport: { width: 390, height: 800 } }); po.on('pageerror', e => errors.push('重ねる: ' + e.message)); await po.route('**/*', routeAll);
  await po.addInitScript(() => { if (!localStorage.getItem('sotoki_last')) localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.9, lon: 139.7, name: 'テスト' })); });
  // ⚠ 2D の地図ができる前に 3D を開くと、縮尺が 9 か 11 かが読み込みの早い者勝ちになり、CS立体図風（z12 から。3D では 11）が出たり出なかったりした。地図を待って縮尺を決めてから開く
  const open = async () => { await po.goto('https://sotoki.test/'); await po.waitForTimeout(800); await po.evaluate(() => { openMap(); }); await po.waitForFunction(() => !!leafletMap, null, { timeout: 30000 }); await po.evaluate(() => { leafletMap.setView([36.9, 139.7], 12, { animate: false }); openMap3d(); }); await po.waitForFunction(() => map3dState.map && map3dState.map.getLayer('peaks'), null, { timeout: 30000 }); };
  // ⚠ 決め打ちの秒数で待たない。遅い CI で間に合わず2回落ちた。起きるまで待ち、起きなければ下の判定で落とす
  const until = async f => { for (let t = Date.now(); !f() && Date.now() - t < 30000;) await po.waitForTimeout(50); };
  const ids = () => po.evaluate(() => map3dState.map.getStyle().layers.map(l => l.id)), foot = () => po.evaluate(() => document.getElementById('map3d-foot').innerText);
  reqs.length = 0; await open(); await po.waitForTimeout(800);
  ok(!reqs.some(u => /slopemap|relief|csmap|openfreemap|arcgisonline/.test(u)), '★★重ねるまで、重ねる図と外の配信元は取りに行かない');
  await po.click('#btn-map3d-ov');
  const P = await po.evaluate(() => [...document.querySelectorAll('#map3d-panel button')].map(b => ({ id: b.dataset.ov, h: b.getBoundingClientRect().height, on: b.getAttribute('aria-pressed') })));
  ok(P.map(b => b.id).join() === 'roads,ciMapTochigi,csmapTochigi,csLike,relief,slope' && P.every(b => b.h >= 43.99 && b.on === 'false'), '★★「重ねる」で一覧が出て、最初は全部切れている', P);
  for (const id of ['csLike', 'slope', 'roads']) await po.click(`#map3d-panel [data-ov=${id}]`);
  await po.waitForFunction(() => map3dState.map.getLayer('o-onsen'), null, { timeout: 30000 }).catch(() => {});
  let l = await ids(), at = n => l.indexOf(n);
  ok(at('base') < at('ov-slope') && at('ov-slope') < at('ov-csLike') && at('ov-csLike') < at('o-path') && at('o-place') < at('peaks') && at('o-onsen') > 0, '★★下から 下地・傾斜・CS・道・地名・山名 の順に重なる（押した順によらない）', l);
  ok(!l.some(n => /^o-(bg|wood|water|town|building|grass)$/.test(n)), '★★道と地名を重ねても、塗りで写真を隠さない', l);
  ok(/重ねる 3/.test(await po.textContent('#btn-map3d-ov')) && /OpenFreeMap/.test(await foot()) && /傾斜量図/.test(await foot()) && /標高タイル）を加工して作成/.test(await foot()), '★★重ねた図の出典が出る', await foot());
  // CS立体図風は標高9枚を集めてから計算するので、遅い CI では決め打ちの秒数で間に合わない → 出るまで待つ
  await po.waitForFunction(() => csStats.worker + csStats.main > 0, null, { timeout: 30000 }).catch(() => {});
  ok(reqs.some(u => /slopemap/.test(u)) && await po.evaluate(() => csStats.worker + csStats.main > 0), '★★図のタイルを取り、CS立体図風は端末で計算する', await po.evaluate(() => csStats));
  await po.evaluate(() => { const r = document.querySelector('#map3d-panel [data-ov=csLike] + input'); r.value = 30; r.dispatchEvent(new Event('input')); r.dispatchEvent(new Event('change')); });
  ok(await po.evaluate(() => map3dState.map.getPaintProperty('ov-csLike', 'raster-opacity') === 0.3 && JSON.parse(localStorage.getItem('sotoki.map3d')).ov.csLike.op === 0.3), '★スライダーで濃さが変わり、覚える');
  // 下地を替えても残る（画像どうし・画像 ⇄ ベクトル）
  await po.evaluate(() => setMap3dBase('esri')); await until(() => reqs.some(u => /World_Imagery/.test(u))); l = await ids();
  ok(reqs.some(u => /World_Imagery\/MapServer\/tile\/\d+\/\d+\/\d+$/.test(u)) && at('ov-csLike') > 0 && at('o-path') > 0 && /衛星画像 Esri, Maxar/.test(await foot()) && !/標高タイル・/.test(await foot()), '★★衛星画像に替えても重ねた図は残り、出典が Esri になる', await foot());
  await po.evaluate(() => setMap3dBase('osm')); await po.waitForFunction(() => map3dState.map.getLayer('ov-csLike') && map3dState.map.getLayer('o-bg') && map3dState.map.getLayer('peaks'), null, { timeout: 30000 }).catch(() => {}); l = await ids();
  ok(at('o-water') < at('ov-slope') && at('ov-csLike') < at('o-river') && l.filter(n => n === 'o-path').length === 1, '★★下地が OSM のときは、塗りの上・道の下に入り、道は二重にならない', l);
  await po.evaluate(() => setMap3dBase('photo')); await po.waitForFunction(() => map3dState.map.getLayer('base') && map3dState.map.getLayer('ov-csLike') && map3dState.map.getLayer('o-path'), null, { timeout: 30000 }).catch(() => {}); l = await ids();
  ok(at('base') === 0 && at('ov-csLike') > 0 && at('o-path') > at('ov-csLike') && !l.includes('o-bg'), '★★OSM から写真に戻しても、重ねた図と道が残る', l);
  await po.click('#map3d-panel [data-ov=roads]'); l = await ids();
  ok(!l.some(n => n.startsWith('o-')) && await po.evaluate(() => !map3dState.map.getSource('osm') && document.getElementById('map3d-credit-osm').hidden), '★★道と地名を切ると、線・文字・出典が消える', l);
  // 配信の無い所は透明（知らせない）・通信の失敗は知らせる
  const T = await po.evaluate(async () => { const t = await map3dOvTile({ url: 'mapov://csmapTochigi/12/3640/1596' }); return [t.data.width, document.getElementById('map3d-msg').textContent, await map3dOvTile({ url: 'mapov://std/12/1/1' }).then(() => '通った', () => '断った')]; });
  ok(T[0] === 1 && T[1] === '' && T[2] === '断った', '★★配信の無い所（403）は透明で、失敗と言わない', T);
  modeSlope = 'off'; ok(/重ねた図の一部/.test(await po.evaluate(async () => { await map3dOvTile({ url: 'mapov://slope/12/3/3' }).catch(() => {}); return document.getElementById('map3d-msg').textContent; })), '★★通信に失敗したら知らせる'); modeSlope = 'ok';
  const C = await po.evaluate(async () => { const f0 = window.fetch, out = []; map3dState.ov.ciMapTochigi = { on: true, op: 1 };
    for (const [st, x] of [[504, 14552], [404, 14560]]) { ciBlobCache.clear(); map3dState.ovFail = false; map3dMsg(''); window.fetch = u => Promise.resolve(new Response('', { status: st })); out.push([await map3dOvTile({ url: `mapov://ciMapTochigi/14/${x}/6384` }).then(() => '透明', () => '失敗'), !!document.getElementById('map3d-msg').textContent]); }
    window.fetch = f0; map3dState.ov.ciMapTochigi.on = false; return out; });
  ok(JSON.stringify(C) === '[["失敗",true],["透明",false]]', '★★CIマップも、通信の失敗と配信なしを分ける', C);
  const N = await po.evaluate(() => { map3dState.osmFail = true; map3dState.ovFail = false; map3dMsg('標準地図に替えました'); map3dOvFailed(); const a = document.getElementById('map3d-msg').textContent; map3dState.osmFail = false; map3dOvFailed(); const b = map3dState.ovFail; setMap3dBase('pale'); return [a, b, map3dState.ovFail]; });
  ok(N[0] === '標準地図に替えました' && N[1] && !N[2], '★★標準地図に替えた理由を上書きしない。下地を替えたら、次の失敗をまた知らせる', N);
  const Q = await po.evaluate(async () => { const w = []; const tap = () => { for (const id of ['relief', 'relief', 'slope', 'slope']) try { toggleMap3dOv(id); } catch (e) { w.push(e.message); } };
    setMap3dBase('osm'); tap(); await Promise.resolve(); tap(); await new Promise(r => requestAnimationFrame(r)); tap(); setMap3dBase('photo'); tap(); toggleMap3dOv('relief'); toggleMap3dOv('relief'); return w; });
  await po.waitForFunction(() => map3dState.map.getLayer('base') && map3dState.map.getLayer('ov-slope') && map3dState.map.getLayer('peaks'), null, { timeout: 30000 }).catch(() => {}); l = await ids();
  ok(Q.length === 0 && at('ov-slope') > at('base') && !l.includes('ov-relief') && l.filter(n => n === 'ov-csLike').length === 1, '★★下地を作り直している間に押しても、落ちずに最後の選択どおりになる', [Q, l]);
  await open(); await po.waitForFunction(() => map3dState.map.getLayer('ov-csLike') && map3dState.map.getLayer('ov-slope'), null, { timeout: 30000 }).catch(() => {}); l = await ids(); ok(at('ov-csLike') > 0 && at('ov-slope') > 0 && !l.includes('o-path') && await po.evaluate(() => document.getElementById('map3d-panel').hidden), '★★次に開いたときも、重ねた図を覚えている', l);
  ok(JSON.stringify(await po.evaluate(() => map3dOvClean({ csLike: { on: 1, op: 9 }, x: { on: true }, slope: null }))) === '{"csLike":{"on":true,"op":0.6},"slope":{"on":false,"op":0.5}}', '★壊れた控えは既定に直す');
  await po.close();
}

/* ============ 5. スマホの横向き（v4.196.0） ============
   ⚠ 480px の柱に入れると左右に 2D の地図が枠のように残り、上下の帯で地図が 4 割ほどの高さになった（実機）。
   全幅にし、操作は右の細い列へ。地図は画面の高さいっぱい */
{
  const ctxL = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  const pl = await ctxL.newPage();
  pl.on('pageerror', e => errors.push('横向き: ' + e.message));
  await pl.route('**/*', routeAll);
  await pl.addInitScript(() => { localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.9, lon: 139.2, name: 'テスト' })); });
  await pl.goto('https://sotoki.test/');
  await pl.waitForTimeout(900);
  await pl.evaluate(() => { openMap(); openMap3d(); });
  await pl.waitForFunction(() => !!map3dState.map, null, { timeout: 15000 }).catch(() => {});
  await pl.waitForTimeout(500);
  const L = await pl.evaluate(() => {
    const r = id => { const b = document.getElementById(id).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; };
    const ov = r('map3d-overlay'), wrap = r('map3d-wrap'), cv = map3dState.map ? map3dState.map.getCanvas().clientHeight : 0;
    const inView = ['btn-map3d-close', 'btn-map3d-follow', 'btn-map3d-peaks', 'btn-map3d-reset', 'map3d-exag', 'map3d-foot'].every(id => { const b = r(id); return b.w > 0 && b.l >= ov.l - 1 && b.r <= ov.r + 1 && b.t >= -1 && b.b <= innerHeight + 1; });
    const bases = [...document.querySelectorAll('.map3d-base[data-base]')].map(b => b.getBoundingClientRect()).every(b => b.width > 0 && b.bottom <= innerHeight + 1);
    return { vw: innerWidth, vh: innerHeight, ov, wrap, cv, inView, bases };
  });
  await pl.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_landscape.png') });
  ok(L.ov.l <= 0.5 && L.ov.r >= L.vw - 0.5, '★★横向きの 3D は全幅（左右に 2D の枠を残さない）', L);
  ok(L.wrap.t <= 0.5 && L.wrap.b >= L.vh - 0.5 && L.cv >= L.vh - 1, '★★横向きの 3D の地図は画面の高さいっぱい（上下の帯を置かない）', L);
  ok(L.wrap.w >= L.vw * 0.7, '★横向きの 3D の地図は幅の 7 割以上', L);
  ok(L.inView && L.bases, '★横向きでも ✕・下地・強調・追従・北70°・出典が画面の中にある', L);
  /* 👁（v4.230.0）：地図と 👁 と出典だけ。もう一度押すと戻る。閉じたら覚えない */
  const bareOf = p => p.evaluate(() => {
    const seen = q => { const e = document.querySelector(q); if (!e) return false; const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
    const box = q => { const b = document.querySelector(q).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); };
    const eye = document.querySelector('#btn-map3d-bare'), e = eye.getBoundingClientRect(), hit = document.elementFromPoint(e.left + 24, e.top + 24);
    return { left: ['#btn-map3d-close', '#map3d-bases', '#map3d-exag-row', '#btn-map3d-ov', '#btn-pano', '#btn-map3d-follow', '#btn-map3d-heading', '#map3d-panel', '#map3d-hint', '.maplibregl-ctrl-zoom-in'].filter(seen),
      cv: box('#map3d-stage canvas'), foot: box('#map3d-foot'), eye: box('#btn-map3d-bare'), hit: eye.contains(hit), text: document.getElementById('map3d-foot').innerText, vw: innerWidth, vh: innerHeight, pressed: eye.getAttribute('aria-pressed') };
  });
  await pl.evaluate(() => toggleMap3dPanel(true));
  await pl.evaluate(() => toggleMap3dPanel(false));
  const before = await bareOf(pl);
  // 地図の canvas は、かぶせ画面の大きさが変わった後に MapLibre が合わせ直す。遅い機械では 0.6 秒で間に合わなかった（main と PR #318 の CI）ので、枠と同じ幅になるまで待つ。広がらなければ下の検査で落ちる
  const fit = () => pl.waitForFunction(() => { const c = document.querySelector('#map3d-stage canvas'), s = document.getElementById('map3d-stage'); return c && Math.abs(c.getBoundingClientRect().width - s.getBoundingClientRect().width) < 1 && Math.abs(c.getBoundingClientRect().height - s.getBoundingClientRect().height) < 1; }, null, { timeout: 15000 }).catch(() => {});
  await pl.tap('#btn-map3d-bare'); await pl.waitForTimeout(600); await fit();
  const bare = await bareOf(pl);
  await pl.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_bare.png') });
  ok(before.hit && before.left.length >= 7, '横向きで 👁 が押せる', before);
  ok(bare.left.length === 0 && bare.hit && bare.pressed === 'true', '★★★👁 で操作が全部消え、👁 は残る', bare);
  ok(bare.cv[0] <= 0 && bare.cv[1] <= 0 && bare.cv[2] >= bare.vw && bare.cv[3] >= bare.vh, '★★★隠すと地図が画面いっぱいに広がる', bare);
  ok(/地理院タイル/.test(bare.text) && bare.foot[3] <= bare.vh + 1 && bare.foot[1] >= bare.vh - 60 && bare.foot[2] <= bare.eye[0], '★★★出典は消さず、地図の下端に小さく出す（👁 と重ならない）', bare);
  await pl.tap('#btn-map3d-bare'); await pl.waitForTimeout(400); await fit();
  const again = await bareOf(pl);
  ok(again.left.join() === before.left.join() && again.cv.join() === before.cv.join(), '★★もう一度押すと元どおり', { before, again });
  // 縦向き・出典がいちばん長いとき
  await pl.setViewportSize({ width: 393, height: 800 }); await pl.waitForTimeout(400);
  await pl.evaluate(() => { ['roads', 'ciMapTochigi', 'csmapTochigi', 'csLike', 'relief', 'slope'].forEach(id => { if (!map3dOvOn(id)) toggleMap3dOv(id); }); });
  await pl.tap('#btn-map3d-bare'); await pl.waitForTimeout(500); await fit();
  const tall = await bareOf(pl);
  await pl.screenshot({ path: path.join(ROOT, 'tests/smoke_map3d_bare_p.png') });
  ok(tall.left.length === 0 && tall.hit && tall.cv[2] >= 393 && tall.cv[3] >= 800 && tall.foot[3] <= 801 && (tall.foot[2] <= tall.eye[0] || tall.foot[1] >= tall.eye[3]), '★★縦向きでも同じ（出典が長くても 👁 と重ならない）', tall);
  const re = await pl.evaluate(() => { closeMap3d(); return [document.getElementById('map3d-overlay').classList.contains('bare'), document.getElementById('btn-map3d-bare').getAttribute('aria-pressed')]; });
  ok(re.join() === 'false,false', '★閉じたら隠した状態を覚えない', re);
  await ctxL.close();
}

/* ---- 拡大しても遠くまで描く（v4.210.0・ADR-0025）。MapLibre を上げて落ちたら MAP3D_FAR_PATCH を新しい版に合わせる ---- */
{
  mode5a = mode10b = 'ok';
  const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push(e.message));
  await p2.route('**/*', routeAll); await p2.goto('https://sotoki.test/');
  const n0 = reqs.length;
  await p2.evaluate(async () => { state.lat = 36.9; state.lon = 139.2; openMap(); await new Promise(r => setTimeout(r, 300)); leafletMap.setView([36.9, 139.2], 16, { animate: false }); await openMap3d(); map3dState.map.jumpTo({ pitch: 78, bearing: 0 }); });
  // 南の端が 50km（0.45°）より北にある標高タイル
  const far = () => reqs.slice(n0).some(u => { const m = u.match(/dem_png\/(\d+)\/\d+\/(\d+)\.png/); if (!m) return false;
    return Math.atan(Math.sinh(Math.PI * (1 - 2 * (+m[2] + 1) / 2 ** +m[1]))) * 180 / Math.PI > 37.35; });
  for (let i = 0; i < 40 && !far(); i++) await p2.waitForTimeout(250);
  ok(await p2.evaluate(() => map3dState.far === true), '★★部品の差し替えが2か所とも当たっている');
  ok(far(), '★★z15 まで拡大しても、50km より先の地形を取りに行く');
  await p2.close();
}

/* ---- 読み込んだルート（GPX）と軌跡を 3D にも描く（v4.224.0）。2D だけに出て 3D で消えていた ---- */
{
  mode5a = mode10b = 'ok';
  const p3 = await ctx.newPage(); p3.on('pageerror', e => errors.push(e.message));
  p3.on('console', m => { if (/map3d gpx/.test(m.text())) errors.push(m.text()); });
  await p3.route('**/*', routeAll); await p3.goto('https://sotoki.test/');
  await p3.evaluate(async () => {
    state.lat = 36.9; state.lon = 139.2; openMap();
    while (!leafletMap || !gpxState.routes) await new Promise(r => setTimeout(r, 50));
    leafletMap.setView([36.9, 139.2], 14, { animate: false });
    const mk = (id, dx, show) => ({ id, at: 1, name: id, lat: Float64Array.from([36.895, 36.898, 36.902, 36.905]), lon: Float64Array.from([139.2 + dx, 139.2 + dx, 139.201 + dx, 139.201 + dx]), ele: new Float32Array(4).fill(NaN), seg: [0, 2], wpts: [{ lat: 36.898, lon: 139.2 + dx, name: '分岐' }], rev: false, show, color: '#6a1b9a' });
    gpxState.routes = [mk('a', 0, true), mk('b', 0.004, false)];
    drawGpxRoutes(); await openMap3d();
  });
  const wait = f => p3.waitForFunction(f, null, { timeout: 20000 }).then(() => true, () => false);
  const drawn = () => { const m = map3dState.map; return !!m && !!m.getLayer('gpx-line') && m.queryRenderedFeatures({ layers: ['gpx-line'] }).length > 0; };
  const G = () => p3.evaluate(() => { const f = map3dRouteGeojson().features, n = k => f.filter(x => x.properties.k === k); return { route: n('route').length, end: n('end').map(x => x.properties.t), wpt: n('wpt').length, first: (n('route')[0] || { geometry: { coordinates: [] } }).geometry.coordinates[0], colors: n('route').map(x => x.properties.c), rec: n('rec').length, gap: n('gap').length, lead: n('lead').length }; });
  ok(await wait(drawn), '★★読み込んだルートの線が 3D の画面に描かれる');
  const g0 = await G();
  ok(g0.route === 2 && g0.end.join() === '出発,到着' && g0.wpt === 1, '★★表示しているルートだけ・区切りはつながない・出発と到着と地点が入る', g0);
  const order = () => p3.evaluate(() => { const l = map3dState.map.getStyle().layers, i = l.findIndex(x => x.id === 'gpx-line'); return { sym: l.slice(0, i).filter(x => x.type === 'symbol').length, over: l.slice(i + 1).filter(x => x.type !== 'symbol' && !x.id.startsWith('gpx-')).map(x => x.id) }; });
  const same = o => o.sym === 0 && o.over.length === 0;
  ok(same(await order()), '★ルートの線は地図の絵より上・文字より下', await order());
  await p3.evaluate(() => setMap3dBase('osm'));
  ok(await wait(drawn), '★★下地を替えてもルートが残る');
  await p3.evaluate(() => { setMap3dBase('photo'); map3dState.ov.roads = { on: true, op: 1 }; map3dSyncOverlays(); });
  ok(await wait(() => { const m = map3dState.map; return !!m.getLayer('o-path') && !!m.getLayer('gpx-line'); }) && same(await order()), '★★道を重ねても、ルートはその上にある', await order());
  await p3.evaluate(() => { gpxState.routes[0].rev = true; drawGpxRoutes(); });
  const g1 = await G();
  ok(Math.abs(g1.first[1] - 36.898) < 1e-9 && g1.end.join() === '出発,到着', '★逆向きにすると線の向き（矢印）も逆になる', g1);
  // 案内中：通った所は灰色・この先だけ色。外れていれば点線
  const g2 = await p3.evaluate(() => {
    const r0 = gpxState.routes[0]; r0.rev = false; gpxLineCache.clear();
    const l = gpxLineOf(r0), keep = { ...gpxNav };
    Object.assign(gpxNav, { on: true, id: 'a', route: r0, tr: { line: l, s: l.L / 2, near: { lat: 36.9, lon: 139.2 } }, off: { off: true }, last: { lat: 36.9, lon: 139.21 } });
    const f = map3dRouteGeojson().features; Object.assign(gpxNav, keep);
    return { colors: f.filter(x => x.properties.k === 'route').map(x => x.properties.c), lead: f.filter(x => x.properties.k === 'lead').length, arrows: f.filter(x => x.properties.arrow).length };
  });
  ok(g2.colors.join() === '#8a8a8a,#8a8a8a,#6a1b9a' && g2.lead === 1 && g2.arrows === 1, '★案内中は通った所が灰色・この先だけ色・外れていれば点線', g2);
  await p3.evaluate(() => { recState.pts = [0, 1, 2, 3].map(i => ({ lat: 36.9 + i * 0.001, lon: 139.198, seg: i < 2 ? 0 : 1 })); drawRecCur(true); });
  const g3 = await G();
  ok(g3.rec === 2 && g3.gap === 1, '★記録した軌跡も描き、途切れは点線にする（つないで歩いたことにしない）', g3);
  await p3.evaluate(() => { recState.pts = []; gpxState.routes.forEach(r => { r.show = false; }); drawGpxRoutes(); });
  ok(await wait(() => map3dState.map.queryRenderedFeatures({ layers: ['gpx-line'] }).length === 0), '★★表示を切ると 3D からも消える');
  await p3.close();
}

ok(errors.length === 0, 'ページのエラーが無い', errors);
await browser.close();

if (fails.length) {
  console.log('✗ smoke_map3d');
  fails.forEach(f => console.log('  ✗ ' + f));
  process.exit(1);
}
console.log('✓ smoke_map3d（3Dで見る：遅延読み込み・源の選び方・地理院の3つと OSM のベクトル地図・山名・追従・開閉）');
