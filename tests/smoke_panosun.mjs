/* 山座同定の太陽と月（v4.233.0・#317）。計算は skyCore だけを取り出して、出所の分かる値と突き合わせる。画面は作り物の地形で見る。通信はしない
   ⚠ 期待値を、このアプリの計算結果から写さないこと。元は次の2つ
     ・Meeus『Astronomical Algorithms』の計算例（25.a 太陽・47.a 月）
     ・天文計算ライブラリ astronomy-engine 2.1.19（2026-12-30 に北緯35.66・東経139.74 で計算。大気差なし・視差こみ）
       作り直すとき：npm の astronomy-engine を別の場所に入れ、Equator(天体, 時刻, Observer(35.66,139.74,0), true, true) → Horizon(時刻, 観測者, ra, dec)。割合は Illumination('Moon').phase_fraction */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), NM = path.join(ROOT, 'tests/node_modules'), SHOT = process.env.SHOT_DIR;
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const fails = [], ok = (c, l, x) => { if (!c) fails.push(l + (x !== undefined ? ` … ${JSON.stringify(x).slice(0, 300)}` : '')); };

/* ---- 計算だけ（単独で動く＝ほかのグローバルに触っていない） ---- */
const s = HTML.indexOf('const skyCore = (() => {'), e = HTML.indexOf('\n})();', s) + 6;
const box = vm.createContext({}); vm.runInContext(HTML.slice(s, e) + '; this.S = skyCore;', box); const S = box.S;
const m47 = S.ecl('moon', (2448724.5 - 2451545) / 36525), s25 = S.ecl('sun', (2448908.5 - 2451545) / 36525), n360 = x => ((x % 360) + 360) % 360;
ok(Math.abs(n360(m47.l) - 133.167265) < 0.01 && Math.abs(m47.b + 3.229126) < 0.01 && Math.abs(m47.d - 368409.7) < 100, '★★月の位置が Meeus の例 47.a と合う', m47);
ok(Math.abs(n360(s25.l) - 199.90895) < 0.01 && Math.abs(s25.d / 149597870.7 - 0.99766) < 0.0002, '★★太陽の位置が Meeus の例 25.a と合う', s25);
const LAT = 35.66, LON = 139.74, near = (a, b, w) => Math.abs(((a - b + 540) % 360) - 180) < w;
for (const [iso, sun, moon, k] of [
  ['2026-06-21T03:00:00Z', [198.15, 77.22], [96.08, 11.46], 0.419], ['2026-12-22T03:00:00Z', [185.49, 30.7], [34.08, -20.96], 0.942], ['2026-03-20T22:00:00Z', [100.57, 14.54], [77.34, 3.9], 0.046],
  ['2027-07-01T09:00:00Z', [291.11, 10.34], [319.05, -17.2], 0.108], ['2027-01-01T00:00:00Z', [140.08, 19.61], [224.04, 27.4], 0.378]]) {
  const t = Date.parse(iso), a = S.body('sun', t, LAT, LON), b = S.body('moon', t, LAT, LON);
  ok(near(a.az, sun[0], 0.06) && Math.abs(a.h - sun[1]) < 0.02, '★★太陽の方位と高さ ' + iso, [a.az, a.h, sun]);
  ok(near(b.az, moon[0], 0.06) && Math.abs(b.h - moon[1]) < 0.05, '★★月の方位と高さ（視差こみ） ' + iso, [b.az, b.h, moon]);
  ok(Math.abs(S.phase(t, LAT, LON).k - k) < 0.012, '★月の光っている割合 ' + iso, [S.phase(t, LAT, LON).k, k]);
}
// 平らな地平：太陽の出入りはライブラリの時刻と1分以内（2026-06-21 4:26・12-22 6:47、日本時間）
const flat = new Float32Array(4800), hm = t => new Date(Math.round(t / 60000) * 60000 + S.JST).toISOString().slice(5, 16), min = (t, z) => Math.abs(t - Date.parse(z + ':00+09:00')) / 60000;
const day = z => S.dayOf(Date.parse(z + 'T12:00:00+09:00'));
ok(new Date(day('2026-06-21')).toISOString() === '2026-06-20T15:00:00.000Z' && S.dayOf(day('2026-06-21') - 1) === day('2026-06-20'), '★★一日は日本時間の0時から');
for (const z of ['2026-06-21T04:26', '2026-12-22T06:47']) { const v = S.track('sun', day(z.slice(0, 10)), LAT, LON, 0, flat).ev; ok(v.length === 2 && v[0].up && !v[1].up && min(v[0].t, z) < 1.2, '★★平らな所の日の出', v.map(q => hm(q.t))); }
// 月は夜中をまたぐ。0時・24時に空にある月は、出る（沈む）所まで延ばす。ライブラリ（上の縁）：12-22 の入り 4:35・出 14:23
const mv = S.track('moon', day('2026-12-22'), LAT, LON, 0, flat).ev;
ok(mv.length === 4 && mv.map(q => q.up).join() === 'true,false,true,false' && mv[0].t < day('2026-12-22') && mv[3].t > day('2026-12-23') && min(mv[1].t, '2026-12-22T04:35') < 3 && min(mv[2].t, '2026-12-22T14:23') < 3, '★★月は前の日・次の日にまたがる出入りまで出す', mv.map(q => hm(q.t)));
// 稜線：西に 10° の壁があると、太陽は壁の高さ（見かけ）に上の縁が来たときに隠れる
const wall = flat.map((_, i) => i > 2400 ? 10 : 0), wv = S.track('sun', day('2026-12-22'), LAT, LON, 0, wall).ev, wb = S.body('sun', wv[1].t, LAT, LON, 0);
ok(wv.length === 2 && Math.abs(wb.alt + wb.sd - 10) < 0.01 && wv[1].t < day('2026-12-22') + 16 * 3600000 && Math.abs(wv[1].alt - 10) < 1e-6, '★★稜線に隠れる時刻は、平地の日の入りより早い', wv.map(q => hm(q.t)));
// 細い峰の裏を通る：短すぎる出入りは捨て、長いものは残す。まとめ（90分）は隠れている間だけ
const at = (a, w) => flat.map((_, i) => Math.abs(i * 0.075 - a) < w ? 60 : 0), noon = w => S.track('sun', day('2026-12-22'), LAT, LON, 0, at(180, w)).ev;
ok(noon(0.15).length === 2 && noon(3).length === 4, '★★数分だけ隠れるのは捨て、長く隠れるのは出す', [noon(0.15).length, noon(3).length]);
ok(S.tidy(noon(3), 90 * 60000, true).length === 2 && S.tidy([{ t: 0, up: true }, { t: 600000, up: false }], 90 * 60000, true).length === 2, '★まとめるのは隠れている間だけ（短く出ただけの組は消さない）');
const sl = S.skyline([Float32Array.from([-90, 1, 2, -90]), Float32Array.from([-90, 3, -1, -90])], 4);
ok([...sl].join() === '-3,3,2,-3' && S.over(sl, 135) === 2.5 && S.over(sl, 315) === -3, '★★稜線は帯の最大。取れなかった方位は海の地平のあたり', [...sl]);
const ref = S.body('sun', wv[1].t, LAT, LON, 0), hi = S.body('sun', wv[1].t, LAT, LON, 3000);
ok(ref.alt > ref.h && hi.alt < ref.alt && hi.alt > hi.h, '★大気差は浮き上がる向き。高い所では小さい');
const lows = Array.from({ length: 300 }, (_, i) => S.body('sun', day('2026-12-22') + 16 * 3600000 + i * 60000, LAT, LON, 0)); ok(lows.every((b, i) => Number.isFinite(b.alt) && (!i || b.alt < lows[i - 1].alt)), '★★地平の下でも、見かけの高さが跳ばない');

