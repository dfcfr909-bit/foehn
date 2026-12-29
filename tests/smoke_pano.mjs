/* 眺め（v4.210.0・ADR-0025）。計算は panoCore だけを取り出して作り物の地形で、画面は作り物の標高タイルで見る。通信はしない */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), NM = path.join(ROOT, 'tests/node_modules');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const fails = [], ok = (c, l, x) => { if (!c) fails.push(l + (x !== undefined ? ` … ${JSON.stringify(x).slice(0, 300)}` : '')); };

/* ---- 計算だけ（単独で動く＝ほかのグローバルに触っていない） ---- */
const s = HTML.indexOf('const panoCore = (() => {'), e = HTML.indexOf('\n})();', s) + 6;
const box = vm.createContext({}); vm.runInContext(HTML.slice(s, e) + '; this.P = panoCore;', box); const P = box.P;
ok(Math.abs(P.angle(0, 0, 100000) + 0.391) < 0.005, '★★100km 先は、丸みと屈折で約0.39°下がる', P.angle(0, 0, 100000));
const LAT = 36.9, LON = 139.2, b = P.bearing(LAT, LON, 37.9, 139.2);
ok(Math.abs(b.d - 111195) < 50 && (b.az < 0.01 || b.az > 359.99), '★距離と方位（真北）', b);
ok(Math.abs(P.bearing(LAT, LON, 36.9, 139.4).az - 90) < 0.2, '★方位（東）');
const keys = P.tilesFor(LAT, LON);
ok(keys.length > 40 && keys.length < 130, '★★タイルは百枚前後まで', keys.length);
const llOf = (z, x, y) => { const n = 2 ** z; return [Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n))) * 180 / Math.PI, x / n * 360 - 180]; };
// 北 5km に高さ 800m の壁（幅は東西 ±2km）
const wall = (z, x, y) => { const [la, lo] = llOf(z, x, y); return la > 36.945 && la < 36.949 && Math.abs(lo - LON) < 0.022 ? 800 : 0; };
const v = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v, i, wall);
const names = P.peaks(v, [[37.0, 139.2, 1000, '隠れる山'], [37.0, 139.2, 3000, '越える山'], [36.8, 139.2, 1000, '南の山'], [36.7, 139.2, null, '標高なし'], [36.0, 142.5, 9000, '遠すぎる']]).map(p => p.name);
ok(names.join() === '越える山,南の山', '★★手前の壁に隠れる山は出さず、越える山・遮るものの無い山は出す', names);
ok(Math.max(...v.top.map(a => a[0])) > 8 && Math.max(...v.top.map(a => a[180])) < 0, '★壁は北にだけ立つ');
// 升目の間を補う（階段にしない）・タイルの境でも途切れない
const ramp = o => Float32Array.from({ length: 65536 }, (_, i) => (i % 256) + o), sm = P.sampler(new Map([['13/1/1', ramp(0)], ['13/2/1', ramp(256)]]));
const xs = Array.from({ length: 41 }, (_, i) => sm(13, 1.98 + i / 1000, 1.5)), dx = xs.slice(1).map((x, i) => x - xs[i]);
ok(dx.every(d => Math.abs(d - 0.256) < 0.01), '★★標高は升目の間もタイルの境もなめらかに変わる', [Math.min(...dx), Math.max(...dx)]);
P.link(v); const segs = i => Array.from({ length: (v.at[i + 1] - v.at[i]) / 5 }, (_, j) => Array.from(v.seg.slice(v.at[i] + j * 5, v.at[i] + j * 5 + 5)));
ok(v.ridge[0].length === 1 && v.ridge[0][0][2] === 1 && segs(0).length === 1 && Math.abs(segs(0)[0][1] - segs(0)[0][2]) < 0.3, '★★壁の上の線は1本で、隣の方位とつながる', [v.ridge[0], segs(0)]);
// 手前の丘（1km・60m）と奥の山（10km・1500m）：2本の尾根になり、奥だけ・手前だけにならない
const hills = (z, x, y) => { const [la, lo] = llOf(z, x, y), d = P.bearing(LAT, LON, la, lo).d; return Math.max(0, 60 - Math.abs(d - 1000) * 0.3) + Math.max(0, 1500 - Math.abs(d - 10000) * 0.5); };
const v2 = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v2, i, hills); P.link(v2);
ok(v2.ridge.every(r => r.length === 2 && r[0][0] < r[1][0]) && v2.seg.length / 5 === 720, '★★手前と奥の尾根が別々の線で一周つながる', [v2.ridge[10], v2.seg.length / 5]);
// 方位で距離が変わる尾根（北をまたいで一周）：つなぎ目の n-1 → 0 も含めて、つながる値は隣の方位の値そのもの
const wave = (z, x, y) => { const [la, lo] = llOf(z, x, y), q = P.bearing(LAT, LON, la, lo), c = 8000 + 2000 * Math.cos(q.az * Math.PI / 180); return Math.max(0, 1000 - Math.abs(q.d - c) * 0.5); };
const v3 = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v3, i, wave); P.link(v3);
const s3 = i => Array.from(v3.seg.slice(v3.at[i], v3.at[i + 1]));
ok(v3.at[360] === v3.seg.length && Array.from({ length: 360 }, (_, i) => i).every(i => { const q = s3(i); return q.length === 5 && q[0] === i && Math.abs(q[1] - v3.ridge[i][0][0]) < 1e-3 && Math.abs(q[2] - v3.ridge[(i + 1) % 360][0][0]) < 1e-3; }), '★★方位で形が変わっても、北のつなぎ目まで隣の尾根とつながる', [v3.at[360], v3.seg.length, s3(359), v3.ridge[0]]);
const vn = P.newView(LAT, LON, 2, 4); P.ray(vn, 0, () => NaN);
ok(vn.top.every(a => a[0] === -90), '★欠けた標高は飛ばす（0m の海にしない）');
ok(Number.isNaN(P.sampler(new Map())(13, 1.5, 1.5)) && P.sampler(new Map([['13/1/1', null]]))(13, 1.5, 1.5) === 0, '★★取れなかった所は欠け・404 は海（0m）');

