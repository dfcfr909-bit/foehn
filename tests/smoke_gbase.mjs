/* 🏪：いつもの地図の下地を Google の地図にする（ADR-0035・#210・v4.237.0）。Google の部品は作り物（本物の見え方・iPhone の動きは実機でしか確かめられない）。
   ⚠ いちばん大事なのは、押すまで Google へ取りに行かないこと・ほかの下地を一緒に出さないこと・ロゴと出典を隠さないこと */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), APP = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const V = f => fs.readFileSync(path.join(ROOT, 'vendor', f), 'utf8'), KEY = 'demo_key_for_test_0123456789';
const fails = [], ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 400)}` : '')); };
// 作り物の Google：下の端にロゴ、全面に押しを受ける面。その上に「押しを受けない層」も置く（本物にもある）
const GOOGLE = `(() => { const g = window.__g = { maps: 0, cam: null, L: {}, hits: [], type: null, traffic: null, place: 'p 1' };
  class Map { constructor(el, o) { g.maps++; g.opt = o; g.type = o.mapTypeId; g.cam = { center: o.center, zoom: o.zoom }; g.el = el;
      el.innerHTML = '<div class="gm-style" style="position:absolute;inset:0"><div class="surf" style="position:absolute;inset:0;z-index:0"></div><div class="veil" style="position:absolute;inset:0;pointer-events:none;z-index:1"></div><div style="position:absolute;left:0;bottom:0;z-index:1000000"><a class="logo" href="https://maps.google.com/maps" target="_blank" style="display:block;width:66px;height:26px">Google</a></div></div>';
      const s = el.querySelector('.surf'); let touch = 0;
      const hit = (k, e) => { g.hits.push(k); g.L.click({ placeId: g.place || undefined, latLng: { lat: () => 36.9, lng: () => 139.8 } }); };
      s.addEventListener('touchend', () => { if (g.noTouch) return; touch = Date.now(); hit('touch'); }); s.addEventListener('click', () => { if (Date.now() - touch > 400) hit('mouse'); }); }
    addListener(n, f) { g.L[n] = f; } moveCamera(c) { g.cam = c; g.L.center_changed && g.L.center_changed(); } getCenter() { return { lat: () => g.cam.center.lat, lng: () => g.cam.center.lng }; } getZoom() { return g.cam.zoom; } setMapTypeId(t) { g.type = t; } }
  class TrafficLayer { setMap(m) { g.traffic = m; } }
  window.google = { maps: { Map, TrafficLayer } }; window.gbaseReady(); })();`;
// 3D（gmap3d_trial.html・ADR-0038）の作り物
const PAGE3D = fs.readFileSync(path.join(ROOT, 'gmap3d_trial.html'), 'utf8'), GOOGLE3D = `(() => { const g = window.__g = { fly: [] };
  class M extends HTMLElement { constructor(o) { super(); Object.assign(this, o); g.map = this; g.opt = o; } flyCameraTo(o) { g.fly.push(o); Object.assign(this, o.endCamera); } } class K extends HTMLElement { constructor(o) { super(); Object.assign(this, o); } }
  customElements.define('x-map', M); customElements.define('x-mark', K); window.google = { maps: { importLibrary: async () => ({ Map3DElement: M, Marker3DElement: K }) } }; window.gmap3dReady(); })();`;
process.on('uncaughtException', e => { fails.forEach(f => console.log('  ✗ ' + f)); console.log(String(e.stack).slice(0, 900)); process.exit(1); });
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true }), errors = [];
async function open({ touch = false, key = KEY } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: touch, isMobile: touch }), p = await ctx.newPage(), n = { google: [], base: 0, mode: 'ok' };
  p.on('pageerror', e => errors.push(e.message)); p.on('dialog', d => { n.dialog = d.message(); d.dismiss().catch(() => {}); });
  await ctx.route('**/*', r => { const u = r.request().url();
    if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: APP });
    if (u.endsWith('/gmap3d_trial.html')) { if (!r.request().isNavigationRequest()) n.accept = r.request().headers().accept; }
    if (u.endsWith('/gmap3d_trial.html')) return n.page === 'off' ? r.abort() : n.page === 'app' ? r.fulfill({ contentType: 'text/html', body: APP }) : r.fulfill({ contentType: 'text/html', body: PAGE3D });
    if (u.includes('callback=gmap3dReady')) { n.g3 = (n.g3 || 0) + 1; return r.fulfill({ contentType: 'text/javascript', body: GOOGLE3D }); }
    if (u.startsWith('https://maps.googleapis.com/')) { n.google.push(u); return n.mode === 'slow' ? void (n.go = () => r.fulfill({ contentType: 'text/javascript', body: GOOGLE })) : n.mode === 'ok' ? r.fulfill({ contentType: 'text/javascript', body: GOOGLE }) : r.abort(); }
    if (/\/xyz\/(pale|std|seamlessphoto|gazo\d)\//.test(u)) { n.base++; return r.fulfill({ status: 404, body: '' }); }
    if (u.includes('uPlot.iife.min.js')) return r.fulfill({ contentType: 'text/javascript', body: V('uPlot.iife.min.js') });
    if (/leaflet\/leaflet\.(js|css)$/.test(u)) return r.fulfill({ contentType: u.endsWith('js') ? 'text/javascript' : 'text/css', body: V('leaflet/' + u.split('/').pop()) });
    if (u.includes('api.open-meteo.com')) return r.fulfill({ contentType: 'application/json', body: '{}' });
    return r.fulfill({ status: 404, body: '' }); });
  await ctx.addInitScript(k => { if (sessionStorage.getItem('once')) return; sessionStorage.setItem('once', 1); localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' })); if (k) localStorage.setItem('gmapTrial.key', k); }, key);
  const start = async () => { await p.goto('https://sotoki.test/'); await p.waitForTimeout(300); await p.evaluate(async () => { openMap(); await new Promise(r => setTimeout(r, 350)); leafletMap.setView([36.812, 138.912], 15, { animate: false }); }); };
  await start();
  return { ctx, p, n, start, press: () => touch ? p.tap('#btn-gmap') : p.click('#btn-gmap') };
}
const same = () => { const c = leafletMap.getCenter(), g = __g.cam, a = leafletMap.project(c, 18), b = leafletMap.project([g.center.lat, g.center.lng], 18), r = document.getElementById('gbase').getBoundingClientRect(), m = document.getElementById('map').getBoundingClientRect();
  return { d: a.distanceTo(b), dz: Math.abs(g.zoom - leafletMap.getZoom()), box: [r.x - m.x, r.y - m.y, r.width - m.width, r.height - m.height].map(v => Math.round(v * 10) / 10) }; };
const fit = q => q.d < 1.5 && q.dz < 1e-6 && q.box.every(v => Math.abs(v) < 0.6);

/* ---- パソコンの画面：入り切りと同期 ---- */
const A = (async () => {
  const { ctx, p, n, start, press } = await open({ key: '' }), say = () => p.textContent('#gmap-say');
  ok(n.google.length === 0, '★★押すまで Google へ取りに行かない', n.google);
  await press(); ok(await p.isVisible('#gmap-key') && n.google.length === 0, '★★キーが無ければ、入れるシートを出し、取りに行かない');
  ok(await p.evaluate(() => parseFloat(getComputedStyle(document.getElementById('gmap-key-in')).fontSize)) >= 16, '★キーの入力で iPhone が画面を拡大しない');
  await p.click('#gmap-key-go'); ok(/API キー/.test(await p.textContent('#gmap-key-msg')) && n.google.length === 0, '★空のキーでは取りに行かない');
  await p.fill('#gmap-key-in', KEY); await ctx.setOffline(true); await p.click('#gmap-key-go'); ok(/圏外/.test(await say()) && n.google.length === 0 && !(await p.isVisible('#gmap-key')), '★★圏外では切り替えず、理由を出す', await say()); await ctx.setOffline(false);
  n.mode = 'off'; await press(); await p.waitForFunction(() => /読み込めませんでした/.test(document.getElementById('gmap-say').textContent)); ok(await p.evaluate(() => !gbase.on && !!baseTileLayer), '★★読めなければ、いつもの地図のまま'); n.mode = 'ok';
  await p.evaluate(() => { mapPrefs.overlays = [{ id: 'hillshade', opacity: 0.6 }, { id: 'gazo1', opacity: 1 }]; applyOverlays(); renderLayerPanel(); });
  await press(); await p.waitForFunction(() => gbase.on);
  ok(n.google.length === 2 && n.google[1].startsWith('https://maps.googleapis.com/maps/api/js?') && n.google[1].includes('key=' + KEY), '★押すと Google の部品を読む', n.google);
  let q = await p.evaluate(() => ({ base: !!baseTileLayer, pane: document.querySelectorAll('.leaflet-tile-pane img').length, gazo: 'gazo1' in overlayTileLayers, hill: 'hillshade' in overlayTileLayers, keep: mapPrefs.overlays.map(o => o.id), attr: document.getElementById('map-attribution').textContent, pressed: document.getElementById('btn-gmap').getAttribute('aria-pressed'), blend: leafletMap.getPane('mapOv_hillshade').style.mixBlendMode, saved: blendOf('hillshade'), prefs: JSON.stringify(Object.entries(localStorage)).includes('roadmap') }));
  ok(!q.base && q.pane === 0 && !q.gazo, '★★Google の間は、ほかの下地も写真の地図も一緒に出さない', q);
  ok(q.hill && q.keep.join() === 'hillshade,gazo1', '★★重ねた図はそのまま。写真の選択も消さない', q);
  ok(q.blend === 'multiply' && q.saved === 'normal', '★★図を乗算で重ねて店の印を透かす。覚えている重ね方は変えない', q);
  ok(q.pressed === 'true' && !q.prefs, '★入っていることがボタンで分かる。端末には覚えない', q);
  const o = await p.evaluate(() => __g.opt); ok(o.gestureHandling === 'none' && o.isFractionalZoomEnabled === true && o.clickableIcons === true, '★操作は Leaflet が受け、端数の縮尺を使う', o);
  // 中心・縮尺・箱の位置が、どう動かしても合う
  ok(fit(await p.evaluate(same)), '★★中心・縮尺・箱が合う（入れた直後）', await p.evaluate(same));
  await p.mouse.move(150, 300); await p.mouse.down(); await p.mouse.move(230, 380, { steps: 4 }); ok(fit(await p.evaluate(same)), '★★指で動かしている途中も合う', await p.evaluate(same)); await p.mouse.up(); await p.waitForTimeout(500);
  ok(fit(await p.evaluate(same)), '★★動かした後も合う', await p.evaluate(same));
  await p.evaluate(() => leafletMap.setView([36.82, 138.93], 13.37, { animate: false })); ok(fit(await p.evaluate(same)), '★★端数の縮尺でも合う', await p.evaluate(same));
  const mid = await p.evaluate(async () => { leafletMap.setZoomAround([36.825, 138.94], 14.5); const zs = []; for (let i = 0; i < 8; i++) { await new Promise(r => setTimeout(r, 45)); zs.push(__g.cam.zoom); } return zs; });
  ok(mid.some(z => z > 13.4 && z < 14.49) && mid.every((z, i) => !i || z >= mid[i - 1] - 1e-9), '★★拡大の途中も、図と一緒になめらかに変わる', mid); await p.waitForTimeout(400); ok(fit(await p.evaluate(same)), '★★拡大の後も合う', await p.evaluate(same));
  for (const [width, height] of [[800, 390], [390, 800]]) { await p.setViewportSize({ width, height }); await p.waitForTimeout(350);
    const g = await p.evaluate(() => { const a = document.querySelector('#gbase .logo').getBoundingClientRect(), m = document.getElementById('map').getBoundingClientRect(), R = [...document.querySelectorAll('#map-bottom > *, #map-tools > button')].filter(e => e.offsetHeight && getComputedStyle(e).visibility !== 'hidden').map(e => [e.id, e.getBoundingClientRect()]); const t = document.elementFromPoint(a.x + 30, a.y + 13);
      return { top: !!t && t.className === 'logo', low: R.filter(x => x[1].bottom > m.bottom - 28).map(x => x[0]) }; });
    ok(g.top && !g.low.length, '★★Google のロゴと出典（下の端）に何も重ならず、押せる', { width, g }); ok(fit(await p.evaluate(same)), '★画面を回しても合う', width); }
  await p.evaluate(() => { leafletMap.setView([36.8, 138.9], 19, { animate: false }); }); ok(await p.evaluate(() => leafletMap.getZoom()) === 19, '★店の印がよく出る 19 まで寄れる');
  // 押しを渡す／渡さない
  const click = async (x, y) => { await p.mouse.click(x, y); await p.waitForTimeout(480); }, hits = () => p.evaluate(() => __g.hits.length), at0 = await p.evaluate(() => [state.lat, state.lon].join());
  await click(150, 330); ok(await hits() === 1 && await p.evaluate(() => [state.lat, state.lon].join()) === at0, '★★1回の押しは Google へ1回だけ。地点は変わらない', await hits());
  ok(await p.isVisible('#gmap-picked') && await p.getAttribute('#gmap-go', 'href') === 'https://www.google.com/maps/dir/?api=1&destination=36.900000,139.800000&travelmode=driving&destination_place_id=p%201' && await p.getAttribute('#gmap-see', 'href') === 'https://www.google.com/maps/search/?api=1&query=36.900000,139.800000&query_place_id=p%201', '★★店の印を押すと、ナビと Google マップのリンクが出る');
  await p.evaluate(() => { recState.running = true; }); await p.click('#gmap-go'); ok(/記録/.test(n.dialog || '') && ctx.pages().length === 1, '★★記録中は、外へ出る前に確かめる', n.dialog); n.dialog = ''; const lg = await p.evaluate(() => { const r = document.querySelector('#gbase .logo').getBoundingClientRect(); return [r.x + 30, r.y + 13]; }); await p.mouse.click(...lg); await p.waitForTimeout(100); ok(/記録/.test(n.dialog || '') && ctx.pages().length === 1, '★★ロゴのリンクでも確かめる', n.dialog); await p.evaluate(() => { recState.running = false; });
  await p.evaluate(() => { const d = document.createElement('div'); d.className = 'gm-style-iw-c'; d.style.cssText = 'position:absolute;left:60px;top:200px;width:200px;height:80px;z-index:5'; __g.el.querySelector('.gm-style').appendChild(d); }); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.getElementById('map').classList.contains('gbase-iw') && !!document.elementFromPoint(160, 230).closest('.gm-style-iw-c')), '★★店の吹き出しの間は図を薄くし、吹き出しを触れる');
  const h1 = await hits(); await click(160, 230); ok(await hits() === h1, '★吹き出しの上の押しは、地図へ渡さない');
  await p.evaluate(() => document.querySelector('.gm-style-iw-c').remove()); await p.waitForTimeout(300); ok(!(await p.isVisible('#gmap-picked')) && !(await p.evaluate(() => document.getElementById('map').classList.contains('gbase-iw'))), '★吹き出しを閉じたら、リンクも消え、図が戻る');
  await p.evaluate(() => { __g.place = ''; }); await click(150, 330); ok(await hits() === h1 + 1 && !(await p.isVisible('#gmap-picked')), '★店でない所を押しても、リンクは出ない');
  await p.evaluate(() => { leafletMap.openPopup('試し', leafletMap.getCenter()); }); await click(150, 330); ok(await hits() === h1 + 1, '★★開いている吹き出しを閉じただけの押しは渡さない', await hits());
  await p.mouse.move(150, 330); await p.mouse.down(); await p.waitForTimeout(650); await p.mouse.up(); await p.waitForTimeout(480); ok(await hits() === h1 + 1 && await p.evaluate(() => [state.lat, state.lon].join()) !== at0, '★★長押しは地点を選ぶだけ（Google へ渡さない）', await hits());
  // 印を押した直後に Google が自分で動いたら、Leaflet も動く
  await click(150, 330); const f = await p.evaluate(() => { const b = leafletMap.getCenter(); let ends = 0; leafletMap.on('moveend', () => ends++); __g.cam = { center: { lat: b.lat + 0.0005, lng: b.lng }, zoom: __g.cam.zoom }; __g.L.center_changed(); const c = leafletMap.getCenter().lat - b.lat; __g.L.idle(); return [c, ends]; });
  ok(Math.abs(f[0] - 0.0005) < 0.00001 && f[1] === 1 && fit(await p.evaluate(same)), '★★店の吹き出しのために Google が動いた分、図も動く', f);
  // 進行方向を上に：使えない理由を出す
  await p.evaluate(() => toggleOrientation()); ok(/進行方向/.test(await say()) && !(await p.evaluate(() => mapHeadingUp)), '★★進行方向を上にできない理由を出す', await say());
  // レイヤーの一覧
  await p.evaluate(() => toggleLayerPanel()); let pan = await p.evaluate(() => ({ act: document.querySelectorAll('#layer-bases .active').length, op: document.getElementById('layer-base-op').textContent.trim(), chips: [...document.querySelectorAll('#layer-gbase button')].map(b => b.textContent + b.getAttribute('aria-pressed')), note: document.getElementById('layer-overlays').textContent.includes('乗算で重ねます') }));
  ok(pan.act === 0 && pan.op === '' && pan.chips.join() === 'Google 地図true,Google 航空写真false,Google 地形false,混雑false,キーfalse' && pan.note, '★★一覧でも Google が選ばれていることが分かる', pan);
  await p.evaluate(() => { gbaseType('hybrid'); gbaseTraffic(true); }); ok(await p.evaluate(() => __g.type === 'hybrid' && !!__g.traffic && gbase.on), '★航空写真と混雑');
  await p.evaluate(() => { setMapBase('std'); closeLayerPanel(); }); await p.waitForTimeout(450); q = await p.evaluate(() => ({ on: gbase.on, url: baseTileLayer && baseTileLayer._url, show: document.getElementById('gbase').style.display, z: leafletMap.options.maxZoom, blend: leafletMap.getPane('mapOv_hillshade').style.mixBlendMode, gazo: 'gazo1' in overlayTileLayers }));
  ok(!q.on && /\/std\//.test(q.url) && q.show === 'none' && q.z === 18 && q.blend === 'normal' && q.gazo, '★★ほかの下地を選ぶと Google は消え、元どおりになる', q);
  await press(); ok(await p.evaluate(() => gbase.on && __g.maps === 1) && n.google.length === 2 && await p.evaluate(() => JSON.parse(localStorage.getItem('gmapTrial.count')).n) === 1, '★★入れ直しても、読み込みの回数が増えない');
  // レイヤーのセット（同じ下地でも Google をやめる）
  const set = await p.evaluate(() => { saveLayerSets([{ id: 's1', name: 'a', base: mapPrefs.base, baseOpacity: 1, overlays: [{ id: 'hillshade', opacity: 0.5 }], blend: {} }]); applyLayerSet(loadLayerSets()[0].id); return [gbase.on, !!baseTileLayer]; }); ok(set.join() === 'false,true', '★★セットを選ぶと、そのセットの下地になる', set);
  // 3D の間は描かせない
  await press(); const d3 = await p.evaluate(async () => { const k = map3dLoadLib; map3dLoadLib = () => new Promise(() => {}); openMap3d(); const a = document.getElementById('gbase').style.display; mapHeadingUp = true; closeMap3d(); map3dState.opening = false; map3dLoadLib = k; return [a, document.getElementById('gbase').style.display, mapHeadingUp, gbase.on]; });
  ok(d3.join() === 'none,,false,true', '★★3D の間は Google を休ませ、戻ると出る（向きは北が上）', d3);
  await p.evaluate(() => { closeMap(); openMap(); }); await p.waitForTimeout(300); ok(await p.evaluate(() => gbase.on && __g.maps === 1) && fit(await p.evaluate(same)), '★地図を閉じて開き直しても続き、回数は増えない');
  await p.screenshot({ path: path.join(ROOT, 'tests/smoke_gbase.png') });
  await ctx.setOffline(true); await p.waitForFunction(() => !gbase.on); ok(await p.evaluate(() => !!baseTileLayer) && /圏外/.test(await say()), '★★圏外になったら、元の地図へ戻して知らせる'); await ctx.setOffline(false);
  await press(); await p.evaluate(() => gm_authFailure()); ok(await p.evaluate(() => !gbase.on && !!baseTileLayer) && /受け付けませんでした/.test(await p.textContent('#gmap-key-msg')), '★★断られたら、元の地図へ戻してキーのシートを出す');
  await p.click('#gmap-key-go'); ok(/開き直し/.test(await p.textContent('#gmap-key-msg')), '★部品は1ページに1回。開き直すよう伝える'); await p.evaluate(() => { gbaseKeyClose(); gm_authFailure(); gbaseKeyClose(); });
  const n1 = n.google.length; await start(); ok(!(await p.evaluate(() => gbase.on)) && n.google.length === n1, '★★アプリを開き直すと、いつもの地図から始まる（Google へは行かない）');
  await press(); ok(await p.isVisible('#gmap-key') && n.google.length === n1, '★★断られたキーでは自動で取りに行かない'); await p.click('#gmap-key-go'); await p.waitForFunction(() => gbase.on); ok(n.google.length === n1 + 1, '★自分で押せば、もう一度試せる'); await press();
  await start(); await p.evaluate(() => { gbasePut(GBASE_COUNT, JSON.stringify({ day: gbaseDay(), n: 100 })); }); const n2 = n.google.length; await press(); ok(n.google.length === n2 && /100回/.test(await say()), '★★100回に達したら取りに行かない', await say());
  await p.evaluate(() => gbaseKeyOpen('')); await p.click('#gmap-key button:has-text("キーを消す")'); ok(!(await p.evaluate(() => localStorage.getItem('gmapTrial.key'))), '★★「キーを消す」で端末から消える');
  await ctx.close();
})();
/* ---- 指の画面：押しの渡し方 ---- */
const B = (async () => {
  const { ctx, p, press } = await open({ touch: true });
  await press(); await p.waitForFunction(() => gbase.on); await p.waitForTimeout(700);
  const hits = () => p.evaluate(() => __g.hits.join()), z0 = await p.evaluate(() => leafletMap.getZoom()), at = await p.evaluate(() => state.lat);
  await p.touchscreen.tap(150, 330); await p.waitForTimeout(1250); ok(await hits() === 'touch' && await p.evaluate(() => leafletMap.getZoom()) === z0 && await p.evaluate(() => state.lat) === at, '★★指の押しを1回だけ渡す（拡大も地点の変更も起きない）', await hits());
  await p.evaluate(() => { __g.noTouch = true; }); await p.touchscreen.tap(150, 330); await p.waitForTimeout(1250); ok(await hits() === 'touch,mouse', '★★指の押しで届かなければ、マウスの押しで渡し直す', await hits());
  await p.evaluate(() => { __g.noTouch = false; }); await p.touchscreen.tap(150, 330); await p.waitForTimeout(90); await p.touchscreen.tap(150, 330); await p.waitForTimeout(1300);
  ok(await hits() === 'touch,mouse' && await p.evaluate(() => leafletMap.getZoom()) > z0, '★★ダブルタップは拡大だけ（店を開かない）', await hits());
  await ctx.close();
})();
/* ---- 読み込みの途中・続けての操作・吹き出しを出したままの行き来 ---- */
const C = (async () => {
  const { ctx, p, n, press, start } = await open();
  for (const [how, f] of [['ほかの下地', () => setMapBase('std')], ['セット', () => { saveLayerSets([{ id: 's1', name: 'a', base: 'pale', baseOpacity: 1, overlays: [], blend: {} }]); applyLayerSet(loadLayerSets()[0].id); }], ['地図を閉じる', () => closeMap()]]) {
    n.mode = 'slow'; await press(); await p.waitForFunction(() => gbase.lib === 'loading'); await p.waitForTimeout(100); await p.evaluate(f); n.go(); await p.waitForFunction(() => gbase.lib === 'ready');
    ok(await p.evaluate(() => !gbase.on && !gbase.want && __g.maps === 0 && !!baseTileLayer && document.getElementById('gmap-say').textContent === ''), '★★読み込みの途中で別の操作をしたら、後から切り替わらない・作らない', how); await start(); }
  await press(); await p.waitForFunction(() => gbase.lib === 'loading'); await p.waitForTimeout(100); const keep = await p.evaluate(() => { window.__k = map3dLoadLib; map3dLoadLib = () => new Promise(() => {}); openMap3d(); mapHeadingUp = true; }); n.go(); await p.waitForFunction(() => gbase.lib === 'ready');
  ok(await p.evaluate(() => !gbase.on && mapHeadingUp && __g.maps === 0), '★★3D の間に読み終わっても、3D の向きを変えない・作らない'); await p.evaluate(() => { closeMap3d(); map3dState.opening = false; }); ok(await p.evaluate(() => gbase.on && !mapHeadingUp && __g.maps === 1), '★3D から戻ったら切り替わる');
  // 押してすぐ、離れた所から動かす
  await p.mouse.click(120, 330); await p.waitForTimeout(150); const c0 = await p.evaluate(() => leafletMap.getCenter().lat); await p.mouse.move(240, 420); await p.mouse.down(); await p.mouse.move(240, 450, { steps: 3 }); await p.waitForTimeout(450); const c1 = await p.evaluate(() => leafletMap.getCenter().lat); await p.mouse.move(240, 520, { steps: 3 }); const c2 = await p.evaluate(() => leafletMap.getCenter().lat); await p.mouse.up(); await p.waitForTimeout(900);
  ok(c1 > c0 && c2 > c1 && await p.evaluate(() => __g.hits.length) === 0, '★★押してすぐ動かしたら、押しは渡さず、動かす操作も切れない', [c0, c1, c2, await p.evaluate(() => __g.hits)]);
  // 長押しが途中で取り上げられても、次の押しは届く
  await p.evaluate(() => { pinHeld = true; }); await p.mouse.click(120, 330); await p.waitForTimeout(450); ok(await p.evaluate(() => __g.hits.length) === 1, '★★長押しが取り上げられた後の、次の押しも届く');
  await p.evaluate(() => { const d = document.createElement('div'); d.className = 'gm-style-iw-c'; d.style.cssText = 'position:absolute;left:60px;top:200px;width:200px;height:80px;z-index:5'; __g.el.querySelector('.gm-style').appendChild(d); }); await p.waitForTimeout(300);
  for (const [how, out, back] of [['3D', () => { openMap3d(); }, () => { closeMap3d(); map3dState.opening = false; }], ['入り切り', () => toggleGbase(), () => toggleGbase()], ['地図の開け閉め', () => closeMap(), () => openMap()]]) {
    await p.evaluate(out); await p.waitForTimeout(100); const off = await p.evaluate(() => document.getElementById('map').classList.contains('gbase-iw')); await p.evaluate(back); await p.waitForTimeout(450);
    ok(!off && await p.evaluate(() => document.getElementById('map').classList.contains('gbase-iw')) && await p.isVisible('#gmap-picked'), '★★吹き出しを出したまま離れて戻っても、吹き出しが図に隠れない', how); }
  await ctx.close();
})();
/* ---- 🏪 の間の「3D」（ADR-0038） ---- */
const D = (async () => {
  const { ctx, p, n, press, start } = await open(), count = () => p.evaluate(() => JSON.parse(localStorage.getItem('gmapTrial.count')).n), shown = () => p.isVisible('#g3d-overlay');
  const inner = async () => { await p.waitForFunction(() => { const f = document.querySelector('#g3d-overlay iframe'); return f && f.contentWindow.__g && f.contentWindow.__g.map && f.contentWindow.__g.map.isConnected; }); return p.frames().find(f => f.url().endsWith('gmap3d_trial.html')); };
  await p.evaluate(() => { window.__m = 0; openMap3d = () => { __m++; }; }); await p.click('#btn-map3d'); ok(await p.evaluate(() => __m) === 1 && !(await shown()) && !n.g3, '★★🏪 が切れていれば、3D は今までの 3D（Google へは行かない）');
  await press(); await p.waitForFunction(() => gbase.on); ok(/Google/.test(await p.getAttribute('#btn-map3d', 'aria-label')), '★どちらの 3D が開くか、ボタンの名前で分かる');
  await p.evaluate(() => { recState.running = true; }); await p.click('#btn-map3d'); let f = await inner();
  let q = await f.evaluate(() => ({ o: __g.opt, w: innerWidth, h: innerHeight, start: document.getElementById('start').hidden })), r = await p.evaluate(() => ({ b: document.getElementById('g3d-overlay').getBoundingClientRect().toJSON(), rest: gbase.rest, rec: recState.running }));
  ok(q.start && Math.abs(q.o.center.lat - 36.812) < 1e-6 && q.o.range > 1000 && q.o.range < 12000, '★★2D で見ていた所を、近い縮尺で、そのまま開く', q); ok(r.b.width === 390 && r.b.top === 0 && q.h === Math.round(r.b.height) && r.b.bottom >= 800, '★★画面いっぱい', { q, r });
  ok(r.rest && r.rec && await count() === 2 && n.g3 === 1, '★★裏の 2D は休み、記録は続く。1回と数える', { r, c: await count() });
  const top = await p.evaluate(() => [[195, 20], [195, 400], [380, 400], [195, 790]].map(a => document.elementFromPoint(...a).tagName)); ok(top.every(t => t === 'IFRAME'), '★★3D の間は、2D の図もボタンも出さない', top);
  ok(await p.evaluate(() => { const o = mapPrefs.overlays, k = buildFlowGrid; let hit = 0; buildFlowGrid = () => { hit++; return { okCount: 0 }; }; mapPrefs.overlays = [{ id: 'windFlow', opacity: 1 }]; updateWindFlow({}); const a = hit; g3d.open = false; updateWindFlow({}); g3d.open = true; buildFlowGrid = k; mapPrefs.overlays = o; return [a, hit].join(); }) === '0,1', '★3D の間は、裏の風の粒子を動かさない');
  const foot = await p.evaluate(() => { const d = document.documentElement; d.classList.add('map-on'); d.style.setProperty('--map3d-gap', '59px'); const a = document.getElementById('g3d-overlay').getBoundingClientRect(), b = document.querySelector('#g3d-overlay iframe').getBoundingClientRect(); d.classList.remove('map-on'); d.style.removeProperty('--map3d-gap'); return [a.bottom - innerHeight, a.bottom - b.bottom]; });
  ok(foot.join() === '59,24', '★★iPhone の下の余りまで伸ばし、Google のロゴのぶん 24px だけ残す', foot);
  // 外へ出る前に確かめる（出典・ナビ）
  await f.evaluate(() => { const e = new Event('gmp-click'); Object.assign(e, { position: { lat: 36.9, lng: 139.8 }, placeId: 'p' }); __g.map.dispatchEvent(e); }); n.dialog = ''; await f.click('#go'); ok(/記録/.test(n.dialog) && ctx.pages().length === 1, '★★記録中は、外へ出る前に確かめる', n.dialog); n.dialog = ''; await f.click('#credit a'); ok(/記録/.test(n.dialog) && ctx.pages().length === 1, '★出典のリンクでも確かめる'); await p.evaluate(() => { recState.running = false; });
  await f.evaluate(() => { __g.map.center = { lat: 36.85, lng: 138.95, altitude: 500 }; }); await f.click('#back'); await p.waitForFunction(() => !document.querySelector('#g3d-overlay iframe'));
  ok(!(await shown()) && await p.evaluate(() => Math.abs(leafletMap.getCenter().lat - 36.85) < 1e-4 && gbase.on && !gbase.rest && !sessionStorage.getItem('gmap3dTrial.open')) && fit(await p.evaluate(same)), '★★✕ で中身を外し、2D も見ていた所へ移る'); ok(p.url() === 'https://sotoki.test/' && p.frames().length === 1, '★★ページは移らない・iframe の中で本体を起動しない');
  ok(/text\/html/.test(n.accept || ''), '★★中身の確かめは HTML として取りに行く（端末に残った古い中身を使わない）', n.accept);
  // 途中で読み直された印があれば、自動では開かない
  await p.evaluate(() => sessionStorage.setItem('gmap3dTrial.open', '1')); await p.click('#btn-map3d'); await p.waitForSelector('#g3d-overlay.ready'); f = p.frames()[1]; await p.waitForTimeout(300); ok(n.g3 === 1 && await count() === 2 && /読み直されました/.test(await f.textContent('#msg')), '★★前に途中で読み直されたら、押すまで開かない（回数も増えない）');
  await f.click('#open'); f = await inner(); ok(n.g3 === 2, '★押せば開く');
  await f.evaluate(() => gm_authFailure()); await p.waitForTimeout(200); ok(await f.isVisible('#start') && await p.evaluate(() => !localStorage.getItem('gmapTrial.bad') && gbase.on) && n.g3 === 2, '★★3D で断られても、🏪 はそのまま・自動で繰り返さない');
  await f.click('#home'); await p.waitForFunction(() => !document.querySelector('#g3d-overlay iframe')); ok(!(await shown()) && p.frames().length === 1, '★「アプリに戻る」でも、中で本体を起動しない');
  // 追跡中：そのまま追い、2D の中心は動かさない
  await ctx.grantPermissions(['geolocation']); await ctx.setGeolocation({ latitude: 36.81, longitude: 138.91, accuracy: 15 });
  await p.evaluate(() => { locateMode = 'follow'; }); const c0 = await p.evaluate(() => leafletMap.getCenter().lat); await p.click('#btn-map3d'); f = await inner(); ok(await f.getAttribute('#here', 'aria-pressed') === 'true', '★2D で追跡中なら、3D でも追う'); await f.evaluate(() => { __g.map.center = { lat: 37.2, lng: 139, altitude: 0 }; }); await f.click('#back'); await p.waitForTimeout(100); ok(Math.abs(await p.evaluate(() => leafletMap.getCenter().lat) - c0) < 1e-6, '★追跡中は、閉じても 2D を動かさない'); await p.evaluate(() => { locateMode = 'off'; });
  // 中身を読めない・別のものが返る
  for (const k of ['off', 'app']) { n.page = k; const g = n.g3; await p.evaluate(() => { window.__fr = 0; const k = document.createElement.bind(document); document.createElement = t => { if (t === 'iframe') __fr++; return k(t); }; }); await p.click('#btn-map3d'); await p.waitForFunction(() => /読み込めませんでした/.test(document.getElementById('g3d-msg').textContent)); ok(await p.evaluate(() => __fr === 0 && !document.querySelector('#g3d-overlay iframe')) && n.g3 === g, '★★中身を読めない・本体が返ったときは、開かずに知らせる', k); await p.click('#g3d-close'); ok(!(await shown()) && await p.evaluate(() => gbase.on && !gbase.rest), '★★準備ができる前でも ✕ で戻れる', k); } n.page = '';
  await p.evaluate(() => { open3d(); gbase3dClose(); gbase3dClose(); }); await p.waitForTimeout(400); ok(await p.evaluate(() => !document.querySelector('#g3d-overlay iframe')), '★★読み込みの途中で閉じたら、後から出てこない');
  // 3D の間に圏外・地図ごと閉じる
  await p.click('#btn-map3d'); f = await inner(); await p.evaluate(() => window.dispatchEvent(new Event('offline'))); await f.click('#back'); await p.waitForTimeout(100); ok(await p.evaluate(() => !gbase.on && !gbase.rest && !!baseTileLayer), '★★3D の間に圏外になっても、閉じれば元の地図'); await press(); await p.waitForFunction(() => gbase.on);
  await p.click('#btn-map3d'); await inner(); await p.evaluate(() => closeMap()); await p.waitForTimeout(100); ok(await p.evaluate(() => !g3d.open && !document.querySelector('#g3d-overlay iframe')), '★地図ごと閉じても残らない');
  await ctx.close();
})();
await Promise.all([A, B, C, D]);
ok(errors.length === 0, 'ページ内エラーが無い', errors);
await browser.close();
if (fails.length) { console.log(`FAILED ${fails.length}件:`); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GBASE SMOKE PASSED');
