/* 山行の地図の保存（#307 第2段・ADR-0031）。
 * ⚠⚠ 取るのは Service Worker（smoke_tilecache の 8 で見る）。ここはページ側：範囲・順・間隔・台帳・上限・やり直し・記録との切り離し。
 *    SW への依頼（swMessage）を差し替え、箱（TRIP_CACHE）はページの Cache Storage を本物のまま使う。
 * ⚠ 位置とルートはすべて作り物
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
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 400)}` : '')); };

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, geolocation: { latitude: 36.8, longitude: 138.9, accuracy: 5 }, permissions: ['geolocation'] });
const errors = [], dialogs = [];
async function newPage() {
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => { dialogs.push(d.message()); d.accept().catch(() => {}); });
  await page.route('**/*', route => {
    const url = route.request().url();
    if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
    if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
    if (url.includes('leaflet') && url.endsWith('.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
    if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: '{}' });
    return route.fulfill({ status: 404, body: '' });
  });
  await page.addInitScript(() => { localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.8, lon: 138.9, name: 'テスト' })); });
  await page.goto('https://sotoki.test/');
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    Object.defineProperty(navigator.serviceWorker, 'controller', { configurable: true, get: () => ({}) });
    navigator.geolocation.watchPosition = () => 7; navigator.geolocation.clearWatch = () => {};
    window.__auto0 = tripAutoOn(); localStorage.setItem('foehn.tripAuto', '1');   // 既定は切。検査は入にして見る
    window.__realPace = areaPace; window.areaPace = async () => {};          // 待ちは 2 だけ本物で見る
    window.__sw = { calls: [], mode: 'ok', status: {}, size: 1000, del: 0 };
    window.swMessage = async msg => {
      const s = window.__sw, cache = await caches.open(TRIP_CACHE_NAME);
      if (msg.type === 'trip-fetch') {
        s.calls.push({ t: performance.now(), urls: msg.urls });
        if (s.mode === 'null') return null;
        return Promise.all(msg.urls.map(async url => {
          const st = s.mode === 'fail' ? 0 : typeof s.mode === 'number' ? s.mode : s.status[url] || 200;
          if (st === 200) await cache.put(url, new Response('x'));
          return { url, status: st, size: st === 200 ? s.size : 0 };
        }));
      }
      if (msg.type === 'trip-delete') { s.del++; if (s.slow) await new Promise(r => setTimeout(r, s.slow)); for (const u of msg.urls) await cache.delete(u); return { deleted: msg.urls.length }; }
      return null;
    };
    window.idle = async () => { await new Promise(r => setTimeout(r, 150)); for (let i = 0; i < 600; i++) { if (!tripState.running && (!tripState.active.size || tripState.timer)) return; await new Promise(r => setTimeout(r, 20)); } throw new Error('終わらない'); };
    window.at = (km, x = 0) => [36.8 + km / 111.32, 138.9 + x / 89.1];
    window.reset = async () => { for (const t of loadTrips()) await tripDrop(t.id); tripState.live = tripState.last = null; tripState.wait = 0; clearTimeout(tripState.timer); tripState.timer = null; tripState.retryAt = 0; tripState.refused = false; tripState.mute.clear(); __sw.calls = []; __sw.mode = 'ok'; __sw.status = {}; };
    window.line = km => Array.from({ length: km + 1 }, (_, i) => at(i));
    window.mkRoute = (id, km) => ({ id, at: 1, name: 'ルート' + id, lat: Float64Array.from(line(km), p => p[0]), lon: Float64Array.from(line(km), p => p[1]), ele: Float32Array.from(line(km), () => 1000), seg: [0], wpts: [], rev: false, show: true, color: '#0288d1' });
  });
  return page;
}
let page = await newPage();

