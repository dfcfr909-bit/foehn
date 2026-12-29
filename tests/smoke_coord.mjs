/* 座標の表記の窓（v4.109.0）。検索の履歴の座標を押すと、DD・DMS・DDM・度分秒をまとめて出し、
 * それぞれコピーできる。
 * ⚠ 繰り上がりの検査が本丸。秒を丸めて60になったら分へ、分が60なら度へ送ること
 *   （36°59'59.96" を 36°59'60.0" と出さない）。
 * ⚠ 座標を押してもその地点へは移らない（行を押したことにしない）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const NM = path.join(ROOT, 'tests/node_modules');
const UPLOT_JS = fs.readFileSync(NM + '/uplot/dist/uPlot.iife.min.js', 'utf8');
const UPLOT_CSS = fs.readFileSync(NM + '/uplot/dist/uPlot.min.css', 'utf8');
const LEAFLET_JS = fs.readFileSync(NM + '/leaflet/dist/leaflet.js', 'utf8');
const LEAFLET_CSS = fs.readFileSync(NM + '/leaflet/dist/leaflet.css', 'utf8');

const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 800 } });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'https://sotoki.test' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.route('**/*', route => {
  const url = route.request().url();
  if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
  if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
  if (url.includes('uPlot.min.css')) return route.fulfill({ contentType: 'text/css', body: UPLOT_CSS });
  if (url.includes('leaflet') && url.endsWith('.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
  if (url.includes('leaflet') && url.endsWith('.css')) return route.fulfill({ contentType: 'text/css', body: LEAFLET_CSS });
  if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: '{}' });
  return route.fulfill({ status: 404, body: '' });
});
await page.addInitScript(() => {
  localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.0, lon: 138.0, name: 'テスト地点' }));
  localStorage.setItem('sotoki_search_hist', JSON.stringify([
    { name: '燧ヶ岳', lat: 36.953, lon: 139.2873, elev: 2280, t: 1 }]));
});
await page.goto('https://sotoki.test/');
await page.waitForTimeout(900);

/* ============ 1. 表記の計算 ============ */
const f = await page.evaluate(() => ({
  hiuchi: coordFormats(36.953, 139.2873),
  carry: coordFormats(36.99999999, 139.999999),        // 秒・分の繰り上がり
  south: coordFormats(-33.8568, -151.2153),            // 南緯・西経
  small: coordFormats(35.0000139, 139.0001),           // 小さい分・秒の桁埋め
}));
const get = (arr, k) => (arr.find(x => x.k === k) || {}).v;
const DD = '十進度（DD）', DDM = '度・十進分（DDM）', DMS = '度分秒（DMS）', JP = '度分秒（北緯・東経）';
ok(get(f.hiuchi, DD) === '36.95300, 139.28730', '★DD は小数5桁', f.hiuchi);
ok(get(f.hiuchi, DMS) === `36°57'10.8"N 139°17'14.3"E`, '★★DMS（度°分\'秒"＋N/E）', f.hiuchi);
ok(get(f.hiuchi, DDM) === `36°57.180'N 139°17.238'E`, '★★DDM（度°分.分\'＋N/E）', f.hiuchi);
ok(get(f.hiuchi, JP) === '北緯36度57分10.8秒 東経139度17分14.3秒', '★★度分秒（北緯・東経）', f.hiuchi);
ok(get(f.carry, DMS) === `37°00'00.0"N 140°00'00.0"E`, '★★★丸めで60秒・60分にしない（繰り上げる）', f.carry);
ok(get(f.carry, DDM) === `37°00.000'N 140°00.000'E`, '★★★DDM も60分にしない', f.carry);
ok(get(f.south, DMS) === `33°51'24.5"S 151°12'55.1"W`, '★南緯・西経は S/W', f.south);
ok(get(f.south, JP) === '南緯33度51分24.5秒 西経151度12分55.1秒', '★南緯・西経の漢字', f.south);
ok(get(f.small, DMS) === `35°00'00.1"N 139°00'00.4"E`, '分・秒の桁を埋める（00）', f.small);
ok(f.hiuchi.map(x => x.k).join('/') === '十進度（DD）/度・十進分（DDM）/度分秒（DMS）/度分秒（北緯・東経）/UTM座標/MGRS',
  '★★見出しは「UIでのおすすめ表記」（利用者の指定）で、この順', f.hiuchi.map(x => x.k));

