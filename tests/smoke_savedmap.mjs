/* 保存済みの地図を色で出すレイヤー（#307 第3段）。
 * 塗るのは「圏外で標準地図が z12〜16 まで出る」升だけ。緑は CS立体図風も描ける升（csRenderTile の z15 と同じ条件）。
 * ⚠ 箱はページの Cache Storage を本物のまま使う。位置はすべて作り物
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const NM = path.join(ROOT, 'tests/node_modules');
const UPLOT_JS = fs.readFileSync(NM + '/uplot/dist/uPlot.iife.min.js', 'utf8');
const LEAFLET_JS = fs.readFileSync(NM + '/leaflet/dist/leaflet.js', 'utf8');
const LEAFLET_CSS = fs.readFileSync(NM + '/leaflet/dist/leaflet.css', 'utf8');
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 500)}` : '')); };

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
const errors = [];
async function newPage() {
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.route('**/*', route => {
    const url = route.request().url();
    if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
    if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
    if (url.includes('leaflet') && url.endsWith('.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
    if (url.includes('leaflet') && url.endsWith('.css')) return route.fulfill({ contentType: 'text/css', body: LEAFLET_CSS });
    if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: '{}' });
    return route.fulfill({ status: 404, body: '' });
  });
  await page.addInitScript(() => { localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' })); });
  await page.goto('https://sotoki.test/');
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    window.P = [36.8, 138.9];
    window.xy = (la, lo, z) => { const r = areaTileRange(la, lo, 0.0001, z); return [r.x0, r.y0]; };
    window.fill = async (name, tiles) => { const c = await caches.open(name); await Promise.all(tiles.map(t => c.put(t.url, new Response('x')))); };
    window.settle = async () => { await new Promise(r => setTimeout(r, 30)); for (let i = 0; i < 300 && (savedMap.busy || savedMap.timer); i++) await new Promise(r => setTimeout(r, 20)); };
    // 画面の緯度経度の位置にある canvas の画素
    window.pixel = (la, lo) => {
      const layer = overlayTileLayers.savedMap, pt = leafletMap.latLngToContainerPoint([la, lo]), box = leafletMap.getContainer().getBoundingClientRect();
      for (const t of Object.values(layer._tiles)) {
        const b = t.el.getBoundingClientRect(), x = box.left + pt.x - b.left, y = box.top + pt.y - b.top;
        if (x >= 0 && y >= 0 && x < b.width && y < b.height) {
          const d = t.el.getContext('2d').getImageData(Math.floor(x / b.width * 256), Math.floor(y / b.height * 256), 1, 1).data;
          return d[3] === 0 ? 'none' : d[0] > 200 ? 'map' : 'full';
        }
      }
      return 'no-tile';
    };
  });
  return page;
}
let page = await newPage();