/* ============ 1. 範囲・中身・URL ============ */
const plan = await page.evaluate(() => {
  const p = tripPlan(tripPath(line(10), true)), by = {}, urls = p.map(t => t.url);
  p.forEach(t => { const k = t.src + '/' + t.z; by[k] = (by[k] || 0) + 1; });
  const cover = (la, lo, src, z) => { const r = areaTileRange(la, lo, 0.001, z); return p.some(t => t.src === src && t.z === z && t.x === r.x0 && t.y === r.y0); };
  const mid = at(5.3, 0.95);
  const u = (tpl, t) => tpl.replace('{z}', t.z).replace('{x}', t.x).replace('{y}', t.y), first = s => p.find(t => t.src === s);
  return { n: p.length, by, uniq: new Set(urls).size, hosts: [...new Set(urls.map(x => new URL(x).hostname))], first: p[0].src,
    side: cover(...mid, 'std', 16) && cover(...mid, 'gsi5a', 15) && cover(...mid, 'slope', 15), far: cover(...at(5, 3), 'std', 16),
    same: first('std').url === u(findBase('std').url, first('std')) && first('hill').url === u(findOverlay('hillshade').url, first('hill')) && first('slope').url === u(findOverlay('slope').url, first('slope')) && first('gsi5a').url === u(DEM_SRC.gsi5a.url, first('gsi5a')) };
});
ok(plan.side && !plan.far, '★★線の左右 約1km を入れ、3km 離れた所は入れない（粗い線の間も埋める）', plan);
ok(plan.by['std/16'] && plan.by['gsi5a/15'] && plan.by['gsi5a/12'] && plan.by['gsi10b/14'] && plan.by['hill/15'] && plan.by['slope/15'] && !plan.by['std/17'] && !plan.by['hill/16'], '中身とズームの範囲', plan.by);
ok(plan.hosts.length === 1 && plan.hosts[0] === 'cyberjapandata.gsi.go.jp', '★★★地理院だけ（OSM・栃木県のタイルをまとめて取らない）', plan.hosts);
ok(plan.same && plan.uniq === plan.n && plan.first === 'std', '★★★URL は地図が取りに行くものと同じ・重ならない・標準地図が先', plan);
ok(plan.n > 200 && plan.n < 900, '10km のルートの枚数', plan.n);

/* ============ 2. 間隔（本物の待ち）：山域の保存と合わせて毎秒4枚 ============ */
const pace = await page.evaluate(async () => {
  window.areaPace = window.__realPace;
  const t = [], go = async () => { await areaPace(); t.push(performance.now()); };
  await Promise.all([go(), go(), go()]);
  window.areaPace = async () => {};
  return t.slice(1).map((x, i) => x - t[i]);
});
ok(pace.every(g => g >= 1900), '★★★同時に頼んでも 2 秒ずつあく（山域の保存と共通の順番待ち）', pace);

/* ============ 3. 記録中：いる所と進む先。記録は止めない ============ */
const rec = await page.evaluate(async () => {
  recState.cur = { id: 'r1', name: '記録1', at: 1, end: 1, status: 'rec', n: 0, seg: 0, dist: 0, breaks: [], log: [], fixes: 0, maxGap: 0 }; recState.running = true;
  const real = tripWant, asked = []; window.tripWant = (id, name, tiles) => { asked.push(tiles); return real(id, name, tiles); };
  const has = (tiles, p) => { const r = areaTileRange(p[0], p[1], 0.001, 16); return tiles.some(t => t.src === 'std' && t.z === 16 && t.x === r.x0 && t.y === r.y0); };
  tripOnFix(...at(0), 200); const bad = asked.length;
  tripOnFix(...at(0), 5); tripOnFix(...at(0.1), 5); const few = asked.length;
  await idle();
  tripState.last.t -= 600000; tripOnFix(...at(0.4), 5);
  const ahead = has(asked[1], at(2.3)), behind = has(asked[1], at(-1.8)), far = has(asked[1], at(4.5));
  await idle();
  tripState.last.t = Date.now() - 20000; tripOnFix(...at(1.4), 5); const car = asked.length;     // 1km を 20 秒
  const t = loadTrips()[0], cached = (await (await caches.open(TRIP_CACHE_NAME)).keys()).length;
  // 範囲の計算が壊れても、位置の受け渡しは例外を投げない・記録に点が入る
  const realPlan = tripPlan; window.tripPlan = () => { throw new Error('わざと'); }; tripState.live = null;
  let thrown = false, fixes = recState.cur.fixes;
  try { gpxOnPosition({ timestamp: Date.now(), coords: { latitude: 36.81, longitude: 138.9, altitude: 1, accuracy: 5 } }); } catch (e) { thrown = true; }
  window.tripPlan = realPlan; window.tripWant = real; tripState.live = 'rec:r1';
  return { bad, few, ahead, behind, far, car, id: t.id, done: t.done, left: t.left, cached, bytes: t.bytes, thrown, fixes: recState.cur.fixes - fixes, all: t.all };
});
ok(rec.bad === 0 && rec.few === 1, '誤差の大きい位置・300m 未満の動きでは頼まない', rec);
ok(rec.ahead && !rec.behind && !rec.far, '★★進む先 約2km を入れる（後ろ・4km 先は入れない）', rec);
ok(rec.car === 2, '★記録だけのとき、車の速さでは足さない', rec);
ok(rec.id === 'rec:r1' && rec.left === 0 && rec.done === rec.cached && rec.bytes === rec.done * 1000, '★★台帳と箱が合う', rec);
ok(!rec.thrown && rec.fixes === 1, '★★★地図の保存が壊れても、記録は続く', rec);

