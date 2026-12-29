/* 軌跡の記録・試験版（#206・v4.208.0）。設計は docs/requirements_gpx.md §6
 * ⚠⚠ 本丸は「落ちても失わない」と「止まった区間を歩いたことにしない」。
 * ⚠ 位置はすべて作り物
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const NM = path.join(ROOT, 'tests/node_modules');
const rd = p => fs.readFileSync(NM + p, 'utf8');
const LIBS = [['uPlot.iife.min.js', 'application/javascript', rd('/uplot/dist/uPlot.iife.min.js')], ['uPlot.min.css', 'text/css', rd('/uplot/dist/uPlot.min.css')],
  ['leaflet.js', 'application/javascript', rd('/leaflet/dist/leaflet.js')], ['leaflet.css', 'text/css', rd('/leaflet/dist/leaflet.css')]];
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 500)}` : '')); };

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 750 }, timezoneId: 'Asia/Tokyo', hasTouch: true, geolocation: { latitude: 36.8, longitude: 138.9, accuracy: 5 }, permissions: ['geolocation'] });
const errors = [], sent = [];
async function newPage() {
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(e.message));
  page.on('dialog', d => d.accept().catch(() => {}));
  await page.route('**/*', route => {
    const url = route.request().url();
    if (route.request().method() !== 'GET') sent.push(url);
    if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
    const lib = LIBS.find(l => url.includes(l[0]));
    if (lib) return route.fulfill({ contentType: lib[1], body: lib[2] });
    if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: '{}' });
    return route.fulfill({ status: 404, body: '' });
  });
  await page.addInitScript(p => {
    localStorage.setItem('sotoki_last', JSON.stringify({ lat: p[0], lon: p[1], name: 'テスト地点' }));
    window.__locks = 0;
    try { Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { window.__locks++; return { addEventListener() {}, release: async () => { window.__locks--; } }; } } }); } catch (e) { /* 既定のまま */ }
  }, [36.8, 138.9]);
  await page.goto('https://sotoki.test/');
  await page.waitForTimeout(500);
  await page.evaluate(() => openMap());
  await page.waitForFunction(() => leafletMap && gpxState.routes);
  return page;
}

let page = await newPage();
// 作り物の測位を、時刻を進めながら流す（y・x は m）
const drive = () => page.evaluate(() => {
  window.__now = window.__now || Date.now(); Date.now = () => window.__now;
  window.fix = (dt, y, x = 0, acc = 6, old = 0) => { window.__now += dt * 1000; gpxOnPosition({ timestamp: window.__now - old * 1000, coords: { latitude: 36.8 + y / 111320, longitude: 138.9 + x / 89100, altitude: 1000 + y / 10, accuracy: acc } }); };
  if (navigator.geolocation) { navigator.geolocation.watchPosition = () => 7; navigator.geolocation.clearWatch = () => { window.__cleared = (window.__cleared || 0) + 1; }; }
});
const settle = () => page.waitForFunction(() => !recState.writing && !recState.pending.length);
await drive();
await page.click('#btn-gpx'); await page.waitForTimeout(350);
await page.click('text=記録を始める');
const a = await page.evaluate(() => {
  for (let i = 0; i <= 50; i++) fix(5, i * 6);                       // 300m
  const d1 = recState.cur.dist;
  for (let i = 0; i < 200; i++) fix(5, 300 + (i % 3) * 2 - 2, (i % 2) * 3);   // 休憩 16分・数m の揺れ
  return { d1, d2: recState.cur.dist, bar: document.getElementById('rec-bar').textContent, brk: recState.cur.breaks.length, awake: wantsWakeLock(), n: recState.cur.n };
});
ok(a.d1 > 280 && a.d1 <= 305 && Math.abs(a.d2 - 300) < 15, '歩いた距離（平均を取るぶん遅れ、休むと追いつく）', a);
ok(a.d2 - a.d1 < 40, '★休憩中の揺れで距離を伸ばさない', a);
const rest = await page.evaluate(() => { // 30分の休憩。誤差に見合う大きさの揺れ（毎秒）
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(r())) * Math.cos(6.2832 * r());
  return [6, 15, 30].map(acc => { const d0 = recState.cur.dist; for (let i = 0; i < 1800; i++) fix(1, 300 + g() * acc / 1.5, g() * acc / 1.5, acc); return Math.round(recState.cur.dist - d0); }); });
