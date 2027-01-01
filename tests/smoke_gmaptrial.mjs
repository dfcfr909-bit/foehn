/* Google 地図の試作（gmap_trial.html・#210・単独で開くページ。本体の 🏪 は smoke_gbase.mjs が見る）。Google の部品は作り物に差し替える（本物の見え方は実機でしか確かめられない）。
   ⚠ いちばん大事なのは、キーをリポジトリに書かないことと、押すまで Google へ取りに行かないこと */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), HTML = fs.readFileSync(path.join(ROOT, 'gmap_trial.html'), 'utf8');
const fails = [], ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 400)}` : '')); };
const leaked = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: ROOT, encoding: 'utf8' }).split('\n').filter(f => /\.(html|m?js|json|md|ya?ml|txt|css|webmanifest)$/.test(f) && fs.existsSync(path.join(ROOT, f)) && /AIza[\w-]{30,}/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
ok(leaked.length === 0, '★★Google の API キーがリポジトリのどこにも書かれていない', leaked);
const APP = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
// 書き写した URL・縮尺・範囲・出典を、本体の MAP_OVERLAYS の同じ項目と突き合わせる
const TRIAL = new Function('return ' + HTML.match(/const OVERLAYS = (\{[\s\S]*?\n\});/)[1])();
for (const [id, appId] of [['hill', 'hillshade'], ['relief', 'relief'], ['slope', 'slope'], ['cs', 'csmapTochigi']]) {
  const i = APP.indexOf(`{ id: '${appId}'`), b = APP.slice(i, APP.indexOf('{ id:', i + 5)), t = TRIAL[id];
  ok(b.includes(`'${t.url}'`) && b.includes(`minNativeZoom: ${t.min}, maxNativeZoom: ${t.max}`), '★重ねる図の URL と縮尺が本体と同じ', { id, t });
  if (t.bounds) ok(JSON.stringify(t.bounds) === JSON.stringify(b.match(/bounds: \[\[([^\]]+)\], \[([^\]]+)\]\]/).slice(1).join(',').split(',').map(Number)), '★範囲が本体と同じ', t.bounds);
}
ok(Object.keys(TRIAL).join() === 'rrim,hill,relief,slope,cs' && TRIAL.rrim.parts.join() === 'hill,slope', '★★Google 以外の地図そのもの（地理院の標準地図など）を重ねない', Object.keys(TRIAL));
ok(APP.includes(`TOCHIGI_CREDIT = '${TRIAL.cs.credit}'`) && APP.includes(`GSI_TILE_LIST_URL = '${TRIAL.slope.link}'`), '★出典が本体と同じ');
const GOOGLE = `(() => { const calls = window.__g = { ov: [], type: 'roadmap', L: {}, traffic: null };
  class Map { constructor(el, o) { calls.opt = o; this.z = o.zoom; this.overlayMapTypes = { clear() { calls.ov = []; }, push(t) { calls.ov.push(t); }, forEach(f) { calls.ov.forEach(f); } }; }
    addListener(n, f) { calls.L[n] = f; } getZoom() { return this.z; } setZoom(z) { this.z = z; calls.zoom = z; calls.L.zoom_changed && calls.L.zoom_changed(); } getCenter() { const c = calls.center || calls.opt.center; return { lat: () => c.lat, lng: () => c.lng }; } setCenter(c) { calls.center = c; } setMapTypeId(t) { calls.type = t; } }
  class ImageMapType { constructor(o) { Object.assign(this, o); } setOpacity(v) { this.opacity = v; } }
  class StyledMapType { constructor(s, o) { this.styles = s; this.name = o.name; } }
  class TrafficLayer { getMap() { return calls.traffic; } setMap(m) { calls.traffic = m; } }
  class Marker { setPosition(p) { calls.pin = [p.lat(), p.lng()]; } } class Polyline { constructor(o) { this.o = o; (calls.lines = calls.lines || new Set()).add(this); } setMap(m) { if (!m) calls.lines.delete(this); } } class Circle { setCenter() {} setRadius(r) { calls.r = r; } } class Size {}
  window.google = { maps: { Map, ImageMapType, StyledMapType, TrafficLayer, Marker, Circle, Polyline, Size } }; window.gmapReady(); })();`;
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, permissions: ['geolocation'], geolocation: { latitude: 36.9, longitude: 139.8, accuracy: 25 } });
const page = await ctx.newPage(), errors = [], reqs = []; let mode = 'ok';
page.on('pageerror', e => errors.push(e.message));
await ctx.route('**/*', r => { const u = r.request().url(); if (u === 'https://sotoki.test/gmap_trial.html') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (u.startsWith('https://sotoki.test')) return r.fulfill({ status: 404, body: '' });
  if (u.includes('/xyz/') || u.includes('/csmap/')) return r.fulfill({ status: 404, body: '' }); reqs.push(u); return mode === 'ok' ? r.fulfill({ contentType: 'text/javascript', body: GOOGLE }) : r.abort(); });
const go = async () => { await page.goto('https://sotoki.test/gmap_trial.html'); }, msg = () => page.textContent('#msg'), KEY = 'demo_key_for_test_0123456789';
await go(); await page.waitForTimeout(200);
ok(reqs.length === 0, '★★押すまで外へ取りに行かない', reqs);
await page.click('#open'); ok(/API キー/.test(await msg()) && reqs.length === 0, '★キーが空なら取りに行かない', await msg());
await page.fill('#key', KEY); mode = 'off'; await page.click('#open'); await page.waitForFunction(() => /読み込めませんでした/.test(document.getElementById('msg').textContent));
ok(await page.isEnabled('#open'), '★読めなかったら、もう一度押せる');
mode = 'ok'; await page.click('#open'); await page.waitForFunction(() => window.__g);
ok(await page.isVisible('#app') && !(await page.isVisible('#start')) && reqs.every(u => u.startsWith('https://maps.googleapis.com/maps/api/js?') && u.includes('key=' + KEY)), '★★開くと地図の画面になる', reqs);
// 開いたときから起伏を重ね、店や駐車場の印と文字の層をいちばん上に置く（2026-12-31）
let q = await page.evaluate(() => ({ n: __g.ov.map(o => o.name), st: __g.ov[1].styles, two: [...__g.ov[0].getTile({ x: 3640, y: 1596 }, 12, document).children].map(i => i.src + i.style.mixBlendMode), iso: __g.ov[0].getTile({ x: 3640, y: 1596 }, 12, document).style.isolation, scale: __g.opt.scaleControl, z: __g.opt.zoom, icons: __g.opt.clickableIcons, max: __g.opt.maxZoom }));
ok(q.n.join() === '赤色立体図風,印' && q.scale === true && q.iso === 'isolate' && JSON.stringify(q.st) === '[{"elementType":"geometry","stylers":[{"visibility":"off"}]}]' && q.two.length === 2 && q.two[0].endsWith('/hillshademap/12/3640/1596.png') && q.two[1].endsWith('/slopemap/12/3640/1596.pngmultiply') && q.z >= 15 && q.icons === true && q.max === 19, '★★開くと赤色立体図風（陰影起伏図×傾斜量図）の上に印の層が重なる', q);
await page.evaluate(() => { const r = document.getElementById('op'); r.value = 50; r.dispatchEvent(new Event('input')); r.value = 60; r.dispatchEvent(new Event('input')); });
await page.click('#labels'); ok(await page.evaluate(() => __g.ov.map(o => o.name).join()) === '赤色立体図風' && await page.getAttribute('#labels', 'aria-pressed') === 'false', '★★印の層を切れる（見比べるため）');
await page.click('[data-ov=hill]'); ok(await page.evaluate(() => __g.ov.map(o => o.name).join()) === '起伏' && await page.getAttribute('[data-ov=rrim]', 'aria-pressed') === 'false', '★赤色立体図風と、その元の図は同時に重ねない');
await page.click('[data-ov=hill]'); await page.click('#labels'); ok(await page.evaluate(() => __g.ov.length) === 0, '★図が無ければ、印の層も要らない（Google の地図の印がそのまま見える）'); await page.click('#labels');
await page.click('[data-ov=slope]'); await page.click('[data-ov=cs]');
let g = await page.evaluate(() => { const t = i => (c, z) => { const e = window.__g.ov[i].getTile(c, z, document).firstChild; return e ? e.src : null; }, big = __g.ov[0].getTile({ x: 14563, y: 6387 }, 17, document).firstChild; return { big: [big.src, big.style.width, big.style.left, big.style.top], n: __g.ov.map(o => o.name), op: +__g.ov[0].getTile({ x: 1, y: 1 }, 5, document).style.opacity, s: t(0)({ x: 3640, y: 1596 }, 12), cs: t(1)({ x: 3640, y: 1596 }, 12), out: t(1)({ x: 3400, y: 1650 }, 12), note: document.getElementById('note').textContent }; });
ok(g.n.join() === '傾斜,CS（栃木）' && g.op === 0.6 && g.s.endsWith('/slopemap/12/3640/1596.png') && g.big[0].endsWith('/slopemap/15/3640/1596.png') && g.big.slice(1).join() === '1024px,-768px,-768px' && /csmap\/12\/3640\/1596/.test(g.cs) && g.out === null, '★★図を重ね、範囲の外は取りに行かない。細かい縮尺では、いちばん細かい図を引き伸ばす', g);
ok(/傾斜量図/.test(g.note) && /栃木県森林資源データ/.test(g.note), '★★重ねた図の出典が出る', g.note);
ok(await page.getAttribute('#note a', 'href') === 'https://maps.gsi.go.jp/development/ichiran.html', '★★地理院の出典にリンクが付く');
await page.evaluate(() => { const r = document.getElementById('op'); r.value = 30; r.dispatchEvent(new Event('input')); }); ok(await page.evaluate(() => (() => { const t = __g.ov[0].getTile({ x: 3640, y: 1596 }, 12, document), r = document.getElementById('op'), a = t.style.opacity; r.value = 40; r.dispatchEvent(new Event('input')); const b = t.style.opacity; __g.ov[0].releaseTile(t); return a === '0.3' && b === '0.4'; })()), '★濃さが変わる');
await page.click('[data-ov=slope]'); await page.click('[data-type=hybrid]'); await page.click('#traffic'); await page.click('#here'); await page.waitForFunction(() => __g.r);
ok(await page.evaluate(() => __g.ov.length === 1 && __g.type === 'hybrid' && !!__g.traffic && __g.center.lat === 36.9), '★図を外す・航空写真・混み具合・現在地');
await page.evaluate(() => __g.L.click({ latLng: { lat: () => 36.9, lng: () => 139.8 } }));
ok(await page.getAttribute('#go', 'href') === 'https://www.google.com/maps/dir/?api=1&destination=36.900000,139.800000&travelmode=driving' && await page.isVisible('#go'), '★★押した所へのナビのリンクが出る', await page.getAttribute('#go', 'href'));
await page.evaluate(() => __g.L.click({ placeId: 'a b', latLng: { lat: () => 36.9, lng: () => 139.8 }, stop() { window.stopped = 1; } })); ok(/destination_place_id=a%20b$/.test(await page.getAttribute('#go', 'href')) && !(await page.evaluate(() => window.stopped)), '★★印を押したときは、その店をナビの行き先にし、Google の吹き出しを止めない', await page.getAttribute('#go', 'href'));
ok(await page.evaluate(() => { const b = document.getElementById('go').getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth && b.height >= 44; }), '★ナビのボタンが画面に収まる');
ok(await page.evaluate(() => ['op', 'labels'].every(id => { const b = document.getElementById(id).getBoundingClientRect(); return b.width > 60 && b.left >= 0 && b.right <= innerWidth; })), '★★濃さのつまみが画面の中にある');
const box = await page.evaluate(() => { const R = e => e.getBoundingClientRect(), m = R(document.getElementById('map')), ps = [...document.querySelectorAll('.over, .over > *, .over button')].filter(e => !e.hidden).map(R);
  const a = s => +(getComputedStyle(document.querySelector(s)).backgroundColor.match(/, ([\d.]+)\)$/) || [0, 1])[1];
  return { full: m.top === 0 && m.left === 0 && m.width === innerWidth && m.height === innerHeight, logo: Math.min(...ps.map(b => m.bottom - b.bottom)), over: Math.max(...ps.map(b => b.right)), alpha: [a('[data-ov=hill]'), a('[data-type=hybrid]')], gap: document.elementFromPoint(380, 690) && document.elementFromPoint(380, 690).closest('.over') === null, font: parseFloat(getComputedStyle(document.getElementById('key')).fontSize) }; });
const hit = await page.evaluate(() => { say('現在地を取得できませんでした'); const r = [...document.querySelectorAll('#top button:not([hidden])')].every(b => { const q = b.getBoundingClientRect(), m = document.getElementById('msg').getBoundingClientRect(); return document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2) === b && m.height > 0 && m.top >= q.bottom; }); say(''); return r; });
ok(hit, '★★知らせが出ても、上のボタンを押せる');
ok(box.full, '★★地図が画面いっぱい（上下に白い帯を作らない・利用者の指定）', box);
ok(box.logo >= 28 && box.over <= 390, '★★Google のロゴと出典（下の端）に部品を重ねない', box);
ok(box.alpha.every(v => v < 0.6), '★★ボタンが地図の上で透ける', box);
ok(box.gap, '★ボタンの隙間は、下の地図を触れる', box);
ok(box.font >= 16, '★キーの入力で iPhone が画面を拡大しない', box);
await page.screenshot({ path: path.join(ROOT, 'tests/smoke_gmaptrial.png') });
await page.evaluate(() => gm_authFailure()); ok(await page.isVisible('#start') && /受け付けませんでした/.test(await msg()), '★キーが違えば、入れる画面に戻って知らせる');
const n1 = reqs.length; await Promise.all([page.waitForNavigation(), page.click('#open')]); ok(reqs.length === n1 && await page.isVisible('#start'), '★キーの失敗の後は、画面を読み直してから開く');
await go(); ok(await page.inputValue('#key') === KEY && /今日開いた回数：2回/.test(await page.textContent('#count')), '★キーと回数を端末に覚える', await page.textContent('#count'));
const n0 = reqs.length; await page.evaluate(() => write(COUNT_LS, JSON.stringify({ day: day(), n: 100 }))); await page.click('#open'); ok(reqs.length === n0 && /上限/.test(await msg()), '★★100回に達したら取りに行かない', await msg());
await page.click('#forget'); await go(); ok(await page.inputValue('#key') === '' && !(await page.evaluate(() => localStorage.getItem('gmapTrial.key'))), '★★「キーを消す」で端末から消える');
ok(errors.length === 0, 'ページ内エラーが無い', errors);
await browser.close();
if (fails.length) { console.log(`FAILED ${fails.length}件:`); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GMAPTRIAL SMOKE PASSED');