/* ============ 4. 通信の失敗・403：覚えずにやり直す ============ */
const net = await page.evaluate(async () => {
  await reset(); __sw.mode = 'fail';
  tripOnFix(...at(0), 5); await new Promise(r => setTimeout(r, 200)); await idle();
  const w1 = tripState.wait, calls1 = __sw.calls.length, txt = tripState.text, timer1 = !!tripState.timer;
  clearTimeout(tripState.timer); tripState.timer = null; await tripRun();
  const w2 = tripState.wait;
  __sw.mode = 403; clearTimeout(tripState.timer); tripState.timer = null; await tripRun();
  const w3 = tripState.wait, none = [...tripState.tiles.values()].filter(r => r.st === 2).length, calls3 = __sw.calls.length;
  __sw.mode = 'ok'; window.dispatchEvent(new Event('online')); await new Promise(r => setTimeout(r, 50));
  const woke = __sw.calls.length - calls3;                                       // 断られた後は online で起きない
  __sw.mode = 'fail'; clearTimeout(tripState.timer); tripState.timer = null; await tripRun();
  __sw.mode = 'ok'; window.dispatchEvent(new Event('online')); await new Promise(r => setTimeout(r, 50)); await idle();
  const left = loadTrips()[0].left;
  // 一部だけ失敗：ほかを取ってからやり直す
  await reset(); const u = tripPlan([at(0)])[2].url; __sw.status[u] = 500;
  tripOnFix(...at(0), 5); await new Promise(r => setTimeout(r, 200)); await idle();
  const part = loadTrips()[0].left, partCalls = __sw.calls.length;
  delete __sw.status[u]; window.dispatchEvent(new Event('online')); await new Promise(r => setTimeout(r, 50)); await idle();
  return { woke, w1, calls1, txt, timer1, w2, w3, none, calls3, left, part, partCalls, left2: loadTrips()[0].left };
});
ok(net.w1 === 60000 && net.calls1 === 1 && net.timer1 && net.w2 === 120000 && /通信できません/.test(net.txt), '★★通信できなければ1分・2分…と間をあける（叩き続けない）', net);
ok(net.w3 === 600000 && net.none === 0 && net.calls3 === 3 && net.woke === 0, '★★★403 は「無い」と覚えず、10分あける（電波の出入りで起こさない）', net);
ok(net.left === 0, '★★電波が戻ったら続きを取る', net);
ok(net.part === 1 && net.left2 === 0 && net.partCalls < 40, '一部の失敗は後で取り直す（同じものを続けて頼まない）', net);

/* ============ 5. 案内中：残りのルート全体・記録と同時なら1件 ============ */
const nav = await page.evaluate(async () => {
  await reset(); recState.pts = [];
  gpxState.routes = [mkRoute('a', 6)]; const r = gpxState.routes[0];
  Object.assign(gpxNav, { on: true, id: 'a', route: r, tr: { line: gpxLineOf(r), s: 3000 } });
  tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 200)); await idle();
  const has = p => { const q = areaTileRange(p[0], p[1], 0.001, 16); return [...tripState.tiles.values()].some(t => t.src === 'std' && t.z === 16 && t.x === q.x0 && t.y === q.y0); };
  const out = { end: has(at(6)), start: has(at(0.3)), ids: loadTrips().map(t => t.id) };
  recState.running = false; await reset(); tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 200)); await idle();
  out.navOnly = loadTrips().map(t => t.id); out.btn = tripBtnText('route:a');
  __sw.mode = 'fail'; await reset(); __sw.mode = 'fail'; tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 200)); await idle();
  tripState.active.add('route:a'); await tripRouteTap('a'); __sw.mode = 'ok'; const c0 = __sw.calls.length;
  tripOnFix(...at(4), 5); await new Promise(z => setTimeout(z, 100)); out.muted = __sw.calls.length - c0;
  // 最初の保存に失敗しても、1分後に残りのルート全体を頼み直す
  await reset(); const real = window.tripAdd; window.tripAdd = async () => { throw new Error('わざと'); };
  tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 100)); window.tripAdd = real;
  tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 100)); out.tooSoon = __sw.calls.length;
  tripState.retryAt = 0; tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 100)); await idle(); out.end2 = has(at(6));
  tripSetAuto(false); await reset(); tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 100)); out.off = __sw.calls.length; tripSetAuto(true);
  Object.assign(gpxNav, { on: false, id: null, route: null, tr: null });
  await reset(); tripOnFix(...at(3), 5); await new Promise(z => setTimeout(z, 100)); out.idle = __sw.calls.length;
  return out;
});
ok(nav.end && !nav.start && nav.ids.join() === 'rec:r1', '★★案内中は残りのルート全体（通り過ぎた所は取らない）・記録と同時なら記録の1件', nav);
ok(nav.navOnly.join() === 'route:a' && nav.btn === '地図を保存', '案内だけのときはルートの1件（全体を頼むまで「保存済み」と出さない）', nav);
ok(nav.muted === 0, '★「やめる」を押した山行には、歩いても足さない', nav);
ok(nav.tooSoon === 0 && nav.end2, '★★★最初の保存に失敗しても、間をおいて残りのルート全体を頼み直す', nav);
ok(nav.off === 0 && nav.idle === 0, '★★自動保存が切・記録も案内もしていないときは、何も取りに行かない', nav);

