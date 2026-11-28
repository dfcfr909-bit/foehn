/* 新雪ランキングの地点データ（data/spots.json）が、種（data/spots.seed.json）と食い違っていないか（#8）。
 * ⚠ spots.json は Actions「新雪ランキングの地点を作る」の生成物を人が目視して入れる。手で写すこともある
 *   （2026-11-28：BC の6峰を、2回目の生成のログの値で先に入れた）ので、写し違いをここで止める。
 * ⚠ 無いとき（未生成）は何も見ない（アプリは「未生成」と言う＝smoke_snowui）。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra).slice(0, 300)}` : '')); };

const P = path.join(ROOT, 'data', 'spots.json');
if (fs.existsSync(P)) {
  const data = JSON.parse(fs.readFileSync(P, 'utf8'));
  const seed = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'spots.seed.json'), 'utf8')).spots;
  ok(Array.isArray(data.spots) && data.spots.length > 0 && typeof data.generatedAt === 'string', '形（generatedAt と spots）', Object.keys(data));
  const ids = new Set();
  for (const s of data.spots || []) {
    const at = s.id;
    ok(!ids.has(at), `id が重複しない（${at}）`); ids.add(at);
    const sd = seed.find(x => x.id === at);
    ok(!!sd, `★種にある地点だけ（${at}）`);
    if (!sd) continue;
    ok(s.name === sd.name && s.area === sd.area && s.type === sd.type, `名前・地域・種類が種と同じ（${at}）`, { s, sd });
    ok(Number.isFinite(s.lat) && Number.isFinite(s.lon) && s.lat > 24 && s.lat < 46 && s.lon > 122 && s.lon < 154, `座標が日本の範囲（${at}）`, s);
    ok(Number.isInteger(s.elevation) && s.elevation > 0 && s.elevation < 3800, `標高が整数で山の範囲（${at}）`, s.elevation);
    if (sd.type === 'bc' && !sd.osmPeak) {
      ok(s.lat === sd.coord[0] && s.lon === sd.coord[1], `★★BC（山名で引かない峰）の座標は種と同じ（${at}）`, { s: [s.lat, s.lon], seed: sd.coord });
    }
    if (sd.type === 'bc' && typeof sd.expectedAlt === 'number') {
      ok(Math.abs(s.elevation - sd.expectedAlt) < 100, `★BC の標高は想定と 100m 以内（${at}）`, { got: s.elevation, expected: sd.expectedAlt });
    }
  }
  console.log(`  （${data.spots.length}地点を確かめた）`);
}

if (fails.length) {
  console.log(`FAILED ${fails.length}件:`);
  for (const f of fails) console.log('  ✗ ' + f);
  console.log('SPOTSDATA SMOKE FAILED');
  process.exit(1);
}
console.log('SPOTSDATA SMOKE PASSED');
