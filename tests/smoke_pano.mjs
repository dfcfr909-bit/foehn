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
// 透かす（v4.215.0）：手前の壁に隠れた尾根（8km・300m）と山だけを、見える線・見える山と分けて返す。壁の無い南では同じ尾根が見えるので、隠れた側に入れない
const veil = (z, x, y) => { const [la, lo] = llOf(z, x, y); return Math.max(wall(z, x, y), 300 - Math.abs(P.bearing(LAT, LON, la, lo).d - 8000) * 0.5); };
const v4 = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v4, i, veil); P.link(v4);
const n8 = Math.atan((300 - 2 - 4.4) / 8000) * 180 / Math.PI, hs = i => v4.h.at[i + 1] - v4.h.at[i];
ok(v4.hid[0].length === 1 && Math.abs(v4.hid[0][0][0] - n8) < 0.1 && hs(0) === 5 && v4.ridge[0].length === 1, '★★壁の向こうの尾根を、隠れた線として拾う', [v4.hid[0], n8, hs(0), v4.ridge[0]]);
ok(v4.hid[180].length === 0 && hs(180) === 0 && v4.ridge[180].length === 1, '★★見えている尾根を、隠れた線に入れない', [v4.hid[180], v4.ridge[180]]);
const PK = [[36.972, 139.2, 300, '壁の裏'], [37.0, 139.2, 3000, '越える山'], [36.828, 139.2, 300, '南の山'], [37.0855, 139.2, 1000, '20kmの山'], [37.2, 139.2, 1000, '30kmより先']], nm4 = h => P.peaks(v4, PK, h).map(p => p.name + p.hid).join();
ok(nm4(true) === '壁の裏true,20kmの山true' && nm4(false) === '越える山false,南の山false', '★★隠れた近くの山だけを返し、見える山・遠い山は混ぜない', [nm4(true), nm4(false)]);
// 山頂につながる稜線だけを残す（v4.217.0）：壁の裏に、名前の付いた山の尾根（8km）と、名前の無い尾根（10.5km）を置く
const two = (z, x, y) => { const [la, lo] = llOf(z, x, y); return Math.max(veil(z, x, y), 250 - Math.abs(P.bearing(LAT, LON, la, lo).d - 10500) * 0.5); };
const v5 = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v5, i, two); P.link(v5);
const k5 = i => Array.from({ length: (v5.h.at[i + 1] - v5.h.at[i]) / 5 }, (_, j) => Math.round(P.DS[v5.h.seg[v5.h.at[i] + j * 5 + 4]] / 500) * 500), b5 = [k5(0), k5(19)];
P.onlyPeaks(v5, P.peaks(v5, PK, true));
ok(b5[0].join() === '8000,10500' && k5(0).join() === '8000' && k5(355).join() === '8000' && k5(5).join() === '8000', '★★隠れた線は、名前の付いた山の稜線だけを左右に残す（名前の無い尾根は消す）', [b5, k5(355), k5(0), k5(5)]);
ok(b5[1].length > 0 && k5(19).length === 0, '★★山頂から離れた所（2.5km より先）までは描かない', [b5[1], k5(19)]);
// 山頂（8km・真北・600m）から左右へ 10° あたり 300m ずつ下がる尾根：横 2.5km（約17°）より先に、350m 下がった所（約12°）で止まる
const slope = (z, x, y) => { const [la, lo] = llOf(z, x, y), q = P.bearing(LAT, LON, la, lo), a = Math.min(q.az, 360 - q.az); return Math.max(la > 36.94 && la < 36.95 && Math.abs(lo - LON) < 0.022 ? 1200 : 0, 600 - a * 30 - Math.abs(q.d - 8000) * 0.5); };
const v6 = P.newView(LAT, LON, 2, 360); for (let i = 0; i < 360; i++) P.ray(v6, i, slope); P.link(v6);
const n6 = i => (v6.h.at[i + 1] - v6.h.at[i]) / 5, b6 = n6(14); P.onlyPeaks(v6, P.peaks(v6, [[36.972, 139.2, 600, '壁の裏の高い山']], true));
ok(b6 > 0 && n6(9) === 1 && n6(351) === 1 && n6(14) === 0 && n6(346) === 0, '★★山頂から標高で 350m 下がった所で止める', [b6, n6(9), n6(351), n6(14), n6(346)]);
P.onlyPeaks(v5, []); ok(v5.h.seg.length === 0 && v5.h.at[360] === 0, '★隠れた山が無ければ、点線も無い');
// 登山道（v4.220.0）：壁の向こう（5〜9km）は切り、手前・壁の上・遮るものの無い南は残す
const tr = (...pts) => { const out = []; P.trail(v, pts, wall, 9000, out); return out; }, ds = o => o.filter((_, i) => i % 3 === 2 && o[i] === o[i]);
const tn = tr([36.905, 139.2], [36.975, 139.2]), ts = tr([36.895, 139.2], [36.83, 139.2]);
ok(Math.min(...ds(tn)) < 600 && Math.max(...ds(tn)) > 4900 && Math.max(...ds(tn)) < 5500, '★★登山道は、手前と壁の上は出し、壁の向こうは出さない', [Math.min(...ds(tn)), Math.max(...ds(tn))]);
ok(Math.max(...ds(ts)) > 7500 && ts.every(x => x === x) && Math.abs(ts[0] - 180) < 0.1, '★★遮るものが無ければ、途切れず先まで出す（1.5km・5km の先も標高を読める縮尺で読む）', [Math.max(...ds(ts)), ts.length]);
ok(ds(tr([36.8, 139.2], [36.7, 139.2])).length === 0, '★決めた距離より先は出さない');
const zs = new Set(); P.trail(v, [[36.895, 139.2], [36.83, 139.2]], (z, x, y) => { zs.add(z); return 0; }, 9000, []); ok([...zs].sort().join() === '12,13,14', '★標高は、地形と同じ縮尺のタイルから読む', [...zs]);
const vn = P.newView(LAT, LON, 2, 4); P.ray(vn, 0, () => NaN);
ok(vn.top.every(a => a[0] === -90), '★欠けた標高は飛ばす（0m の海にしない）');
ok(Number.isNaN(P.sampler(new Map())(13, 1.5, 1.5)) && P.sampler(new Map([['13/1/1', null]]))(13, 1.5, 1.5) === 0, '★★取れなかった所は欠け・404 は海（0m）');

