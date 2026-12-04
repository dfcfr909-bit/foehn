/* 新雪ランキングの地点を作るスクリプト（scripts/buildSpots.mjs）の純粋関数の検査（#8）。
 *
 * ⚠ 通信はしない。実際の生成は GitHub Actions「新雪ランキングの地点を作る」で回す
 *   （開発環境からは Overpass・国土地理院に届かない）。
 * ⚠ 見ているのは 2026-11-12 の初回実行で踏んだ所：
 *     - 候補を上限で切ったことが分からず、最上部が漏れても気づけなかった
 *     - どの索道を拾ったかがログから分からず、隣のスキー場の索道を拾っても見分けられなかった
 *     - Overpass の「200 だが時間切れ」を「索道データなし」と取り違えうる
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractNamedCandidates, extractCandidates, topCandidates, pickHighest,
  checkOverpass, overpassRetryWaitMs, validateSeed, auditSpots,
  buildAreaQuery, buildPeakQuery, splitAreaResult, pickPeak, distKm,
} from '../scripts/buildSpots.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };
const throws = fn => { try { fn(); return false; } catch (e) { return true; } };

/* --- 場面1: 候補点に索道の名前が付く・同じ点はまとめる --- */
const OVERPASS = { elements: [
  { type: 'node', lat: 36.95421, lon: 138.83829, tags: { name: '山頂駅' } },
  { type: 'way', tags: { name: '第1リフト' }, geometry: [{ lat: 36.9, lon: 138.8 }, { lat: 36.91, lon: 138.81 }, { lat: 36.95421, lon: 138.83829 }] },
  { type: 'way', tags: {}, geometry: [{ lat: 36.9, lon: 138.8 }, { lat: 36.92, lon: 138.82 }] },
  { type: 'way', geometry: [] },
  { type: 'node', lat: 'x', lon: 1 },
] };
const named = extractNamedCandidates(OVERPASS);
ok(named.total === 3 && named.points.length === 3, '候補は3点（線は両端だけ・同じ点はまとめる・壊れた要素は捨てる）', named);
ok(JSON.stringify(named.points[0]) === JSON.stringify({ lat: 36.9542, lon: 138.8383, names: ['山頂駅', '第1リフト'] }),
  '★駅と線の端が同じ点なら、名前を両方持つ', named.points[0]);
ok(named.points[2].names.length === 0, '名前の無い索道は空のまま（落とさない）', named.points[2]);
ok(JSON.stringify(extractCandidates(OVERPASS)) === JSON.stringify([[36.9542, 138.8383], [36.9, 138.8], [36.92, 138.82]]),
  '従来の形（[lat, lon] の並び）も同じ順で返す', extractCandidates(OVERPASS));

/* --- 場面2: 上限で切ったことが分かる --- */
const cut = extractNamedCandidates(OVERPASS, 2);
ok(cut.points.length === 2 && cut.total === 3, '★★上限で切っても、切る前の数が分かる', cut);
const many = { elements: Array.from({ length: 450 }, (_, i) => ({ type: 'node', lat: 36 + i * 0.001, lon: 138 })) };
const def = extractNamedCandidates(many);
ok(def.total === 450 && def.points.length === 200, '既定の上限は200点', { total: def.total, n: def.points.length });

/* --- 場面3: 標高の上位と最上部が、同じ添字で結ばれている --- */
const elev = [985, 700, null];
const top = topCandidates(named.points, elev);
ok(top.length === 2 && top[0].elevation === 985 && top[0].names[0] === '山頂駅' && top[1].elevation === 700,
  '★上位は標高の高い順・標高の取れなかった点は入れない', top);
const best = pickHighest(extractCandidates(OVERPASS), elev);
ok(best && best.lat === top[0].lat && best.lon === top[0].lon && best.elevation === top[0].elevation,
  '★★採用する最上部と、ログに出す1位が同じ点', { best, top: top[0] });
ok(topCandidates(named.points, [1, 2, 3], 1).length === 1, '件数を指定できる');

/* --- 場面4: Overpass の「200 だが時間切れ」を成功にしない --- */
ok(throws(() => checkOverpass({ elements: [], remark: 'runtime error: Query timed out in "query" at line 3 after 91 seconds.' })),
  '★★時間切れの remark は失敗（索道データなしと取り違えない）');
ok(throws(() => checkOverpass(null)) && throws(() => checkOverpass({})), '形の違う応答は失敗');
ok(!throws(() => checkOverpass({ elements: [] })), '本当に空（remark なし）は成功のまま（＝索道データなし）');
ok(checkOverpass(OVERPASS) === OVERPASS, '正常な応答はそのまま返す');