/* ============ 1b. UTM・MGRS ============
   ⚠ 答えは pyproj（EPSG:326xx/327xx）と mgrs ライブラリ（Python）で作った値。
     ここを書き換えるときは、同じ道具で作り直すこと（手で直さない）。
   ⚠ 1m 単位は切り捨て（MGRS の決まり。UTM もそろえる） */
const REF = [
  ['燧ヶ岳', 36.953, 139.2873, 54, 347510.591, 4091028.881, '54SUF4751091028'],
  ['岩手山', 39.8501, 141.0021, 54, 500179.647, 4411120.003, '54SWK0017911120'],
  ['富士山', 35.3606, 138.7274, 54, 293517.347, 3915404.017, '54STE9351715404'],
  ['那須岳', 37.1249, 139.9629, 54, 407872.695, 4109231.349, '54SVG0787209231'],
  ['南', -33.8568, 151.2153, 56, 334900.57, 6252288.753, '56HLH3490052288'],
  ['西', 40.7128, -74.006, 18, 583959.372, 4507350.998, '18TWL8395907350'],
  ['南西', -22.9068, -43.1729, 23, 687394.593, 7465634.128, '23KPQ8739465634'],
  ['帯の境目（138°は54帯）', 36.0, 138.0, 54, 229578.63, 3988111.962, '54STE2957888111'],
  ['赤道のすぐ北', 0.0001, 139.5, 54, 333068.357, 11.057, '54NUF3306800011'],
  ['赤道のすぐ南', -0.0001, 139.5, 54, 333068.357, 9999988.943, '54MUE3306899988'],
  ['ノルウェーの例外（32V）', 60.0, 5.5, 32, 304838.827, 6656575.859, '32VLM0483856575'],
  ['スバールバルの例外（33X）', 78.0, 15.0, 33, 500000.0, 8658369.586, '33XWG0000058369'],
  ['北限の近く', 83.9, 20.0, 33, 559245.722, 9319502.269, '33XWP5924519502'],
  ['X帯（12°幅）', 75.0, -40.0, 24, 471110.825, 8323850.335, '24XVJ7111023850'],
];
const got = await page.evaluate(ref => ref.map(([n, la, lo]) => {
  const u = toUTM(la, lo);
  return { n, zone: u && u.zone, e: u && u.e, nn: u && u.n, utm: fmtUTM(u), mgrs: fmtMGRS(u) };
}), REF);
REF.forEach(([n, la, lo, zone, e, nn, mg], i) => {
  const g = got[i];
  ok(g.zone === zone, `★★UTM の帯: ${n}`, { want: zone, got: g.zone });
  ok(Math.abs(g.e - e) < 0.01 && Math.abs(g.nn - nn) < 0.01, `★★★UTM の値が pyproj と1cm以内で一致: ${n}`, { want: [e, nn], got: [g.e, g.nn] });
  // 答えは空白なしの15桁（例 54SUF4751091028）。帯＋緯度帯・100km 四方・東・北に分けて比べる
  const mgWant = `${mg.slice(0, -12)} ${mg.slice(-12, -10)} ${mg.slice(-10, -5)} ${mg.slice(-5)}`;
  ok(g.mgrs === mgWant, `★★★MGRS が mgrs ライブラリと一致: ${n}`, { want: mgWant, got: g.mgrs });
});
/* 逆変換（fromUTM・v4.159.0）：pyproj の東距・北距から元の緯度経度に戻るか。
   ⚠ fromUTM は北半球だけなので、北半球の点に限る（南半球・西半球の点は入れない）。
     日本の他の帯（51〜53・55・56）は smoke_coordsearch の「本体の表示との往復」で見る */
const INV = REF.filter(([n]) => ['燧ヶ岳', '岩手山', '富士山', '那須岳', '帯の境目（138°は54帯）', '赤道のすぐ北'].includes(n));
const inv = await page.evaluate(ref => ref.map(([n, la, lo, zone, e, nn]) => ({ n, la, lo, r: fromUTM(zone, e, nn) })), INV);
inv.forEach(({ n, la, lo, r }) => {
  ok(Math.abs(r.lat - la) < 2e-7 && Math.abs(r.lon - lo) < 2e-7, `★★★逆変換が pyproj の値から約2cm以内で戻る: ${n}`, { want: [la, lo], got: [r.lat, r.lon] });
});
ok(inv.length === 6, '逆変換の照合点は6つ', inv.length);
const utmRow = await page.evaluate(() => coordFormats(36.953, 139.2873).find(x => x.k === 'UTM座標').v);
ok(utmRow === '54S 347510 4091028', '★★UTM座標の書き方（帯＋緯度帯・東距・北距、1m 切り捨て）', utmRow);
const polar = await page.evaluate(() => coordFormats(85, 10).filter(x => x.none).map(x => x.k));
ok(polar.join('/') === 'UTM座標/MGRS', '★極地（北緯84°以上）は UTM・MGRS を「範囲外」と言う（黙って消さない）', polar);