/* ---- 画面 ---- */
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true, deviceScaleFactor: SHOT ? 2 : 1, timezoneId: 'America/New_York' });   // 端末の時間帯が違っても日本時間で出す
const page = await ctx.newPage(), errors = []; page.on('pageerror', x => errors.push(x.message));
const file = (r, f, t) => r.fulfill({ contentType: t, body: fs.readFileSync(f) });
await page.route('**/*', async r => { const u = r.request().url();
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (/uPlot\.iife/.test(u)) return file(r, NM + '/uplot/dist/uPlot.iife.min.js', 'application/javascript');
  if (/vendor\/leaflet\/leaflet\.js/.test(u)) return file(r, NM + '/leaflet/dist/leaflet.js', 'application/javascript');
  if (u.endsWith('/data/peaks.json')) return r.fulfill({ contentType: 'application/json', body: JSON.stringify({ items: [[36.83, 139.08, 2100, '南西の山'], [36.85, 139.1, 1700, '南西の低い山'], [36.9, 139.3, 2000, '東の山']] }) });
  if (u.includes('api.open-meteo')) return r.fulfill({ contentType: 'application/json', body: '{}' });
  return r.fulfill({ status: 404, body: '' }); });
await page.goto('https://sotoki.test/'); await page.waitForTimeout(300);
// 作り物の地形：1000m の平地を、8km 先の山なみ（方位で高さが変わる）が囲む
await page.evaluate(() => { map3dDem10b = async (z, x, y) => { const o = new Float32Array(65536), n = 2 ** z; for (let j = 0; j < 256; j++) { const la = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + (j + .5) / 256) / n))) * 180 / Math.PI; for (let i = 0; i < 256; i++) { const lo = (x + (i + .5) / 256) / n * 360 - 180, q = panoCore.bearing(36.9, 139.2, la, lo), r = Math.PI / 180; o[j * 256 + i] = 1000 + Math.max(0, 700 + 250 * Math.sin(q.az * 5 * r) + 90 * Math.sin(q.az * 23 * r) - Math.abs(q.d - 9000) * .25) + Math.max(0, 260 + 60 * Math.sin(q.az * 11 * r) - Math.abs(q.d - 3500) * .2); } } return o; };
  state.lat = 36.9; state.lon = 139.2; state.name = 'テスト地点'; });
