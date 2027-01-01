/* Google の3D地図の試作（gmap3d_trial.html・#210・ADR-0037）。Google の部品は作り物（本物の見え方・重さは、キーを入れた実機でしか確かめられない）。
   ⚠ いちばん大事なのは、押すまで Google へ取りに行かないこと・Google 以外の地図を一緒に出さないこと・下の端のロゴに重ねないこと */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), HTML = fs.readFileSync(path.join(ROOT, 'gmap3d_trial.html'), 'utf8');
const fails = [], errors = [], ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 400)}` : '')); };
const KEY = 'demo_key_for_test_0123456789';
const APP = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
for (const k of ['gmapTrial.key', 'gmapTrial.count']) ok(APP.includes(`'${k}'`) && HTML.includes(`'${k}'`), '★キーと回数の控えは本体の 🏪 と共通', k);
ok(!/\d(dvh|svh|lvh|vh)\b/.test(HTML.replace(/\/\*[\s\S]*?\*\//g, '')), '★★地図の高さを dvh で決めない（iPhone で下へはみ出し、Google のロゴが切れた）');
ok(!/\/xyz\/(std|pale|seamlessphoto)|tile\.openstreetmap|arcgisonline|openfreemap/.test(HTML), '★★Google 以外の地図を読まない');
ok(fs.readFileSync(path.join(ROOT, 'about.html'), 'utf8').includes('href="gmap3d_trial.html"'), '★about から開ける');
const GOOGLE = `(() => { const g = window.__g = { fly: [] };
  class Map3DElement extends HTMLElement { constructor(o) { super(); Object.assign(this, o); g.map = this; g.opt = o; } flyCameraTo(o) { g.fly.push(o); Object.assign(this, o.endCamera, { range: o.endCamera.range * 1.3, tilt: o.endCamera.tilt - 2 }); } }
  class Marker3DElement extends HTMLElement { constructor(o) { super(); Object.assign(this, o); } }
  customElements.define('x-map', Map3DElement); customElements.define('x-mark', Marker3DElement);
  window.google = { maps: { importLibrary: async () => ({ Map3DElement, Marker3DElement }) } }; window.gmap3dReady(); })();`;
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 393, height: 793 }, permissions: ['geolocation'], geolocation: { latitude: 36.9, longitude: 139.8, accuracy: 20 } });
const p = await ctx.newPage(), reqs = []; let mode = 'ok', dem = null, demWait = 0; p.on('pageerror', e => errors.push(e.message));
await ctx.route('**/*', r => { const u = r.request().url();
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (u.startsWith('https://maps.googleapis.com/')) { reqs.push(u); return mode === 'ok' ? r.fulfill({ contentType: 'text/javascript', body: GOOGLE }) : r.abort(); }
  if (u.endsWith('data/peaks.json')) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ items: [[36.81, 138.92, 2000, '<b>甲&乙</b>'], [36.812, 138.921, 1500, '近すぎる山'], [36.9, 139.0, 1800, '丙山'], [35.0, 135.0, 3000, '遠い山'], [36.7, 138.9, null, '標高なし']] }) });
  if (dem && u.includes('/dem_png/')) { const b = dem; return void setTimeout(() => r.fulfill({ contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: b }).catch(() => {}), demWait); }
  return r.fulfill({ status: 404, body: '' }); });
await ctx.addInitScript(() => { const up = () => innerHeight > innerWidth; Object.defineProperty(screen, 'width', { get: () => up() ? 393 : 852 }); Object.defineProperty(screen, 'height', { get: () => up() ? 852 : 393 }); Object.defineProperty(navigator, 'standalone', { value: true });
  if (!localStorage.getItem('sotoki_last')) localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' })); });
const go = async () => { await p.goto('https://sotoki.test/'); await p.waitForTimeout(150); }, msg = () => p.textContent('#msg');
await go(); ok(reqs.length === 0 && await p.isVisible('#start'), '★★押すまで Google へ取りに行かない');
await p.click('#open'); ok(reqs.length === 0 && /API キー/.test(await msg()), '★キーが無ければ取りに行かない');
await p.fill('#key', KEY); await ctx.setOffline(true); await p.click('#open'); ok(reqs.length === 0 && /圏外/.test(await msg()), '★圏外では取りに行かない'); await ctx.setOffline(false);
mode = 'off'; await p.click('#open'); await p.waitForFunction(() => /読み込めませんでした/.test(document.getElementById('msg').textContent)); ok(await p.isEnabled('#open'), '★読めなければ、もう一度押せる');
mode = 'ok'; await p.click('#open'); await p.waitForFunction(() => window.__g && __g.map && __g.map.isConnected);
let m = await p.evaluate(() => ({ o: __g.opt, r: document.getElementById('map').getBoundingClientRect().toJSON(), n: JSON.parse(localStorage.getItem('gmapTrial.count')).n }));
ok(m.o.mode === 'HYBRID' && Math.abs(m.o.center.lat - 36.8) < 1e-9 && m.o.center.altitude === 300 && m.o.tilt === 70, '★本体で見ていた地点を、文字つきの写真で斜めから開く（標高が取れなければ 300m）', m.o);
ok(m.r.top === 0 && m.r.left === 0 && m.r.width === 393 && m.r.bottom === 852 - 24, '★★地図は画面いっぱい（ロゴのため下端 24px だけ残す）', m.r); ok(m.n === 2, '★回数を数える', m.n);
await p.evaluate(() => { const e = new Event('gmp-steadychange'); e.isSteady = true; __g.map.dispatchEvent(e); }); await p.waitForFunction(() => document.querySelectorAll('x-mark').length);
m = await p.evaluate(() => [...document.querySelectorAll('x-mark template')].map(t => t.content.textContent)); ok(m.join('|') === '<b>甲&乙</b>2000m|丙山1800m' && await msg() === '', '★★近くの高い山だけ。名前の HTML を要素にしない', m);
const low = await p.evaluate(() => { const b = document.getElementById('map').getBoundingClientRect().bottom; return [...document.querySelectorAll('.over > *')].filter(e => e.offsetWidth && e.getBoundingClientRect().bottom > b - 30).map(e => e.id); }); ok(!low.length, '★★下の端の Google のロゴと出典に重ねない', low);
ok(await p.evaluate(() => document.elementFromPoint(200, 420).closest('x-map') !== null), '★地図の真ん中は指で動かせる');
const click = o => p.evaluate(x => { const e = new Event('gmp-click'); Object.assign(e, x); __g.map.dispatchEvent(e); }, o);
await click({ position: { lat: 36.9, lng: 139.8, altitude: 0 }, placeId: 'p 1' }); ok(await p.isVisible('#go') && await p.getAttribute('#go', 'href') === 'https://www.google.com/maps/dir/?api=1&destination=36.900000,139.800000&travelmode=driving&destination_place_id=p%201', '★★店の印を押すとナビへのリンクが出る');
await click({ position: { lat: 36.9, lng: 139.8 } }); ok(!(await p.isVisible('#go')), '★店でない所ではリンクを消す');
const mk = () => p.evaluate(() => { const m = document.querySelector('x-mark'); return m && [m.altitudeMode, m.position.altitude ?? null, !!m.extruded].join(); });
ok(m.length === 2 && await mk() === 'CLAMP_TO_GROUND,,false' && await p.evaluate(() => __g.opt.colorScheme) === 'LIGHT', '★写真では山名を地面に置く。暗い画面の端末でも明るい地図', await mk());
await p.click('[data-mode=ROADMAP]'); await p.waitForFunction(() => document.querySelector('x-mark') && document.querySelector('x-mark').extruded); ok(await p.evaluate(() => __g.map.mode) === 'ROADMAP' && await mk() === 'ABSOLUTE,2000,true' && /起伏がありません/.test(await msg()), '★★「地図」では山名を本当の標高に浮かべ、起伏が無いことを知らせる', [await mk(), await msg()]);
await p.click('[data-mode=HYBRID]'); await p.waitForFunction(() => document.querySelector('x-mark') && !document.querySelector('x-mark').extruded); ok(await msg() === '', '★写真に戻すと、山名は地面に戻り、知らせも消える');
await p.click('#peaks'); ok(await p.evaluate(() => !document.querySelectorAll('x-mark').length) && !(await p.isVisible('#credit')), '★山名を消すと出典も消える');
// 印が作れなくても地図は動く
await p.evaluate(() => { const K = lib.Marker3DElement; lib = { ...lib, Marker3DElement: class { constructor() { throw new Error('x'); } } }; window.__K = K; }); await p.click('#peaks'); await p.waitForFunction(() => /山名の印を出せません/.test(document.getElementById('msg').textContent)).catch(() => fails.push('★★印が作れなければ知らせる')); await p.evaluate(() => { lib = { ...lib, Marker3DElement: __K }; say(''); });
await p.click('#here'); await p.waitForFunction(() => __g.fly.length); m = await p.evaluate(() => __g.fly[0].endCamera); ok(Math.abs(m.center.lat - 36.9) < 1e-9 && m.range === 700, '★現在地を追う', m);
// 部品が距離を大きめに返しても、追うたびに広域にならない（実機 2027-01-01）
for (const [i, longitude] of [139.81, 139.82, 139.83].entries()) { await ctx.setGeolocation({ latitude: 36.9, longitude, accuracy: 20 }); await p.waitForFunction(x => Math.abs(__g.map.center.lng - x) < 1e-9, longitude); }
ok(await p.evaluate(() => __g.fly.length >= 4 && __g.fly.every(f => f.endCamera.range === 700 && f.endCamera.tilt === 70)), '★★追い続けても、縮尺と傾きが変わらない', await p.evaluate(() => __g.fly.map(f => [f.endCamera.range, f.endCamera.tilt])));
await p.evaluate(() => { map.mode = 'ROADMAP'; }); await ctx.setGeolocation({ latitude: 36.9, longitude: 139.84, accuracy: 20 }); await p.waitForFunction(() => Math.abs(__g.map.center.lng - 139.84) < 1e-9); ok(await p.evaluate(() => __g.map.center.altitude) === 0, '★「地図」では中心を海抜0mに置く'); await p.evaluate(() => { map.mode = 'HYBRID'; });
// 標高タイルを読む。1234.56m の画素は、読む所だけ（ほかは 0m）にして、位置の計算も見る
const png = async (lat, lng, m) => Buffer.from(await p.evaluate(([lat, lng, m]) => { const n = 2 ** 14, s = Math.sin(lat * Math.PI / 180), x = (lng + 180) / 360 * n, y = (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n, c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), v = Math.round(m * 100); g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256); g.fillStyle = `rgb(${v >> 16},${v >> 8 & 255},${v & 255})`; g.fillRect(Math.floor((x % 1) * 256), Math.floor((y % 1) * 256), 1, 1); return c.toDataURL().split(',')[1]; }, [lat, lng, m]), 'base64');
dem = await png(36.95, 139.85, 1234.56); ok(Math.abs(await p.evaluate(() => groundAlt(36.95, 139.85)) - 1234.56) < 0.005, '★★標高タイルの読み取り（画素の位置と高さ）');
dem = await png(36.95, 139.85, 900); demWait = 700; await ctx.setGeolocation({ latitude: 36.95, longitude: 139.85, accuracy: 20 }); await p.waitForFunction(() => Math.abs(__g.map.center.lat - 36.95) < 1e-9); await ctx.setGeolocation({ latitude: 36.97, longitude: 139.87, accuracy: 20 }); await p.waitForFunction(() => Math.abs(__g.map.center.lat - 36.97) < 1e-9); await p.waitForTimeout(1000);
ok(Math.abs(await p.evaluate(() => __g.map.center.lat) - 36.97) < 1e-9 && Math.abs(await p.evaluate(() => me.position.lat) - 36.97) < 1e-9, '★★標高が遅れて届いても、古い位置へ戻らない'); dem = null; demWait = 0;
await p.mouse.click(200, 420); ok(await p.getAttribute('#here', 'aria-pressed') === 'false', '★★指で動かすと追うのをやめる');
await p.setViewportSize({ width: 852, height: 393 }); await p.waitForTimeout(150); ok(await p.evaluate(() => document.getElementById('map').getBoundingClientRect().bottom) === 393, '★横向きでは伸ばさない'); await p.setViewportSize({ width: 393, height: 793 });
await go(); ok(await p.inputValue('#key') === KEY && !/読み直されました/.test(await msg()), '★★3D を開いたままページを移っただけでは、読み直しの知らせを出さない'); await p.click('#open'); await p.waitForFunction(() => window.__g && __g.map && __g.map.isConnected);
await p.evaluate(() => { const o = navigator.geolocation; window.__w = null; Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { watchPosition: (a, b) => { __w = b; return 7; }, clearWatch() {} } }); }); await p.click('#here'); await p.evaluate(() => __w({ code: 3 })); ok(await p.getAttribute('#here', 'aria-pressed') === 'true' && /測れていません/.test(await msg()), '★★一時的に測れないだけなら追い続ける'); await p.evaluate(() => __w({ code: 1 })); ok(await p.getAttribute('#here', 'aria-pressed') === 'false' && /許可/.test(await msg()), '★許可が無ければやめて知らせる');
await p.evaluate(() => gm_authFailure()); await p.evaluate(() => { __g.map.dispatchEvent(new Event('gmp-error')); const s = new Event('gmp-steadychange'); s.isSteady = true; __g.map.dispatchEvent(s); }); ok(await p.evaluate(() => localStorage.getItem('gmapTrial.bad')) === null, '★★3D で断られても、本体の 🏪 は止めない'); ok(await p.isVisible('#start') && /受け付けませんでした/.test(await msg()), '★★断られたら入れる画面に戻る');
await go();
await p.evaluate(() => { removeEventListener('pagehide', leftOk); sessionStorage.setItem('gmap3dTrial.open', '1'); }); await go(); ok(/読み直されました/.test(await msg()), '★★3D の途中で読み直されたら知らせる', await msg());
const n0 = reqs.length; await p.evaluate(() => write(COUNT_LS, JSON.stringify({ day: day(), n: 100 }))); await p.click('#open'); ok(reqs.length === n0 && /100回/.test(await msg()), '★★100回に達したら取りに行かない');
await p.click('#forget'); ok(!(await p.evaluate(() => localStorage.getItem('gmapTrial.key'))), '★キーを消せる');
ok(errors.length === 0, 'ページ内エラーが無い', errors);
await browser.close();
if (fails.length) { console.log(`FAILED ${fails.length}件:`); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GMAP3DTRIAL SMOKE PASSED');