/* ---- 画面 ---- */
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true });
const page = await ctx.newPage(), errors = [], dem = []; page.on('pageerror', x => errors.push(x.message));
await page.setContent('<canvas id="c" width="256" height="256"></canvas>');
const png = Buffer.from(await page.evaluate(() => { const c = document.getElementById('c'), g = c.getContext('2d'); g.fillStyle = 'rgb(1,134,160)'; g.fillRect(0, 0, 256, 256); return c.toDataURL().split(',')[1]; }), 'base64');   // 1000m
let mode = 'ok';
const file = (r, f, t) => r.fulfill({ contentType: t, body: fs.readFileSync(f) });
await page.route('**/*', async r => { const u = r.request().url();
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (/uPlot\.iife/.test(u)) return file(r, NM + '/uplot/dist/uPlot.iife.min.js', 'application/javascript');
  if (/vendor\/leaflet\/leaflet\.js/.test(u)) return file(r, NM + '/leaflet/dist/leaflet.js', 'application/javascript');
  if (u.endsWith('/data/peaks.json')) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ items: [[37.0, 139.2, 2500, '北の<b>山'], [36.9, 139.5, 2500, '東の山']] }) });
  if (/xyz\/dem_png\//.test(u)) { dem.push(u); return mode === 'off' || (mode === 'foot' && u.includes('/dem_png/14/')) || (mode === 'part' && dem.length % 5 === 0) ? r.fulfill({ status: 504, body: '' }) : r.fulfill({ contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: png }); }
  if (u.includes('api.open-meteo')) return r.fulfill({ contentType: 'application/json', body: '{}' });
  return r.fulfill({ status: 404, body: '' }); });
