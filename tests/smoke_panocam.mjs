/* 山座同定のカメラと、裏の 3D の地図（v4.232.0）。
 *
 * ⚠⚠ カメラの間は 3D（WebGL）を片付ける。両方を持つと iPhone の記憶の上限に当たり、ページごと読み直されて天気グラフに戻る（実機の報告からの見立て）。
 * ⚠⚠ それでも読み直されたら、天気グラフではなく山座同定に戻す。カメラは勝手に点けない。
 * ⚠ 山座同定を閉じたら、3D は片付ける前と同じ見え方で作り直す。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), NM = ROOT + '/tests/node_modules';
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, permissions: ['geolocation'], geolocation: { latitude: 36.9, longitude: 139.2 } });
const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
await page.setContent('<canvas id="c" width="256" height="256"></canvas>');
const png = Buffer.from(await page.evaluate(() => { const c = document.getElementById('c'), g = c.getContext('2d'); g.fillStyle = 'rgb(1,134,160)'; g.fillRect(0, 0, 256, 256); return c.toDataURL().split(',')[1]; }), 'base64');   // 平らな 1000m
const file = (r, f, t) => r.fulfill({ contentType: t, body: fs.readFileSync(f) }), JS = 'application/javascript';
let slow = 0;
await page.route('**/*', async r => {
  const u = r.request().url(), m = u.match(/\/vendor\/maplibre\/([\w.-]+?)(\?|$)/);
  if (u === 'https://sotoki.test/') return file(r, ROOT + '/sotoki_v4.html', 'text/html');
  if (m && slow) await new Promise(z => setTimeout(z, slow));
  if (m) return file(r, NM + '/maplibre-gl/dist/' + m[1], m[1].endsWith('.css') ? 'text/css' : JS);
  if (/uPlot\.iife/.test(u)) return file(r, NM + '/uplot/dist/uPlot.iife.min.js', JS);
  if (/vendor\/leaflet\/leaflet\.js/.test(u)) return file(r, NM + '/leaflet/dist/leaflet.js', JS);
  if (/vendor\/leaflet\/leaflet\.css/.test(u)) return file(r, NM + '/leaflet/dist/leaflet.css', 'text/css');
  if (u.endsWith('/data/peaks.json')) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ items: [[37.0, 139.2, 2500, '北の山']] }) });
  if (/cyberjapandata\.gsi\.go\.jp/.test(u)) return r.fulfill({ contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: png });
  if (u.includes('api.open-meteo')) return r.fulfill({ contentType: 'application/json', body: '{}' });
  return r.fulfill({ status: 404, body: '' });
});
await page.addInitScript(() => { if (!localStorage.getItem('sotoki_last')) localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.9, lon: 139.2, name: 'テスト地点' })); });
const idle = () => page.waitForFunction(() => panoState.open && !panoState.busy && panoState.view, null, { timeout: 40000 });
const map3d = () => page.waitForFunction(() => map3dState.map && !map3dState.opening, null, { timeout: 20000 });
const look = () => page.evaluate(() => { const m = map3dState.map; return m && { lat: +m.getCenter().lat.toFixed(3), z: +m.getZoom().toFixed(1), p: Math.round(m.getPitch()), b: Math.round(m.getBearing()), base: map3dState.base }; });
const near = (a, b) => !!a && !!b && Math.abs(a.lat - b.lat) < 0.01 && Math.abs(a.z - b.z) < 0.2 && Math.abs(a.p - b.p) < 3 && Math.abs(a.b - b.b) < 3 && a.base === b.base;

await page.goto('https://sotoki.test/'); await page.waitForTimeout(500);
ok(await page.evaluate(() => !panoState.open && !isMapOpen()), '★ふつうの起動では、山座同定を開かない');
await page.evaluate(() => { openMap(); }); await page.waitForTimeout(400);
await page.evaluate(() => openMap3d()); await map3d();
await page.evaluate(() => { setMap3dBase('photo'); map3dState.map.jumpTo({ center: [139.25, 36.95], zoom: 12.5, bearing: 40, pitch: 55 }); });
const v0 = await look();
await page.evaluate(() => openPano()); await idle();
ok(await page.evaluate(() => !!map3dState.map), '前提：山座同定を開いただけでは、裏の 3D は残る');

/* 1. カメラの間は 3D を片付ける（getUserMedia を呼ぶ時点で、もう無い） */
let o = await page.evaluate(async () => {
  const md = navigator.mediaDevices, g0 = md.getUserMedia.bind(md); let at = null;
  md.getUserMedia = c => { at = { map: !!map3dState.map, mark: !!sessionStorage.getItem('pano_cam_on.v1'), canvas: document.querySelectorAll('#map3d-stage canvas').length }; return g0(c); };
  await panoCamToggle(); md.getUserMedia = g0; return { at, on: panoCam.on, follow: map3dState.follow && panoState.follow };
});
ok(o.at && !o.at.map && o.at.canvas === 0, '★★★カメラを求める前に、裏の 3D（WebGL）を片付ける', o);
ok(o.on && o.at.mark && o.follow, '★★カメラが点き、戻るための目印を置き、追従は 3D とそろう', o);