/* --- 場面5: 再試行の待ち --- */
ok(overpassRetryWaitMs(502, 0) === 20000 && overpassRetryWaitMs(429, 2) === 60000, '混雑（429・502・503・504）は20秒×回数');
ok(overpassRetryWaitMs(0, 0) === 5000 && overpassRetryWaitMs(400, 1) === 10000, 'ほかは5秒×回数');

/* --- 場面6: 種が読めること・BC の峰が areas.json の座標と揃っていること ---
   ⚠ 初回は西吾妻山が約10km・平標山が約3kmずれていた。areas.json にある峰は、そちらが正。 */
const seed = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'spots.seed.json'), 'utf8'));
ok(validateSeed(seed).length === 0, '種に問題が無い', validateSeed(seed));
const peaks = JSON.parse(fs.readFileSync(path.join(ROOT, 'areas.json'), 'utf8')).areas.flatMap(a => a.peaks);
const SAME = { 'hakkoda-odake': '八甲田大岳', 'zao-kumano': '熊野岳', 'nishiazuma': '西吾妻山', 'tairappyo': '平標山', 'shibutsu': '至仏山', 'hiuchi': '燧ヶ岳' };
for (const [id, name] of Object.entries(SAME)) {
  const s = seed.spots.find(x => x.id === id);
  const p = peaks.find(x => x.name === name);
  ok(s && p, `種と areas.json の両方にある（${name}）`, { seed: !!s, areas: !!p });
  if (!s || !p) continue;
  ok(s.coord[0] === p.lat && s.coord[1] === p.lon, `★★種の座標が areas.json と同じ（${name}）`, { seed: s.coord, areas: [p.lat, p.lon] });
  ok(s.expectedAlt === p.elev, `想定標高も同じ（${name}）`, { seed: s.expectedAlt, areas: p.elev });
}

/* --- 場面7: 同じ点を拾った組は警告になる（初回の 神立＝岩原） --- */
const w = auditSpots([{ name: '甲', lat: 36.9542, lon: 138.8383 }, { name: '乙', lat: 36.9542, lon: 138.8383 }, { name: '丙', lat: 36.8, lon: 138.7 }]);
ok(w.length === 1 && /甲/.test(w[0]) && /乙/.test(w[0]), '同じ座標の組だけ警告', w);

/* --- 場面8: 名前で引く（2026-11-28）。隣のスキー場の索道・山頂でない座標を拾わない --- */
const aq = buildAreaQuery([36.89, 138.80, 36.95, 138.87], '神立');
ok(/landuse"="winter_sports"\]\["name"~"神立"\]\(36\.7400,138\.6500,37\.1000,139\.0200\)/.test(aq),
  '★区域は名前で、bbox を約15km広げた範囲から探す', aq);
ok(/\.r map_to_area->\.a;/.test(aq) && /way\["aerialway"~"\^\(chair_lift/.test(aq) && /\(area\.a\)/.test(aq),
  '★★索道は区域の中だけ', aq);
ok(/\.r out tags;/.test(aq), 'どの区域を拾ったかの名前も返す', aq);
ok(/~"xy"\]/.test(buildAreaQuery([36, 138, 37, 139], 'x"y')), '" は問い合わせに混ぜない（取り除く）', buildAreaQuery([36, 138, 37, 139], 'x"y'));
const pq = buildPeakQuery([36.792, 139.14], '前武尊');
ok(/node\["natural"="peak"\]\["name"~"前武尊"\]\(around:6000,36\.792,139\.14\)/.test(pq), '山頂は名前で、種の座標から 6km 以内', pq);

const split = splitAreaResult({ elements: [
  { type: 'way', id: 1, tags: { landuse: 'winter_sports', name: '神立スノーリゾート' } },
  { type: 'relation', id: 2, tags: { landuse: 'winter_sports' } },
  { type: 'node', lat: 36.9, lon: 138.8, tags: { aerialway: 'station', name: '山頂駅' } },
  { type: 'way', tags: { aerialway: 'chair_lift', name: '第1' }, geometry: [{ lat: 36.9, lon: 138.8 }, { lat: 36.91, lon: 138.81 }] },
] });
ok(JSON.stringify(split.areas) === JSON.stringify(['神立スノーリゾート', '（名前なし）']) && split.aerial.elements.length === 2,
  '★区域と索道を分ける（区域の輪郭を索道の候補にしない）', split);
ok(extractNamedCandidates(split.aerial).total === 2, '分けた索道はそのまま候補になる');

