/* 3D のベクトル地図の見た目（試作）。OpenFreeMap（OpenMapTiles の形）のタイルを描くスタイル。
   本体（sotoki_v4.html）の map3dOsmLayers を土台に、色・空・記号・間引きを作り直した。glyphs・sprite は使わない */
import { ICON_PATHS } from './icons.mjs';

export const COLORS = {
  ground: '#f3efe6', town: '#eeeae0', farm: '#eef0df', green: '#dbe8cb', wood: '#bcd3a6', rock: '#e6dfd2', water: '#b4d6ea', river: '#9cc7e2',
  building: '#e0d5c6', buildingEdge: '#cfc2b0', rail: '#8d9196', railIn: '#ffffff',
  sky: '#f4f7f9', horizon: '#f4f7f9', fog: '#eef2f3', shade: '#5a6b4c',
  shop: '#4a4f55', transit: '#2f4a7d', red: '#c0483e', park: '#3f8a4c',
};
// 種類 → [絵柄, 色の組]。ここに無い種類は出さない（⚠ 医療施設・薬局は入れない → ADR-0022）
const P = (icon, tone) => ({ icon, tone });
export const POI = {
  restaurant: P('restaurant', 'shop'), cafe: P('cafe', 'shop'), fast_food: P('fast-food', 'shop'), bar: P('bar', 'shop'), beer: P('bar', 'shop'),
  shop: P('shop', 'shop'), convenience: P('convenience', 'shop'), grocery: P('grocery', 'shop'), clothing_store: P('clothing-store', 'shop'), bakery: P('bakery', 'shop'),
  bank: P('bank-JP', 'shop'), lodging: P('lodging', 'shop'), museum: P('museum', 'shop'), castle: P('castle-JP', 'shop'), attraction: P('attraction', 'shop'),
  school: P('school-JP', 'shop'), town_hall: P('town-hall', 'shop'), post: P('post-JP', 'shop'), police: P('police-JP', 'shop'), fire_station: P('fire-station-JP', 'shop'),
  library: P('library', 'shop'), shelter: P('shelter', 'shop'), information: P('information', 'shop'), toilets: P('toilet', 'shop'), drinking_water: P('drinking-water', 'shop'),
  railway: P('rail', 'transit'), bus: P('bus', 'transit'), parking: P('parking', 'transit'), fuel: P('fuel', 'transit'), harbor: P('ferry-JP', 'transit'), aerialway: P('aerialway', 'transit'),
  hot_spring: P('hot-spring', 'red'), public_bath: P('hot-spring', 'red'), shinto: P('religious-shinto', 'red'), buddhist: P('religious-buddhist', 'red'),
  park: P('park', 'park'), garden: P('garden', 'park'), campsite: P('campsite', 'park'), golf: P('golf', 'park'), winter_sports: P('skiing', 'park'), picnic_site: P('picnic-site', 'park'), viewpoint: P('viewpoint', 'park'),
};
const SUBCLASS_FIRST = ['convenience', 'hot_spring', 'public_bath', 'viewpoint', 'bakery'];
const MEDICAL = ['病院', '医院', 'クリニック', '診療所', '歯科', '医科', '医療', '療養所', '整骨', '接骨', '薬局', '内科', '外科', '眼科', '小児科', '皮膚科', '耳鼻', '産婦人科', '精神科', '保健', '救急', '心療', '透析', '調剤', 'メディカル', 'ホスピタル', 'hospital', 'clinic', 'medical', 'dental', 'pharmacy'];

/* 角丸の四角に白い絵柄。44px（表示 22px） */
export function poiImage(id) {
  const d = POI[id]; if (!d) return null;
  const n = 48, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d'), a = 3, b = n - 3, q = 11;
  g.beginPath(); g.moveTo(a + q, a); g.arcTo(b, a, b, b, q); g.arcTo(b, b, a, b, q); g.arcTo(a, b, a, a, q); g.arcTo(a, a, b, a, q); g.closePath();
  g.fillStyle = COLORS[d.tone]; g.fill(); g.lineWidth = 2.5; g.strokeStyle = 'rgba(255,255,255,0.95)'; g.stroke();
  g.translate(n / 2 - 14.25, n / 2 - 14.25); g.scale(1.9, 1.9); g.fillStyle = '#fff';
  for (const p of ICON_PATHS[d.icon]) g.fill(new Path2D(p));
  return g.getImageData(0, 0, n, n);
}
export function peakImage() {
  const w = 36, h = 32, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.beginPath(); g.moveTo(w / 2, 4); g.lineTo(w - 4, h - 4); g.lineTo(4, h - 4); g.closePath();
  g.lineJoin = 'round'; g.lineWidth = 6; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#5b4636'; g.fill();
  return g.getImageData(0, 0, w, h);
}
export const DEM = { type: 'raster-dem', tiles: ['gsidem://{z}/{x}/{y}'], tileSize: 256, encoding: 'terrarium', maxzoom: 14 };
// 記号と文字の層（自車のまわりで薄くする相手）。値は元の濃さ
const OPACITY = ['coalesce', ['feature-state', 'o'], 1];   // 自車の近くだけ proto.mjs が下げる
export const LABEL_LAYERS = ['poi', 'water-name', 'place-small', 'place', 'peaks'];

