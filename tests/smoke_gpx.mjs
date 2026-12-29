/* GPX のルート案内（#206・v4.207.0）。設計は docs/requirements_gpx.md
 * ⚠⚠ 本丸は「往復で行きと帰りを取り違えない」と「GPS の揺れで外れの誤報を出さない」。
 * ⚠ ここの GPX はすべて作り物（実際の山行の記録を置かない。このリポジトリは public）
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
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

/* ---------- 1. 計算だけを取り出して動かす（DOM も本体のグローバルも無い所で） ---------- */
const src = HTML.match(/const gpxCore = \(\(\) => \{[\s\S]*?\n\}\)\(\);/)[0];
const G = vm.runInNewContext(src + '\ngpxCore;', {});       // ⚠ 何も渡さない。外の物に触れたらここで落ちる
const mk = (pts, wpts = [], rev = false) => ({ lat: Float64Array.from(pts, p => p[0]), lon: Float64Array.from(pts, p => p[1]), ele: Float32Array.from(pts, p => p[2] ?? NaN), seg: [0], wpts, rev });
const up = [];
for (let i = 0; i <= 250; i++) up.push([36.8 + i * 20 / 111320, 138.9 + Math.sin(i / 8) * 0.0004, 1000 + i * 4 + (i % 3)]);
const round = up.concat(up.slice(0, -1).reverse());          // 同じ道を往復
const hut = { name: '小屋', lat: up[100][0], lon: up[100][1] };
const line = G.buildLine(mk(round, [hut]));
ok(Math.abs(line.L - 10122) < 30, '道のり', line.L);
ok(Math.abs(line.up.at(-1) - 1000) < 12, '★登りは行きの分だけ（細かい上下は数えない）', line.up.at(-1));
ok(line.stops.length === 2 && line.stops[0].s < line.L / 2 && line.stops[1].s > line.L / 2, '往復では地点が行きと帰りの両方に出る', line.stops);

let seed = 7;
const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
function walk(t, from, to, T, noise, l = line) {             // 2秒ごと・時速3.6km
  const dir = Math.sign(to - from); let worst = 0;
  for (let s = from; dir * (to - s) >= 0; s += dir * 2) {
    T += 2000;
    G.track(t, { lat: G.at(l, l.lat, s) + gauss() * noise / 111320, lon: G.at(l, l.lon, s) + gauss() * noise / 89000, acc: noise * 1.5 + 3, t: T });
    worst = Math.max(worst, Math.abs((t.s ?? 1e9) - s));
  }
  return { T, worst: Math.round(worst), s: Math.round(t.s), amb: t.amb, back: Math.round(t.back) };
}
for (const nz of [3, 10, 20]) {
  const r = walk(G.newTracker(line), 0, line.L, 0, nz);
  ok(r.worst < 400, `★★往復を通して歩いても、行きと帰りを取り違えない（揺れ ${nz}m）`, r);
}
for (const nz of [5, 15]) {
  const t = G.newTracker(line), a = walk(t, 0, 2500, 0, nz), b = walk(t, 2500, 1500, a.T, nz);
  ok(b.worst < 200 && b.back > 60, `★★途中で引き返しても勝手に帰りの道へ飛ばない・逆向きと分かる（揺れ ${nz}m）`, b);
  ok(t.alts.some(s => Math.abs(s - (line.L - 1500)) < 100), '手での切り替え先（帰りの道）がある', t.alts);
  G.force(t, t.alts.at(-1));
  const c = walk(t, line.L - 1500, line.L - 1000, b.T, nz);
  ok(c.worst < 150 && c.back < 60, '★切り替えたあとは帰りの道として続く', c);
}
for (const [st, name] of [[3000, '行き'], [7500, '帰り']]) {
  const t = G.newTracker(line);
  walk(t, st, st + 4, 0, 5);
  ok(t.amb, `★途中から始めた直後は「判定中」と言う（${name}）`, t.hyps);
  const r = walk(t, st, st + 300, 10000, 5);
  ok(Math.abs(r.s - st - 300) < 60 && !r.amb, `★途中から始めても、歩けば${name}と分かる`, r);
}
{ const t = G.newTracker(line), a = walk(t, 0, 2500, 0, 8), r = walk(t, 7500, 7900, a.T + 7200e3, 8);
  ok(Math.abs(r.s - 7900) < 80, '★画面を2時間消して帰り道で再開しても追いつく', r); }
{ const t = G.newTracker(line), a = walk(t, 0, 2500, 0, 8), r = walk(t, 3300, 3700, a.T + 1200e3, 8);
  ok(Math.abs(r.s - 3700) < 80, '20分の途切れのあと先へ進んでいても追いつく', r); }
{ const t = G.newTracker(line), a = walk(t, 0, 2500, 0, 8), s0 = t.s; let mx = 0;
  for (let i = 0; i < 900; i++) { G.track(t, { lat: G.at(line, line.lat, 2500) + gauss() * 8 / 111320, lon: G.at(line, line.lon, 2500) + gauss() * 8 / 89000, acc: 15, t: a.T + i * 2000 }); mx = Math.max(mx, Math.abs(t.s - s0)); }
  ok(mx < 150, '★30分の休憩で GPS が揺れても、帰りの道へ飛ばない', mx); }
{ const t = G.newTracker(line); walk(t, 0, 500, 0, 3); const s = t.s;
  ok(G.track(t, { lat: 36.9, lon: 138.9, acc: 500, t: 9e6 }) === false && t.s === s, '精度の悪い測位は使わない', t.s); }
{ const l = G.buildLine(mk([[36, 138, 0], [36.02, 138, 0], [36, 138, 0]])), c = G.candidates(l, 36.01, 138, 60).list;
  ok(c.length === 2, '★点が3つだけの往復でも、行きと帰りを別の候補にする', c);
  ok(l.up === null, '標高が全部 0 なら登りは出さない', l.up); }
{ const l = G.buildLine(mk(up, [], true)); ok(l.up.at(-1) < 12 && l.lat[0] === up.at(-1)[0], '逆向きにすると始点と登りも逆になる', l.up.at(-1)); }