ok(rest.every(d => d < 120), '★★休憩中に、誤差なりに大きく揺れても距離を伸ばさない（30分・誤差 6／15／30m）', rest);
ok(a.brk === 0, '★止まっているだけなら途切れにしない', a);
ok(/記録中/.test(a.bar) && /画面を消す・別のアプリを開くと、記録は止まります/.test(a.bar) && a.awake, '★★記録中は画面を消さず、止まる条件を常に出す', a);
await settle();
// 画面を消して 10分・500m 進んだ → 戻った
const b = await page.evaluate(() => {
  const vis = v => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); };
  const d0 = recState.cur.dist; vis('hidden'); window.__now += 600e3; vis('visible');
  fix(1, 800); for (let i = 1; i <= 20; i++) fix(5, 800 + i * 6);
  return { add: recState.cur.dist - d0, brk: recState.cur.breaks, bar: document.getElementById('rec-bar').textContent, lines: recLines(recState.pts) };
});
ok(b.brk.length === 1 && b.brk[0].why === 'hidden' && b.brk[0].m > 450, '★★画面を消していた区間が「途切れ」になる', b.brk);
ok(b.add < 150 && /途切れ 1回・計10分/.test(b.bar), '★★途切れた区間の距離を歩いたことにしない・回数と時間を言う', b);
ok(b.lines.solid.length === 2 && b.lines.gaps.length === 1, '地図では途切れを別の線（点線）にする');
const c0 = await page.evaluate(() => { const n = recState.cur.n; fix(5, 5000, 0, 200); return [n, recState.cur.n]; });
ok(c0[0] === c0[1], '誤差の大きい点は残さない', c0);
// 地図を閉じても続き、グラフの画面に札が出る
const cl = await page.evaluate(async () => { closeMap(); await new Promise(r => setTimeout(r, 60)); fix(5, 930); const p = document.getElementById('rec-pill'), r = p.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { run: recState.running, awake: wantsWakeLock(), locks: window.__locks, txt: p.textContent, hit: !!top && (top === p || p.contains(top)) }; });
ok(cl.run && cl.awake && cl.locks === 1 && /記録中/.test(cl.txt) && cl.hit, '★地図を閉じても記録と画面の保持が続き、札で分かる', cl);
if (process.env.GPX_SHOT) await page.screenshot({ path: process.env.GPX_SHOT + '-pill.png' });
await settle();
const before = await page.evaluate(() => ({ n: recState.cur.n, dist: recState.cur.dist, now: window.__now }));
// アプリが落ちた（終了の手続きなし）
await page.close();
page = await newPage();
const dead = await page.evaluate(() => ({ bar: document.getElementById('rec-bar').textContent, cls: document.getElementById('rec-bar').className, run: recState.running }));
ok(/記録が止まっています/.test(dead.bar) && !dead.run && dead.cls === 'wait', '★★落ちたあと、記録が止まっていると言う（続いているふりをしない）', dead);
await drive(); await page.evaluate(t => { window.__now = t + 1800e3; }, before.now);
await page.click('#rec-bar button');
await page.waitForFunction(() => recState.running);
const re = await page.evaluate(() => { const n = recState.cur.n, pts = recState.pts.length; fix(3, 2000); for (let i = 1; i <= 10; i++) fix(5, 2000 + i * 6); return { n, pts, dist: recState.cur.dist, why: recState.cur.breaks.at(-1).why, brk: recState.cur.breaks.length, seg: recState.pts.at(-1).seg }; });
ok(re.n === before.n && re.pts === before.n, '★★落ちる前の点がすべて残っている', { re, before });
ok(re.why === 'stopped' && re.brk === 2 && re.dist - before.dist < 80, '★続きから記録し、止まっていた間は途切れにする', re);
await settle();
// 一時停止は途切れに数えない
const pz = await page.evaluate(() => { recPause(); const w = wantsWakeLock(), n = recState.cur.n; fix(5, 2100); const n2 = recState.cur.n; recResume(); fix(300, 2300); return { w, same: n === n2, why: recState.cur.breaks.at(-1).why, txt: recGapText(recState.cur) }; });
ok(pz.same && pz.why === 'pause' && /途切れ 2回/.test(pz.txt) && !pz.w, '一時停止中は記録せず、途切れの回数に数えない', pz);
// 保存に失敗したら言い、あとで書き直す
await settle();
const bad = await page.evaluate(async () => { const p = gpxDb; gpxDb = () => Promise.reject(new Error('x')); fix(5, 2310); fix(5, 2320); await new Promise(r => setTimeout(r, 100)); const o = { bar: document.getElementById('rec-bar').textContent, left: recState.pending.length }; recPause(); await new Promise(r => setTimeout(r, 50)); o.pause = document.getElementById('rec-bar').textContent; gpxDb = p; recTick(); return o; });
ok(/保存できていません/.test(bad.bar) && /保存できていません/.test(bad.pause) && bad.left === 2, '★★保存に失敗したら言う・点は手元に残す', bad);
await settle();
const back = await page.evaluate(async () => { const wait = async () => { while (recState.writing || recState.pending.length) await new Promise(r => setTimeout(r, 10)); };
  const saved = await recGet(recState.cur.id); recResume(); fix(5, 2330); await wait();
  (await gpxDb()).close(); fix(5, 2340); await new Promise(r => setTimeout(r, 200)); const re = { left: recState.pending.length, err: recState.err }; await wait();
  const vis = v => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); };
  const nap = ms => { vis('hidden'); window.__now += ms; vis('visible'); };
  // 戻って最初に届いたのが古い位置（時刻で分かる／分からない）
  const d0 = recState.cur.dist, b0 = recState.cur.breaks.length; nap(600e3); fix(1, 2340, 0, 5, 605); fix(1, 2840); const d1 = recState.cur.dist, b1 = recState.cur.breaks.length;
  nap(600e3); fix(1, 2840); fix(1, 3340); const d2 = recState.cur.dist, b2 = recState.cur.breaks.length, m2 = recState.cur.breaks.at(-1).m;
  // 同じ所へ戻った
  nap(3600e3); fix(1, 3345); const b3 = recState.cur.breaks.length;
  const txt = recState.cur.log.length, badges = () => document.getElementById('rec-bar').textContent + document.getElementById('rec-pill').textContent;
  toggleWakeLock(); await new Promise(r => setTimeout(r, 50)); const off = badges(); toggleWakeLock(); await new Promise(r => setTimeout(r, 50)); const on = badges();
  let asked = 0; const cf = window.confirm; window.confirm = () => { asked++; return false; }; document.getElementById('btn-about').click(); const lk = gpxLeaveOk(); window.confirm = cf;
  await wait(); return { st: saved.status, re, d: [d1 - d0, d2 - d1], b: [b1 - b0, b2 - b1, b3 - b2], m2, off, on, asked, lk, txt }; });