/* 立つもの（記号・文字）は地面と別の源にする。同じ源だと、自車のまわりの濃さを変えるたびに、地形に貼った地面の絵まで塗り直す（README の計測）。
   タイルは proto.mjs の側で1回だけ取って使い回す */
export function vectorStyle(split = true) {
  const C = COLORS;
  const S = (id, layer, type, filter, paint, extra) => Object.assign({ id, type, source: type === 'symbol' && split ? 'ofmSym' : 'ofm', 'source-layer': layer, paint }, filter ? { filter } : {}, extra || {});
  const cls = (...v) => ['match', ['get', 'class'], v, true, false];
  const w = (...st) => ['interpolate', ['exponential', 1.5], ['zoom'], ...st];
  const round = { layout: { 'line-cap': 'round', 'line-join': 'round' } };
  const name = ['coalesce', ['get', 'name:ja'], ['get', 'name'], ''];
  const both = ['downcase', ['concat', ['coalesce', ['get', 'name:ja'], ''], '|', ['coalesce', ['get', 'name'], '']]];
  const ok = ['!', ['any', ...MEDICAL.map(k => ['in', k, both])]];
  const halo = { 'text-opacity': OPACITY, 'text-halo-color': 'rgba(255,255,255,0.96)', 'text-halo-width': 1.7 };
  const label = (size, extra) => ({ layout: Object.assign({ 'text-field': name, 'text-font': ['sans-serif'], 'text-size': size, 'text-max-width': 8, 'text-padding': 5 }, extra || {}) });
  // 道路：[id, class, 出し始め, 色, 太さ]。幹線ほど太く濃い灰色。細い道から順
  const roads = [
    ['service', ['service'], 14, '#dcd9d3', [14, 0.8, 17, 6]],
    ['minor', ['minor'], 12, '#d3d0ca', [12, 0.5, 14, 1.8, 17, 10]],
    ['tertiary', ['tertiary'], 10, '#c5c3be', [10, 0.6, 14, 3, 17, 14]],
    ['secondary', ['secondary'], 9, '#b5b4b1', [9, 0.8, 14, 4, 17, 17]],
    ['primary', ['primary'], 8, '#a5a5a4', [8, 1, 14, 5, 17, 19]],
    ['trunk', ['trunk'], 6, '#969798', [6, 1, 14, 5.6, 17, 21]],
    ['motorway', ['motorway'], 5, '#85878a', [5, 1, 14, 6.2, 17, 23]],
  ];
  const key = ['case', cls('place_of_worship'), ['coalesce', ['get', 'subclass'], ''],
    ['match', ['get', 'subclass'], SUBCLASS_FIRST, true, false], ['get', 'subclass'], ['get', 'class']];
  return {
    version: 8,
    sources: { ofm: { type: 'vector', tiles: ['ofm://{z}/{x}/{y}'], minzoom: 0, maxzoom: 14 }, ...(split ? { ofmSym: { type: 'vector', tiles: ['ofm://{z}/{x}/{y}'], minzoom: 0, maxzoom: 14 } } : {}), dem: DEM, demHs: { ...DEM } },
    terrain: { source: 'dem', exaggeration: 1 },
    sky: { 'sky-color': C.sky, 'horizon-color': C.horizon, 'fog-color': C.fog, 'fog-ground-blend': 0.82, 'horizon-fog-blend': 0.3, 'sky-horizon-blend': 0.6, 'atmosphere-blend': 0 },
    layers: [
      { id: 'bg', type: 'background', paint: { 'background-color': C.ground } },
      S('town', 'landuse', 'fill', cls('residential', 'industrial', 'commercial', 'retail'), { 'fill-color': C.town }),
      S('farm', 'landcover', 'fill', cls('farmland'), { 'fill-color': C.farm }),
      S('grass', 'landcover', 'fill', cls('grass', 'wetland'), { 'fill-color': C.green }),
      S('wood', 'landcover', 'fill', cls('wood'), { 'fill-color': C.wood }),
      S('rock', 'landcover', 'fill', cls('sand', 'rock'), { 'fill-color': C.rock }),
      S('ice', 'landcover', 'fill', cls('ice'), { 'fill-color': '#f2f7fa' }),
      { id: 'hs', type: 'hillshade', source: 'demHs', paint: { 'hillshade-exaggeration': 0.55, 'hillshade-shadow-color': C.shade, 'hillshade-highlight-color': '#ffffff', 'hillshade-accent-color': '#7f8f6e' } },
      S('water', 'water', 'fill', ['!=', ['get', 'brunnel'], 'tunnel'], { 'fill-color': C.water }),
      S('river', 'waterway', 'line', ['!=', ['get', 'brunnel'], 'tunnel'], { 'line-color': C.river, 'line-width': w(8, 0.5, 14, 1.6, 17, 5) }, round),
      S('building', 'building', 'fill', null, { 'fill-color': C.building, 'fill-outline-color': C.buildingEdge }, { minzoom: 13 }),
      S('path', 'transportation', 'line', cls('path', 'track'), { 'line-color': '#b3a48f', 'line-width': w(12, 0.6, 14, 1.1, 17, 2.4), 'line-dasharray': [3, 1.6] }, { minzoom: 12 }),
      ...roads.map(([id, c, z, col, st]) => S('road-' + id, 'transportation', 'line', cls(...c), { 'line-color': col, 'line-width': w(...st) }, { minzoom: z, ...round })),
      S('rail', 'transportation', 'line', cls('rail', 'transit'), { 'line-color': C.rail, 'line-width': w(8, 0.8, 14, 3, 17, 6) }),
      S('rail-in', 'transportation', 'line', cls('rail', 'transit'), { 'line-color': C.railIn, 'line-width': w(11, 0.4, 14, 1.8, 17, 4), 'line-dasharray': [4, 4] }, { minzoom: 11 }),
      // 立つもの。後の層ほど先に場所を取る。名前が重なれば記号だけ残す（text-optional）
      S('poi', 'poi', 'symbol', ['all', ['match', key, Object.keys(POI), true, false],
        ['any', ['!', cls('parking', 'toilets', 'bus', 'railway')], ['!=', name, '']],   // 名前の無い駐車場・トイレ・バス停・駅は出さない
        ['any', ['!', cls('bus')], ['>=', ['zoom'], 15]],
        ['any', ['>=', ['zoom'], 15], ['<=', ['to-number', ['get', 'rank'], 99], 24], cls('railway', 'aerialway')], ok],
        { 'icon-opacity': OPACITY, 'text-color': ['match', key, ...Object.entries({ transit: C.transit, red: C.red, park: C.park }).flatMap(([t, col]) => [Object.keys(POI).filter(k => POI[k].tone === t), col]), '#3b3f44'], ...halo },
        { minzoom: 12, ...label(11.5, { 'icon-image': ['concat', 'poi-', key], 'icon-size': 1, 'icon-padding': 5, 'text-anchor': 'top', 'text-offset': [0, 1.05], 'text-optional': true, 'symbol-sort-key': ['to-number', ['get', 'rank'], 99] }) }),
      S('water-name', 'water_name', 'symbol', ['all', ['==', ['geometry-type'], 'Point'], ok], { 'text-color': '#3a7ba3', ...halo }, label(12)),
      S('place-small', 'place', 'symbol', ['all', cls('hamlet', 'suburb', 'quarter', 'neighbourhood'), ok], { 'text-color': '#74726c', ...halo }, { minzoom: 12.5, ...label(11.5, { 'symbol-sort-key': ['get', 'rank'], 'text-padding': 14 }) }),
      S('place', 'place', 'symbol', ['all', cls('city', 'town', 'village'), ok], { 'text-color': '#2b2b2b', ...halo }, { minzoom: 6, ...label(['match', ['get', 'class'], 'city', 16, 13.5], { 'symbol-sort-key': ['get', 'rank'] }) }),
    ],
  };
}
// 比べる相手：いまの本体の 3D（標準地図・傾き60°・陰影0.35・空なし）
export function stdStyle() {
  return { version: 8, sources: { base: { type: 'raster', tiles: ['gsistd://{z}/{x}/{y}'], tileSize: 256, minzoom: 5, maxzoom: 18 }, dem: DEM, demHs: { ...DEM } },
    terrain: { source: 'dem', exaggeration: 1 },
    layers: [{ id: 'base', type: 'raster', source: 'base' }, { id: 'hs', type: 'hillshade', source: 'demHs', paint: { 'hillshade-exaggeration': 0.35 } }] };
}
export const PEAK_LAYER = { id: 'peaks', type: 'symbol', source: 'peaks', minzoom: 8,
  layout: { 'symbol-sort-key': ['get', 'rank'], 'icon-image': 'peak-tri', 'icon-anchor': 'bottom',
    'text-field': ['format', ['get', 'name'], {}, '\n', {}, ['get', 'ele'], { 'font-scale': 0.85 }],
    'text-font': ['sans-serif'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 0.1], 'text-padding': 8, 'text-max-width': 12 },
  paint: { 'text-opacity': OPACITY, 'icon-opacity': OPACITY, 'text-color': '#4a3626', 'text-halo-color': 'rgba(255,255,255,0.96)', 'text-halo-width': 1.8 } };