{ // 150m 離れて並ぶ行きと帰り。行きの途中で帰りの道の側へ寄っても、すぐには飛ばない
  const a = [], b = []; for (let i = 0; i <= 200; i++) a.push([36.8 + i * 20 / 111320, 138.9]); for (let i = 200; i >= 0; i--) b.push([36.8 + i * 20 / 111320, 138.9 + 150 / 89100]);
  const l = G.buildLine(mk(a.concat(b))), t = G.newTracker(l), w = walk(t, 0, 1500, 0, 3, l);
  for (let i = 1; i <= 12; i++) G.track(t, { lat: G.at(l, l.lat, 1500), lon: 138.9 + Math.min(150, i * 14) / 89100, acc: 5, t: w.T + i * 12000 });
  ok(t.s < 2000, '★隣を並ぶ帰りの道へ寄っても、歩いて行けない先へは飛ばない', t.s); }

{ // 山頂への寄り道（往復1km）を飛ばして先へ進む
  const p = []; const add = (y, x) => p.push([36.8 + y / 111320, 138.9 + x / 89100]);
  for (let y = 0; y <= 3000; y += 20) add(y, 0); for (let x = 20; x <= 1000; x += 20) add(3000, x); for (let x = 980; x >= 0; x -= 20) add(3000, x); for (let y = 3020; y <= 6000; y += 20) add(y, 0);
  const l = G.buildLine(mk(p)), t = G.newTracker(l), a = walk(t, 0, 3000, 0, 3, l); let silent = 0;
  for (let y = 0; y <= 400; y += 2) { G.track(t, { lat: 36.8 + (3000 + y) / 111320, lon: 138.9, acc: 5, t: a.T + 2000 + y * 1000 }); if (Math.abs(t.s - 5000 - y) > 150 && y > 100 && !t.stale) silent++; }
  ok(Math.abs(t.s - 5400) < 60, '★★寄り道を飛ばしても、先の区間へ移る', t.s);
  ok(silent === 0, '★★移るまでの間は、残りが古いことの印が立つ（黙って古い残りを出さない）', silent); }
{ const t = G.newTracker(line), a = walk(t, 0, 1000, 0, 3); const far = d => ({ lat: G.at(line, line.lat, 1300), lon: G.at(line, line.lon, 1300) + d / 89100, acc: 5, t: a.T + 300000 });
  G.track(t, far(120), 200); ok(Math.abs(t.s - 1300) < 120 && !t.stale, '★しきい値を広げたら、その内側では進み具合も追う', t.s);
  G.track(t, { ...far(600), t: a.T + 600000 }, 200); ok(t.stale, '線から遠ければ、残りは古いと分かる', t.s); }
{ // 小屋の下に 30m 間隔のつづら折り
  const p = []; const add = (y, x) => p.push([36.8 + y / 111320, 138.9 + x / 89100]);
  for (let k = 0; k < 4; k++) for (let i = 0; i <= 10; i++) add(k * 30, (k % 2 ? 10 - i : i) * 20);
  const l = G.buildLine(mk(p, [{ name: '小屋', lat: 36.8 + 90 / 111320, lon: 138.9 + 100 / 89100 }]));
  ok(l.stops.length === 1 && Math.abs(l.stops[0].s - 790) < 15, '★つづら折りの隣の段を小屋と取り違えない', l.stops); }
{ const f = e => { const l = G.buildLine(mk(e.map((v, i) => [36.8 + i * 100 / 111320, 138.9, v]))); return l.up && Math.round(l.up.at(-1)); };
  ok(f([1000, 1010, 0, 1020, 1030, 1040, 1050, 1060, 1070, 1080]) === 80, '★途中に混ざった標高 0 で登りを膨らませない', f([1000, 1010, 0, 1020, 1030, 1040, 1050, 1060, 1070, 1080]));
  ok(f([0, 0, 10, 30, 60]) === 60, '海辺の 0m は本物として扱う', f([0, 0, 10, 30, 60])); }