/* ---- 画面 ---- */
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true });
const page = await ctx.newPage(), errors = [], dem = []; page.on('pageerror', x => errors.push(x.message));
await page.setContent('<canvas id="c" width="256" height="256"></canvas>');
const png = Buffer.from(await page.evaluate(() => { const c = document.getElementById('c'), g = c.getContext('2d'); g.fillStyle = 'rgb(1,134,160)'; g.fillRect(0, 0, 256, 256); return c.toDataURL().split(',')[1]; }), 'base64');   // 1000m
let mode = 'ok', ofmMode = 'ok'; const ofm = [];
// 作り物のベクトルタイル：登山道2本（2本目は1つの地物に線が2つ）と、出さないもの（自転車道・トンネル・林道・車道）
const vi = n => { const a = []; while (n > 127) { a.push((n & 127) | 128); n = Math.floor(n / 128); } a.push(n); return Buffer.from(a); }, fld = (no, b) => Buffer.concat([vi(no * 8 + 2), vi(b.length), b]), nm = (no, n) => Buffer.concat([vi(no * 8), vi(n)]), zg = n => n < 0 ? -n * 2 - 1 : n * 2;
const KEYS = ['class', 'subclass', 'brunnel', 'level'], VALS = ['path', 'cycleway', 'tunnel', 'track', 'minor'];
const road = (tags, lines) => { let x = 0, y = 0; const g = []; for (const l of lines) l.forEach(([a, b], i) => { if (i === 0) g.push(9); if (i === 1) g.push((l.length - 1) * 8 + 2); g.push(zg(a - x), zg(b - y)); x = a; y = b; }); return fld(2, Buffer.concat([fld(2, Buffer.concat(tags.flat().map(vi))), nm(3, 2), fld(4, Buffer.concat(g.map(vi)))])); };
const layer = (name, fs2) => fld(3, Buffer.concat([nm(15, 2), fld(1, Buffer.from(name)), ...fs2, ...KEYS.map(k => fld(3, Buffer.from(k))), ...VALS.map(t => fld(4, fld(1, Buffer.from(t)))), fld(4, nm(5, 3)), nm(5, 4096)]));
const L1 = [[0, 0], [2048, 2048], [4100, -10]], ROADS = Buffer.concat([layer('water', [road([[0, 0], [1, 0]], [L1])]), layer('transportation', [road([[0, 0], [1, 0], [3, 5]], [L1]), road([[0, 0], [1, 0]], [[[10, 10], [20, 30]], [[100, 100], [90, 80], [70, 60]]]), road([[0, 0], [1, 1]], [L1]), road([[0, 0], [1, 0], [2, 2]], [L1]), road([[0, 3]], [L1]), road([[0, 4]], [L1])])]);
const file = (r, f, t) => r.fulfill({ contentType: t, body: fs.readFileSync(f) });
await page.route('**/*', async r => { const u = r.request().url();
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (/uPlot\.iife/.test(u)) return file(r, NM + '/uplot/dist/uPlot.iife.min.js', 'application/javascript');
  if (/vendor\/leaflet\/leaflet\.js/.test(u)) return file(r, NM + '/leaflet/dist/leaflet.js', 'application/javascript');
  if (u.endsWith('/data/peaks.json')) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ items: [[37.0, 139.2, 2500, '北の<b>山'], [36.9, 139.5, 2500, '東の山'], [36.945, 139.2, 900, '隠れた山']] }) });
  if (/xyz\/dem_png\//.test(u)) { dem.push(u); return mode === 'off' || (mode === 'foot' && u.includes('/dem_png/14/')) || (mode === 'part' && dem.length % 5 === 0) ? r.fulfill({ status: 504, body: '' }) : r.fulfill({ contentType: 'image/png', headers: { 'Access-Control-Allow-Origin': '*' }, body: png }); }
  if (u.includes('openfreemap')) { ofm.push(u); if (ofmMode === 'slow') await new Promise(z => setTimeout(z, 1500)); return ofmMode !== 'off' ? r.fulfill({ headers: { 'Access-Control-Allow-Origin': '*' }, body: /\/14\/14527\/(6382|6377)\.pbf/.test(u) ? ROADS : Buffer.alloc(0) }) : r.abort(); }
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
// 透かす範囲を 30km に（v4.221.0）：12km より先の隠れた山は、大きく見えるものだけ。見えている山はこの線で落とさない
o = await page.evaluate(() => { const q = (name, ele, d, hid) => ({ name, lat: 36.5, lon: 139.5, ele, d, hid, a: 1, over: 1 }); return panoFame([q('奥の高い山', 1627, 19000, true), q('奥の低い山', 900, 19000, true), q('近くの低い山', 500, 9000, true), q('見える低い山', 900, 19000, false)], null).map(p => p.name); });
ok(o.join() === '奥の高い山,近くの低い山,見える低い山', '★★12km より先の隠れた山は、大きく見えるものだけ出す', o);
// 総称（v4.221.0）：本物の areas.json・peak_meta.json で、主峰の札にだけ添える。同じ名前・総称を含む名前には足さない
o = await page.evaluate(([areas, meta]) => { const all = areas.areas.flatMap(a => a.peaks), at = n => { const p = all.find(q => q.name === n); return { name: n, lat: p.lat, lon: p.lon, ele: p.elev, d: 5000 }; };
  const l = panoFame([at('茶臼岳'), at('三本槍岳'), at('燧ヶ岳'), { name: '釈迦ケ岳', lat: 36.9, lon: 139.77676, ele: 1795, d: 18000 }, { name: '鶏頂山', lat: 36.90093, lon: 139.76296, ele: 1765, d: 18000 }], areas, meta); return { n: l.map(panoName).join(), h: l.map(p => +p.hyaku).join(''), no: panoFame([at('茶臼岳')], areas, null).map(panoName).join() }; }, ['areas.json', 'data/peak_meta.json'].map(f => JSON.parse(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'))));
ok(o.n === '茶臼岳（那須岳）,三本槍岳,燧ヶ岳,釈迦ケ岳（高原山）,鶏頂山' && o.h === '10100', '★★主峰の札に総称を添える（高原山は百名山ではないので印は付けない）', o);
ok(o.no === '茶臼岳', '★総称のデータが読めないときは、山名だけで出す', o.no);
// 百名山の印（v4.219.0）：areas.json の百名山だけに付き、札の右端に橙の丸が描かれる。印の所を押しても選べる
o = await page.evaluate(() => { const keep = panoState.peaks, fam = { areas: [{ peaks: [{ lat: 36.5, lon: 139.5, elev: 1900, hyakumeizan: true }, { lat: 37.5, lon: 139.5, elev: 1900 }] }] }, c = document.getElementById('pano-cv');
  const run = lat => { panoState.az = 0; panoState.peaks = panoFame([{ name: 'い', lat, lon: 139.5, ele: 1900, d: 5000, az: 0, a: 0, over: 5 }], fam); panoDrawNow(); const h = panoState.hits[0], k = c.width / c.clientWidth, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0, near = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 226) < 3 && Math.abs(d[i + 1] - 112) < 3 && Math.abs(d[i + 2] - 58) < 3) { n++; if (Math.hypot((i / 4 % c.width) / k - h.b[0], Math.floor(i / 4 / c.width) / k - h.b[1]) < 20) near++; } return [panoState.peaks[0].hyaku, n, near]; };
  const r = [run(36.5), run(37.5)]; panoState.peaks = keep; panoDrawNow(); return r; });
ok(o[0][0] && o[0][1] > 40 && o[0][2] === o[0][1] && !o[1][0] && o[1][1] === 0, '★★百名山だけ、札の端に印を付ける', o);
ok(await page.evaluate(() => getComputedStyle(document.body).backgroundColor === getComputedStyle(document.getElementById('pano-foot')).backgroundColor), '★画面の下に別の色の帯を出さない');
// 名前の優先：近い方角では高い山が勝つ（低い隣の峰に押し出されない）
o = await page.evaluate(async () => { const keep = panoState.peaks; panoState.peaks = [{ name: '低い隣', ele: 2011, d: 39000, az: 1, a: 2.6, over: .51, fame: 0 }, { name: '高い峰', ele: 2483, d: 41000, az: 0, a: 3.1, over: .24, fame: 0 }]; panoDrawNow(); const s = panoState.shown; panoState.peaks = keep; return s; });
ok(o.join() === '高い峰', '★近い方角では高い山の名前を出す', o);
o = await page.evaluate(() => { const near = { name: '隣の山', ele: 1850, d: 1500, az: 1, a: -3.7, over: 5, fame: 0 }, far = { name: '遠い名山', ele: 2600, d: 116000, az: 0, a: -0.3, over: .2, fame: 3 }, hill = { name: '隣の丘', ele: 250, d: 1500, az: 1, a: -1, over: 5, fame: 0 }; return [panoRank(near) > panoRank(far), panoRank(hill) < panoRank(far)]; });
ok(o.join() === 'true,true', '★★見下ろす隣の山も、遠い名山に名前の場所を取られない（低い丘は別）', o);
// 山名を押して、その山頂へ移る
const idle = () => page.waitForFunction(() => !panoState.busy, null, { timeout: 40000 }), box1 = await page.locator('#pano-cv').boundingBox();
const tapName = async i => { await page.evaluate(() => { panoState.az = 0; panoState.fov = 50; panoState.tilt = 0; panoDrawNow(); }); const [x, y] = await page.evaluate(i => { const h = panoState.hits[i]; return [(h.a[0] + h.b[0]) / 2, (h.a[1] + h.b[1]) / 2]; }, i); await page.mouse.click(box1.x + x, box1.y + y); };
await tapName(0);
o = await page.evaluate(() => { const b = document.getElementById('pano-go'), r = b.getBoundingClientRect(); return { t: b.textContent, h: b.hidden, az: panoState.az, lat: panoState.view.lat, hit: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b, html: b.children.length }; });
ok(o.t === '⛰ 北の<b>山へ移る' && !o.h && o.hit && !o.html && o.lat === 36.9 && o.az === 0, '★★山名を押すと「へ移る」が出る（押しただけでは移らない）', o);
await page.mouse.click(box1.x + 60, box1.y + 60); ok(await page.evaluate(() => !panoState.pick && document.getElementById('pano-go').hidden), '★何も無い所を押すと選ぶのをやめる');
await tapName(0); await page.click('#pano-go'); await idle();
o = await page.evaluate(() => ({ lat: panoState.view.lat, eye: panoState.view.eye, at: document.getElementById('pano-at').textContent, sel: state.lat, n: panoState.peaks.map(p => p.name), back: document.getElementById('pano-back').textContent, go: document.getElementById('pano-go').hidden, open: panoState.open }));
ok(o.lat === 37 && o.eye === 2502 && /北の<b>山・標高 2500m/.test(o.at) && o.open && o.go, '★★画面を開いたまま、その山頂からの眺めになる', o);
ok(o.sel === 36.9 && o.n.join() === '東の山' && o.back === '↩ テスト地点へ戻る', '★★選んだ地点は変えない・自分の山の名前は出さない・戻り先を出す', o);
await page.click('#pano-back'); await idle(); ok(await page.evaluate(() => panoState.view.lat === 36.9 && document.getElementById('pano-back').hidden && panoState.az === 0), '★★元の場所と向きに戻る');
mode = 'off'; await tapName(0); await page.evaluate(() => { panoTiles.clear(); panoGo(); }); await idle(); ok(await page.evaluate(() => panoState.view.lat === 36.9 && !panoState.spot && !panoState.trail.length) && /移れませんでした/.test(await msg()), '★★圏外で移れなければ、元の眺めのまま残ってそう出す', await msg());
mode = 'ok'; await page.evaluate(() => { panoState.pick = panoState.peaks[0]; panoGo(); }); await idle(); mode = 'off'; await page.evaluate(() => { panoTiles.clear(); panoBack(); }); await idle();
ok(await page.evaluate(() => panoState.view.lat === 37 && panoState.spot.lat === 37 && panoState.trail.length === 1 && !document.getElementById('pano-back').hidden), '★★圏外で戻れなければ、その山頂に残り、戻るボタンも残る', await msg());
mode = 'ok'; await page.click('#pano-back'); await idle(); ok(await page.evaluate(() => panoState.view.lat === 36.9 && !panoState.trail.length), '★もう一度押せば戻れる');
await page.evaluate(() => { panoState.pick = panoState.peaks[0]; panoGo(); panoBack(); }); await idle(); ok(await page.evaluate(() => panoState.view.lat === 36.9 && !panoState.jumping), '★計算中に戻っても、元の場所になる');
// 近くの山どうしは札をずらして両方出し、線は山頂へ引く。遠い山は詰め込まない
o = await page.evaluate(() => { const keep = panoState.peaks, mk = (d, az, name) => ({ name, ele: 1900, d, az, a: 0, over: 5, fame: 0, lat: az, lon: d }), run = d => { panoState.az = 0; panoState.peaks = [mk(d, 0, 'い'), mk(d + 100, 1, 'ろ')]; panoDrawNow(); return panoState.hits.map(h => [h.a[0], h.c[0]]); }; const r = { near: run(1500), far: run(60000), x1: 195 + 390 / panoState.fov }; panoState.peaks = keep; panoDrawNow(); return r; });
ok(o.near.length === 2 && o.near[1][0] - o.near[0][0] >= 22.9 && Math.abs(o.near[1][1] - o.x1) < 0.1 && o.far.length === 1, '★★方角の近い隣の山どうしは、札をずらして両方出す', o);
// 透かす（v4.215.0）
await page.evaluate(() => { panoState.az = 0; panoState.fov = 50; panoState.tilt = 0; panoDrawNow(); });
ok(await page.evaluate(() => panoState.hidden.length === 1 && !panoState.xray && !panoState.shown.includes('隠れた山')), '★★ふだんは隠れた山を出さない');
await page.click('#pano-xray'); await page.evaluate(() => panoDrawNow());
o = await page.evaluate(() => ({ s: panoState.shown, p: document.getElementById('pano-xray').getAttribute('aria-pressed'), t: document.getElementById('pano-tip').textContent, i: panoState.hits.findIndex(h => h.p.hid) }));
ok(o.s.join() === '隠れた山,北の<b>山' && o.p === 'true' && /隠れて見えない/.test(o.t), '★★「透かす」で、隠れた山も見える山も出て、点線の意味を書く', o);
await tapName(o.i); ok(await page.evaluate(() => panoState.pick && panoState.pick.name === '隠れた山' && !document.getElementById('pano-go').hidden), '★★透かした山も、押すと「へ移る」が出る');
await page.click('#pano-xray'); await page.evaluate(() => panoDrawNow());
ok(await page.evaluate(() => !panoState.pick && document.getElementById('pano-go').hidden && !panoState.shown.includes('隠れた山')), '★★もう一度押すと消え、選んでいた隠れた山も外れる');
o = await page.evaluate(() => { const c = document.getElementById('pano-cv').getContext('2d'), v = panoState.view, h0 = v.h, n = v.n, seg = [], at = new Int32Array(n + 1); for (let i = 0; i < n; i++) { at[i] = seg.length; seg.push(i, -5, -5, 1, 9); } at[n] = seg.length; v.h = { seg: Float32Array.from(seg), at };
  const diff = () => { panoState.xray = false; panoState.hidden = []; panoDrawNow(); const w = c.canvas.width, y = c.canvas.height, a = c.getImageData(0, 0, w, y).data; panoState.xray = true; panoDrawNow(); const b = c.getImageData(0, 0, w, y).data; const xs = new Set(); for (let k = 0; k < a.length; k += 4) if (a[k] !== b[k]) xs.add((k / 4) % w); return xs.size / w; };
  const keep = panoState.hidden, r = diff(); panoState.hidden = keep; panoState.xray = false; v.h = h0; panoPaint(); panoDrawNow(); return r; });
ok(o > 0.3 && o < 0.95, '★隠れた稜線は点線で描く', o);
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
o = await page.evaluate(async () => { panoDrawNow(); const h = panoState.hits[0], r0 = panoCam.roll; panoCam.roll = 90; panoDrawNow(); const t = panoState.hits[0]; panoCam.roll = r0; panoDrawNow(); return { n: panoState.hits.length, a: h.a, b: h.b, ta: t.a, tb: t.b }; });
ok(o.n === 1 && o.b[0] > o.a[0] && o.b[1] < o.a[1] && o.tb[0] > o.ta[0] && o.tb[1] > o.ta[1], '★傾けて持っても、押す所が札の傾きに合う', o);
await page.mouse.move(200, 300); await page.mouse.down(); await page.mouse.move(150, 320, { steps: 3 }); await page.mouse.up();
o = await page.evaluate(() => ({ az: panoCam.adjAz, alt: panoCam.adjAlt, t: document.getElementById('pano-turn').textContent, h: document.getElementById('pano-turn').hidden }));
ok(o.az > 0 && o.alt > 0 && o.t === 'ずれを戻す' && !o.h, '★★指で線を動かして合わせられ、戻せる', o);
o = await page.evaluate(() => { const a = [panoCam.adjAz, panoCam.adjAlt, panoCam.az, panoCam.alt]; panoCam.adjAz = panoCam.adjAlt = panoCam.az = panoCam.alt = 0; panoXray(); panoDrawNow(); const on = panoState.shown.join(); panoXray(); panoDrawNow(); const off = panoState.shown.join(); [panoCam.adjAz, panoCam.adjAlt, panoCam.az, panoCam.alt] = a; panoPaint(); return { on, off }; });
ok(o.on.includes('隠れた山') && !o.off.includes('隠れた山'), '★★カメラでも透かせる', o);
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
o = await page.evaluate(async () => { const wait = async () => { while (panoState.busy) await new Promise(r => setTimeout(r, 20)); }; await panoCamToggle(); const tr = panoCam.stream.getTracks()[0], lat = panoState.view.lat; panoState.pick = panoState.peaks[0]; panoGo(); await wait();
  const out = { st: tr.readyState, on: panoCam.on, f: panoState.follow, lat, there: panoState.view.lat }; panoBack(); await wait(); out.f2 = panoState.follow; out.back = panoState.view.lat; return out; });
ok(o.st === 'ended' && !o.on && !o.f && o.there === 37 && o.f2 && o.back === o.lat, '★★カメラ・追従中に移るとどちらも止め、戻ると追従に戻る', o);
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
await page.evaluate(() => { panoState.pick = { name: 'とても長い名前の山'.repeat(4), ele: 1, lat: 0, lon: 0 }; panoState.trail = [{ name: '長い名前の地点'.repeat(5) }]; panoState.follow = true; panoState.turn = false; panoPaint(); });
// 登山道（v4.220.0）
o = await page.evaluate(b => { const n = 16384, r = panoReadRoads(new Uint8Array(b).buffer, 14, 14527, 6382); return { n: r.map(l => l.length), a: r[0][0], x: r[0][1][1], want: [Math.atan(Math.sinh(Math.PI * (1 - 2 * 6382 / n))) * 180 / Math.PI, 14527 / n * 360 - 180, 14527.5 / n * 360 - 180], bad: (() => { try { panoReadRoads(new Uint8Array([26, 200, 1, 10]).buffer, 14, 0, 0); return 'ok'; } catch (e) { return 'err'; } })() }; }, [...ROADS]);
ok(o.n.join() === '3,2,3' && Math.abs(o.a[0] - o.want[0]) < 1e-9 && Math.abs(o.a[1] - o.want[1]) < 1e-9 && Math.abs(o.x - o.want[2]) < 1e-9, '★★登山道だけを読み、自転車道・トンネル・林道・車道は捨てる', o);
ok(o.bad === 'err', '★途中で切れたタイルは、読めなかったことにする（空の道にしない）', o.bad);
ok(ofm.length === 0 && await page.evaluate(() => document.getElementById('pano-trail-credit').hidden), '★★「登山道」を押すまで、配信元へ取りに行かない', ofm.length);
const trailDone = () => page.waitForFunction(() => panoState.view && !panoState.busy && panoState.view.trail && !panoState.view.trailBusy, null, { timeout: 40000 });
const red = () => page.evaluate(() => { panoDrawNow(); const c = document.getElementById('pano-cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] > 200 && d[i + 1] < 45 && d[i + 2] < 55) n++; return n; });
const inView = () => page.evaluate(() => { const t = panoState.view.trail.filter((_, i) => i % 3 === 0 && panoState.view.trail[i] === panoState.view.trail[i]); panoState.az = t[Math.floor(t.length / 2)]; panoState.fov = 100; panoState.tilt = 0; return t.length; });
await page.evaluate(() => panoCompute()); await page.waitForFunction(() => !panoState.busy);   // 追従で少し動いた場所をそろえる
await page.click('#pano-trail'); await trailDone(); await inView();
o = { n: await red(), t: await page.textContent('#pano-tip'), c: await page.evaluate(() => !document.getElementById('pano-trail-credit').hidden && document.querySelectorAll('#pano-trail-credit a').length), up: await page.getAttribute('#pano-trail', 'aria-pressed') };
ok(o.n > 50 && /登山道/.test(o.t) && o.c === 3 && o.up === 'true', '★★押すと赤い線と、出典のリンク・通れない道もあることを出す', o);
ok(ofm.length > 20 && ofm.length < 70 && ofm.every(u => /planet\/latest\/14\//.test(u)), '★取るのは 6km 圏と、見えている山のまわりだけ', ofm.length);
// 24km まで（v4.223.0・ADR-0029）：北の山（11km・見える）のまわりは読み、東の山（27km）と隠れた山は読まない
o = await page.evaluate(() => { const v = panoState.view, F = panoTrailFarKeys(panoState.peaks), at = (la, lo) => panoTrailKeys(la, lo, 1)[0], d = v.trail.filter((_, i) => i % 3 === 2 && v.trail[i] === v.trail[i]);
  const many = Array.from({ length: 60 }, (_, i) => ({ name: 'p' + i, lat: 37 + i * 0.06, lon: 139 + i * 0.07, ele: 1000 + i, d: 7000 + i * 100 })), M = panoTrailFarKeys(many);
  return { n: F.keys.includes(at(37.0, 139.2)), e: F.keys.includes(at(36.9, 139.5)), cut: F.cut, all: F.keys.every(k => panoRoads.has(k)), far: d.filter(x => x > 6500).length, max: Math.max(...d), dup: (() => { const n = panoTrailKeys(v.lat, v.lon), a = panoTrailFarKeys(panoState.peaks, n); return a.extra === a.keys.filter(k => !n.includes(k)).length; })(), more: v.trailMore, near: panoTrailFarKeys([{ lat: 36.91, lon: 139.2, ele: 900, d: 1100 }]).keys.length,
    m: [M.keys.length, M.cut, M.keys.includes(at(37, 139)), M.keys.includes(at(37 + 59 * 0.06, 139 + 59 * 0.07))] }; });
ok(o.n && !o.e && o.cut === 0 && o.all && o.more === false && o.near === 0, '★★見えている山のまわりだけ 24km まで読む', o);
ok(o.far > 0 && o.max <= 24000 && o.dup, '★★6km より先の登山道の線が、24km まで出る', o);
ok(o.m[0] <= 160 && o.m[0] > 100 && o.m[1] > 0 && o.m[2] && !o.m[3], '★★枚数の上限で打ち切り、大きく見える山を先にする', o.m);
ok(/24km/.test(await page.textContent('#pano-tip')) && !/一部だけ/.test(await page.textContent('#pano-tip')), '★24km までと出し、切っていなければ「一部だけ」と出さない');
// 遠い山を読んでいる途中で切っても、次に押したときに続きを読む。近くの道は先に出ている
o = await page.evaluate(async () => { const far = panoTrailFarKeys(panoState.peaks).keys, near = panoTrailKeys(panoState.view.lat, panoState.view.lon), v = panoState.view, f0 = map3dOsmGet; let go; const gate = new Promise(r => go = r);
  far.filter(k => !near.includes(k)).forEach(k => panoRoads.delete(k)); map3dOsmGet = async (...a) => { await gate; return f0(...a); }; v.trail = null; const p = panoTrails();
  while (!v.trail) await new Promise(r => setTimeout(r, 10)); const mid = [v.trailMore, v.trail.length > 0, /遠い山の道を読み込んで/.test(panoTrailTip())];
  panoTrailToggle(); go(); await p; const off = v.trailMore; map3dOsmGet = f0; panoTrailToggle(); while (v.trailBusy || v.trailMore) await new Promise(r => setTimeout(r, 10));
  return { mid, off, end: far.every(k => panoRoads.has(k)), far: v.trail.some((x, i) => i % 3 === 2 && x > 6500) }; });
ok(o.mid.every(Boolean) && o.off === true && o.end && o.far, '★★近くを先に出し、途中で切っても次に続きを読む', o);
o = await page.evaluate(() => { const v = panoState.view; panoEye(1); return v.eye; }); const n0 = ofm.length; await trailDone();
ok(await page.evaluate(e => panoState.view.eye !== e && panoState.view.trail.length > 0, o) && ofm.length === n0, '★★目の高さを変えると隠れ方だけ計算し直し、道は取り直さない', [n0, ofm.length]);
await page.click('#pano-trail'); ok(await red() === 0 && await page.evaluate(() => document.getElementById('pano-trail-credit').hidden), '★★もう一度押すと消える');
ofmMode = 'off'; await page.evaluate(() => { panoRoads.clear(); panoState.view.trail = null; panoTrailToggle(); }); await trailDone();
ok(/取得できませんでした/.test(await page.textContent('#pano-tip')) && await red() === 0, '★★圏外なら、取れなかったと出す', await page.textContent('#pano-tip'));
ofmMode = 'ok'; await page.click('#pano-trail'); await page.click('#pano-trail'); await trailDone(); await inView(); ok(await red() > 50, '★押し直すと取り直す');
await page.evaluate(() => { panoRoads.clear(); panoState.view.trail = null; panoTrails(); panoTrailToggle(); panoTrailToggle(); }); await trailDone(); ok(await page.evaluate(() => panoState.trails && panoState.view.trail.length > 0), '★取っている途中で切って入れ直しても出る');
for (const long of [false, true]) for (const [w, hh] of [[390, 800], [375, 667], [320, 568], [800, 390], [568, 320]]) { await page.setViewportSize({ width: w, height: hh }); await page.evaluate(l => { if (panoState.xray !== l) panoXray(); if (!panoState.trails) panoTrailToggle(); document.getElementById('pano-cam-note').hidden = !l; panoState.view.trailMiss = l ? 12 : 0; if (l) document.getElementById('pano-tip').textContent = panoTrailTip() + '点線と薄い名前は、手前の地形に隠れて見えない山です（12km まで）。'; panoDrawNow(); }, long); await page.waitForTimeout(150);
ok(await page.evaluate(() => { const r = [...document.querySelectorAll('#pano-overlay button')].filter(b => b.offsetParent && !b.closest('#pano-foot')).map(b => b.getBoundingClientRect());
  const ft = document.getElementById('pano-foot').getBoundingClientRect().top, F = [...document.querySelectorAll('#pano-foot button')].map(b => b.getBoundingClientRect()), box = document.getElementById('pano-foot').getBoundingClientRect();   // 時刻の行（v4.233.0）は足元の中
  return F.length === 3 && F.every(a => a.top >= box.top && a.bottom <= box.bottom && a.left >= 0 && a.right <= innerWidth) && r.every(a => a.bottom <= ft + 1) && r.every((a, i) => a.top >= 0 && a.bottom <= innerHeight && r.every((b, j) => i === j || a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top)); }), '★★縦でも横向きでも、足元の文が長くても、ボタンが全部出ていて重ならず画面の中', [w, hh, long]); }
await page.evaluate(() => { if (panoState.xray) panoXray(); });
await page.evaluate(() => { panoForget(); panoState.follow = false; panoPaint(); });
// 登山道を取っている途中で山頂へ移り、移る先の地形が取れずに元の眺めへ残っても、読み込み中のまま止まらない
ofmMode = 'slow'; mode = 'off'; await page.evaluate(() => { panoState.trails = true; panoRoads.clear(); panoState.view.trail = null; panoTrails(); panoTiles.clear(); panoState.pick = { name: '遠くの山', lat: 37.6, lon: 139.9, ele: 1500 }; panoGo(); });
await trailDone(); ok(await page.evaluate(() => panoState.view.lat < 37.1 && !/読み込んでいます/.test(document.getElementById('pano-tip').textContent)), '★★移る先が取れず元に残っても、登山道は出る');
ofmMode = mode = 'ok';
await page.evaluate(() => { panoXray(); closePano(); });
ok(await page.evaluate(() => !document.getElementById('pano-overlay').classList.contains('open') && panoTiles.size === 0 && !panoState.view && !panoState.hidden.length && !document.documentElement.classList.contains('pano-on')), '★閉じたら標高の配列を捨てる');
mode = 'ok'; await open(); ok(await page.evaluate(() => !panoState.xray && !panoState.trails && panoRoads.size === 0), '★開き直すと、透かさず・登山道も出さない状態から始まる'); await page.evaluate(() => closePano());
mode = 'off'; await open(); ok(/取得できませんでした/.test(await msg()) && await page.evaluate(() => !panoState.view), '★★全部取れなければ、そう出す（平らな眺めを見せない）', await msg());
await page.evaluate(() => closePano()); mode = 'foot'; await open(); await page.evaluate(() => panoTrailToggle()); ok(!/読み込んでいます/.test(await page.textContent('#pano-tip')), '★眺めが出せないときに、登山道を読み込み中と出さない'); ok(/足元の標高が分からない/.test(await msg()) && await page.evaluate(() => !panoState.view), '★★足元の標高が無ければ 0m で計算しない', await msg());
await page.evaluate(() => closePano()); mode = 'part'; dem.length = 0; await open(); ok(/地形の一部（\d+枚）/.test(await msg()), '★★一部だけ取れなければ、抜けうることを出す', await msg());
ok(errors.length === 0, 'ページのエラーが無い', errors);
await browser.close();
if (fails.length) { console.log('✗ smoke_pano'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('✓ smoke_pano（眺め：計算・隠れ判定・追従・取れないとき）');
