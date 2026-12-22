/* 山名（OSM）レイヤー（v4.198.0）。
 *
 * ⚠⚠ 名前は OpenStreetMap の誰でも書き換えられる値。escapeHtml に通していることを <b> を混ぜて確かめる。
 * ⚠⚠ OSM の標高は判定に入れない（押しても state.summitElev は null のまま・ADR-0006）。
 * ほか：z10 未満は置かない・升目で高い方を残す・押すとその山を地点に選び、札（標高・山域）が寄り終わり後も残る・
 *   百名山の▲と重ねない・出典は OSM の下地・施設と1つにまとめる・ele の読み取り（buildPeaks の純関数）
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const AREAS = fs.readFileSync(path.join(ROOT, 'areas.json'), 'utf8');
const ENGINE = fs.readFileSync(path.join(ROOT, 'snowRanking.js'), 'utf8');
const UPLOT_JS = fs.readFileSync(path.join(ROOT, 'tests/node_modules/uplot/dist/uPlot.iife.min.js'), 'utf8');
const UPLOT_CSS = fs.readFileSync(path.join(ROOT, 'tests/node_modules/uplot/dist/uPlot.min.css'), 'utf8');
const LEAFLET_JS = fs.readFileSync(path.join(ROOT, 'tests/node_modules/leaflet/dist/leaflet.js'), 'utf8');
const LEAFLET_CSS = fs.readFileSync(path.join(ROOT, 'tests/node_modules/leaflet/dist/leaflet.css'), 'utf8');

const PEAKS = JSON.stringify({ source: 'test', license: 'ODbL 1.0', attribution: '© OpenStreetMap contributors', generated: '2026-12-21',
  items: [
    [36.5700, 137.6500, 2500, '高い峰<b id="peak-inj">注入</b>'],
    [36.5703, 137.6503, 2400, '近すぎる低い峰'],
    [36.6200, 137.7000, null, '標高不明の峰'],
    [35.3606, 138.7274, 3776, '富士山（OSM）'],
    [35.3800, 138.7000, 2000, '重ならない峰'],   // 富士山（areas.json 35.3606,138.7274）から約3km。陽性の対照
  ],
});
let peakFetches = 0;
const POI = JSON.stringify({
  source: 'test', license: 'ODbL 1.0', attribution: '© OpenStreetMap contributors', generated: '2026-10-10',
  types: [{ id: 0, key: 'trailhead', name: '登山口' }, { id: 1, key: 'parking', name: '駐車場' }, { id: 2, key: 'hut', name: '山小屋' }],
  items: [
    [36.570, 137.650, 2, 'テスト小屋<b id="poi-inj">注入</b>'],
    [36.571, 137.651, 0, '作り物の登山口'],
    [36.572, 137.652, 1, '作り物の駐車場'],
    [36.5701, 137.6501, 2, '近すぎる小屋'],
  ],
});
let poiFetches = 0;
let poiFailFirst = false;   // 1回目は失敗させ、次の描き直しで取り直すことを確かめる
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };

/* ---- 気象データの作り物（地図を開くまでの道を通すだけ） ---- */
const pad = n => String(n).padStart(2, '0');
const LEVELS = [925, 900, 850, 800, 700, 600];
function fakeWeather() {
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 3);
  const time = Array.from({ length: 288 }, (_, i) => {
    const d = new Date(start.getTime() + i * 3600e3);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`;
  });
  const f = v => time.map(() => v);
  const h = { time, temperature_2m: f(5), apparent_temperature: f(2), precipitation: f(0),
    snowfall: f(0), surface_pressure: f(1013), windspeed_10m: f(4), winddirection_10m: f(270),
    windgusts_10m: f(6), weathercode: f(1), cloudcover: f(20),
    cloud_cover_low: f(10), cloud_cover_mid: f(10), cloud_cover_high: f(10) };
  for (const p of LEVELS) { h[`wind_speed_${p}hPa`] = f(6); h[`wind_direction_${p}hPa`] = f(300); }
  const daily = { time: [], sunrise: [], sunset: [] };
  for (let d = 0; d < 13; d++) {
    const b = new Date(start.getTime() + d * 864e5);
    const ds = `${b.getFullYear()}-${pad(b.getMonth() + 1)}-${pad(b.getDate())}`;
    daily.time.push(ds); daily.sunrise.push(`${ds}T05:00`); daily.sunset.push(`${ds}T18:00`);
  }
  return { hourly: h, daily, elevation: 800 };
}
// 1x1 の透明PNG（地図タイルの代わり）
const TILE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64');

const browser = await chromium.launch({
  executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
const page = await browser.newPage({
  viewport: { width: 390, height: 800 },
  permissions: ['geolocation'],
  geolocation: { latitude: 36.57, longitude: 137.65, accuracy: 25 },
});
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('dialog', d => d.dismiss().catch(() => {}));
await page.route('**/*', route => {
  const url = route.request().url();
  if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
  if (url.endsWith('/snowRanking.js')) return route.fulfill({ contentType: 'application/javascript', body: ENGINE });
  if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
  if (url.includes('uPlot.min.css')) return route.fulfill({ contentType: 'text/css', body: UPLOT_CSS });
  if (url.includes('leaflet') && url.includes('.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
  if (url.includes('leaflet') && url.includes('.css')) return route.fulfill({ contentType: 'text/css', body: LEAFLET_CSS });
  if (url.endsWith('/data/peaks.json')) { peakFetches++; return route.fulfill({ contentType: 'application/json', body: PEAKS }); }
  if (url.endsWith('/data/poi.json')) {
    poiFetches++;
    if (poiFailFirst) { poiFailFirst = false; return route.fulfill({ status: 503, body: '' }); }
    return route.fulfill({ contentType: 'application/json', body: POI });
  }
  if (url.endsWith('areas.json')) return route.fulfill({ contentType: 'application/json', body: AREAS });
  if (url.includes('api.open-meteo.com')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify(fakeWeather()) });
  if (/\.(png|jpg)/.test(url)) return route.fulfill({ contentType: 'image/png', body: TILE });
  return route.abort();
});
await page.addInitScript(() => localStorage.setItem('sotoki_last',
  JSON.stringify({ lat: 36.57, lon: 137.65, name: 'テスト地点' })));
await page.goto('https://sotoki.test/');
await page.waitForTimeout(1200);
await page.evaluate(() => openMap());
await page.waitForTimeout(1200);



// buildPeaks の純関数（通信しない）
const bp = await import(path.join(ROOT, 'scripts/buildPeaks.mjs'));
{
  const cases = { '1885': 1885, '1885 m': 1885, '1885.6m': 1886, '  42 ': 42, '6200 ft': null, '1,885': null, '1885;1890': null,
    '~1900': null, '0': null, '9500': null, '': null };
  const bad = Object.entries(cases).filter(([k, v]) => bp.parseEle(k) !== v).map(([k, v]) => [k, bp.parseEle(k), v]);
  ok(bad.length === 0 && bp.parseEle(undefined) === null, '★★ele は数字と m だけを受ける（ft・カンマ・複数値は null）', bad);
  const q = bp.buildPeakQuery('JP-20');
  ok(/area\["ISO3166-2"="JP-20"\]\[admin_level=4\]->\.a/.test(q) && /\["name"\]\(area\.a\)/.test(q) && /\["name:ja"\]\(area\.a\)/.test(q) && /\.a out ids;/.test(q),
    '★問い合わせは県の area で絞り、name と name:ja の両方を拾い、area も出す', q);
  ok(!/\(\d+(\.\d+)?,\d/.test(q), '★問い合わせに bbox を付けない（area と bbox の組み合わせが遅く、2時間で打ち切られた）', q);
  ok(bp.PREFS.length === 47 && bp.PREFS[0] === 'JP-01' && bp.PREFS[46] === 'JP-47' && new Set(bp.PREFS).size === 47, '★★47都道府県を全部回る（離島が入るかは生成の結果で確かめる）', bp.PREFS);
  ok(bp.hasArea({ elements: [{ type: 'area', id: 1 }, { type: 'node', id: 2 }] }) && !bp.hasArea({ elements: [{ type: 'node', id: 2 }] }) && !bp.hasArea(null),
    '★★area が見つからない県を「0件」の成功と取り違えない', null);
  // 離島の多い2県は矩形で引く（area が 502 を返し続けた）。外国を入れず、端の島を落とさない
  const inBox = (b, lat, lon) => lat >= b[0] && lat <= b[2] && lon >= b[1] && lon <= b[3];
  const k = bp.BBOX_PREFS['JP-46'], o = bp.BBOX_PREFS['JP-47'];
  const ends = { 与那国島: [24.45, 122.99], 波照間島: [24.06, 123.78], 南大東島: [25.85, 131.24], 北大東島: [25.95, 131.30], 沖大東島: [24.47, 131.23], 久米島: [26.34, 126.77] };
  ok(Object.values(ends).every(([la, lo]) => inBox(o, la, lo)), '★★沖縄の矩形は端の島（与那国・波照間・大東諸島）を含む', ends);
  const kEnds = { 与論島: [27.04, 128.42], 獅子島: [32.28, 130.22], 下甑島: [31.66, 129.72], 種子島: [30.73, 131.06], 宮之浦岳: [30.336, 130.504] };
  ok(Object.values(kEnds).every(([la, lo]) => inBox(k, la, lo)), '★★鹿児島の矩形は端の島と宮之浦岳を含む', kEnds);
  const foreign = { 台湾の東端: [24.0, 121.95], 台北: [25.03, 121.56], 済州島: [33.36, 126.53] };
  ok(Object.values(foreign).every(([la, lo]) => !inBox(o, la, lo) && !inBox(k, la, lo)), '★★矩形に外国（台湾・済州島）を入れない', foreign);
  ok(/\(24,122\.9,27\.95,131\.4\)/.test(bp.queryFor('JP-47')) && !/area/.test(bp.queryFor('JP-47')) && /area\.a/.test(bp.queryFor('JP-20')),
    '★矩形の県だけ area を使わず、他は県の area', bp.queryFor('JP-47'));
  const seen = new Set();
  const got = bp.extractPeaks({ elements: [
    { type: 'node', id: 1, lat: 36.1, lon: 138.1, tags: { name: 'A', 'name:ja': 'あ', ele: '2000' } },
    { type: 'node', id: 1, lat: 36.1, lon: 138.1, tags: { name: 'A' } },
    { type: 'node', id: 2, lat: 36.2, lon: 138.2, tags: { 'name:ja': 'い' } },
    { type: 'node', id: 3, lat: 36.3, lon: 138.3, tags: {} },
  ] }, seen);
  ok(JSON.stringify(got) === JSON.stringify([[36.1, 138.1, 2000, 'あ'], [36.2, 138.2, null, 'い']]), '★name:ja を優先・重複と名前なしを除く', got);
}

const marks = () => page.evaluate(() => [...document.querySelectorAll('.osm-peak')].map(b => b.textContent));

/* 1. 一覧に出る・ON にできる・z9 では置かない */
{
  const r = await page.evaluate(() => { const listed = usableOverlays().some(o => o.id === 'peaks'); toggleOverlay('peaks'); return { listed, on: isOverlayOn('peaks') }; });
  ok(r.listed && r.on, '★一覧に出て ON にできる', r);
  await page.evaluate(() => leafletMap.setView([36.570, 137.650], 9, { animate: false }));
  await page.waitForTimeout(700);
  const z9 = await page.evaluate(() => ({ n: document.querySelectorAll('.osm-peak').length, note: layerStatus.peaks }));
  ok(z9.n === 0 && /拡大/.test(z9.note || ''), '★★z10 未満は置かず「拡大すると出ます」', z9);
}

/* 2. z12：升目で高い方を残す・名前と標高・HTML を要素にしない */
{
  await page.evaluate(() => leafletMap.setView([36.595, 137.675], 12, { animate: false }));
  await page.waitForTimeout(700);
  const m = await marks();
  ok(m.some(t => /高い峰/.test(t) && /2500m/.test(t)) && !m.some(t => /近すぎる低い峰/.test(t)), '★★升目では高い方を残し、名前と標高を出す', m);
  ok(m.some(t => /標高不明の峰/.test(t) && !/\dm/.test(t)), '★標高が無ければ名前だけ', m);
  ok(await page.evaluate(() => !document.getElementById('peak-inj')), '★★名前の HTML を要素にしない（escapeHtml）');
}

/* 3. 押すと地点に選び、札（標高・山域）が寄り終わり後も残る。標高は判定に入れない */
{
  const r = await page.evaluate(async () => {
    const before = state.summitElev;
    // 押す前に山域を読んでおかないと「山域外」になる場面もあるので、未読でも後から入れ直す動きを見る
    pickOsmPeak(36.5700, 137.6500, 2500, '高い峰');
    await new Promise(res => setTimeout(res, 1600));   // flyTo（0.8秒）と描き直しのあと
    const pop = document.querySelector('.osm-peak-popup');
    return { lat: state.lat, lon: state.lon, name: state.locationName, summit: state.summitElev, before,
      open: !!(osmPeakPopup && osmPeakPopup.isOpen()), text: pop ? pop.textContent : '' };
  });
  ok(r.lat === 36.57 && r.lon === 137.65 && r.name === '高い峰', '★★押すとその山を地点に選ぶ', r);
  ok(r.summit === null, '★★OSM の標高は判定に入れない（summitElev は null）', r);
  ok(r.open && /標高 2500m/.test(r.text) && /山域：/.test(r.text), '★★札は寄り終わりの描き直しのあとも開いている（標高・山域）', r);
  const area = await page.evaluate(async () => { await loadAreas(); const a = osmPeakAreaOf(36.2, 137.65); const none = osmPeakAreaOf(24.0, 150.0); return { a: a && a.name, none }; });
  ok(area.a && area.none === null, '★山域の円に入れば山域名・どこにも入らなければ null（山域外）', area);
  const outText = await page.evaluate(() => osmPeakCard('x', null, null));
  ok(/標高 不明/.test(outText) && /山域外/.test(outText), '★標高不明・山域外の札', outText);
  await page.evaluate(() => closeMap());
  ok(await page.evaluate(() => !osmPeakPopup.isOpen()), '★地図を閉じたら札も閉じる');
  await page.evaluate(() => openMap());
  await page.waitForTimeout(500);
}

/* 4. 百名山の▲と重ねない（山域・百名山が点いているとき） */
{
  await page.evaluate(async () => { await loadAreas(); if (!isOverlayOn('areas')) toggleOverlay('areas'); leafletMap.setView([35.3606, 138.7274], 12, { animate: false }); });
  await page.waitForTimeout(800);
  const m = await marks();
  ok(!m.some(t => /富士山（OSM）/.test(t)) && m.some(t => /重ならない峰/.test(t)), '★百名山の▲と同じ所（100m 以内）の OSM の▲は出さない（離れた▲は出る）', m);
  const fuji = JSON.parse(AREAS).areas.flatMap(a => a.peaks).find(p => p.name === '富士山');
  ok(fuji && Math.abs(fuji.lat - 35.3606) < 0.0005 && Math.abs(fuji.lon - 138.7274) < 0.0005 && fuji.hyakumeizan, '★テストの富士山は areas.json の百名山と同じ座標', fuji);
}

/* 5. 出典は OSM の下地・施設・山名を1つにまとめ、取り出した日を添える */
{
  const r = await page.evaluate(async () => {
    if (!isOverlayOn('poi')) toggleOverlay('poi');
    await loadPoi(); setMapBase('osm'); updateMapAttribution();
    return document.getElementById('map-attribution').textContent;
  });
  ok((r.match(/OpenStreetMap contributors/g) || []).length === 1, '★★OSM の下地＋施設＋山名でも出典は1つ', r);
  ok(/施設は 2026-10-10 時点/.test(r) && /山名は 2026-12-21 時点/.test(r), '★出典に施設と山名の取り出した日', r);
  const only = await page.evaluate(() => { toggleOverlay('peaks'); updateMapAttribution(); return document.getElementById('map-attribution').textContent; });
  ok(/OpenStreetMap contributors（ODbL・施設は 2026-10-10 時点）/.test(only), '★施設だけのときは今までと同じ文字列', only);
  await page.evaluate(() => setMapBase('pale'));
}

ok(peakFetches === 1, '★data/peaks.json は1回だけ取る（描き直しのたびに取らない）', peakFetches);
ok(errors.length === 0, '★ページ内で例外が出ていない', errors);
await browser.close();
if (fails.length) {
  console.log(`❌ ${fails.length}件`);
  for (const f of fails) console.log('  - ' + f);
  process.exit(1);
}
console.log('✅ smoke_peaks PASS');