{ const l = G.buildLine(mk([0, 100, 200, 300, 400].map((y, i) => [36.8 + y / 111320, 138.9, [1000, 1100, 1040, 1140, 1000][i]]))), t = G.newTracker(l); G.force(t, 250);
  const p = G.progress(t); ok(Math.abs(p.up - 150) < 2 && Math.abs(p.down - 60) < 2 && Math.abs(p.ele - 1090) < 2, '★ここまでの登り・下り・標高', p); }

// 外れの判定
const offRun = (seq, limit = 50) => { const o = G.newOff(); let fired = 0; seq.forEach(([d, acc], i) => { if (G.offStep(o, d, acc, 1e6 + i * 3000, limit)) fired++; }); return { fired, off: o.off }; };
const rep = (n, v) => Array.from({ length: n }, () => v);
ok(offRun(rep(10, [90, 10])).fired === 1, '★外れ続けたら1回知らせる');
ok(offRun(rep(5, [90, 10])).fired === 0, '★15秒たつまでは知らせない（5回・12秒）');
ok(offRun([...rep(3, [200, 10]), [10, 10], ...rep(3, [200, 10]), [10, 10]]).fired === 0, '★一瞬の飛びでは知らせない');
ok(offRun(rep(20, [90, 45])).fired === 0, '★★誤差を引いてしきい値以内なら知らせない（90m・±45m）');
ok(offRun(rep(20, [400, 101])).fired === 0 && offRun(rep(20, [400, 100])).fired === 1, '誤差が 100m を超える測位では判定しない');
ok(offRun([...rep(10, [90, 10]), [45, 10], [45, 10]]).off === true && offRun([...rep(10, [90, 10]), [30, 10], [30, 10]]).off === false, '戻りは、しきい値の8割以内が2回');
ok(offRun(rep(10, [90, 10]), 100).fired === 0, 'しきい値を変えられる');
{ const o = G.newOff(); let fired = 0; for (let i = 0; i < 4; i++) if (G.offStep(o, 300, 5, 1e6 + i * 120000, 50)) fired++;
  ok(fired === 0, '間が60秒を超えて空いたら数え直す', o); }

