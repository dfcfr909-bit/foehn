// 3D の見た目と自車の表示の試作。本体は変えない。自車の位置は模擬（駅・観光地の近くを決まった道筋で動かす）
import * as lib from '../../vendor/maplibre/maplibre-gl.mjs';
import { vectorStyle, stdStyle, poiImage, peakImage, POI, PEAK_LAYER, LABEL_LAYERS } from './style.mjs';

const $ = id => document.getElementById(id);
const q = new URLSearchParams(location.search);
// 公開の駅・観光地の近くだけ（自宅・勤務先の座標は書かない）。brg＝見る向き
const PLACES = {
  town: { lat: 36.9698, lon: 140.0605, brg: 318, zoom: 15 },   // 黒磯駅の近く（那須連山を向く）
  nasu: { lat: 37.0700, lon: 140.0150, brg: 312, zoom: 14 },   // 那須高原
  tani: { lat: 36.7850, lon: 138.9680, brg: 330, zoom: 13.4 }, // 湯檜曽川沿い（谷川岳を向く）
};
const S = { car: q.get('car') || 'a', pitch: +(q.get('pitch') || 75), base: q.get('base') || 'new', place: q.get('place') || 'town', r: +(q.get('r') || 80), run: false, known: true };
const net = { map: [0, 0], dem: [0, 0] };          // [枚数, バイト]
let demFail = 0, mapFail = 0;
const msg = () => { $('msg').textContent = [mapFail && `地図を ${mapFail} 枚取れませんでした`, demFail && `標高を ${demFail} 枚取れませんでした（平らに出ています）`].filter(Boolean).join('／'); };

/* ---- タイル（本体と同じく、すべてメインの fetch を通す） ---- */
async function get(url, kind, signal) {
  const r = await fetch(url, { signal });
  if (r.status === 404 || r.status === 403) return null;
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const b = await r.arrayBuffer(); net[kind][0]++; net[kind][1] += b.byteLength;
  return b;
}
const fail = (e, kind) => { if (e.name !== 'AbortError') { if (kind === 'dem') demFail++; else mapFail++; msg(); } throw e; };
const ofmCache = new Map();                          // 'z/x/y' → Promise<ArrayBuffer>（地面用と文字用の2つの源で共有・上限48）
function ofmTile(key) {
  if (!ofmCache.has(key)) {
    const t = get('https://tiles.openfreemap.org/planet/latest/' + key + '.pbf', 'map').then(b => { if (!b) throw new Error('404'); return b; });
    ofmCache.set(key, t); t.catch(() => ofmCache.delete(key));
    if (ofmCache.size > 48) ofmCache.delete(ofmCache.keys().next().value);
  }
  return ofmCache.get(key);
}
// 写しを渡す（中身は worker へ移され、元が空になるため）
lib.addProtocol('ofm', async p => { try { return { data: (await ofmTile(p.url.slice(6))).slice(0) }; } catch (e) { return fail(e, 'map'); } });
lib.addProtocol('gsistd', async (p, a) => {
  try { const b = await get('https://cyberjapandata.gsi.go.jp/xyz/std/' + p.url.slice(9) + '.png', 'map', a.signal); if (!b) throw new Error('404'); return { data: b }; }
  catch (e) { return fail(e, 'map'); }
});
/* 標高：DEM10B（z14 まで）だけの簡略版。本体は z13〜15 で DEM5A を使い、湖の欠けも埋める */
const demCache = new Map();
function demTile(key) {
  if (!demCache.has(key)) {
    const p = (async () => {
      const b = await get(`https://cyberjapandata.gsi.go.jp/xyz/dem_png/${key}.png`, 'dem');
      const n = 256, out = new Uint8ClampedArray(n * n * 4); let d = null;
      if (b) {
        const bmp = await createImageBitmap(new Blob([b]), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
        const c = document.createElement('canvas'); c.width = c.height = n;
        const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0); d = g.getImageData(0, 0, n, n).data;
      }
      let lo = Infinity; const h = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) {
        const x = d ? d[i * 4] * 65536 + d[i * 4 + 1] * 256 + d[i * 4 + 2] : 8388608;
        h[i] = x === 8388608 ? NaN : (x < 8388608 ? x : x - 16777216) * 0.01; if (h[i] < lo) lo = h[i];
      }
      if (lo === Infinity) lo = 0;
      for (let i = 0; i < n * n; i++) { const v = (h[i] === h[i] ? h[i] : lo) + 32768, f = Math.floor(v); out[i * 4] = f >> 8; out[i * 4 + 1] = f & 255; out[i * 4 + 2] = (v - f) * 256; out[i * 4 + 3] = 255; }
      return new ImageData(out, n, n);
    })();
    demCache.set(key, p); p.catch(() => demCache.delete(key));
    if (demCache.size > 64) demCache.delete(demCache.keys().next().value);
  }
  return demCache.get(key);
}
lib.addProtocol('gsidem', async p => { try { return { data: await createImageBitmap(await demTile(p.url.slice(9))) }; } catch (e) { return fail(e, 'dem'); } });

