/* 指に付いてくるシート（v4.216.0）。いまはレイヤーパネルだけ。通信はしない。
 * ⚠⚠ 開閉の正は `.open`（すぐ変わる）。動きの途中でも、押せば必ず開閉する。
 * ⚠ 判定とバネは純関数で見る（実時間に頼らない）。指の流れだけ実操作で見る。 */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), NM = path.join(ROOT, 'tests/node_modules');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const fails = [], ok = (c, l, x) => { if (!c) fails.push(l + (x !== undefined ? ` … ${JSON.stringify(x).slice(0, 300)}` : '')); };
const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const page = await (await browser.newContext({ viewport: { width: 390, height: 800 }, timezoneId: 'Asia/Tokyo' })).newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.route('**/*', r => { const u = r.request().url(), f = (p, t) => r.fulfill({ contentType: t, body: fs.readFileSync(NM + p) });
  if (u === 'https://sotoki.test/') return r.fulfill({ contentType: 'text/html', body: HTML });
  if (u.includes('uPlot.iife.min.js')) return f('/uplot/dist/uPlot.iife.min.js', 'application/javascript');
  if (u.endsWith('leaflet.js')) return f('/leaflet/dist/leaflet.js', 'application/javascript');
  if (u.endsWith('leaflet.css')) return f('/leaflet/dist/leaflet.css', 'text/css');
  if (u.includes('api.open-meteo')) return r.fulfill({ contentType: 'application/json', body: '{}' });
  return r.fulfill({ status: 404, body: '' }); });
await page.goto('https://sotoki.test/'); await page.waitForTimeout(500);

/* ---- 計算 ---- */
let o = await page.evaluate(() => {
  const run = (y, v, to, dt, n) => { let lo = 1e9, hi = -1e9; for (let i = 0; i < n; i++) { ({ y, v } = sheetSpringStep(y, v, to, dt)); lo = Math.min(lo, y); hi = Math.max(hi, y); } return { y, v, lo, hi }; };
  return { a: run(500, 0, 0, 1 / 60, 40), one: run(500, 0, 0, 0.5, 1), many: run(500, 0, 0, 0.005, 100), start: sheetSpringStep(100, 900, 0, 0.0001),
    dec: [[50, 0], [300, 0], [60, 900], [300, -900], [200, 0], [-40, 0]].map(([y, v]) => sheetShouldClose(y, v, 500)),
    up: [-10, -100, -1000, -1e6].map(sheetPull), back: [-10, -100, -400, 30].map(q => sheetUnpull(sheetPull(q)) - q) };
});
ok(Math.abs(o.a.y) < 0.5 && o.a.lo >= -0.01, '★★静かに放したら、弾まずに0.7秒以内に止まる', o.a);
ok(Math.abs(o.one.y - o.many.y) < 1e-6, '★★コマが飛んでも同じ所へ来る（発散しない）', [o.one, o.many]);
ok(Math.abs(o.start.y - 100.09) < 0.01 && Math.abs(o.start.v - 900) < 10, '★★指の速さを引き継ぐ', o.start);
ok(o.dec.join() === 'false,true,true,false,false,false', '★★少し引いて止めたら戻る・半分を超えるか速く払ったら閉じる・払い戻したら開いたまま', o.dec);
ok(o.up.every((q, i) => q < 0 && q >= -120 && (!i || q < o.up[i - 1])) && o.up[1] > -50, '★上へは、だんだん重くなって 120px を超えない', o.up);
ok(o.back.every(q => Math.abs(q) < 0.01), '★つかみ直しても飛ばない', o.back);