/* ============ 6. ルートの「地図を保存」・404 の扱い ============ */
const btn = await page.evaluate(async () => {
  await reset(); localStorage.removeItem('demMiss5a');
  const miss = tripPlan(tripPath(line(6), true)).find(t => t.src === 'gsi5a'); __sw.status[miss.url] = 404;
  await tripRouteTap('a'); await idle();
  const t = loadTrips()[0]; localStorage.removeItem('demMiss5a');
  const key = ciTileKey(miss.z, miss.x, miss.y, 'gsi5a'), known = areaMissHas([key]);
  const n = __sw.calls.length; await tripRouteTap('a'); await idle(); const again = __sw.calls.length - n, text = tripBtnText('route:a');
  await tripDrop('route:a');
  return { left: t.left, known, after: areaMissHas([key]), again, text };
});
const conf = dialogs.find(d => /沿線/.test(d)) || '';
ok(/\d+枚・およそ \d+MB/.test(conf) && /300MB/.test(conf) && /標準地図/.test(conf), '★枚数・容量・上限・圏外で出る下地を出して確かめる', conf);
ok(btn.left === 0 && btn.text === '地図 保存済み' && btn.again === 0, '取り終えたら「保存済み」・もう一度押しても取り直さない', btn);
ok(btn.known && !btn.after, '★★★山行の地図で 404 だった 5A を覚え（圏外で 10B に落とす）、消したら忘れる', btn);