/* ---- 地図 ---- */
const t0 = performance.now(); let tIdle = null;
const pos = { ...PLACES[S.place] };
const pad = () => ({ top: Math.round($('map').clientHeight * 0.4), bottom: 0, left: 0, right: 0 });   // 本体の追従と同じ（現在地を下寄りに）
const map = new lib.Map({ container: 'map', style: S.base === 'new' ? vectorStyle(q.get('split') !== '0') : stdStyle(), center: [pos.lon, pos.lat], zoom: pos.zoom, pitch: S.pitch, bearing: pos.brg, maxPitch: 80, attributionControl: false });
map.addControl(new lib.NavigationControl({ visualizePitch: true }), 'top-right');
map.once('idle', () => { tIdle = performance.now() - t0; meter(); });
let peaks = null;
async function addPeaks() {
  if (!peaks) peaks = fetch('../../data/peaks.json').then(r => r.json()).then(d => ({ type: 'FeatureCollection', features: d.items.map(p => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [p[1], p[0]] },
    properties: { name: p[3], ele: p[2] ? p[2] + 'm' : '', rank: p[2] ? -p[2] : 1 } })) }));
  const d = await peaks;
  if (map.getSource('peaks') || !map.getSource('dem')) return;
  if (!map.hasImage('peak-tri')) map.addImage('peak-tri', peakImage(), { pixelRatio: 2 });
  map.addSource('peaks', { type: 'geojson', data: d, maxzoom: 12, generateId: true }); map.addLayer(PEAK_LAYER); fade(true);
}
map.on('style.load', () => {
  if (S.base === 'new') for (const k of Object.keys(POI)) if (!map.hasImage('poi-' + k)) map.addImage('poi-' + k, poiImage(k), { pixelRatio: 2 });
  addPeaks();
});

/* ---- 案A：自車のまわりの記号と文字を薄くする ----
   地図は1枚の canvas なので CSS のマスクは使えない。2つの方式を持つ（?fade=dist で古い方）
   ・state（採用案）：自車の近くに出ている記号だけを引き、画面の距離で濃さを決めて feature-state に入れる。GPU の値だけ書き換わる
   ・dist：distance 式。値を変えるたびにタイルの部品を作り直すので重い（README の計測） */
const FADE = q.get('fade') || 'state', FADE_MS = FADE === 'state' ? 150 : 1000;
let fadeAt = -Infinity, fadeKey = '', fadeTimer = null, fadeMs = [];
const faded = new Map();                             // 'source|層|id' → { ref, o }
const fadeOn = () => S.car === 'a' || S.car === 'b';
// 半径 r の 40% までは消し、外へ向けて元の濃さへ戻す
const curve = t => (t <= 0.4 ? 0 : t >= 1 ? 1 : (x => x * x * (3 - 2 * x))((t - 0.4) / 0.6));
function fadeState() {
  const next = new Map();
  if (fadeOn()) {
    const c = map.project([pos.lon, pos.lat]), r = S.r;
    const layers = LABEL_LAYERS.filter(id => map.getLayer(id));
    for (const f of layers.length ? map.queryRenderedFeatures([[c.x - r, c.y - r - 16], [c.x + r, c.y + r]], { layers }) : []) {
      if (f.id === undefined || f.geometry.type !== 'Point') continue;
      const p = map.project(f.geometry.coordinates), dy = p.y + (f.layer.id === 'poi' ? 8 : 0) - c.y;
      const o = Math.round(curve(Math.hypot(p.x - c.x, dy) / r) * 20) / 20, key = [f.source, f.sourceLayer, f.id].join('|');
      if (o < 1 && !(next.has(key) && next.get(key).o <= o)) next.set(key, { ref: { source: f.source, sourceLayer: f.sourceLayer, id: f.id }, o });
    }
  }
  for (const [k, v] of faded) if (!next.has(k) && map.getSource(v.ref.source)) map.removeFeatureState(v.ref, 'o');
  for (const [k, v] of next) if (!faded.has(k) || faded.get(k).o !== v.o) map.setFeatureState(v.ref, { o: v.o });
  faded.clear(); for (const [k, v] of next) faded.set(k, v);
}
function fadeDist(force) {
  const on = fadeOn(), m = S.r * 78271.517 * Math.cos(pos.lat * Math.PI / 180) / 2 ** map.getZoom();
  const key = on ? [Math.round(map.getBearing() / 5), Math.round(map.getPitch() / 5), pos.lat.toFixed(5), pos.lon.toFixed(5), m.toFixed(0)].join() : 'off';
  if (key === fadeKey && !force) return;
  fadeKey = key;
  // 傾けると奥行きが縮むので、見ている向きの線分からの距離にして画面で丸く見せる
  const L = m * Math.min(3, 1 / Math.cos(map.getPitch() * Math.PI / 180) - 1), b = map.getBearing() * Math.PI / 180;
  const at = d => [pos.lon + d * Math.sin(b) / (111320 * Math.cos(pos.lat * Math.PI / 180)), pos.lat + d * Math.cos(b) / 111320];
  const v = on ? ['interpolate', ['linear'], ['distance', { type: 'LineString', coordinates: [at(-L * 0.5), at(L)] }], m * 0.4, 0, m * 0.7, 0.35, m, 1] : 1;
  for (const id of LABEL_LAYERS) if (map.getLayer(id)) { map.setPaintProperty(id, 'text-opacity', v); if (id === 'poi' || id === 'peaks') map.setPaintProperty(id, 'icon-opacity', v); }
}
function fade(force) {
  const now = performance.now();
  if (!force && now - fadeAt < FADE_MS) { if (!fadeTimer) fadeTimer = setTimeout(() => { fadeTimer = null; fade(false); }, FADE_MS - (now - fadeAt)); return; }
  fadeAt = now;
  const t = performance.now(); (FADE === 'state' ? fadeState : fadeDist)(force); fadeMs.push(performance.now() - t);
}
map.on(FADE === 'state' ? 'move' : 'moveend', () => fade(false));
map.on('idle', () => { if (FADE === 'state') fade(false); });   // 後から出てきた記号