const open = async () => { await page.evaluate(() => openPano()); await page.waitForFunction(() => !panoState.busy, null, { timeout: 60000 }); await page.waitForTimeout(150); };
const setT = z => page.evaluate(z => { panoSetTime(Date.parse(z + ':00+09:00')); panoFace('sun'); panoDrawNow(); }, z), txt = id => page.textContent('#' + id), shot = async n => { if (SHOT) await page.screenshot({ path: `${SHOT}/${n}.png` }); };
await open();
let o = await page.evaluate(() => ({ t: panoState.sunT, c: document.getElementById('pano-clock').textContent, want: panoHm(Date.now()), timer: panoSunTimer > 0, d: document.getElementById('pano-date').value, day: new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10) }));
ok(o.t === null && o.c === o.want && o.timer && o.d === o.day, '★★開くと、いまの時刻（日本時間）から始まる', o);
await setT('2026-12-22T12:00'); await shot('noon');
const px = (x, y) => page.evaluate(([x, y]) => { const c = document.getElementById('pano-cv'), k = c.width / c.clientWidth; return [...c.getContext('2d').getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data].slice(0, 3); }, [x, y]);
const count = rgb => page.evaluate(([r, g, b]) => { const c = document.getElementById('pano-cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && Math.abs(d[i] - r) < 6 && Math.abs(d[i + 1] - g) < 6 && Math.abs(d[i + 2] - b) < 6) n++; return n; }, rgb);
const SUN = [255, 196, 0], MOON = [120, 212, 255];
const noonSky = await px(3, 2), noonLand = await px(3, 560); o = await page.evaluate(() => ({ dark: panoState.dark, sun: document.getElementById('pano-sun-go').textContent, moon: document.getElementById('pano-moon-go').textContent }));
ok(Math.abs(noonSky[0] - 169) < 4 && Math.abs(noonSky[2] - 228) < 4 && !o.dark, '★★昼の空は、いままでの色のまま', noonSky);
ok(await count(SUN) > 150, '★★太陽の線と丸が出る', await count(SUN));
const ev = await page.evaluate(() => { const T = panoTracks(panoState.view), f = skyCore.track('sun', T.day, 36.9, 139.2, 0, new Float32Array(4800)).ev; return { r: T.sun.ev, f }; });
ok(ev.r[0].t > ev.f[0].t + 600000 && ev.r[ev.r.length - 1].t < ev.f[1].t - 600000, '★★山に囲まれた所では、平地より遅く出て早く隠れる', ev);
const hmj = t => new Date(t + 9 * 3600000).toISOString().slice(11, 16).replace(/^0/, '');
ok(o.sun.includes('出 ' + hmj(ev.r[0].t)) && o.sun.includes('入 ' + hmj(ev.r[ev.r.length - 1].t)) && /^[🌑🌒🌓🌔🌕🌖🌗🌘] .*[出入] \d/u.test(o.moon), '★★出る・隠れる時刻を文でも出す', o);
// 隠れる所を向くと、矢印の時刻が出る。つまみで動かすと一緒に暗くなる
await setT('2026-12-22T15:30'); await shot('sunset'); o = await page.evaluate(() => panoState.times); ok(o.some(q => q.k === 'sun' && !q.up && q.s === hmj(ev.r[ev.r.length - 1].t)), '★★稜線に隠れる所に時刻を出す', o);
await setT('2026-12-22T17:05'); await shot('dusk'); const dusk = await px(3, 2);
await setT('2026-12-22T21:00'); await page.evaluate(() => { panoFace('moon'); panoDrawNow(); }); await shot('night'); ok(/^🌔|^🌕/u.test(await txt('pano-moon-go')), '★満月の前の月の形', await txt('pano-moon-go')); const night = await px(3, 2), nl = await px(3, 560);
ok(noonSky[2] > dusk[2] && dusk[2] > night[2] && night[2] < 60 && night[2] > night[0] && nl[1] < noonLand[1] * 0.6 && nl[1] > 15, '★★昼 → 薄明 → 夜と、空も山も暗くなる（真っ黒にはしない）', [noonSky, dusk, night, noonLand, nl]);
ok(await page.evaluate(() => panoState.dark && getComputedStyle(document.getElementById('pano-at')).color === 'rgb(255, 255, 255)' && getComputedStyle(document.body).backgroundColor === getComputedStyle(document.getElementById('pano-foot')).backgroundColor), '★★夜は文字を白にし、足元の帯も山と同じ色にする');
ok(await count(MOON) > 60, '★★月の線が出る', await count(MOON));
// つまみ・日付・いま
await page.evaluate(() => { const r = document.getElementById('pano-range'); r.value = 9 * 60 + 5; r.dispatchEvent(new Event('input')); }); ok(await txt('pano-clock') === '9:05' && await page.evaluate(() => panoTime()) === Date.parse('2026-12-22T09:05:00+09:00'), '★★つまみで時刻が動く', await txt('pano-clock'));
await page.fill('#pano-date', '2027-06-21'); ok(await page.evaluate(() => panoTime()) === Date.parse('2027-06-21T09:05:00+09:00') && await page.evaluate(() => panoState.view.sun.day) === Date.parse('2027-06-21T00:00:00+09:00'), '★★日付を変えると、時刻はそのままで通り道を作り直す');
await page.fill('#pano-date', ''); ok(await page.inputValue('#pano-date') === '2027-06-21', '★日付を消しても、元の日付に戻る');
const same = await page.evaluate(() => { const a = panoTracks(panoState.view); panoSetMin(1200); return a === panoTracks(panoState.view); }); ok(same, '★★つまみを動かすだけでは、通り道を計算し直さない');
await page.click('#pano-now'); ok(await page.evaluate(() => panoState.sunT === null) && await page.getAttribute('#pano-now', 'aria-pressed') === 'true', '★「いま」で現在時刻に戻る');
// 切ると、いままでの見え方（夜でも昼の色・線なし・つまみなし）
await setT('2026-12-22T21:00'); await page.click('#pano-sun'); await page.evaluate(() => panoDrawNow()); const offc = await px(3, 2);
ok(Math.abs(offc[0] - 169) < 4 && await count(SUN) < 5 && await count(MOON) < 5 && !await page.isVisible('#pano-time') && await page.evaluate(() => localStorage.getItem('pano_sun.v1')) === '0', '★★切ると、いままでの眺めに戻る', offc);
await page.click('#pano-sun'); ok(await page.isVisible('#pano-time'), '★もう一度押すと出る');
// カメラ：稜線より下の線は描かず、映像も暗くしない
await setT('2026-12-22T15:00');
o = await page.evaluate(() => { const v = panoState.view, seen = [], g = document.createElement('canvas').getContext('2d'); panoDrawSky(g, v, (a, e) => { seen.push([a, e]); return null; }, true, 10); return { bad: seen.filter(([a, e]) => e + 0.3 < skyCore.over(v.sky, a)).length, n: seen.length }; });
ok(o.bad === 0 && o.n > 50, '★★カメラでは、稜線の裏の線を描かない', o);
o = await page.evaluate(() => { panoState.sunT = Date.parse('2026-12-22T22:00:00+09:00'); panoCam.on = true; const a = panoLight(panoState.view); panoDrawNow(); const c = document.getElementById('pano-cv'), p = c.getContext('2d').getImageData(3, 3, 1, 1).data[3]; const dark = document.getElementById('pano-overlay').classList.contains('dark'); panoCam.on = false; return { dark: a.dark || dark, p }; });
ok(!o.dark && o.p === 0, '★★夜の時刻でも、カメラの映像は暗くしない', o);
if (SHOT) for (const [w, h] of [[800, 390], [320, 568], [375, 667]]) { await page.setViewportSize({ width: w, height: h }); await setT('2026-12-22T15:30'); await page.waitForTimeout(200); await shot(`s${w}`); }
await page.setViewportSize({ width: 390, height: 800 });
// 閉じると「いま」に戻り、時計も止まる。計算できないときも落ちない
await page.evaluate(() => closePano()); ok(await page.evaluate(() => panoSunTimer === 0 && panoState.sunT === null), '★★閉じると時計を止め、時刻も戻す');
await page.evaluate(() => { map3dDem10b = async () => { throw new Error('x'); }; }); await open(); ok(await page.evaluate(() => !panoState.view) && /…/.test(await txt('pano-sun-go')), '★★地形が取れないときは、出る・隠れる時刻を出さない', await txt('pano-sun-go'));
ok(errors.length === 0, 'ページのエラーが無い', errors);
await browser.close();
if (fails.length) { console.log('✗ smoke_panosun'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('✓ smoke_panosun（太陽と月：位置・稜線から出る／隠れる時刻・明暗・つまみ・カメラ）');