/* ============ 1c. Google マップで開く（#210・v4.231.0） ============ */
const gm = await page.evaluate(async () => {
  openMap(); await new Promise(r => setTimeout(r, 500));
  document.getElementById('loading-overlay').style.display = 'none';
  const a = document.getElementById('map-gmaps'), out = { before: a.href, target: a.target, rel: a.rel };
  setPickedName('とても長い名前の地点とても長い名前の地点とても長い名前の地点'); document.getElementById('map-elev').textContent = '標高 2280m';
  const b = a.getBoundingClientRect(), hit = document.elementFromPoint(b.left + b.width / 2, b.top + 8), name = document.getElementById('map-picked-name').getBoundingClientRect();
  out.size = [b.width, b.height]; out.hit = hit === a; out.inView = b.right <= innerWidth; out.apart = name.right <= b.left + 10;
  // 押したことにして、行き先だけを見る（開かない）
  const go = () => { let ok; const on = e => { ok = !e.defaultPrevented; e.preventDefault(); }; document.addEventListener('click', on); a.click(); document.removeEventListener('click', on); return ok; };
  state.lat = 36.953; state.lon = 139.2873; out.went = go(); out.url = a.href;
  await new Promise(r => setTimeout(r, 700)); out.after = a.href;
  let asked = ''; const real = window.confirm; window.confirm = t => { asked = t; return false; };
  a.href = 'https://www.google.com/maps'; recState.running = true; out.recWent = go(); out.asked = asked; out.recUrl = a.href; recState.running = false;
  gpxNav.on = true; asked = ''; out.navWent = go(); out.navAsked = asked; gpxNav.on = false;
  window.confirm = real; closeMap();
  return out;
});
ok(!/\d{2}\.\d/.test(gm.before) && gm.target === '_blank' && /noopener/.test(gm.rel), '★★押すまで、座標を行き先に入れない・別の画面で開く', gm);
ok(gm.went && gm.url === 'https://www.google.com/maps/search/?api=1&query=36.953000,139.287300', '★★★選んでいる地点の座標で Google マップを開く', gm);
ok(!gm.recWent && /軌跡の記録が止まります/.test(gm.asked) && !/query/.test(gm.recUrl), '★★★記録中は確かめる。やめたら開かない・座標を渡さない', gm);
ok(!/query/.test(gm.after), '★★★開いた後、座標を行き先に残さない', gm);
ok(!gm.navWent && /ルートの案内が止まります/.test(gm.navAsked), '★★案内中も確かめる', gm);
ok(gm.hit && gm.inView && gm.apart && gm.size[1] >= 36, '★名前が長くても、リンクが隠れず押せる', gm);

// 長押しを続けて2回：先の地点の名前が後から返っても、後の地点の名前を上書きしない
const race = await page.evaluate(async () => {
  openMap(); await new Promise(r => setTimeout(r, 400));
  const rg = reverseGeocode, fw = fetchWeather, asked = [];
  reverseGeocode = (la) => new Promise(r => setTimeout(() => r(la === 36.1 ? '先の地点' : '後の地点'), la === 36.1 ? 300 : 50));
  fetchWeather = (la) => { asked.push(la); };
  pickPinPoint(36.1, 138.1); pickPinPoint(36.2, 138.2);
  await new Promise(r => setTimeout(r, 500));
  reverseGeocode = rg; fetchWeather = fw;
  // 👁 で隠したら、リンクも押せない
  const a = document.getElementById('map-gmaps'), b = a.getBoundingClientRect(), st = document.getElementById('map-stage');
  const hit = () => document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2) === a;
  const shown = hit(); st.classList.add('declutter'); const hidden = !hit(); st.classList.remove('declutter');
  const out = { name: document.getElementById('map-picked-name').textContent, lat: state.lat, asked, shown, hidden };
  closeMap(); return out;
});
ok(race.name === '後の地点' && race.lat === 36.2 && race.asked.join() === '36.2', '★★★長押しを2回したとき、名前と座標が食い違わない', race);
ok(race.shown && race.hidden, '★👁 で隠したら、Google マップのリンクも押せない', race);