const peakJson = { elements: [
  { type: 'node', lat: 36.80, lon: 139.14, tags: { name: '前武尊', ele: '2039.5' } },
  { type: 'node', lat: 36.79, lon: 139.141, tags: { name: '前武尊', ele: '1700' } },
  { type: 'node', lat: 36.792, lon: 139.14, tags: { name: '前武尊' } },
  { type: 'way', tags: { name: '前武尊' } },
] };
const pk = pickPeak(peakJson, [36.792, 139.14], 2040);
ok(pk && pk.lat === 36.80 && pk.ele === 2039.5 && pk.name === '前武尊', '★★想定標高に近い山頂を選ぶ（近さより標高）', pk);
const pkNoEle = pickPeak({ elements: [peakJson.elements[2], { type: 'node', lat: 36.9, lon: 139.2, tags: { name: '前武尊' } }] }, [36.792, 139.14], 2040);
ok(pkNoEle && pkNoEle.lat === 36.792, '標高が無ければ近い山頂', pkNoEle);
ok(pickPeak({ elements: [] }, [36, 139], 2000) === null && pickPeak(null, [36, 139]) === null, '無ければ null（種の座標のまま）');
ok(Math.abs(pickPeak({ elements: [{ type: 'node', lat: 36.8, lon: 139.14, tags: { ele: '2,039 m' } }] }, [36.8, 139.14], 2040).ele - 2039) < 1e-9,
  '標高の書き方の揺れ（2,039 m）も数にする');
const pkEmpty = pickPeak({ elements: [
  { type: 'node', lat: 36.79, lon: 139.14, tags: { name: '前武尊', ele: '' } },
  { type: 'node', lat: 36.80, lon: 139.14, tags: { name: '前武尊', ele: '2040' } },
] }, [36.79, 139.14], 2040);
ok(pkEmpty && pkEmpty.ele === 2040 && pkEmpty.lat === 36.80, '★標高のタグが空なら「標高なし」（0m の山頂として選ばない）', pkEmpty);
ok(pickPeak({ elements: [{ type: 'node', lat: 36.79, lon: 139.14, tags: { ele: 'unknown' } }] }, [36.79, 139.14], 2040).ele === null, '数字の無い標高も「標高なし」');
ok(Math.abs(distKm([36, 139], [37, 139]) - 111.2) < 0.5, '距離（緯度1度≒111km）', distKm([36, 139], [37, 139]));

const bad = validateSeed({ spots: [
  { id: 'a', name: 'a', area: 'x', type: 'bc', coord: [36, 139], osmArea: '甲' },
  { id: 'b', name: 'b', area: 'x', type: 'resort', bbox: [36, 139, 37, 140], osmPeak: '乙' },
  { id: 'c', name: 'c', area: 'x', type: 'resort', bbox: [36, 139, 37, 140], osmArea: '(' },
  { id: 'd', name: 'd', area: 'x', type: 'resort', bbox: [36, 139, 37, 140], osmArea: 'a"b' },
  { id: 'e', name: 'e', area: 'x', type: 'resort', bbox: [36, 139, 37, 140], osmArea: 'a\\b' },
  { id: 'f', name: 'f', area: 'x', type: 'resort', bbox: [36, 139, 37, 140], coord: [36.5, 139.5], osmArea: '甲' },
] });
ok(bad.length === 6, '★osmArea は resort・osmPeak は bc・読めない正規表現と " \\ は弾く・coord との併用も弾く', bad);
const usedArea = seed.spots.filter(x => x.osmArea).map(x => x.id);
ok(['kandatsu', 'iwappara', 'nakazato', 'oguna', 'iwakura', 'zao', 'daikura', 'nango', 'grandeco', 'geto'].every(id => usedArea.includes(id)),
  '★取り違えた地点（湯沢周辺・オグナと岩鞍・蔵王温泉・南会津・グランデコ・夏油）は名前で引く', usedArea);
ok((seed.spots.find(x => x.id === 'maehotaka') || {}).osmPeak, '★前武尊は山名で引く');
// 経塚山（焼石）は OSM に山頂が無い（同名は奥州市の 513m の別の山だけ）。国土地理院の地名検索の座標を種に書く（2026-12-04）
const kyo = seed.spots.find(x => x.id === 'kyozuka') || {};
ok(!kyo.osmPeak && Array.isArray(kyo.coord) && Math.abs(kyo.coord[0] - 39.1809) < 0.002 && Math.abs(kyo.coord[1] - 140.8887) < 0.002,
  '★経塚山は国土地理院の地名検索の座標（OSM の同名の別の山を引かない）', kyo);
const zao = seed.spots.find(x => x.id === 'zao');
ok(zao && zao.bbox[0] > 38.131, '蔵王温泉の bbox は宮城側の刈田リフト（38.128〜38.131）を含まない', zao && zao.bbox);

if (fails.length) {
  console.log(`FAILED ${fails.length}件:`);
  for (const f of fails) console.log('  ✗ ' + f);
  console.log('SPOTS SMOKE FAILED');
  process.exit(1);
}
console.log('SPOTS SMOKE PASSED');