ok(back.st === 'pause', '★保存に失敗したまま一時停止しても、あとで一時停止まで書き直す', back);
ok(back.re.left === 0 && !back.re.err, '★★保存先との接続が切れても、開き直して保存する', back.re);
ok(back.d.every(d => d < 20) && back.b[0] === 1 && back.b[1] === 1 && Math.abs(back.m2 - 500) < 10, '★★戻った直後に古い位置が届いても、直線の距離を足さない', back);
ok(back.b[2] === 1, '★画面を消していた1時間は、同じ所へ戻っていても途切れにする', back.b);
ok(/自動で消えます/.test(back.off) && !/自動で消えます/.test(back.on), '★画面が消える状態なら、そう言う', back);
ok(back.asked === 2 && back.lk === false, '★ほかのページへ移る前に、記録が止まると確かめる', back);
// 目印が消えても、一覧から続けられる
const lost = await page.evaluate(() => { localStorage.removeItem('foehn_gpx_rec'); return recState.cur.id; });
await page.close(); page = await newPage(); await drive(); await page.evaluate(t => { window.__now = t + 7200e3; }, before.now + 86400e3);
await page.evaluate(() => openGpxPanel()); await page.click('#gpx-panel .gpx-row button:has-text("続ける")'); await page.waitForFunction(() => recState.running);
ok(await page.evaluate(id => recState.cur.id === id && localStorage.getItem('foehn_gpx_rec') === id, lost), '★目印が消えても、途中の記録を一覧から続けられる');
await page.evaluate(() => { fix(5, 3345); fix(5, 3360); }); await settle();
const stuck = await page.evaluate(async () => { // 保存先が詰まって返事が無い → 言う・終了させない → 空いたら書き直す
  recState.writeMs = 150; const db = await gpxDb(); let hold = true; const tx = db.transaction(['recs', 'recpts'], 'readwrite'), st = tx.objectStore('recs'); const spin = () => { if (hold) st.get('x').onsuccess = spin; }; spin();
  const al = []; const a0 = window.alert; window.alert = t => al.push(t); fix(5, 3400); await recFinish(); const o = { al, cur: !!recState.cur, st: recState.cur && recState.cur.status, err: recState.err, mark: localStorage.getItem('foehn_gpx_rec') };
  hold = false; window.alert = a0; recState.writeMs = 10000; await new Promise(r => setTimeout(r, 100)); recTick(); while (recState.writing) await new Promise(r => setTimeout(r, 10)); o.left = recState.pending.length; o.err2 = recState.err; return o; });