/* ---------- 2. 画面 ---------- */
const xml = (body, enc = 'UTF-8') => `<?xml version="1.0" encoding="${enc}"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1">${body}</gpx>`;
const trk = pts => `<trkseg>${pts.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"><ele>${p[2]}</ele></trkpt>`).join('')}</trkseg>`;
const EVIL = '&lt;img src=x onerror=window.__pwn=1&gt;峰';
const files = {
  round: xml(`<metadata><name>作り物の往復</name></metadata><wpt lat="${hut.lat}" lon="${hut.lon}"><name>${EVIL}</name></wpt><trk><name>${EVIL}</name>${trk(round)}</trk>`),
  rte: xml(`<rte><name>計画</name><rtept lat="36.8" lon="138.9"><name>登山口</name></rtept><rtept lat="36.81" lon="138.9"/><rtept lat="36.82" lon="138.91"><name>山頂</name></rtept></rte>`),
  wpt: xml('<wpt lat="36.8" lon="138.9"><name>撮影</name></wpt><wpt lon="138.9"><name>緯度なし</name></wpt>'),
  broken: '<gpx><trk><trkseg><trkpt lat="36"', html: '<html><body>x</body></html>', empty: xml(''),
};
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 750 }, timezoneId: 'Asia/Tokyo', hasTouch: true, geolocation: { latitude: up[0][0], longitude: up[0][1], accuracy: 5 }, permissions: ['geolocation'] });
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
  }, up[0]);
  await page.goto('https://sotoki.test/');
  await page.waitForTimeout(500);
  await page.evaluate(() => openMap());
  await page.waitForFunction(() => leafletMap && gpxState.routes);
  return page;
}
let page = await newPage();
await page.click('#btn-gpx');
await page.waitForTimeout(350);
const put = list => page.setInputFiles('#gpx-file', list.map(([name, body]) => ({ name, mimeType: 'application/octet-stream', buffer: Buffer.isBuffer(body) ? body : Buffer.from(body) })));
await put([['a.gpx', files.round], ['b.gpx', files.rte], ['c.gpx', files.wpt], ['x1.gpx', files.broken], ['x2.gpx', files.html], ['x3.gpx', files.empty]]);
await page.waitForFunction(() => /x3\.gpx/.test(gpxState.msg));
const imp = await page.evaluate(() => ({ msg: gpxState.msg, r: gpxState.routes.map(r => ({ name: r.name, n: r.lat.length, w: r.wpts.map(w => w.name) })), rows: document.querySelectorAll('.gpx-row').length,
  pwn: window.__pwn, img: document.querySelectorAll('#gpx-panel img, .gpx-pin img').length, txt: document.getElementById('gpx-panel-body').textContent }));
ok(imp.r.length === 3 && imp.rows === 3, 'trk・rte・wpt だけのファイルを読み込む', imp);
ok(imp.r[1].w.join() === '登山口,山頂' && imp.r[1].n === 3, '名前のある rtept を地点にする', imp.r[1]);
ok(imp.r[2].n === 0 && imp.r[2].w.length === 1, '★緯度の無い点を 0 度として読まない', imp.r[2]);
ok((imp.msg.match(/⚠/g) || []).length === 3, '★壊れた・GPX でない・空のファイルは理由を言う（ほかの読み込みは止めない）', imp.msg);
ok(!imp.pwn && !imp.img && imp.txt.includes('<img src=x'), '★★名前の中の HTML を要素にしない', imp);
await put([['sjis.gpx', Buffer.concat([Buffer.from('<?xml version="1.0" encoding="Shift_JIS"?><gpx><wpt lat="36" lon="138"><name>'), Buffer.from([0x8E, 0x52]), Buffer.from('</name></wpt></gpx>')])]]);
await page.waitForFunction(() => gpxState.routes.length === 4);
ok(await page.evaluate(() => gpxState.routes[3].wpts[0].name) === '山', '文字コードは XML の宣言に従う（Shift_JIS）');
await page.evaluate(() => gpxDelete(gpxState.routes[3].id));
await page.waitForFunction(() => gpxState.routes.length === 3);
// ON/OFF・逆向き
const tog = await page.evaluate(() => { const r = gpxState.routes[1]; const a = gpxState.layers.has(r.id); gpxToggleShow(r.id); const b = gpxState.layers.has(r.id); gpxReverse(r.id); return { a, b, first: gpxLineOf(r).lat[0], last: r.lat.at(-1) }; });
ok(tog.a && !tog.b && tog.first === tog.last, '一覧で ON/OFF・逆向き', tog);

// 案内：実際の測位の流れで
await page.evaluate(() => gpxStartNav(gpxState.routes[0].id));
await page.waitForFunction(() => gpxNav.last);
const nav = await page.evaluate(() => ({ bar: document.getElementById('gpx-bar').textContent, cls: document.getElementById('gpx-bar').className, mode: locateMode, awake: wantsWakeLock(), locks: window.__locks, badge: document.getElementById('map-awake').className, panel: document.getElementById('gpx-panel').classList.contains('open') }));
ok(nav.cls === 'ok' && /残り10\.1km/.test(nav.bar) && /残りの登り/.test(nav.bar) && /次：/.test(nav.bar), '★案内の帯に 残り・残りの登り・次の地点', nav);
ok(nav.locks === 1, '★★画面を消さない機能は1本だけ取る（余分に取ると終了後も手放せない）', nav.locks);
ok(nav.mode === 'follow' && nav.awake && nav.badge !== 'hidden' && !nav.panel, '★案内中は追従し、画面を消さない（帯でも言う）', nav);
await ctx.setGeolocation({ latitude: up[60][0], longitude: up[60][1], accuracy: 5 });
await page.waitForFunction(() => gpxNav.tr.s > 1100, null, { timeout: 8000 }).catch(() => {});
const mid = await page.evaluate(() => {
  const s = gpxNav.tr.s, t0 = Date.now(), real = Date.now; const l = gpxNav.tr.line; const at = i => ({ latitude: l.lat[i], longitude: l.lon[i] });
  // 追従を外しても・ヘディングアップを切っても案内は続く
  toggleWakeLock(); const opt = wantsWakeLock(); setHeadingUp(false); const optKept = wantsWakeLock(); toggleWakeLock();
  setLocateMode('off'); const go = gpxNav.on && wantsWakeLock();
  // 外れる
  let beeps = 0; const rb = gpxBeep; window.gpxBeep = () => { beeps++; };
  for (let i = 1; i <= 8; i++) { Date.now = () => t0 + i * 3000; gpxOnFix({ coords: { ...at(60), longitude: l.lon[60] + 0.002, accuracy: 8 } }); }
  const off = document.getElementById('gpx-bar'), offR = { cls: off.className, txt: off.textContent, lead: !!gpxNav.lead, s: gpxNav.tr.s };
  gpxOnFix({ coords: { ...at(60), accuracy: 80 } }); gpxOnFix({ coords: { ...at(60), accuracy: 80 } }); const rough = document.getElementById('gpx-bar').textContent;
  gpxOnFix({ coords: { ...at(60), accuracy: 300 } }); const bad = document.getElementById('gpx-bar').textContent;
  Date.now = () => t0 + 90000; renderGpxBar(); const stale = document.getElementById('gpx-bar').textContent;
  Date.now = real; window.gpxBeep = rb;
  return { s, opt, optKept, go, beeps, offR, rough, bad, stale };
});
ok(Math.abs(mid.s - 1212) < 60, '動いたら進み具合が進む', mid.s);
ok(!mid.opt && !mid.optKept && mid.go, '★「やめる」はヘディングアップの切り替えで消えない・追従を外しても案内は続く', mid);
ok(mid.offR.cls === 'off' && /外れています/.test(mid.offR.txt) && /最後にルート上/.test(mid.offR.txt) && mid.offR.lead && mid.beeps === 1, '★外れたら色・文字・音で知らせ、残りの値の意味も言う', mid);
ok(/判定できません/.test(mid.rough) && !/ルート上（/.test(mid.rough), '★誤差がしきい値より大きいのに「ルート上」と言い切らない', mid.rough);
ok(/精度が低い/.test(mid.bad) && /止まっています/.test(mid.stale), '★精度が悪い・測位が止まったと言う', mid);
// 地図を閉じても案内と画面の保持は続き（#307・v4.226.0）、札で言う。隠すボタンでも帯は残る
const cl = await page.evaluate(async () => { setMapDeclutter(true); const vis = getComputedStyle(document.getElementById('gpx-bar')).visibility; setMapDeclutter(false); closeMap(); await new Promise(r => setTimeout(r, 50)); const a = [gpxNav.on, wantsWakeLock(), window.__locks, document.getElementById('rec-pill').textContent, document.getElementById('rec-pill').className]; openMap(); await new Promise(r => setTimeout(r, 300)); return { vis, a, b: [wantsWakeLock(), locateMode, window.__locks] }; });
ok(cl.vis === 'visible' && cl.a[0] && cl.a[1] && cl.a[2] === 1 && /ルート案内中（画面を消しません）/.test(cl.a[3]) && cl.a[4] === 'nav' && cl.b[2] === 1 && cl.b[0] && cl.b[1] === 'follow', '★地図を閉じても案内と画面の保持が続き、札で分かる・開くと追従が戻る', cl);
const land = await (async () => { await page.setViewportSize({ width: 844, height: 390 }); const o = [];
  for (const dc of [true, false]) o.push(await page.evaluate(async d => { setMapDeclutter(d); await new Promise(r => setTimeout(r, 300)); const b = document.getElementById('gpx-bar').getBoundingClientRect();
    return { dc: d, bottom: Math.round(innerHeight - b.bottom), hit: [...document.querySelectorAll('#map-tools > button')].filter(e => { const r = e.getBoundingClientRect(); return r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom; }).map(e => e.id) }; }, dc));
  await page.setViewportSize({ width: 390, height: 750 }); return o; })();
ok(land.every(l => !l.hit.length) && land[0].bottom < 40, '★横向きで案内の帯がボタン列と重ならず、下に寄る', land);
// 標高の断面：いまの位置が濃淡の境目・閉じられて覚える・標高の無いルートでは出さない
const prof = await page.evaluate(async () => { const g = () => document.querySelector('#gpx-bar .gpx-prof'); const l = gpxNav.tr.line, s = gpxNav.tr.s; renderGpxBar();
  const o = { left: g() && parseFloat(g().querySelector('i').style.left), want: s / l.L * 100, bad: /NaN|undefined/.test(document.getElementById('gpx-bar').innerHTML), txt: document.getElementById('gpx-bar').textContent };
  document.getElementById('gpx-fold').click(); o.closed = !g() && !gpxSettings().prof; document.getElementById('gpx-fold').click(); o.back = !!g(); const e = l.ele, u = l.up; l.ele = l.up = null; renderGpxBar(); o.none = !g() && !document.getElementById('gpx-fold'); l.ele = e; l.up = u; renderGpxBar();
  const id = gpxState.routes[0].id; await gpxWrite('routes', st => st.put({ ...gpxState.routes[0], color: '#d6006e' })); const keep = gpxState.routes; gpxState.routes = null; o.col = (await gpxLoadRoutes()).find(r => r.id === id).color; gpxState.routes = keep; await gpxSaveRoute(keep[0]); return o; });
ok(prof.left != null && Math.abs(prof.left - prof.want) < 0.2 && !prof.bad && /ここまで/.test(prof.txt), '★標高の断面に、いまの位置が出る', prof);
ok(prof.col === '#0288d1', '★前の版で読み込んだピンクのルートも、予定の色（青）になる', prof.col);
ok(prof.closed && prof.back && prof.none, '断面は閉じられる・標高が無ければ出さない', prof);
// 縦：ノッチのある iPhone の大きさで、注記とボタンが出ていちばん背が高いときも、右のボタン列と重ならない
await page.setViewportSize({ width: 390, height: 844 });
const port = await page.evaluate(async () => { const root = document.documentElement; root.style.setProperty('--sa-top', '47px'); root.style.setProperty('--sa-bottom', '34px');
  gpxNav.tr.back = 100; gpxNav.last = { ...gpxNav.last, acc: 5, t: Date.now() }; gpxNav.off.off = false; gpxNav.tr.offDist = 3; gpxNav.tr.alts = [9000]; renderGpxBar(); await new Promise(r => setTimeout(r, 200));
  const b = document.getElementById('gpx-bar').getBoundingClientRect(), t = [...document.querySelectorAll('#map-tools > button')].pop().getBoundingClientRect();
  const o = { top: b.top, tools: t.bottom, right: b.right, left: t.left, btn: !!document.querySelector('#gpx-bar .gpx-btns'), txt: document.getElementById('gpx-bar').textContent }; root.style.removeProperty('--sa-top'); root.style.removeProperty('--sa-bottom'); return o; });
ok(port.btn && (port.top >= port.tools || port.right <= port.left), '★縦向きで案内の帯が右のボタン列と重ならない', port);
if (process.env.GPX_SHOT) { await page.evaluate(() => gpxFit(gpxNav.id)); await page.waitForTimeout(600); await page.screenshot({ path: process.env.GPX_SHOT + '-nav.png' }); await page.evaluate(() => openGpxPanel()); await page.waitForTimeout(400); await page.screenshot({ path: process.env.GPX_SHOT + '-panel.png' });
  await page.evaluate(() => closeGpxPanel()); await page.setViewportSize({ width: 844, height: 390 }); await page.waitForTimeout(500); await page.screenshot({ path: process.env.GPX_SHOT + '-land.png' }); }
// 同じ時刻に続けて読み込んでも、並びの元（at）が重ならない（重なると再起動で並びが入れ替わる）
const ats = await page.evaluate(async () => { const now0 = Date.now, keep = gpxState.routes, w0 = gpxWrite, fix = now0(); Date.now = () => fix; gpxWrite = async () => {}; gpxState.routes = [];
  const x = n => new File([`<gpx version="1.1" xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg>${[0, 1, 2].map(i => `<trkpt lat="${36 + i / 100}" lon="139"/>`).join('')}</trkseg></trk></gpx>`], n + '.gpx');
  try { await gpxImportFiles([x('a'), x('b'), x('c')]); return gpxState.routes.map(r => r.at - fix); } finally { Date.now = now0; gpxWrite = w0; gpxState.routes = keep; gpxState.msg = ''; } });
ok(ats.length === 3 && ats[0] < ats[1] && ats[1] < ats[2], '★★同じ瞬間に読み込んでも並びが決まる', ats);
// アプリが落ちた想定：新しいページで残っている・続きから
await page.evaluate(() => gpxSaveNav(true));
await page.close();
page = await newPage();
await page.waitForFunction(() => document.getElementById('gpx-bar').className === 'ask', null, { timeout: 4000 }).catch(() => {});
const re = await page.evaluate(() => ({ n: gpxState.routes.length, bar: document.getElementById('gpx-bar').textContent, rev: gpxState.routes[1].rev, show: gpxState.routes[1].show }));
ok(re.n === 3 && re.rev && !re.show, '★★再起動してもルートと設定が残る', re);
ok(/途中で止まっています/.test(re.bar), '★途中だった案内の続きを聞く', re);
await page.click('#gpx-bar .gpx-btns button');
const res = await page.evaluate(() => ({ on: gpxNav.on, s: gpxNav.tr && gpxNav.tr.s }));
ok(res.on && Math.abs(res.s - 1212) < 80, '★続きからの進み具合を保つ', res);
await page.evaluate(() => gpxAskStop());
await page.waitForTimeout(100);
const end = await page.evaluate(() => ({ on: gpxNav.on, saved: localStorage.getItem('foehn_gpx_nav'), watch: gpxNav.watch, bar: document.getElementById('gpx-bar').className, awake: wantsWakeLock(), locks: window.__locks }));
ok(!end.on && !end.saved && end.watch == null && end.bar === 'hidden' && !end.awake && end.locks === 0, '★終わったら測位・画面の保持・位置の控えを手放す', end);
ok(sent.length === 0, '★外へ送らない（GET 以外の通信が無い）', sent);
ok(errors.length === 0, 'ページ内で例外が出ない', errors);
await browser.close();
if (fails.length) { console.log('GPX SMOKE FAILED'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('GPX SMOKE PASSED');
