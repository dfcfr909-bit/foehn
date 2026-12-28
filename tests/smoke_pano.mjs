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
const vn = P.newView(LAT, LON, 2, 4); P.ray(vn, 0, () => NaN);
ok(vn.top.every(a => a[0] === -90), '★欠けた標高は飛ばす（0m の海にしない）');
ok(Number.isNaN(P.sampler(new Map())(13, 1.5, 1.5)) && P.sampler(new Map([['13/1/1', null]]))(13, 1.5, 1.5) === 0, '★★取れなかった所は欠け・404 は海（0m）');

/* ---- 画面 ---- */
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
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
  if (/xyz\/dem_png\//.test(u)) { dem.push(u); return mode === 'off' || (mode === 'foot' && u.includes('/dem_png/13/')) || (mode === 'part' && dem.length % 5 === 0) ? r.fulfill({ status: 504, body: '' }) : r.fulfill({ contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: png }); }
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
await page.evaluate(() => map3dOnStopTracking());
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