ok(stuck.al.length === 1 && stuck.cur && stuck.st === 'pause' && stuck.err && stuck.mark, '★★保存できないときは終了させず、記録を手放さない', stuck);
ok(stuck.left === 0 && !stuck.err2, '★詰まりが解けたら書き直す', stuck);
await page.evaluate(() => recFinish());
await page.waitForFunction(() => !recState.cur);
if (process.env.GPX_SHOT) { await page.evaluate(() => openGpxPanel()); await page.waitForTimeout(500); await page.screenshot({ path: process.env.GPX_SHOT + '-rec.png' }); }
const fin = await page.evaluate(async () => {
  await recLoadList(); const m = recState.list[0], pts = await recReadPoints(m.id);
  m.name = '<b>&"記録'; const text = recToGpx(m, pts); const doc = new DOMParser().parseFromString(text, 'application/xml'); const line = gpxCore.parse(doc, 'x')[0];
  let shared = null; Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true }); Object.defineProperty(navigator, 'share', { configurable: true, value: async d => { shared = { name: d.files[0].name, text: await d.files[0].text() }; } });
  await recExport(m.id);
  const r0 = (gpxState.routes || []).length; await recToRoute(m.id);
  return { want: new Set(pts.map(p => p.seg)).size, status: m.status, n: m.n, pts: pts.length, uniq: new Set(pts.map(p => p.n)).size, err: doc.getElementsByTagName('parsererror').length, name: line.name, segs: line.seg.length, len: line.lat.length, shared: shared && shared.name, same: shared && shared.text === text, time: /<time>\d{4}-\d\d-\d\dT/.test(text), routes: gpxState.routes.length - r0,
    mark: localStorage.getItem('foehn_gpx_rec'), awake: wantsWakeLock(), locks: window.__locks, bar: document.getElementById('rec-bar').className, watch: gpxNav.watch };
});
ok(fin.status === 'done' && fin.pts === fin.n && fin.uniq === fin.n, '★終了後も点が欠けていない（失敗した分も書き直した）', fin);
ok(!fin.err && fin.name === '<b>&"記録' && fin.len === fin.n && fin.segs === fin.want && fin.time, '★★書き出した GPX を読み戻せる・途切れは trkseg を分ける', fin);
ok(fin.shared === '_b_&_記録.gpx' && fin.same, '共有シートへ渡す', fin);
ok(fin.routes === 1, '記録をルートにできる', fin);
ok(!fin.mark && !fin.awake && fin.locks === 0 && fin.bar === 'hidden' && fin.watch == null, '★終わったら測位と画面の保持を手放す', fin);
const del = await page.evaluate(async () => { const id = recState.list[0].id; await recDelete(id); return [recState.list.length, (await recReadPoints(id)).length]; });
ok(del[0] === 0 && del[1] === 0, '削除で点も消える', del);

