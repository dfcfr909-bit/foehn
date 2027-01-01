/* いつもの地図（2D）を、iPhone のホーム画面アプリで画面の下端まで伸ばす（v4.238.0・ADR-0036）。
   ⚠ 伸ばした所が実際に描かれるかは、実機でしか分からない。ここでは伸ばす量と、操作の位置が動かないことを見る */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), V = f => fs.readFileSync(path.join(ROOT, 'vendor', f), 'utf8');
const APP = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const H = 800, SH = 859, GAP = SH - H;
const fails = [], errors = [], ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 400)}` : '')); };
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const GOOGLE = `(() => { class Map { constructor(el) { el.innerHTML = '<div class="gm-style" style="position:absolute;inset:0"></div>'; } addListener() {} moveCamera(c) { window.__cam = c; } setMapTypeId() {} }
  class TrafficLayer { setMap() {} } window.google = { maps: { Map, TrafficLayer } }; window.gbaseReady(); })();`;
async function open(standalone) {
  const ctx = await browser.newContext({ viewport: { width: 393, height: H }, screen: { width: 393, height: SH }, hasTouch: true, isMobile: true }), p = await ctx.newPage();
  p.on('pageerror', e => errors.push(e.message));
  await ctx.route('**/*', r => { const u = r.request().url();
    if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: APP.replace('</head>', '<style>:root { --sa-top: 59px !important; --sa-bottom: 34px !important; }</style></head>') });
    if (u.startsWith('https://maps.googleapis.com/')) return r.fulfill({ contentType: 'text/javascript', body: GOOGLE });
    if (u.includes('uPlot.iife.min.js')) return r.fulfill({ contentType: 'text/javascript', body: V('uPlot.iife.min.js') });
    if (/leaflet\/leaflet\.(js|css)$/.test(u)) return r.fulfill({ contentType: u.endsWith('js') ? 'text/javascript' : 'text/css', body: V('leaflet/' + u.split('/').pop()) });
    if (u.includes('api.open-meteo.com')) return r.fulfill({ contentType: 'application/json', body: '{}' });
    return r.fulfill({ status: 404, body: '' }); });
  // ⚠ setViewportSize は screen の大きさまで変えるので、端末の大きさを固定する
  await ctx.addInitScript(s => { const up = () => innerHeight > innerWidth || innerWidth === 393; Object.defineProperty(screen, 'width', { get: () => up() ? 393 : 852 }); Object.defineProperty(screen, 'height', { get: () => up() ? 859 : 393 }); if (s) Object.defineProperty(navigator, 'standalone', { value: true }); localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' })); localStorage.setItem('gmapTrial.key', 'demo_key_for_test_0123456789'); }, standalone);
  await p.goto('https://sotoki.test/'); await p.waitForTimeout(500);
  return { ctx, p };
}
const M = () => { const b = q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.top, r.bottom].map(v => Math.round(v * 10) / 10); };
  return { map: b('#map'), stage: b('#map-stage'), home: b('#btn-home'), work: b('#btn-work'), attr: b('#map-attribution'), size: leafletMap ? leafletMap.getSize().y : 0, doc: document.documentElement.getBoundingClientRect().height, clip: getComputedStyle(document.getElementById('app')).overflowY }; };

{
  const { ctx, p } = await open(true);
  const g = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect().top; return [r('#btn-home'), r('#btn-work')]; });
  await p.evaluate(() => openMap()); await p.waitForTimeout(400);
  let m = await p.evaluate(M);
  ok(m.map[0] === 0 && m.map[1] === SH && m.size === SH && m.doc === SH, '★★地図は上から端末の下端まで', m);
  ok(Math.abs(m.home[0] - g[0]) <= 1 && Math.abs(m.work[0] - g[1]) <= 1, '★★🏠・🏥 はグラフの画面と同じ位置', { m, g });
  ok(m.attr[1] <= H, '★★出典は、伸ばした所に置かない', m);
  const low = await p.evaluate(h => [...document.querySelectorAll('#map-stage button, #map-stage a')].filter(e => e.offsetWidth && !e.closest('#layer-panel, #gpx-panel') && e.getBoundingClientRect().bottom > h).map(e => e.id || e.className), H);
  ok(!low.length, '★★押すものは、伸ばした所に置かない', low);
  // ⚠ elementFromPoint は画面の外を見られないので、切り抜きの有無と位置で見る
  const shut = await p.evaluate(() => ({ clip: getComputedStyle(document.getElementById('map-stage')).overflowY, top: document.getElementById('layer-panel').getBoundingClientRect().top }));
  ok(shut.clip === 'hidden' && shut.top >= SH, '★★閉じたレイヤーの一覧が下にのぞかない', shut);
  // パネルは下端まで。最後の中身は伸ばした所より上
  await p.evaluate(() => { toggleLayerPanel(); }); await p.waitForTimeout(900);
  const pan = await p.evaluate(() => { const b = document.getElementById('layer-panel-body'); b.scrollTop = 1e6; return [document.getElementById('layer-panel').getBoundingClientRect().bottom, document.getElementById('layer-opens').getBoundingClientRect().bottom]; });
  ok(Math.abs(pan[0] - SH) < 1 && pan[1] <= H, '★★レイヤーの一覧は下端まで。最後の中身は伸ばした所より上', pan);
  await p.evaluate(() => closeLayerPanel());
  // 進行方向を上に：画面の対角線を覆う
  const diag = await p.evaluate(() => { setHeadingUp(true); const w = document.getElementById('map').offsetWidth; setHeadingUp(false); return w; });
  ok(diag >= Math.hypot(393, SH), '★★回しても、伸ばした地図の四隅を覆う', diag);
  // 重なる画面
  for (const q of ['#wxmap-overlay', '#fav-overlay', '#rank-overlay', '#coord-sheet', '#gmap-key']) ok((await p.evaluate(x => getComputedStyle(document.querySelector(x)).boxShadow, q)).includes(`0px ${GAP}px 0px 0px`), '★★上に開く画面の下に、地図がのぞかない', q);
  ok(await p.evaluate(() => { const h = document.documentElement; h.classList.add('pano-on'); const v = getComputedStyle(document.getElementById('map')).visibility; h.classList.remove('pano-on'); return v; }) === 'hidden', '★山座同定の下に、地図がのぞかない');
  // Google の下地
  const pt = () => { const q = leafletMap.latLngToContainerPoint([36.8, 138.9]); return [q.x, q.y].map(v => Math.round(v * 10) / 10); };
  const p0 = await p.evaluate(pt);
  await p.evaluate(() => toggleGbase()); await p.waitForFunction(() => gbase.on); await p.waitForTimeout(300);
  m = await p.evaluate(M); const gb = await p.evaluate(() => { const r = document.getElementById('gbase').getBoundingClientRect(); return [r.top, r.bottom]; });
  ok(m.map[1] === SH - 24 && m.size === SH - 24 && Math.abs(gb[1] - (SH - 24)) < 1, '★★Google の地図は下端 24px を残す（ロゴが角の丸みで欠けない）', { m, gb });
  ok(m.attr[1] <= SH - 24 - 30 && Math.abs(m.home[0] - g[0]) <= 1, '★★Google のロゴに重ねず、🏠 の位置も変わらない', m);
  const p1 = await p.evaluate(pt); ok(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) <= 1, '★下地を切り替えても、図が画面の上でずれない', [p0, p1]);
  const cam = await p.evaluate(() => { const a = leafletMap.project(leafletMap.getCenter(), 18), b = leafletMap.project([__cam.center.lat, __cam.center.lng], 18); return a.distanceTo(b); }); ok(cam < 1.5, '★★Google の中心も合う', cam);
  await p.evaluate(() => { document.getElementById('map-attribution').style.height = '70px'; }); await p.waitForTimeout(200); m = await p.evaluate(M);
  ok(m.attr[1] <= H && m.attr[1] <= SH - 54, '★★出典が長くても、ロゴに重ねず、伸ばした所にも置かない', m);
  await p.evaluate(() => { document.getElementById('map-attribution').style.height = ''; toggleGbase(); }); await p.waitForTimeout(200);
  ok((await p.evaluate(M)).map[1] === SH, '★元の下地に戻すと、また下端まで');
  // 伸ばした後に iPhone が端末の高さを返しても、元に戻らない（実機 2027-01-01・白い帯が残った）
  await p.evaluate(h => { window.__ih = Object.getOwnPropertyDescriptor(window, 'innerHeight'); Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => h }); window.dispatchEvent(new Event('resize')); }, SH); await p.waitForTimeout(300); m = await p.evaluate(M);
  ok(m.map[1] === SH && m.doc === SH && m.attr[1] <= H, '★★伸ばした後に測り直しても、下端まで', m);
  const d3 = await p.evaluate(() => { const o = document.getElementById('g3d-overlay'), f = o.appendChild(document.createElement('iframe')); o.classList.add('open'); const a = o.getBoundingClientRect(), b = f.getBoundingClientRect(); f.remove(); o.classList.remove('open'); return [a.top, a.bottom, b.bottom]; });
  ok(d3.join() === [0, SH, SH - 24].join(), '★★🏪 の間の 3D も下端まで（ロゴのぶん 24px だけ残す）', d3);
  await p.evaluate(() => { toggleLayerPanel(); }); ok(/余り 59・地図の下端 859・伸ばす する/.test(await p.textContent('#layer-fit')), '★測った値をレイヤーの一覧で見られる', await p.textContent('#layer-fit')); await p.evaluate(() => { closeLayerPanel(); Object.defineProperty(window, 'innerHeight', __ih); });
  // 入力中に画面が縮んでも動かない
  await p.focus('#map-search-input'); await p.setViewportSize({ width: 393, height: 500 }); await p.waitForTimeout(250);
  ok(await p.evaluate(() => document.documentElement.style.getPropertyValue('--map3d-gap')) === GAP + 'px', '★★文字の入力中は測り直さない');
  await p.evaluate(() => document.activeElement.blur()); await p.setViewportSize({ width: 393, height: H }); await p.waitForTimeout(400);
  ok((await p.evaluate(M)).map[1] === SH, '★入力を終えると、下端まで');
  // ページがずれたまま残らない
  await p.evaluate(() => window.scrollTo(0, 40)); await p.waitForTimeout(200); ok(await p.evaluate(() => scrollY) === 0, '★★ページが上へずれたまま残らない');
  // 横向き
  await p.setViewportSize({ width: 852, height: 393 }); await p.waitForTimeout(400); m = await p.evaluate(M);
  ok(m.map[1] === 393 && m.doc === 393, '★横向きでは伸ばさない', m);
  await p.setViewportSize({ width: 393, height: H }); await p.waitForTimeout(400); ok((await p.evaluate(M)).map[1] === SH, '★縦に戻すと、また下端まで');
  await p.evaluate(() => closeMap()); m = await p.evaluate(M);
  ok(m.doc === H && m.clip === 'hidden' && Math.abs(m.home[0] - g[0]) < 0.5, '★★閉じるとグラフの画面は元どおり', m);
  await ctx.close();
}
{ // ブラウザの中：今までどおり
  const { ctx, p } = await open(false); await p.evaluate(() => openMap()); await p.waitForTimeout(400); const m = await p.evaluate(M);
  ok(m.map[1] === H && m.doc === H && m.clip === 'hidden', '★★ホーム画面のアプリでなければ伸ばさない', m); await ctx.close();
}
ok(errors.length === 0, 'ページ内エラーが無い', errors);
await browser.close();
if (fails.length) { console.log(`FAILED ${fails.length}件:`); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('MAPFIT SMOKE PASSED');