/* ============ 2. 履歴の座標を押すと窓が開き、地点は移らない ============ */
await page.evaluate(() => { document.getElementById('loading-overlay').style.display = 'none'; openMap(); });
await page.waitForTimeout(600);
await page.focus('#map-search-input');
await page.waitForTimeout(200);
const before = await page.evaluate(() => state.locationName);
await page.click('#map-results .map-hist-coord');
await page.waitForTimeout(200);
const sheet = await page.evaluate(() => {
  const el = document.getElementById('coord-sheet');
  const r = el.getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return {
    open: !el.hidden && getComputedStyle(el).display !== 'none',
    onTop: !!(hit && hit.closest('#coord-sheet')),
    title: document.getElementById('coord-sheet-title').textContent,
    rows: [...document.querySelectorAll('.coord-row')].map(x => ({
      k: x.dataset.k, abbr: x.querySelector('.coord-abbr').textContent, jp: x.querySelector('.coord-k').textContent })),
    full: (() => { const r = el.getBoundingClientRect(); return r.width >= innerWidth - 1 && r.height >= innerHeight - 1; })(),
    histText: (document.querySelector('#map-results .map-hist-coord') || {}).textContent,
    name: state.locationName,
    kbd: document.activeElement && document.activeElement.id,
  };
});
ok(sheet.open && sheet.onTop, '★★★座標を押すと窓が地図の上に開く', sheet);
ok(sheet.rows.map(r => r.k).join('/') === '十進度（DD）/度・十進分（DDM）/度分秒（DMS）/度分秒（北緯・東経）/UTM座標/MGRS',
  '★★6つの表記がまとめて出る', sheet.rows);
ok(sheet.title.includes('燧ヶ岳'), '画面の見出しに地点名', sheet);
ok(sheet.full, '★★座標は全画面の画面で出す（遷移）', sheet);
ok(sheet.rows.map(r => r.abbr).join('/') === 'DD/DDM/DMS/読み/UTM/MGRS', '★★左端に略号（口頭で伝える行は「読み」。v4.112.0）', sheet.rows);
ok(sheet.rows[0].jp === '十進度' && sheet.rows[1].jp === '度・十進分', '★略号の右に日本語の呼び名', sheet.rows);

/* 並び：略号が大きく・左端・上下中央、その右に呼び名、値は中央から右、右端にコピー（利用者の指定） */
const lay = await page.evaluate(() => [...document.querySelectorAll('.coord-row')].map(row => {
  const r = row.getBoundingClientRect();
  const ab = row.querySelector('.coord-abbr').getBoundingClientRect();
  const jp = row.querySelector('.coord-k').getBoundingClientRect();
  const v = row.querySelector('.coord-v').getBoundingClientRect();
  const b = row.querySelector('.coord-copy').getBoundingClientRect();
  return {
    abbrFont: parseFloat(getComputedStyle(row.querySelector('.coord-abbr')).fontSize),
    valFont: parseFloat(getComputedStyle(row.querySelector('.coord-v')).fontSize),
    leftEdge: Math.round(ab.left - r.left),
    vCenter: Math.abs((ab.top + ab.bottom) / 2 - (r.top + r.bottom) / 2),
    order: ab.right <= jp.left + 1 && jp.right <= v.left + 1 && v.right <= b.left + 1,
    valStartsMid: v.left > r.left + r.width * 0.3,
    fits: b.right <= r.right + 1,
  };
}));
ok(lay.every(x => x.abbrFont >= 20 && x.abbrFont > x.valFont), '★★★略号は大きく出す', lay);
ok(lay.every(x => x.leftEdge <= 2), '★★略号は左端にそろえる', lay);
ok(lay.every(x => x.vCenter < 3), '★★略号は行の上下中央', lay);
ok(lay.every(x => x.order), '★★並びは 略号→呼び名→値→コピー', lay);
// ⚠ 略号が枠からはみ出して呼び名に食い込まない（MGRS がいちばん長い）
ok(await page.evaluate(() => [...document.querySelectorAll('.coord-abbr')].every(a => a.scrollWidth <= a.clientWidth + 1 && a.getBoundingClientRect().right <= a.nextElementSibling.getBoundingClientRect().left + 1)),
  '★★略号が呼び名に食い込まない（MGRS）');