await page.goto('https://sotoki.test/'); await page.waitForTimeout(300);
ok(dem.filter(u => /\/dem_png\/(8|9|10|11|12)\//.test(u)).length === 0, '★★起動では眺めのタイルを取りに行かない');
const open = async () => { await page.evaluate(() => openPano()); await page.waitForFunction(() => !panoState.busy, null, { timeout: 40000 }); await page.waitForTimeout(150); };
const msg = () => page.evaluate(() => document.getElementById('pano-msg').textContent);
await page.evaluate(() => { state.lat = 36.9; state.lon = 139.2; state.name = 'テスト地点'; });
await open();
let o = await page.evaluate(() => ({ g: panoState.ground, n: panoState.peaks.length, shown: panoState.shown, at: document.getElementById('pano-at').textContent }));
ok(o.g === 1000 && o.n === 2 && o.shown.join() === '北の<b>山', '★★北を向くと北の山だけ名前が出る', o);
ok(/標高 1000m/.test(o.at) && await msg() === '', '★足元の標高を出す', o);
await page.evaluate(() => panoEye(1)); await page.waitForFunction(() => !panoState.busy);
ok(await page.evaluate(() => panoState.view.eye) === 1010, '★目の高さを上げると計算し直す');
await page.evaluate(() => { panoEye(1); panoEye(1); }); await page.waitForFunction(() => !panoState.busy); ok(/＋100m.*戻す/.test(await page.textContent('#pano-eye')), '★★いまの目の高さと戻し方を出す', await page.textContent('#pano-eye'));
await page.evaluate(() => panoEye(1));
ok(await page.evaluate(() => { const b = panoState.busy; document.getElementById('pano-eye').click(); return b; }), '前提：計算中に押している'); await page.waitForFunction(() => !panoState.busy);
ok(await page.evaluate(() => panoState.eye === 0 && panoState.view.eye === 1002) && /＋2m.*目の高さ/.test(await page.textContent('#pano-eye')), '★★1回押すと＋2m に戻る（計算中に押しても）');
o = await page.evaluate(() => panoFame([{ name: '低い丘', lat: 35.7, lon: 139.8, ele: 21, d: 93000 }, { name: '有名', lat: 36.5, lon: 139.5, ele: 100, d: 90000 }, { name: '隣の峰', lat: 36.5005, lon: 139.495, ele: 60, d: 5000 }], { areas: [{ peaks: [{ name: '別名', lat: 36.5, lon: 139.5, elev: 105, hyakumeizan: true }] }] }).map(p => p.name + p.fame));
ok(o.join() === '有名3,隣の峰0', '★★低い丘は出さず、有名な山は残して優先する', o);
ok(await page.evaluate(() => getComputedStyle(document.body).backgroundColor === getComputedStyle(document.getElementById('pano-foot')).backgroundColor), '★画面の下に別の色の帯を出さない');
// 名前の優先：近い方角では高い山が勝つ（低い隣の峰に押し出されない）
o = await page.evaluate(async () => { const keep = panoState.peaks; panoState.peaks = [{ name: '低い隣', ele: 2011, d: 39000, az: 1, a: 2.6, over: .51, fame: 0 }, { name: '高い峰', ele: 2483, d: 41000, az: 0, a: 3.1, over: .24, fame: 0 }]; panoDrawNow(); const s = panoState.shown; panoState.peaks = keep; return s; });
ok(o.join() === '高い峰', '★近い方角では高い山の名前を出す', o);
// 指で回す
const box2 = await page.locator('#pano-cv').boundingBox();
await page.mouse.move(300, box2.y + 300); await page.mouse.down(); await page.mouse.move(200, box2.y + 300, { steps: 4 }); await page.mouse.up();
ok(Math.abs(await page.evaluate(() => panoState.az) - 12.8) < 0.5, '★左へ払うと右（東）を向く', await page.evaluate(() => panoState.az));
// 追従
o = await page.evaluate(async () => { const wait = async () => { await new Promise(r => setTimeout(r, 20)); while (panoState.busy) await new Promise(r => setTimeout(r, 20)); };
  const out = {}; locateMode = 'follow'; mapHeadingUp = true; headingKnown = true; headingDeg = 90; myPos = null;
  await panoToggleFollow(); await wait(); myPos = { lat: 36.9003, lon: 139.2, accuracy: 5 }; map3dOnGeo(); await wait(); out.first = panoState.view.lat;
  myPos = { lat: 36.9008, lon: 139.2, accuracy: 5 }; map3dOnGeo(); await wait(); out.near = panoState.view.lat;
  myPos = { lat: 36.905, lon: 139.2, accuracy: 5 }; map3dOnGeo(); await wait(); out.far = panoState.view.lat;
  map3dOnHeading(); await new Promise(r => setTimeout(r, 1200)); out.az = panoState.az; out.at = document.getElementById('pano-at').textContent; return out; });
ok(o.first === 36.9003 && /現在地/.test(o.at), '★★追従の最初の測位で現在地の眺めになる', o);
ok(o.near === 36.9003 && o.far === 36.905, '★★150m 動くまでは計算し直さず、超えたら計算し直す', o);
ok(Math.abs(o.az - 90) < 1.5, '★★端末の向きに合わせて回る', o.az);
await page.mouse.move(300, 400); await page.mouse.down(); await page.mouse.move(200, 400, { steps: 4 }); await page.mouse.up();
ok(await page.evaluate(() => panoState.follow && !panoState.turn && !document.getElementById('pano-turn').hidden), '★★指で回すと向きだけ離れ、戻すボタンが出る（追従は続く）');
// カメラの映像に重ねる
const near = (a, b, t = 0.01) => Math.abs(((a - b + 540) % 360) - 180) < t;
o = await page.evaluate(() => ({ up: panoCamPose(0, 90, 0), east: panoCamPose(270, 90, 0), sky: panoCamPose(0, 110, 0), down: panoCamPose(0, 60, 0), land: panoCamPose(0, 0, -90), c: panoProject(0, 10, 10, 500), r: panoProject(10, 0, 0, 500), u: panoProject(0, 5, 0, 500), back: panoProject(180, 0, 0, 500) }));
ok(near(o.up.az, 0) && near(o.up.alt, 0) && near(o.up.roll, 0) && near(o.east.az, 90), '★★立てて持つと、背面の向きが方位になる', o);
ok(near(o.sky.alt, 20) && near(o.down.alt, -30) && near(o.land.roll, 90) && near(o.land.alt, 0), '★★見上げる・見下ろす・横に倒すを区別する', o);
ok(Math.abs(o.c[1]) < 0.01 && Math.abs(o.r[0] - 88.16) < 0.1 && o.u[1] < 0 && o.back === null, '★★中心投影（右は右・上は上・後ろは出さない）', o);
await page.evaluate(() => panoTurnBack()); await page.click('#pano-cam'); await page.waitForFunction(() => panoCam.on && document.getElementById('pano-video').videoWidth > 0, null, { timeout: 8000 });
o = await page.evaluate(async () => { const fire = (alpha, beta, h) => { const e = new Event('deviceorientation'); Object.assign(e, { alpha, beta, gamma: 0, webkitCompassHeading: h }); window.dispatchEvent(e); }, px = () => document.getElementById('pano-cv').getContext('2d').getImageData(5, 100, 1, 1).data[3], out = {};
  const draw = async () => { panoDraw(); await new Promise(r => setTimeout(r, 80)); };
  fire(100, 100, 0); out.hint1 = document.getElementById('pano-msg').textContent; fire(100, 80, 0); out.hint2 = document.getElementById('pano-msg').textContent; await draw(); out.north = panoState.az; out.shown = panoState.shown; out.clear = px();
  fire(10, 80, 90); fire(10, 95, 270); await draw(); out.held = panoState.az;          // 水平より上では、方位センサーの跳びを拾わない（alpha の動きだけ）
  panoCam.off = null; panoCam.sure = false; const l = new Event('deviceorientation'), p = panoCamPose(40, 0, -85); Object.assign(l, { alpha: 40, beta: 0, gamma: -85, webkitCompassHeading: 123 }); window.dispatchEvent(l); out.land = [panoCam.az, panoCam.sure, p.alt];
  panoCam.off = null; panoCam.sure = false; fire(10, 80, 90);
  return out; });
ok(near(o.land[0], 123, 0.1) && o.land[1] && o.land[2] < 0, '★★横向きに立てたときの方位は、背面の向きとみなす（90° ずらさない）', o.land);
ok(near(o.north, 0, 0.1) && o.shown.join() === '北の<b>山' && o.clear === 0, '★★北を向けると北の山だけを、映像を隠さずに重ねる', o);
ok(/少し下へ/.test(o.hint1) && o.hint2 === '', '★★方位を合わせられない間はそう出し、合ったら消す', o);
ok(near(o.held, 90, 1), '★★カメラが上を向いて方位センサーが反転しても、向きは飛ばない', o);
await page.mouse.move(200, 300); await page.mouse.down(); await page.mouse.move(150, 320, { steps: 3 }); await page.mouse.up();
o = await page.evaluate(() => ({ az: panoCam.adjAz, alt: panoCam.adjAlt, t: document.getElementById('pano-turn').textContent, h: document.getElementById('pano-turn').hidden }));
ok(o.az > 0 && o.alt > 0 && o.t === 'ずれを戻す' && !o.h, '★★指で線を動かして合わせられ、戻せる', o);
await page.click('#pano-turn'); ok(await page.evaluate(() => panoCam.adjAz === 0 && panoCam.adjAlt === 0), '★ずれを戻す');
o = await page.evaluate(() => { const tr = panoCam.stream.getTracks()[0]; panoCamToggle(); return { st: tr.readyState, on: panoCam.on, cls: document.getElementById('pano-overlay').classList.contains('cam') }; });
ok(o.st === 'ended' && !o.on && !o.cls, '★★切るとカメラが止まる', o);
o = await page.evaluate(async () => { const md = navigator.mediaDevices, g0 = md.getUserMedia.bind(md); md.getUserMedia = async () => { throw Object.assign(new Error('x'), { name: 'NotAllowedError' }); }; await panoCamToggle(); const m = document.getElementById('pano-msg').textContent, on = panoCam.on;
  let tr; md.getUserMedia = async c => { const s = await g0(c); tr = s.getTracks()[0]; panoCamStop(); return s; }; await panoCamToggle(); md.getUserMedia = g0; panoMsg(''); return { m, on, st: tr.readyState, on2: panoCam.on }; });
ok(/許可されていません/.test(o.m) && !o.on, '★★許可が無ければ、そう出して元の眺めのまま', o);
ok(o.st === 'ended' && !o.on2, '★★許可を待つ間に閉じたら、カメラを残さない', o);
o = await page.evaluate(async () => { const md = navigator.mediaDevices, g0 = md.getUserMedia.bind(md), trs = []; let hid = false; Object.defineProperty(document, 'hidden', { configurable: true, get: () => hid });
  const vis = async h => { hid = h; document.dispatchEvent(new Event('visibilitychange')); await new Promise(r => setTimeout(r, 400)); }, live = () => trs.filter(t => t.readyState === 'live').length, out = [];
  md.getUserMedia = async c => { const s = await g0(c); trs.push(s.getTracks()[0]); return s; };
  hid = true; await panoCamToggle(); out.push(panoCam.on, live()); hid = false;
  await panoCamToggle(); out.push(panoCam.on, live()); await vis(true); out.push(live()); await vis(false); out.push(live()); await vis(true); vis(false); await vis(true); out.push(live()); await vis(false); out.push(live());
  panoCamStop(); out.push(live()); delete document.hidden; md.getUserMedia = g0; return out; });
ok(o.join() === 'false,0,true,1,0,1,0,1,0', '★★画面を隠すと止まり、戻すと1つだけ動き、切ると残らない', o);
await page.evaluate(() => { panoState.turn = true; panoPaint(); map3dOnStopTracking(); });
ok(await page.evaluate(() => !panoState.follow), '★追跡が止まると追従も外れる');
// 計算中に動いたら、終わってからもう一度・3D の追従と揃う・足元が取れないとき
o = await page.evaluate(async () => { const wait = async () => { await new Promise(r => setTimeout(r, 20)); while (panoState.busy) await new Promise(r => setTimeout(r, 20)); };
  const out = {}, map0 = map3dState.map, set0 = map3dSetFollow; map3dState.map = { getBearing: () => 0 }; map3dSetFollow = on => { map3dState.follow = on; };
  await panoToggleFollow(); out.on = map3dState.follow; await wait();
  myPos = { lat: 36.91, lon: 139.2, accuracy: 5 }; panoOnGeo(); myPos = { lat: 36.92, lon: 139.2, accuracy: 5 }; panoOnGeo(); await wait(); out.lat = panoState.view.lat;
  await panoToggleFollow(); out.off = map3dState.follow; await wait();
  map3dState.map = map0; map3dSetFollow = set0; return out; });
ok(o.on === true && o.off === false, '★★眺めの追従の入れ外しは 3D の追従と揃う', o);
ok(o.lat === 36.92, '★★計算中に動いた分を捨てない', o);
// 横向きで重ならない・閉じる・取れないとき
await page.setViewportSize({ width: 800, height: 390 }); await page.waitForTimeout(150);
ok(await page.evaluate(() => { const r = [...document.querySelectorAll('#pano-overlay button')].filter(b => b.offsetParent).map(b => b.getBoundingClientRect());
  return r.every((a, i) => a.top >= 0 && a.bottom <= innerHeight && r.every((b, j) => i === j || a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)); }), '★横向きでもボタンが重ならず画面の中');
await page.evaluate(() => closePano());
ok(await page.evaluate(() => !document.getElementById('pano-overlay').classList.contains('open') && panoTiles.size === 0 && !panoState.view && !document.documentElement.classList.contains('pano-on')), '★閉じたら標高の配列を捨てる');
mode = 'off'; await open(); ok(/取得できませんでした/.test(await msg()) && await page.evaluate(() => !panoState.view), '★★全部取れなければ、そう出す（平らな眺めを見せない）', await msg());
await page.evaluate(() => closePano()); mode = 'foot'; await open(); ok(/足元の標高が分からない/.test(await msg()) && await page.evaluate(() => !panoState.view), '★★足元の標高が無ければ 0m で計算しない', await msg());
await page.evaluate(() => closePano()); mode = 'part'; dem.length = 0; await open(); ok(/地形の一部（\d+枚）/.test(await msg()), '★★一部だけ取れなければ、抜けうることを出す', await msg());
ok(errors.length === 0, 'ページのエラーが無い', errors);
await browser.close();
if (fails.length) { console.log('✗ smoke_pano'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('✓ smoke_pano（眺め：計算・隠れ判定・追従・取れないとき）');