/* 2. 切っても 3D は作らない。閉じたら作り直す */
await page.evaluate(() => panoCamToggle());
ok(await page.evaluate(() => !panoCam.on && !map3dState.map && !sessionStorage.getItem('pano_cam_on.v1')), '★★切ったら目印を消す・3D はまだ作らない');
await page.evaluate(() => panoToggleFollow());                         // 追従をやめて、見ていた位置がそのまま戻るかを見る
await page.evaluate(() => closePano()); await map3d();
const v1 = await look();
ok(near(v0, v1), '★★★閉じたら、片付ける前と同じ見え方の 3D に戻る', [v0, v1]);
ok(await page.evaluate(() => isMap3dOpen() && !map3dState.parked && !map3dState.follow), '★3D の画面のまま・追従は勝手に入らない');

/* 3. 許可されなかったとき：目印を残さない・閉じれば 3D に戻る */
await page.evaluate(() => openPano()); await idle();
await page.evaluate(async () => { const md = navigator.mediaDevices, g0 = md.getUserMedia; md.getUserMedia = async () => { throw Object.assign(new Error('x'), { name: 'NotAllowedError' }); }; await panoCamToggle(); md.getUserMedia = g0; });
ok(await page.evaluate(() => !panoCam.on && !sessionStorage.getItem('pano_cam_on.v1') && panoState.open), '★★許可されなければ、目印を残さず山座同定のまま');
/* 山座同定ごと 3D を閉じたら、3D を作り直さない */
await page.evaluate(() => closeMap3d()); await page.waitForTimeout(600);
ok(await page.evaluate(() => !map3dState.map && !map3dState.parked && !isMap3dOpen() && !panoState.open), '★★3D ごと閉じたら、裏で作り直さない');

/* 4. カメラの途中でページが読み直された */
await page.evaluate(() => openMap3d()); await map3d(); await page.evaluate(() => openPano()); await idle();
await page.evaluate(() => panoCamToggle()); ok(await page.evaluate(() => panoCam.on), '前提：カメラが点いている');
await page.reload(); await idle(); await page.waitForTimeout(200);
o = await page.evaluate(() => ({ pano: document.getElementById('pano-overlay').classList.contains('open'), cam: panoCam.on, map: !!map3dState.map, stream: !!panoCam.stream, msg: document.getElementById('pano-msg').textContent, mark: sessionStorage.getItem('pano_cam_on.v1') }));
ok(o.pano && !o.cam && !o.stream && !o.map && /読み直された/.test(o.msg) && !o.mark, '★★★読み直されたら山座同定に戻り、そう出す。カメラは勝手に点けない', o);
await page.click('#pano-close'); await map3d(); ok(await page.evaluate(() => isMap3dOpen() && isMapOpen()), '★★戻った後に閉じると、3D → 地図の順に戻れる');
await page.reload(); await page.waitForTimeout(700);
ok(await page.evaluate(() => !panoState.open && !isMapOpen()), '★★もう一度読み直しても、くり返し開かない');

/* 5. 3D の部品を読んでいる途中でカメラを押した：後から 3D を作らない（両方を持たない） */
slow = 1500;
await page.evaluate(() => { openMap(); openMap3d(); openPano(); }); await page.waitForFunction(() => map3dState.opening);
await page.evaluate(() => panoCamToggle());
o = await page.evaluate(() => ({ on: panoCam.on, opening: map3dState.opening })); ok(o.on && o.opening, '前提：部品の読み込みより先にカメラが点いた', o);
await page.waitForFunction(() => !map3dState.opening, null, { timeout: 20000 }); await page.waitForTimeout(300);
ok(await page.evaluate(() => panoCam.on && !map3dState.map && !!map3dState.parked), '★★★読み込みの途中でカメラを使い始めたら、3D を後から作らない');
await page.evaluate(() => closePano()); await map3d(); ok(await page.evaluate(() => isMap3dOpen() && map3dState.follow), '★★閉じたら 3D を作る（追従のまま）');

/* 6. 戻す先の地点が無い起動では、目印を捨てる */
await ctx.clearPermissions();
await page.addInitScript(() => localStorage.removeItem('sotoki_last'));
await page.evaluate(() => sessionStorage.setItem('pano_cam_on.v1', String(Date.now())));
await page.reload(); await page.waitForTimeout(500);
ok(await page.evaluate(() => !panoState.open && !sessionStorage.getItem('pano_cam_on.v1')), '★★前回の地点が無ければ戻さず、目印も残さない');

ok(!errors.length, 'ページのエラーが無い', errors);
await browser.close();
if (fails.length) { console.log('✗ smoke_panocam'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('✓ smoke_panocam（カメラの間は裏の 3D を片付ける・閉じたら同じ見え方で戻る・読み直されたら山座同定に戻る）');