/* ---- #307 第1段（v4.226.0） ---- */
await page.evaluate(() => { closeGpxPanel(); recStart(); });
const jp = await page.evaluate(() => {
  const m = recState.cur, o = {}, y = p => (p.lat - 36.8) * 111320;
  for (let i = 0; i <= 10; i++) fix(5, i * 6);
  const d0 = m.dist; fix(1, 400); fix(1, 402); fix(1, 404); fix(1, 62);
  o.walk = [m.skips, m.dist - d0, Math.max(...recState.pts.map(y)), m.breaks.length];
  for (let i = 1; i <= 5; i++) fix(5, 62 + i * 6);
  const n1 = m.n, d1 = m.dist; for (let i = 1; i <= 30; i++) fix(5, 92 + i * 150);          // 車（30m/s・5秒おき）
  o.car = [m.n - n1, m.dist - d1, m.skips, m.breaks.length, recState.hold.length];
  fix(1, 4592 + 70, 0, 40); o.rough = recState.hold.length;
  const n2 = m.n; for (let i = 1; i <= 100; i++) fix(1, 4592 + i * 5); o.lift = [m.n - n2, m.skips];    // リフト（5m/s）
  fix(1, 5500); recPause(); o.pause = [recState.hold.length, m.skips]; recResume(); fix(5, 5095);
  return o;
});
ok(jp.walk[0] === 3 && jp.walk[1] < 20 && jp.walk[2] < 80 && jp.walk[3] === 0, '★★誤差が小さいまま飛んだ点を、線にも距離にも入れない', jp);
ok(jp.car[0] === 30 && Math.abs(jp.car[1] - 4500) < 400 && jp.car[2] === 3 && jp.car[3] === 0 && jp.car[4] === 0, '★★車の移動は消さない（すべての点が残る）', jp);
ok(jp.rough === 0, '誤差の範囲の揺れは、飛びとみなさない', jp);
ok(await page.evaluate(() => recEleText({ n: 0, ele: { n: 0, gsi: 0, left: 0 } })) === '点なし', '点が無い記録で、地理院の標高と言わない');
ok(jp.lift[0] >= 45 && jp.lift[1] === 3 && jp.pause[0] === 0 && jp.pause[1] === 4, 'リフトは引っかからない・止めたら預けた点を捨てる', jp);
const still = await page.evaluate(() => { const t = () => document.getElementById('rec-bar').textContent; for (let i = 0; i < 29 * 12; i++) fix(5, 5095 + i % 3); const a = t(); for (let i = 0; i < 24; i++) fix(5, 5095 + i % 3); const b = t(), run = recState.running;
  closeMap(); const pill = document.getElementById('rec-pill').textContent; openMap(); for (let i = 1; i <= 15; i++) fix(5, 5095 + i * 6); return { a: /終了を忘れて/.test(a), b: /終了を忘れて/.test(b), run, pill, c: /終了を忘れて/.test(t()) }; });