ok(lay.every(x => x.valStartsMid), '★値は中央寄りから右（赤枠の位置）', lay);
ok(lay.every(x => x.fits), 'コピーまで画面に収まる（はみ出さない）', lay);
const note = await page.evaluate(() => (document.querySelector('.coord-row[data-k="十進度（DD）"] .coord-note') || {}).textContent);
ok(note === '（Google mapに貼るならこれ！）', '★★DD に「Google mapに貼るならこれ！」の注釈', note);
/* 注釈は「（Google mapに」「貼るならこれ！）」の2行。語の途中で折らない */
const noteLines = await page.evaluate(() => [...document.querySelectorAll('.coord-row[data-k="十進度（DD）"] .coord-note > span')].map(x => {
  const range = document.createRange(); range.selectNodeContents(x);
  return { t: x.textContent, n: range.getClientRects().length, top: x.getBoundingClientRect().top }; }));
ok(noteLines.length === 2 && noteLines[0].t === '（Google mapに' && noteLines[1].t === '貼るならこれ！）'
  && noteLines.every(l => l.n === 1) && noteLines[1].top > noteLines[0].top,
  '★DD の注釈は「（Google mapに」／「貼るならこれ！）」の2行', JSON.stringify(noteLines));
/* 呼び名は全行に出し、意味のまとまりの途中で折り返さない（v4.112.0。利用者の指定）。
   ⚠ 画面の幅を変えて見る（スマホ 360／390px） */
for (const w of [390, 360]) {
  await page.setViewportSize({ width: w, height: 800 });
  await page.waitForTimeout(150);
  const jp = await page.evaluate(() => [...document.querySelectorAll('.coord-row')].map(row => {
    const k = row.querySelector('.coord-k');
    const spans = [...k.querySelectorAll('span')];
    const kr = k.getBoundingClientRect();
    return {
      k: row.dataset.k,
      lines: spans.map(x => x.textContent),
      // 各まとまりが1行に収まっている（高さが1行ぶん）・列からはみ出していない
      oneLine: spans.every(x => x.getBoundingClientRect().height < parseFloat(getComputedStyle(x).lineHeight) * 1.5),
      inside: spans.every(x => x.getBoundingClientRect().right <= kr.right + 1 && x.scrollWidth <= kr.width + 1),
      noOverlap: kr.right <= row.querySelector('.coord-v').getBoundingClientRect().left + 1,
    };
  }));
  const by = k => jp.find(x => x.k === k) || {};
  ok(jp.every(x => x.lines.length >= 1 && x.lines.join('')), `★★(w=${w}) すべての行に日本語の呼び名がある`, jp);
  ok(by('十進度（DD）').lines.join('/') === '十進度' && by('度・十進分（DDM）').lines.join('/') === '度・十進分'
    && by('度分秒（DMS）').lines.join('/') === '度分秒' && by('度分秒（北緯・東経）').lines.join('/') === '読み',
    `★(w=${w}) 呼び名は指定のとおり`, jp);
  ok(by('UTM座標').lines.join('/') === 'ユニバーサル/横メルカトル', `★★★(w=${w}) UTM は「ユニバーサル／横メルカトル」の2行`, by('UTM座標'));
  ok(by('MGRS').lines.join('/') === '軍事グリッド/参照系', `★★★(w=${w}) MGRS は「軍事グリッド／参照系」の2行`, by('MGRS'));
  ok(jp.every(x => x.oneLine), `★★★(w=${w}) まとまりの途中で折り返さない（ユニバーサ/ル などにしない）`, jp.filter(x => !x.oneLine));
  ok(jp.every(x => x.inside && x.noOverlap), `★★(w=${w}) 呼び名が列からはみ出さず、値に食い込まない`, jp.filter(x => !(x.inside && x.noOverlap)));
  const fitsAll = await page.evaluate(() => [...document.querySelectorAll('.coord-row')].every(r =>
    r.querySelector('.coord-copy').getBoundingClientRect().right <= r.getBoundingClientRect().right + 1));
  ok(fitsAll, `(w=${w}) コピーまで画面に収まる`);
  /* ⚠ 値の各行は1行に収まり、コピーのボタンの下に潜らない（360px で MGRS が潜り、「読み」の「秒」が落ちた） */
  const vals = await page.evaluate(() => [...document.querySelectorAll('.coord-row')].map(row => {
    const b = row.querySelector('.coord-copy').getBoundingClientRect();
    const spans = [...row.querySelectorAll('.coord-v span:not(.coord-note)')];
    return { k: row.dataset.k,
      under: spans.some(x => { const range = document.createRange(); range.selectNodeContents(x);
        return [...range.getClientRects()].some(r => r.right > b.left + 1); }),
      wrapped: spans.some(x => { const range = document.createRange(); range.selectNodeContents(x);
        return range.getClientRects().length > 1; }) };
  }));
  ok(vals.every(x => !x.under), `★★★(w=${w}) 値がコピーのボタンの下に潜らない`, vals.filter(x => x.under));
  ok(vals.every(x => !x.wrapped), `★★(w=${w}) 値の各行が途中で折り返さない（「秒」だけ落ちない）`, vals.filter(x => x.wrapped));
}
// いちばん長い読み（南緯・西経・度3桁・分秒2桁）でも、360px で折れない
await page.setViewportSize({ width: 360, height: 800 });
const longest = await page.evaluate(() => {
  openCoordSheet(-79.999, -179.9999, '長い');
  const row = document.querySelector('.coord-row[data-k="度分秒（北緯・東経）"]');
  const b = row.querySelector('.coord-copy').getBoundingClientRect();
  return [...row.querySelectorAll('.coord-v span')].map(x => {
    const r = document.createRange(); r.selectNodeContents(x);
    const rects = [...r.getClientRects()];
    return { t: x.textContent, lines: rects.length, under: rects.some(q => q.right > b.left + 1) };
  });
});
ok(longest.every(x => x.lines === 1 && !x.under), '★★いちばん長い読みでも 360px で折れず、コピーの下に潜らない', longest);
await page.evaluate(() => closeCoordSheet());
await page.click('#map-results .map-hist-coord');
await page.waitForTimeout(150);
await page.setViewportSize({ width: 390, height: 800 });
ok(sheet.histText === '（座標）', '★★履歴では数字ではなく「（座標）」とだけ出す', sheet.histText);
ok(sheet.name === before, '★★★座標を押してもその地点へは移らない', { before, now: sheet.name });
ok(sheet.kbd !== 'map-search-input', 'キーボード（検索窓のフォーカス）を畳む', sheet);

