/* Google 地図の試作（gmap_trial.html・#210）。Google の部品は作り物に差し替える（本物の見え方は実機でしか確かめられない）。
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
/* ---- 本体の 🏪 から開く（v4.234.0・ADR-0033）。本体も中身も本物、Google だけ作り物。位置とルートは作り物 ---- */
const V = f => fs.readFileSync(path.join(ROOT, 'vendor', f), 'utf8');
const ctx2 = await browser.newContext({ viewport: { width: 390, height: 800 } }), app = await ctx2.newPage(); let g2 = 0, navs = 0, serve = 'ok';
app.on('pageerror', e => errors.push('app: ' + e.message)); app.on('dialog', d => d.dismiss().catch(() => {}));
await ctx2.route('**/*', r => { const q = r.request(), u = q.url();
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: APP });
  if (u === 'https://sotoki.test/gmap_trial.html' && q.isNavigationRequest()) navs++;
  if (u === 'https://sotoki.test/gmap_trial.html') return serve === 'gone' || (serve === 'second' && q.isNavigationRequest()) ? r.fulfill({ contentType: 'text/html', body: APP }) : r.fulfill({ contentType: 'text/html', body: HTML });
  if (u.startsWith('https://maps.googleapis.com/')) { g2++; return r.fulfill({ contentType: 'text/javascript', body: GOOGLE }); }
  if (u.includes('uPlot.iife.min.js')) return r.fulfill({ contentType: 'text/javascript', body: V('uPlot.iife.min.js') });
  if (/leaflet\/leaflet\.(js|css)$/.test(u)) return r.fulfill({ contentType: u.endsWith('js') ? 'text/javascript' : 'text/css', body: V('leaflet/' + u.split('/').pop()) });
  if (u.includes('api.open-meteo.com')) return r.fulfill({ contentType: 'application/json', body: '{}' });
  return r.fulfill({ status: 404, body: '' }); });