/* ============ 1. 升の判定 ============ */
const cell = await page.evaluate(() => {
  const plan = tripPlan([P]), [x, y] = xy(...P, 16), k = `${x}/${y}`, X = x >> 1, Y = y >> 1;
  const run = (drop, extra = []) => { const s = new Set(plan.filter(t => !drop(t)).map(t => t.url)); extra.forEach(u => s.add(u)); const c = savedMapCells(s).get(k); return c ? (c.full ? 'full' : 'map') : 'none'; };
  const five = t => t.src === 'gsi5a' && t.z === 15 && t.x === X + 1 && t.y === Y;        // 隣の1枚だけ
  const out = {
    all: run(() => false),
    noParent: run(t => t.src === 'std' && t.z === 13 && t.x === x >> 3 && t.y === y >> 3),
    reliefOnly: run(t => t.src === 'std' && t.z === 16),
    noRelief: run(t => /^gsi/.test(t.src)),
    near: run(five),
  };
  localStorage.setItem('foehn.trips', JSON.stringify([{ id: 't:x', name: 'x', at: 1, miss: [ciTileKey(15, X + 1, Y, 'gsi5a')] }])); areaMissSet = null;
  out.miss = run(five); out.missNo10b = run(t => five(t) || (t.src === 'gsi10b' && t.z === 14 && t.x === (X >> 1) - 1));
  localStorage.removeItem('foehn.trips'); areaMissSet = null;
  // 山域の保存：真ん中は緑、いちばん端（周りの標高が無い）は黄
  const a = areaPlan(...P), c = savedMapCells(new Set([...a.dem, ...a.std].map(t => t.url))), r = areaTileRange(...P, 5, 16);
  out.areaMid = c.get(k).full; out.areaEdge = c.get(`${r.x0}/${r.y0}`).full;
  out.osm = savedMapCells(new Set([`https://tile.openstreetmap.org/16/${x}/${y}.png`])).size;
  return out;
});
ok(cell.all === 'full', '標準地図と標高がそろえば緑', cell);
ok(cell.noParent === 'none' && cell.reliefOnly === 'none', '★★★標準地図 z12〜16 のどれかが欠けたら塗らない（地形だけの所も）', cell);
ok(cell.noRelief === 'map' && cell.near === 'map', '★★標高が無い・周り9枚の1枚でも欠けたら黄（CS立体図風が描けない）', cell);
ok(cell.miss === 'full' && cell.missNo10b === 'map', '★★5A が 404 と分かっていれば 10B の9枚で見る', cell);
ok(cell.areaMid === true && cell.areaEdge === false, '山域の保存：真ん中は緑・標高の周りが無い端は黄', cell);
ok(cell.osm === 0, '地理院の標準地図だけを見る', cell);

/* ============ 2. 切のときは箱を読まない ============ */
const off = await page.evaluate(async () => {
  window.__reads = 0; const real = savedMapUrls; window.savedMapUrls = () => { window.__reads++; return real(); };
  openMap(); await new Promise(r => setTimeout(r, 400));
  tripPaint(); savedMapSync(true); await settle();
  const boxes = await caches.keys();
  return { on: isOverlayOn('savedMap'), listed: usableOverlays().some(o => o.id === 'savedMap'), reads: __reads, boxes };
});
ok(!off.on && off.listed && off.reads === 0, '★★既定は切。切のときは箱を読まない', off);

/* ============ 3. 塗る場所・塗り直し ============ */
const draw = await page.evaluate(async () => {
  const out = {};
  leafletMap.setView(P, 14, { animate: false }); toggleOverlay('savedMap'); await settle();
  out.empty = layerStatus.savedMap; out.trouble = document.getElementById('map-trouble').className;
  out.made = (await caches.keys()).filter(k => k === AREA_CACHE_NAME || k === TRIP_CACHE_NAME);
  out.legend = !!document.querySelector('.saved-map-legend');
  const el0 = Object.values(overlayTileLayers.savedMap._tiles)[0].el;
  await fill(TRIP_CACHE_NAME, tripPlan([P]).slice(0, 1)); savedMapSync(true); await settle(); out.partial = layerStatus.savedMap;
  await fill(TRIP_CACHE_NAME, tripPlan([P])); savedMapSync(true); await settle();
  out.same = Object.values(overlayTileLayers.savedMap._tiles)[0].el === el0;
  const far = [P[0], P[1] + 0.03], area = [P[0] + 0.04, P[1]];
  out.z14 = pixel(...P); out.far = pixel(...far); out.status = layerStatus.savedMap;
  await fill(AREA_CACHE_NAME, [12, 13, 14, 15, 16].flatMap(z => areaTilesIn('std', ...area, 0.6, z))); savedMapSync(true); await settle();
  out.area = pixel(...area);
  const at = async z => { leafletMap.setView(P, z, { animate: false }); await settle(); return pixel(...P); };
  out.z16 = await at(16); out.z9 = await at(9); out.z6 = await at(6); out.z163 = await at(16.3); out.note163 = layerStatus.savedMap; out.z17 = await at(17); out.note17 = layerStatus.savedMap; out.z14b = await at(14); out.noteBack = layerStatus.savedMap;
  setOverlayOpacity('savedMap', 0.2); out.op = overlayTileLayers.savedMap.options.opacity; out.blend = isBlendable(findOverlay('savedMap'));
  return out;
});
ok(/まだありません/.test(draw.empty) && !draw.made.length && draw.legend, '空のときは知らせる・箱を作らない・色の見本を出す', draw);
ok(/色の付く範囲はまだ/.test(draw.partial), '★途中まで保存した所を「ありません」と言わない', draw);
ok(draw.z163 === 'full' && !draw.note163, '★★端数の縮尺（16.3）でも、下地が z16 のうちは塗る', draw);
ok(draw.trouble === 'hidden', '★赤い帯「地図が取れていません」を出さない', draw);
ok(draw.z14 === 'full' && draw.far === 'none' && !draw.status, '★★★保存した所だけ塗る', draw);
ok(draw.area === 'map', '★★山域の保存の箱も数える（標高が無ければ黄）', draw);
ok(draw.same, '塗り直しで層を作り直さない（ちらつかない）', draw);
ok(draw.z16 === 'full' && draw.z9 !== 'none' && draw.z6 !== 'none' && draw.z6 !== 'no-tile', '★★縮尺を変えても同じ場所・引いても見つかる', draw);
ok(draw.z17 === 'no-tile' && /z16 まで/.test(draw.note17) && draw.z14b === 'full' && !draw.noteBack, '★★★z17 では塗らず、理由を出す（圏外で標準地図が出ない）', draw);
ok(draw.op === 0.2 && !draw.blend, '透過のスライダーが効く', draw);