/* ============ 7. 共有するタイル・上限・箱が消えたとき ============ */
const share = await page.evaluate(async () => {
  await reset();
  const box = async () => new Set((await (await caches.open(TRIP_CACHE_NAME)).keys()).map(r => r.url));
  const A = tripPlan([at(0), at(1)]), B = tripPlan([at(1), at(2)]), ub = new Set(B.map(t => t.url));
  await tripWant('t:a', 'A', A); await idle(); await tripWant('t:b', 'B', B); await idle();
  const sharedN = A.filter(t => ub.has(t.url)).length, total = tripBytes();
  await tripDrop('t:a'); const left = await box();
  // 消している途中（SW の返事待ち）に、重なる範囲を頼む
  await reset(); await tripWant('t:a', 'A', A); await idle();
  __sw.slow = 300; const d = tripDrop('t:a'); await new Promise(r => setTimeout(r, 50)); await tripWant('t:b', 'B', B); await d; __sw.slow = 0; await idle();
  const now = await box(), hole = [...tripState.tiles.values()].filter(r => r.st === 1 && !now.has(r.url)).length, all = B.every(t => now.has(t.url)), same = now.size === tripState.tiles.size;
  // 箱にだけある残り（台帳に書く前に落ちた分）は、次の確かめで消える
  await (await caches.open(TRIP_CACHE_NAME)).put('https://cyberjapandata.gsi.go.jp/xyz/std/9/1/1.png', new Response('x'));
  tripState.checked = false; await tripStart('t:b', 'B', []); await idle(); const stray = (await box()).has('https://cyberjapandata.gsi.go.jp/xyz/std/9/1/1.png');
  return { hole, all, same, stray, sharedN, total, uniq: new Set([...A, ...B].map(t => t.url)).size * 1000, kept: B.every(t => left.has(t.url)), gone: A.filter(t => !ub.has(t.url)).every(t => !left.has(t.url)), n: left.size, map: tripState.tiles.size };
});
ok(share.sharedN > 0 && share.kept && share.gone && share.n === share.map, '★★★消すとき、ほかの山行と重なるタイルは残す', share);
ok(share.hole === 0 && share.all && share.same, '★★★消している途中に重なる範囲を頼んでも、穴があかない・台帳と箱が合う', share);
ok(!share.stray, '★★箱にだけ残ったタイルを片付ける', share);
ok(share.total === share.uniq, '★重なるタイルの容量を二重に数えない', share);
const cap = await page.evaluate(async () => {
  await reset(); __sw.size = 100 * 1048576 / tripPlan([at(0)]).length;          // 1か所 約100MB
  const ids = [], put = async (id, km) => { await tripWant(id, id, tripPlan([at(km)])); await idle(); await new Promise(r => setTimeout(r, 5)); };
  await put('t:1', 0); await put('t:2', 30); await put('t:1', 0);                 // 1 を使い直す → 古いのは 2
  await put('t:3', 60); ids.push(loadTrips().map(t => t.id).sort().join());
  const max = tripBytes() / 1048576;
  await tripWant('t:4', 't:4', tripPlan([at(90), at(120), at(150), at(180)])); await idle();      // 1つで上限を超える
  const t4 = loadTrips().find(t => t.id === 't:4');
  __sw.size = 1000;
  return { ids, max, over: tripBytes() / 1048576, text: tripState.text, left: t4 && t4.left > 0, only: loadTrips().map(t => t.id).join() };
});
ok(cap.ids[0] === 't:1,t:3' && cap.max <= 300, '★★★上限を超えたら、最後に使ったのが古い山行から消す', cap);
ok(cap.over <= 303 && cap.left && /上限/.test(cap.text) && cap.only === 't:4', '★★★いまの山行だけで超えるときは止めて知らせる（自分を消さない）', cap);
const lost = await page.evaluate(async () => {
  await reset(); const A = tripPlan([at(0)]);
  await tripWant('t:a', 'A', A); await idle();
  await caches.delete(TRIP_CACHE_NAME); tripState.checked = false; __sw.calls = [];
  await renderTripPanel(); const text = document.getElementById('layer-trips').textContent;
  await tripStart('t:a', 'A', []); await idle();
  return { text, left: loadTrips()[0].left, n: __sw.calls.flatMap(c => c.urls).length, all: A.length };
});
ok(/途中/.test(lost.text) && /続き/.test(lost.text) && lost.left === 0 && lost.n === lost.all, '★★★箱だけ消えていたら「保存済み」と出さず、取り直せる', lost);

const auto0 = await page.evaluate(() => { localStorage.removeItem('foehn.tripAuto'); const v = tripAutoOn(); localStorage.setItem('foehn.tripAuto', '1'); return { v, first: __auto0, on: tripAutoOn() }; });
ok(auto0.first === false && auto0.v === false && auto0.on === true, '★★★自動保存は既定で切。入にすれば入', auto0);

/* ============ 8. 途中で落ちた続き（開き直し）・画面 ============ */
await page.evaluate(async () => { await reset(); __sw.mode = 'fail'; await tripWant('t:a', 'A', tripPlan([at(0)])); await idle(); });
await page.close(); page = await newPage();
const back = await page.evaluate(async () => {
  await renderTripPanel(); const text = document.getElementById('layer-trips').textContent;
  const b = [...document.querySelectorAll('#layer-trips button')].find(x => x.textContent === '続き'); b.click();
  await new Promise(r => setTimeout(r, 100)); await idle();
  const left = loadTrips()[0].left; await renderTripPanel();
  const auto = document.getElementById('trip-auto'); auto.click(); await new Promise(r => setTimeout(r, 50));
  const off = document.getElementById('trip-auto').textContent, saved = localStorage.getItem('foehn.tripAuto');
  [...document.querySelectorAll('#layer-trips button')].find(x => x.textContent === '削除').click(); await new Promise(r => setTimeout(r, 300));
  return { text, left, off, saved, after: loadTrips().length, box: (await (await caches.open(TRIP_CACHE_NAME)).keys()).length, now: document.getElementById('layer-trips').textContent };
});
ok(/（途中）/.test(back.text) && back.left === 0, '★★★開き直しても、欲しいものを覚えていて続きから取れる', back);
ok(/切/.test(back.off) && back.saved === '0', '自動保存を切れる（覚える）', back);
ok(back.after === 0 && back.box === 0 && /使用 0 MB \/ 300 MB/.test(back.now), '削除すると箱・台帳・使用量から消える', back);

ok(errors.length === 0, 'ページで例外が出ない', errors);
await browser.close();
if (fails.length) { console.log('FAIL\n  - ' + fails.join('\n  - ')); process.exit(1); }
console.log('OK');