await app.goto('https://sotoki.test/'); await app.evaluate(() => localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' }))); await app.reload(); await app.waitForTimeout(400);
await app.evaluate(async () => { openMap(); await new Promise(r => setTimeout(r, 400)); document.documentElement.style.setProperty('--sa-top', '47px');
  window.readDemElevation = async (la, lo) => { window.__elev = [la, lo]; return 812.4; };
  leafletMap.setView([36.812, 138.912], 15, { animate: false });
  gpxState.routes = [{ id: 'a', show: true, color: '#0288d1', lat: [36.8, 36.81, 36.82, 36.83], lon: [138.9, 138.9, 138.91, 138.91], seg: [0, 2], ele: [0, 1, 2, 3], rev: false, wpts: [] }, { id: 'b', show: false, color: '#000', lat: [36, 37], lon: [138, 139], seg: [0], ele: [0, 1], rev: false, wpts: [] }]; });
const inner = () => app.frames().find(f => f.url().endsWith('/gmap_trial.html')), msg2 = () => app.textContent('#gmap-msg');
await ctx2.setOffline(true); await app.click('#btn-gmap'); ok(/圏外/.test(await msg2()) && !(await app.$('#gmap-overlay iframe')), '★★圏外では中を読まない（sw.js が本体を返し、二重に動くため）', await msg2()); await app.click('#btn-gmap-close'); await ctx2.setOffline(false);
for (const how of ['gone', 'second']) { serve = how; await app.click('#btn-gmap'); await app.waitForFunction(() => /読み込めませんでした/.test(document.getElementById('gmap-msg').textContent)); ok(!(await app.$('#gmap-overlay iframe')), '★★本体が返ったら捨てる', how); if (how === 'gone') ok(navs === 0, '★★本体が返ると分かったら、iframe を作らない（中で二重に動かさない）', navs); await app.click('#btn-gmap-close'); }
serve = 'ok'; await app.click('#btn-gmap'); await app.waitForFunction(() => { const f = document.querySelector('#gmap-overlay iframe'); return f && f.contentWindow.gmapSync; });
let f2 = inner(); ok(g2 === 0 && await f2.isVisible('#start'), '★★キーが無ければ、入れる画面を出し、Google へは取りに行かない', g2);
await f2.fill('#key', KEY); await f2.click('#open'); await f2.waitForFunction(() => window.__g); await f2.evaluate(() => { __g.L.idle(); say('試しの知らせ'); }); await app.waitForTimeout(100);
const e1 = await f2.evaluate(() => { const R = e => e.getBoundingClientRect(), b = [...document.querySelectorAll('#top button')].map(R); return { c: __g.center, z: __g.zoom, lines: [...__g.lines].map(l => [l.o.path.length, l.o.strokeColor]), elev: document.getElementById('elev').textContent, left: Math.min(...b.map(q => q.left)), right: Math.max(...b.map(q => q.right)), top: Math.min(...b.map(q => q.top)), rows: ['#top .bar', '#bottom > .bar:not(#picked)'].map(s => R(document.querySelector(s)).height), msg: R(document.getElementById('msg')).top - R(document.getElementById('top')).bottom, cross: (() => { const q = R(document.getElementById('cross')); return [q.x + q.width / 2 - innerWidth / 2, q.y + q.height / 2 - innerHeight / 2]; })(), full: [innerWidth, innerHeight] }; });
const x1 = await app.evaluate(() => { const q = document.getElementById('btn-gmap-close').getBoundingClientRect(); return { right: q.right, top: q.top, hit: document.elementFromPoint(q.x + 22, q.y + 22).id, f: document.querySelector('#gmap-overlay iframe').getBoundingClientRect().height, at: window.__elev }; });
ok(Math.abs(e1.c.lat - 36.812) < 0.001 && Math.abs(e1.c.lng - 138.912) < 0.001 && e1.z === 15, '★★本体で見ていた場所と縮尺で開く', e1);
ok(e1.lines.length === 4 && e1.lines.every(l => l[0] === 2) && e1.lines.some(l => l[1] === '#0288d1'), '★★表示中のルートだけを、区切りをつながずに描く', e1.lines);
ok(e1.elev === '標高 812m' && Math.abs(x1.at[0] - 36.812) < 0.001 && e1.cross.every(v => Math.abs(v) < 1), '★★中心に十字と標高が出る', { e1, x1 });
ok(e1.left >= x1.right && e1.right <= 390 && e1.top >= 47 && x1.top >= 47 && x1.hit === 'btn-gmap-close' && e1.msg >= 0, '★★✕と中のボタンが重ならず、時計にも潜らない', { e1, x1 });
ok(e1.rows.every(h => h <= 46), '★ボタンの列が1段に収まる（地図を広く見せる）', e1.rows);
ok(e1.full.join() === '390,800' && x1.f === 800, '★★本体の中でも地図が画面いっぱい', { e1, x1 });
await f2.evaluate(() => { say(''); __g.L.click({ placeId: 'p1', latLng: { lat: () => 36.9, lng: () => 139.8 } }); });
ok(await f2.getAttribute('#see', 'href') === 'https://www.google.com/maps/search/?api=1&query=36.900000,139.800000&query_place_id=p1' && await f2.isVisible('#see'), '★★押した店を Google マップで開ける');
await app.screenshot({ path: path.join(ROOT, 'tests/smoke_gmaptrial_app.png') });
await app.evaluate(() => { recState.running = true; }); const pages = ctx2.pages().length; await f2.click('#see'); await app.waitForTimeout(200); ok(ctx2.pages().length === pages, '★記録中は、外へ出る前に確かめる'); await app.evaluate(() => { recState.running = false; });
await f2.evaluate(() => { __g.center = { lat: 1, lng: 1 }; }); for (const [width, height] of [[800, 390], [390, 800]]) { await app.setViewportSize({ width, height }); await app.waitForTimeout(500); }
ok(await inner().evaluate(() => __g.center.lat) === 1, '★★画面を回しても、見ている場所が動かない');
await app.click('#btn-gmap-close'); ok(!(await app.isVisible('#gmap-overlay')) && await app.isVisible('#map') && !(await app.evaluate(() => document.documentElement.classList.contains('gmap-on'))), '★閉じると、本体の地図に戻る');
await app.click('#btn-gmap'); await app.waitForTimeout(100); ok(await inner().evaluate(() => __g.center.lat) === 1 && g2 === 1, '★★開き直しても、読み込みの回数が増えない。本体を動かしていなければ、さっき見ていた所のまま', g2);
await app.click('#btn-gmap-close'); await app.evaluate(() => { gpxState.routes = []; leafletMap.setView([36.7, 138.8], 13, { animate: false }); }); await app.click('#btn-gmap'); await app.waitForTimeout(100);
ok(await inner().evaluate(() => Math.abs(__g.center.lat - 36.7) < 0.001 && __g.zoom === 13 && __g.lines.size === 0) && g2 === 1, '★★本体を動かして開き直すと、その場所・ルートになる（回数は増えない）', g2);
await inner().click('#rekey'); ok(await inner().isVisible('#start'), '★キーを入れ直せる');
await inner().evaluate(() => { reloadNext = false; gm_authFailure(); }); await inner().click('#open'); await app.waitForTimeout(500);
ok(g2 === 1 && await inner().isVisible('#start'), '★★断られたキーでは、自動で開かない（回数だけ減らさない）', g2);
await inner().fill('#key', KEY + 'x'); await inner().click('#open'); await inner().waitForFunction(() => window.__g); ok(g2 === 2, '★別のキーなら開ける', g2);
await app.click('#btn-gmap-close'); await app.evaluate(() => closeMap()); ok(!(await app.$('#gmap-overlay iframe')), '★地図の画面を閉じたら捨てる');
await app.evaluate(async () => { openMap(); await new Promise(r => setTimeout(r, 300)); }); await app.click('#btn-gmap'); await app.waitForFunction(() => { const f = document.querySelector('#gmap-overlay iframe'); return f && f.contentWindow.__g; }); ok(g2 === 3 && !(await inner().isVisible('#start')), '★★キーを覚えていれば、押すだけで地図が出る', g2);
// 中の「3D」で、見ている所を 3D で開く（v4.236.0）。下の余りへは、ロゴのぶん 24px を残して伸ばす
const gapH = await app.evaluate(() => { const s = document.documentElement.style, f = document.querySelector('#gmap-overlay iframe'), h = () => f.getBoundingClientRect().height, a = h(); s.setProperty('--map3d-gap', '59px'); const b = h(); s.setProperty('--map3d-gap', '10px'); const c = h(); s.setProperty('--map3d-gap', '0px'); return [b - a, c - a]; });
ok(gapH.join() === '35,0', '★★下の余りへ伸ばす。画面の角でロゴが欠けないよう 24px は残す', gapH);
const go3 = await app.evaluate(async () => { const f = document.querySelector('#gmap-overlay iframe').contentWindow, keep = [openMap3d, map3dSetFollow, map3dState.map, map3dState.follow], r = {};
  f.__g.center = { lat: 36.95, lng: 139.05 }; f.eval('map').setZoom(14);
  window.openMap3d = async () => { const c = leafletMap.getCenter(); r.at = [c.lat, c.lng, leafletMap.getZoom()]; map3dState.map = { stop() {}, jumpTo(o) { r.jump = o; } }; map3dState.follow = true; }; window.map3dSetFollow = v => { map3dState.follow = r.follow = v; };
  f.document.getElementById('to3d').click(); await new Promise(q => setTimeout(q, 200));
  [window.openMap3d, window.map3dSetFollow, map3dState.map, map3dState.follow] = keep; r.open = document.getElementById('gmap-overlay').classList.contains('open'); return r; });
ok(go3.at && Math.abs(go3.at[0] - 36.95) < 0.001 && Math.abs(go3.at[1] - 139.05) < 0.001 && go3.at[2] === 14 && !go3.open, '★★「3D」で、見ていた場所と縮尺のまま 3D へ移る', go3);
ok(go3.follow === false && go3.jump && go3.jump.zoom === 13 && go3.jump.center.join() === '139.05,36.95', '★★現在地を追跡中でも、見ていた所を出す', go3);
await app.evaluate(() => { openMap3d(); closeMap3d(); }); ok(!(await app.$('#gmap-overlay iframe')), '★3D を開いたら捨てる（記憶の上限）');
ok(errors.length === 0, 'ページ内エラーが無い', errors);
await browser.close();
if (fails.length) { console.log(`FAILED ${fails.length}件:`); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GMAPTRIAL SMOKE PASSED');