/* ============ 3. コピー ============ */
await page.click('.coord-row[data-k="度分秒（DMS）"] .coord-copy');
await page.waitForTimeout(200);
const c1 = await page.evaluate(() => navigator.clipboard.readText());
ok(c1 === `36°57'10.8"N 139°17'14.3"E`, '★★★行のコピーでその表記がクリップボードに入る', c1);
await page.click('.coord-row[data-k="MGRS"] .coord-copy');
await page.waitForTimeout(200);
const cm = await page.evaluate(() => navigator.clipboard.readText());
ok(cm === '54S UF 47510 91028', '★★MGRS もコピーできる（画面は2行でもコピーは1行）', cm);
const label = await page.evaluate(() => document.querySelector('.coord-row[data-k="MGRS"] .coord-copy').textContent);
ok(label === 'コピーしました', 'コピーしたと分かる', label);
await page.click('#coord-copy-all');
await page.waitForTimeout(200);
const c2 = await page.evaluate(() => navigator.clipboard.readText());
ok(c2.startsWith('燧ヶ岳\n') && c2.includes('十進度（DD）: 36.95300, 139.28730') && c2.includes('度分秒（北緯・東経）: 北緯36度57分10.8秒')
  && c2.includes('UTM座標: 54S 347510 4091028') && c2.includes('MGRS: 54S UF 47510 91028'),
  '★★まとめてコピーで全部入る（地点名つき）', c2);

/* ============ 4. 閉じる ============ */
await page.click('#coord-sheet-close');
ok(await page.evaluate(() => document.getElementById('coord-sheet').hidden), '✕で閉じる');

ok(!errors.length, 'ページ内で例外が出ていない', errors);
await browser.close();
if (fails.length) {
  console.log(`FAILED ${fails.length}件:`);
  for (const x of fails) console.log('  ✗ ' + x);
  console.log('COORD SMOKE FAILED');
  process.exit(1);
}
console.log('COORD SMOKE PASSED');