/* ---- 自車 ---- */
/* 印（Marker）は1つだけにして、影と光も同じ要素に入れる。印は回さず、中の矢印だけを「向き − 地図の回転」で回す（影と光は回さない） */
let me = null, svg = null, meKey = '';
function turnMe() { if (svg) svg.style.transform = S.known ? `rotate(${pos.brg - map.getBearing()}deg)` : ''; }
function drawMe() {
  const key = S.car + S.known + S.r;
  if (key !== meKey) {
    meKey = key; if (me) me.remove(); me = svg = null;
    if (S.car !== 'none') {
      const el = document.createElement('div'); el.className = 'me' + (S.car === 'b' ? ' float' : ''); el.style.setProperty('--g', Math.round(S.r * 1.7) + 'px');
      el.innerHTML = (S.car === 'b' ? '<i class="glow"></i><i class="shadow"></i>' : '') +
        '<svg viewBox="0 0 64 64"><circle class="disc" cx="32" cy="32" r="31"/>' + (S.known ? '<path class="arrow" d="M32 9 L49 50 L32 41 L15 50 Z"/>' : '<circle class="arrow" cx="32" cy="32" r="13"/>') + '</svg>';
      svg = el.querySelector('svg');
      me = new lib.Marker({ element: el, opacityWhenCovered: '1', offset: S.car === 'b' ? [0, -8] : [0, 0] }).setLngLat([pos.lon, pos.lat]).addTo(map);   // 案B は少し浮かせる
    }
  }
  if (me) me.setLngLat([pos.lon, pos.lat]);
  turnMe();
}
map.on('rotate', turnMe);
function camera(ms) { map.easeTo({ center: [pos.lon, pos.lat], bearing: pos.brg, pitch: S.pitch, padding: pad(), duration: ms }); }

/* ---- 模擬の走行：1秒ごとに 12m、ゆるく曲がる ---- */
let timer = null, step = 0;
function tick() {
  step++; pos.brg = PLACES[S.place].brg + Math.sin(step / 8) * 25;
  const a = pos.brg * Math.PI / 180; pos.lat += 12 * Math.cos(a) / 111320; pos.lon += 12 * Math.sin(a) / (111320 * Math.cos(pos.lat * Math.PI / 180));
  drawMe(); fade(false); camera(500);
}
function setRun(on) { S.run = on; clearInterval(timer); timer = on ? setInterval(tick, 1000) : null; paint(); }
function goPlace(p) { S.place = p; Object.assign(pos, PLACES[p]); step = 0; map.jumpTo({ center: [pos.lon, pos.lat], zoom: pos.zoom, bearing: pos.brg, pitch: S.pitch, padding: pad() }); drawMe(); fade(true); }