/* ============ 4. 台帳でなく箱を見る・保存中は間引く・読めなくても止めない・閉じている間は読まない ============ */
const live = await page.evaluate(async () => {
  const out = {};
  __reads = 0; savedMap.at = Date.now(); for (let i = 0; i < 20; i++) tripPaint(); await new Promise(r => setTimeout(r, 200)); out.burst = __reads; out.waiting = !!savedMap.timer;
  await caches.delete(TRIP_CACHE_NAME); savedMapSync(true); await settle(); out.gone = pixel(...P);
  const real = window.savedMapUrls; window.savedMapUrls = async () => { throw new Error('わざと'); };
  let thrown = false; try { tripPaint(); savedMapSync(true); } catch (e) { thrown = true; } await settle();
  out.thrown = thrown; out.failNote = layerStatus.savedMap; out.failed = !!layerFailed.savedMap; window.savedMapUrls = real;
  savedMap.at = Date.now() - SAVED_MAP_GAP_MS + 100; __reads = 0; tripPaint(); out.booked = !!savedMap.timer; closeMap(); await new Promise(r => setTimeout(r, 200)); out.late = __reads;
  __reads = 0; savedMapSync(true); await settle(); out.closed = __reads;
  await fill(TRIP_CACHE_NAME, tripPlan([P])); openMap(); await new Promise(r => setTimeout(r, 300)); await settle(); leafletMap.setView(P, 14, { animate: false }); await settle(); out.reopen = pixel(...P);
  return out;
});
ok(live.burst === 0 && live.waiting, '★★保存中は1束ごとに箱を読まない（間をあける）', live);
ok(live.gone === 'none', '★★★箱が消えたら色も消える', live);
ok(!live.thrown && /読めません/.test(live.failNote) && !live.failed, '★★箱が読めなくても例外を投げず、赤い帯にしない', live);
ok(live.booked && live.late === 0, '★★予約した後に地図を閉じたら、箱を読まない', live);
ok(live.closed === 0 && live.reopen === 'full', '★★地図を閉じている間は読まず、開いたら読み直す', live);

/* ============ 5. 開き直しても残る ============ */
await page.close(); page = await newPage();
const back = await page.evaluate(async () => {
  openMap(); await new Promise(r => setTimeout(r, 400)); await settle(); leafletMap.setView(P, 14, { animate: false }); await settle();
  return { on: isOverlayOn('savedMap'), px: pixel(...P) };
});
ok(back.on && back.px === 'full', '★★アプリを開き直しても、入のまま塗る', back);

if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
ok(errors.length === 0, 'ページで例外が出ない', errors);
await browser.close();
if (fails.length) { console.log('FAIL\n  - ' + fails.join('\n  - ')); process.exit(1); }
console.log('OK');