/* ---- 指の流れ ---- */
const st = () => page.evaluate(() => { const p = document.getElementById('layer-panel'), s = document.getElementById('map-stage'); return { open: p.classList.contains('open'), gone: s.classList.contains('panel-open'), inline: p.style.transform, off: p.getBoundingClientRect().bottom - s.getBoundingClientRect().bottom, h: p.offsetHeight, edit: layerEditMode }; });
const rest = () => page.waitForFunction(() => !document.getElementById('layer-panel').style.transform, null, { timeout: 4000 });
const at = async (q = '#layer-panel-head h3') => { const b = await page.locator(q).boundingBox(); return [b.x + Math.min(30, b.width / 2), b.y + b.height / 2]; };
// t はイベントの時刻（ms）。実時間に頼らず速さを決める
const pull = (sel, moves, up = 'pointerup') => page.evaluate(([sel, moves, up]) => {
  const el = document.querySelector(sel), b = el.getBoundingClientRect(), x = b.x + 10, y0 = b.y + 10, t0 = performance.now();
  const fire = (type, dy, t) => { const e = new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, isPrimary: true, clientX: x, clientY: y0 + dy, button: type === 'pointermove' ? -1 : 0 }); Object.defineProperty(e, 'timeStamp', { value: t0 + t }); el.dispatchEvent(e); };
  fire('pointerdown', 0, 0); for (const [dy, t] of moves) fire('pointermove', dy, t);
  const y = document.getElementById('layer-panel').style.transform; if (up) fire(up, moves.at(-1)[0], moves.at(-1)[1] + (moves.wait || 1)); return y; }, [sel, moves, up]);
const slow = d => Array.from({ length: 21 }, (_, i) => [d * Math.min(1, i / 10), i * 20]);     // 引いて、200ms 止めてから離す

await page.evaluate(() => openMap()); await page.waitForTimeout(500);
await page.click('#btn-layers');
o = await st(); ok(o.open && o.gone, '★★押したらすぐ「開」になる（動きを待たない）', o);
await rest(); o = await st(); ok(Math.abs(o.off) < 1 && o.h > 300, '★止まったら CSS の位置に戻る', o);
// 途中で反対の操作
o = await page.evaluate(async () => { const p = document.getElementById('layer-panel'), y = () => p.getBoundingClientRect().top, tick = () => new Promise(r => requestAnimationFrame(r)), ys = [];
  closeLayerPanel(); for (let i = 0; i < 6; i++) { await tick(); ys.push(y()); } toggleLayerPanel(); const now = y(); await tick(); return { ys, now, open: p.classList.contains('open') }; });
ok(o.open && o.ys.at(-1) > o.ys[0] && Math.abs(o.now - o.ys.at(-1)) < 1, '★★閉じる途中で開いても、位置が飛ばずに引き返す', o);
await rest();
// 少し引く・大きく引く・払う・取り消し
let y = await pull('#layer-panel-head', slow(90)); o = await st(); ok(/translate3d\(0(px)?, \d/.test(y) && o.open, '★★少し引いて離すと、開いたまま戻る', [y, o]);
await rest(); await pull('#layer-panel-head', slow(420)); o = await st(); ok(!o.open && !o.gone && !o.edit, '★★半分より下まで引いて離すと閉じ、地図のボタンも戻る', o);
await rest(); await page.evaluate(() => toggleLayerPanel()); await rest();
await pull('#layer-panel-head', [[10, 10], [40, 25], [90, 40]]); ok(!(await st()).open, '★★短くても、速く払えば閉じる');
await rest(); await page.evaluate(() => toggleLayerPanel()); await rest();
await pull('#layer-panel-head', [[10, 10], [40, 25], [90, 40]], 'pointercancel'); ok((await st()).open, '★OS に取り上げられたときは、速さを使わない');
await rest();
await pull('#layer-panel-head', slow(60), ''); await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 7 }))); await rest();
ok((await st()).open, '★★見出しの外で取り上げられても、つかんだまま残らない');
// 上へ：隙間を見せない
await pull('#layer-panel-head', slow(-600), ''); 
o = await page.evaluate(() => { const p = document.getElementById('layer-panel'), s = document.getElementById('map-stage').getBoundingClientRect(), hit = document.elementFromPoint(200, s.bottom - 3); return { up: s.bottom - p.getBoundingClientRect().bottom, hit: hit && hit.id }; });
ok(o.up > 40 && o.up <= 120 && o.hit === 'layer-panel', '★★上へ引いても、下に地図が覗かない', o);
await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7 }))); await rest(); ok((await st()).open, '★上へ引いて離すと元の位置へ戻る');
// 触れたら止まる → 動かさず離すと続く
o = await page.evaluate(async () => { const p = document.getElementById('layer-panel'), h = document.getElementById('layer-panel-head'), tick = () => new Promise(r => requestAnimationFrame(r)), ev = t => new PointerEvent(t, { bubbles: true, pointerId: 9, isPrimary: true, clientX: 50, clientY: 400 });
  closeLayerPanel(); for (let i = 0; i < 5; i++) await tick(); h.dispatchEvent(ev('pointerdown')); const a = p.style.transform; for (let i = 0; i < 5; i++) await tick(); const b = p.style.transform; h.dispatchEvent(ev('pointerup')); return { a, b }; });