ok(!still.a && still.b && still.run && /動いていません/.test(still.pill) && !still.c, '★30分動かなければ聞く・自動では止めない・動いたら消す', still);
await page.waitForTimeout(400);
// 帯のボタン：大きさ・一時停止は長押し
await page.evaluate(() => { recState.hintAt = 0; renderRecBar(); });
const box = await page.locator('#rec-pause').boundingBox(), run = () => page.evaluate(() => recState.running);
const hold = async ms => { await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.mouse.down(); await page.waitForTimeout(ms); await page.mouse.up(); await page.waitForTimeout(100); };
if (process.env.GPX_SHOT) await page.screenshot({ path: process.env.GPX_SHOT + '-bar.png' });
ok(box.height >= 48 && (await page.locator('#rec-bar button:has-text("終了")').boundingBox()).height >= 48, '★帯のボタンは高さ 48px 以上', box);
await hold(150);
ok(await run() && /一時停止は長押し/.test(await page.locator('#rec-bar').textContent()), '★短く押しただけでは止めず、長押しだと言う');
await page.evaluate(() => { window.__now += 5000; });
await hold(1100);
ok(!(await run()) && /再開/.test(await page.locator('#rec-bar').textContent()), '★★長押しで止まる・指を離したときに「再開」まで押さない');
await page.waitForTimeout(500); await page.click('#rec-bar button:has-text("再開")'); ok(await run(), '再開は1回押すだけ');
await page.focus('#rec-pause'); await page.keyboard.press('Enter'); ok(!(await run()), 'キーボードからも止められる');
await settle();
// 標高：5A → 欠けは 10B → 無ければ GPS。圏外なら残し、次に開いたとき続きから
const el = await page.evaluate(async () => {
  const id = recState.cur.id, O = [map3dDemElev, map3dTenAt]; let calls = 0;
  const idle = async () => { while (recEle.busy) await new Promise(r => setTimeout(r, 20)); };
  map3dDemElev = async () => { calls++; throw map3dNetError(); };
  await recFinish(); await idle();
  const off = { ele: recState.list[0].ele, txt: recEleText(recState.list[0]), calls };
  const xml0 = recToGpx(recState.list[0], await recReadPoints(id));
  const pts0 = await recReadPoints(id), key = p => { const t = lonLatToTilePixel(p.lat, p.lon, 15); return [t.tx + '/' + t.ty, t.py * 256 + t.px]; };
  const hole = key(pts0[0]), none = key(pts0.at(-1));
  map3dDemElev = async (z, x, y) => { const a = new Float32Array(65536).fill(1234.56); if (`${x}/${y}` === hole[0]) a[hole[1]] = NaN; if (`${x}/${y}` === none[0]) a[none[1]] = NaN; return a; };
  map3dTenAt = async (z, x, y) => { const a = new Float32Array(65536).fill(1200); if (`${x}/${y}` === none[0]) a[none[1]] = NaN; return a; };
  recFillAll(); await idle();
  const pts = await recReadPoints(id), m = recState.list[0], xml = recToGpx(m, pts), saved = await recGet(id);
  const line = gpxCore.parse(new DOMParser().parseFromString(xml, 'application/xml'), 'x')[0];
  // 消した記録を書き戻さない
  const db = await gpxDb(); await new Promise(r => { const tx = db.transaction('recpts', 'readwrite'), p = { ...pts[1] }; delete p.gsi; tx.objectStore('recpts').put(p); tx.oncomplete = r; });
  let go; const gate = new Promise(r => { go = r; }), dem = map3dDemElev; map3dDemElev = async (...a) => { await gate; return dem(...a); };
  const f = recFillEle(id); await new Promise(r => setTimeout(r, 100)); await recDelete(id); go(); await f; const left = [(await recReadPoints(id)).length, !!(await recGet(id))];
  [map3dDemElev, map3dTenAt] = O;
  return { off, gps0: !/GSI/.test(xml0) && /<src>GPS<\/src>/.test(xml0), first: pts[0].gsi, mid: pts[5].gsi, last: pts.at(-1).gsi, raw: pts.every((p, i) => p.ele === pts0[i].ele), ele: saved.ele, txt: recEleText(m), n: pts.length, lineEle: line.ele[5], src: [(xml.match(/<src>GSI DEM<\/src>/g) || []).length, (xml.match(/<src>GPS<\/src>/g) || []).length], order: /<ele>[^<]+<\/ele><time>[^<]+<\/time><src>/.test(xml), left };
});
ok(el.off.calls === 1 && el.off.ele.left === el.n && /圏内で/.test(el.off.txt) && el.gps0, '★圏外では標高を GPS のまま残し、続けて取りに行かない', el);
ok(el.first === 1200 && el.mid === 1234.6 && el.last === null && el.raw, '★★標高は 5A→欠けは 10B→無ければ GPS。GPS の値は消さない', el);
ok(el.src[0] === el.n - 1 && el.src[1] === 1 && el.order && Math.abs(el.lineEle - 1234.6) < 0.1 && el.ele.left === 0 && /地理院 \d+%/.test(el.txt), '★★どちらの標高か、一覧と GPX で分かる', el);
ok(el.left[0] === 0 && !el.left[1], '★標高を取っている間に消した記録を、書き戻さない', el.left);
// 地図の位置と縮尺：開いたまま終わったときだけ戻す
const view = () => page.evaluate(() => { const c = leafletMap.getCenter(); return [c.lat, c.lng, leafletMap.getZoom()].map(v => +v.toFixed(3)); });
await page.evaluate(() => { window.__now = performance.timeOrigin + performance.now(); setLocateMode('off'); leafletMap.setView([36.9, 139.1], 14, { animate: false }); mapViewSave(true); });
await page.close(); page = await newPage();
ok(String(await view()) === '36.9,139.1,14', '★地図を開いたままアプリが終わったら、位置と縮尺を戻す', await view());
await page.evaluate(() => { const v = JSON.parse(localStorage.getItem('foehn_map_view') || '{}'); localStorage.setItem('__v', JSON.stringify({ ...v, lat: 36.9, lon: 139.1, z: 14, t: Date.now(), at: [1, 2] })); closeMap(); });
ok(await page.evaluate(() => localStorage.getItem('foehn_map_view')) === null, '地図を閉じたら控えを消す');
await page.evaluate(() => localStorage.setItem('foehn_map_view', localStorage.getItem('__v')));
await page.close(); page = await newPage();
ok(String(await view()) === '36.8,138.9,10', '★選択地点が変わっていたら、前の位置で開かない', await view());
ok(sent.length === 0, '★外へ送らない', sent);
ok(errors.length === 0, 'ページ内で例外が出ない', errors);
await browser.close();
if (fails.length) { console.log('GPXREC SMOKE FAILED'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GPXREC SMOKE PASSED');