/* ---- 計測：走らせて 10 秒・自車の表示なし／あり ---- */
async function frames(ms) {
  const d = []; let last = performance.now(); const end = last + ms;
  await new Promise(r => { const f = t => { d.push(t - last); last = t; t < end ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); });
  d.shift(); d.sort((a, b) => a - b);
  return { fps: 1000 * d.length / d.reduce((x, y) => x + y, 0), p95: d[Math.floor(d.length * 0.95)], max: d[d.length - 1] };
}
/* 毎回同じ場所・同じ道筋から始め、A→今→今→A の順で2回ずつ測って平均する（後に測った方が、新しいタイルや熱で遅く出るのを打ち消す） */
async function bench(ms = 4000) {
  const keep = S.car, alt = keep === 'b' ? 'b' : 'a', got = { now: [], [alt]: [] };
  setRun(false);
  goPlace(S.place); for (let i = 0; i < 8; i++) { tick(); await new Promise(r => setTimeout(r, 300)); }   // 道筋のタイルを先に読む
  for (const c of [alt, 'now', 'now', alt]) {
    S.car = c; goPlace(S.place); drawMe(); fade(true); paint(); await new Promise(r => { map.once('idle', r); setTimeout(r, 4000); });
    fadeMs = []; setRun(true); const f = await frames(ms); setRun(false); f.fade = fadeMs.reduce((x, y) => x + y, 0); got[c].push(f);
  }
  const avg = (a, k) => a.reduce((x, y) => x + y[k], 0) / a.length;
  bench.last = Object.fromEntries(Object.entries(got).map(([c, a]) => [c, { fps: avg(a, 'fps'), p95: avg(a, 'p95'), max: avg(a, 'max'), fade: avg(a, 'fade'), raw: a.map(x => +x.fps.toFixed(1)) }]));
  S.car = keep; goPlace(S.place); drawMe(); fade(true); paint(); meter(); return bench.last;
}
const kb = n => (n[1] / 1024).toFixed(0) + 'KB・' + n[0] + '枚';
function meter() {
  const L = [`表示まで ${tIdle ? (tIdle / 1000).toFixed(1) + '秒' : '…'}`, `地図 ${kb(net.map)}`, `標高 ${kb(net.dem)}`];
  if (bench.last) for (const [k, v] of Object.entries(bench.last)) L.push(`${{ now: '今の表示', a: '案A', b: '案B' }[k]} ${v.fps.toFixed(0)}fps 遅い5% ${v.p95.toFixed(0)}ms 最大 ${v.max.toFixed(0)}ms`);
  $('meter').textContent = L.join('\n');
}
map.on('idle', meter);

/* ---- 操作 ---- */
function paint() {
  document.querySelectorAll('.row[data-k]').forEach(r => r.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === String(S[r.dataset.k]))));
  $('r').value = S.r; $('rv').textContent = S.r + 'px'; $('run').textContent = S.run ? '止める' : '走らせる'; $('run').classList.toggle('on', S.run); $('dir').classList.toggle('on', !S.known);
  $('credit').innerHTML = '地理院タイル（標高タイル' + (S.base === 'std' ? '・標準地図' : '') + '）' + (S.base === 'new' ? '・<a href="https://openfreemap.org/">OpenFreeMap</a> <a href="https://www.openmaptiles.org/">© OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' : '') + '・山名 © OpenStreetMap contributors（ODbL）・記号 Maki（CC0）';
  $('mini').textContent = $('credit').textContent;
}
document.querySelectorAll('.row[data-k] button').forEach(b => b.onclick = () => {
  const k = b.parentElement.dataset.k, v = b.dataset.v;
  if (k === 'base') { q.set('base', v); for (const x of ['car', 'pitch', 'place', 'r']) q.set(x, S[x]); location.search = q; return; }   // 通信量と時間を別々に測るため開き直す
  if (k === 'pitch') { S.pitch = +v; camera(400); } else if (k === 'place') goPlace(v); else { S.car = v; drawMe(); fade(true); }
  paint();
});
$('r').oninput = e => { S.r = +e.target.value; drawMe(); fade(true); paint(); };
$('fold').onclick = () => { const f = document.body.classList.toggle('full'); $('fold').textContent = f ? '操作を出す' : '操作を隠す'; map.resize(); camera(0); };
$('run').onclick = () => setRun(!S.run);
$('dir').onclick = () => { S.known = !S.known; drawMe(); paint(); };
$('bench').onclick = () => bench();
map.jumpTo({ padding: pad() }); drawMe(); paint();
map.on('error', e => { if (e.error && e.error.name !== 'AbortError') console.warn(e.error.message); });
window.proto = { map, S, net, bench, goPlace, fadeMs: () => fadeMs, tIdle: () => tIdle, camera };   // 検査から触る口