ok(o.a && o.a === o.b, '★★動いている途中で触れると、その場で止まる', o); await rest(); ok(!(await st()).open, '★動かさず離すと、元の行き先（閉）へ続く');
// 見出しのボタン：ふつうに押せる・引いたときは押したことにしない
await page.evaluate(() => toggleLayerPanel()); await rest();
await page.click('#btn-layer-edit'); ok((await st()).edit, '★★「並べ替え」が押せる'); await page.click('#btn-layer-edit');
let [x0, y0] = await at('#btn-layer-close'); await page.mouse.move(x0, y0); await page.mouse.down(); await page.mouse.move(x0, y0 + 20, { steps: 4 }); await page.mouse.move(x0, y0 + 2, { steps: 4 }); await page.waitForTimeout(120); await page.mouse.up();
await rest(); ok((await st()).open, '★★✕ から引いて戻しても、✕ を押したことにならない');
await page.click('#btn-layer-close'); ok(!(await st()).open, '★★✕ が押せる'); await rest();
// 本体のスクロール・スライダーには付けない
await page.evaluate(() => toggleLayerPanel()); await rest();
o = await page.evaluate(() => ({ head: getComputedStyle(document.getElementById('layer-panel-head')).touchAction, body: getComputedStyle(document.getElementById('layer-panel-body')).touchAction }));
ok(o.head === 'none' && o.body === 'auto', '★★指の横取りは見出しだけ', o);
await pull('#layer-panel-body', slow(300)); o = await st(); ok(o.open && !o.inline, '★★中身を引いてもシートは動かない', o);
// ルート（GPX）を開く・地図ごと閉じる・動きを減らす設定
await page.evaluate(() => openGpxPanel()); await rest(); o = await page.evaluate(() => [document.getElementById('gpx-panel').classList.contains('open'), document.getElementById('layer-panel').classList.contains('open'), document.getElementById('map-stage').classList.contains('panel-open')]);
ok(o.join() === 'true,false,true', '★ルートのパネルへ入れ替わる', o); await page.evaluate(() => closeGpxPanel());
await page.evaluate(() => toggleLayerPanel()); await rest();
await pull('#layer-panel-head', slow(100), ''); await page.evaluate(() => closeMap()); o = await st(); ok(!o.open && !o.inline, '★★引いている途中で地図を閉じても、残らない', o);
await page.evaluate(() => { window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7 })); openMap(); }); ok(!(await st()).open, '★開き直しても閉じたまま');
await page.emulateMedia({ reducedMotion: 'reduce' }); await page.evaluate(() => toggleLayerPanel()); o = await st(); ok(o.open && !o.inline && Math.abs(o.off) < 1, '★★「視差効果を減らす」では、動かさずに開く', o);
ok(errors.length === 0, 'ページのエラーが無い', errors);
await browser.close();
if (fails.length) { console.log('✗ smoke_sheet'); fails.forEach(f => console.log('  ✗ ' + f)); process.exit(1); }
console.log('✓ smoke_sheet（指に付いてくるシート：バネ・引き下げ・途中の反転・見出しのボタン）');
