// 地図選択画面の検証（docs/map-selector-requirements.md）
//   ・ベースマップ5種の排他切替
//   ・オーバーレイのトグルと透過スライダー（0〜100%が地図に反映される）
//   ・赤色立体図風の合成（pane単位のmix-blend-mode）と、傾斜量図・陰影起伏図との排他
//   ・ネイティブ範囲外でも空白にならないこと（maxNativeZoom/minNativeZoomの設定）
//   ・出典表記が有効レイヤーと一致すること
//   ・選択状態の永続化と、不正値のフォールバック
//   ・標高タイルからの標高取得（座標換算とRGB→標高の換算）
//   ・タッチターゲット44px以上
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const ROOT = path.join(__dirname, '..');
const HTML = fs.readFileSync(path.join(ROOT, 'sotoki_v4.html'), 'utf8');
const ENGINE = fs.readFileSync(path.join(ROOT, 'snowRanking.js'), 'utf8');
const AREAS = fs.readFileSync(path.join(ROOT, 'areas.json'), 'utf8');
const UPLOT_JS = fs.readFileSync(__dirname + '/node_modules/uplot/dist/uPlot.iife.min.js', 'utf8');
const UPLOT_CSS = fs.readFileSync(__dirname + '/node_modules/uplot/dist/uPlot.min.css', 'utf8');
const LEAFLET_JS = fs.readFileSync(__dirname + '/node_modules/leaflet/dist/leaflet.js', 'utf8');
const LEAFLET_CSS = fs.readFileSync(__dirname + '/node_modules/leaflet/dist/leaflet.css', 'utf8');
const p2 = n => String(n).padStart(2, '0');

/* --- 単色PNGを組み立てる（標高タイルの代わり。既知のRGBを埋めて換算を検証する） --- */
const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return buf => {
    let c = -1;
    for (const b of buf) c = t[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ -1) >>> 0;
  };
})();
function pngChunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(CRC(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
}
function solidPng(w, h, r, g, b) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    const o = y * (w * 3 + 1);
    for (let x = 0; x < w; x++) { raw[o + 1 + x * 3] = r; raw[o + 2 + x * 3] = g; raw[o + 3 + x * 3] = b; }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 2;      // 8bit / truecolor
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw)), pngChunk('IEND', Buffer.alloc(0)),
  ]);
}
// 標高1845.67m → x=184567 → RGB(2,208,247)
const DEM_RGB = [2, 208, 247];
const DEM_EXPECTED_M = 1845.67;
const DEM_PNG = solidPng(256, 256, ...DEM_RGB);
const TILE_PNG = solidPng(8, 8, 200, 200, 200);
/* ⚠**「晴れ」を真っ黒にしないこと。** 実機のひまわりは晴れていても真っ黒ではなく
   中間の灰色（赤外なら地表の温度）で、そこが薄いベールとして残って**地図全体が
   暗く沈む**不具合を出した。6や26のような素材では**この不具合が再現しない**
   （実際に素通りして実機で踏んだ）。実測に近い 0.35〜0.41 あたりを使う。
   隣り合うタイルで水準を変えてあるのは、その差が継ぎ目の線として出ないかも見るため。 */
const SAT_DARK_A = solidPng(256, 256, 88, 88, 88);     // 輝度 0.345
const SAT_DARK_B = solidPng(256, 256, 105, 105, 105);  // 輝度 0.412
/* 雲は**真っ白ではなく灰色**にする。真っ白だといくら切り上げても白のままなので、
   「切り捨てが強すぎて雲まで消える」側の失敗を素通りする（実際に素通りした）。 */
/* ⚠**地図タイル(200)と同じ明るさにしないこと。** 同じだと雲が乗っても画素が動かず、
   「測れない」ではなく「変化なし＝合格」になりかねない（実際に測定不能になった）。 */
const SAT_CLOUD = solidPng(256, 256, 160, 160, 160);   // 輝度 0.627
/* 'patchy' … **一部のタイルだけ404**。ひまわりのカラーが帯状にしか出なかった実機の再現。
   以前の失敗報告は「1枚でも読めたら以降を無視」だったので、この状態を**黙って通していた**。 */
let satTileMode = 'dark';        // 'dark' / 'cloud'（薄い雲）/ 'patchy'（虫食い配信）
function satTileBody(url) {
  if (satTileMode === 'cloud') return SAT_CLOUD;
  const m = /\/(\d+)\/(\d+)\/(\d+)\.jpg/.exec(url);
  return (m && ((+m[2] + +m[3]) % 2)) ? SAT_DARK_B : SAT_DARK_A;
}
// 雨雲のタイルは地図タイルと違う色にする（消えていないかを画素で見分けるため）
const NOWCAST_PNG = solidPng(8, 8, 0, 80, 255);
/* 雷タイルは RGBA で「左上1/4だけ塗り」にする。
   雷マークは塗ってある所にだけ置かれる（＝画像を読んで位置を決めている）ことを見るため */
function rgbaPng(w, h, fn) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    const o = y * (w * 4 + 1);
    for (let x = 0; x < w; x++) {
      const p = fn(x, y);
      raw[o + 1 + x * 4] = p[0]; raw[o + 2 + x * 4] = p[1];
      raw[o + 3 + x * 4] = p[2]; raw[o + 4 + x * 4] = p[3];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;   // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw)), pngChunk('IEND', Buffer.alloc(0)),
  ]);
}
/* 塗るのはタイルの一部だけ（12/64＝面積の3.5%）。
   広く塗ると「格子状に置いているだけ」の実装でも近くに塗りが見つかってしまい、
   検査が意味を失う（実際にすり抜けた）。 */
const THUNDER_PNG = rgbaPng(64, 64,
  (x, y) => (x >= 10 && x < 22 && y >= 10 && y < 22) ? [255, 230, 0, 230] : [0, 0, 0, 0]);

/* スクリーンショットのPNGを解いて画素を読む。
   ⚠**「変わったか」だけの比較では弱い。** 雲がうっすら4%だけ乗っていても
   「変わった」で通ってしまう（フィルタの色空間指定を落とす変異が実際に素通りした）。
   濃さそのものを測れるようにする。 */
function decodePng(buf) {
  let pos = 8, w = 0, h = 0, bitDepth = 8, colorType = 6;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.slice(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  if (bitDepth !== 8) throw new Error('8bit以外のPNGは想定していない: ' + bitDepth);
  const ch = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (!ch) throw new Error('未対応のcolorType: ' + colorType);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = w * ch;
  const out = Buffer.alloc(stride * h);
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const ft = raw[y * (stride + 1)];
    const line = raw.slice(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= ch ? cur[i - ch] : 0, b = prev[i], c = i >= ch ? prev[i - ch] : 0;
      let v = line[i];
      if (ft === 1) v += a;
      else if (ft === 2) v += b;
      else if (ft === 3) v += (a + b) >> 1;
      else if (ft === 4) {
        const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c);
        v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c);
      }
      cur[i] = v & 0xff;
    }
    cur.copy(out, y * stride);
    prev = cur;
  }
  return { w, h, ch, data: out };
}
// 画像のRGB平均
function meanRGB(buf) {
  const img = decodePng(buf);
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < img.data.length; i += img.ch) {
    r += img.data[i]; g += img.data[i + 1]; b += img.data[i + 2]; n++;
  }
  return [r / n, g / n, b / n];
}
// 画像の平均輝度（0〜255）
function meanLum(buf) {
  const img = decodePng(buf);
  let sum = 0, n = 0;
  for (let i = 0; i < img.data.length; i += img.ch) {
    sum += 0.30 * img.data[i] + 0.59 * img.data[i + 1] + 0.11 * img.data[i + 2];
    n++;
  }
  return sum / n;
}

const AMEDAS_TABLE = {
  '55102': { kjName: '富山',   lat: [36, 42.0], lon: [137, 12.0], alt: 9 },
  '55136': { kjName: '立山',   lat: [36, 34.0], lon: [137, 39.0], alt: 420 },
  '55396': { kjName: '大山',   lat: [36, 33.0], lon: [137, 24.0], alt: 60 },
  '55999': { kjName: '雨量のみ', lat: [36, 35.0], lon: [137, 38.0], alt: 300 },
  '55137': { kjName: '正時のみ', lat: [36, 36.0], lon: [137, 40.0], alt: 900 },   // 正時の map にしか無い地点
};
const AMEDAS_MAP = {
  '55102': { temp: [2.4, 0], wind: [3.1, 0], windDirection: [8, 0], humidity: [70, 0] },
  '55136': { temp: [-4.8, 0], wind: [6.2, 0], windDirection: [16, 0], snow: [180, 0] },
  '55396': { temp: [1.1, 0], wind: [2.0, 0] },
  '55999': { precipitation1h: [3.5, 0] },      // 雨量計のみ＝気温も風も無い地点
};
// 10 分ごとの map：積雪（snow）は載らない（正時の map にだけある・2026-12-03 00:40 の実物で確かめた）
const AMEDAS_MAP_10MIN = Object.fromEntries(Object.entries(AMEDAS_MAP).map(([id, o]) => {
  const { snow, ...rest } = o; return [id, rest];
}));
// 正時の map：同じ地点の気温を古い値にしておく（10 分ごとの値が勝つことを見る）。正時にしか無い地点も足す
const AMEDAS_MAP_HOURLY = {
  ...AMEDAS_MAP,
  '55136': { ...AMEDAS_MAP['55136'], temp: [-9.9, 0] },
  '55137': { snow: [95, 0] },     // 正時の map にしか無い地点（積雪だけ）
};

// 風の格子レスポンス（座標ごとに1つ。1点だけ強風にして警告表示も見る）
function windGridResponse(n) {
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 1);
  const time = [];
  for (let i = 0; i < 72; i++) {
    const d = new Date(start.getTime() + i * 3600e3);
    time.push(`${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:00`);
  }
  /* v4.113.0 から地図の風は高度別の風の場（AUTO が既定）。全部の層と気圧面の高さを返す。
     地形表（基準標高）はどこも 1,000m、モデル地形も 1,000m にして、AUTO が地上10m を選ぶ形にする
     （ここは矢印の向き・回転の検査なので、1点だけ強風のまま） */
  return Array.from({ length: n }, (_, i) => {
    const h = { time,
      wind_speed_10m: time.map(() => (i === 0 ? 18 : 6)),
      wind_direction_10m: time.map(() => 270) };
    for (const [p, z] of Object.entries({ 925: 780, 900: 1000, 850: 1460, 800: 1950, 700: 3010 })) {
      h[`wind_speed_${p}hPa`] = time.map(() => 9); h[`wind_direction_${p}hPa`] = time.map(() => 280);
      h[`geopotential_height_${p}hPa`] = time.map(() => z);
    }
    return { elevation: 1000, hourly: h };
  });
}
function terrainJson() {
  const cells = {};
  for (let i = 100; i < 250; i++) for (let j = 100; j < 250; j++) cells[`${i},${j}`] = [1000, 1000, 1200, 900, 5000];
  return JSON.stringify({ version: 1, fields: ['p90s', 'p90', 'max', 'mean', 'n'], cells });
}

function fakeWeather() {
  const h = { time: [], temperature_2m: [], apparent_temperature: [], precipitation: [], snowfall: [], surface_pressure: [], windspeed_10m: [], winddirection_10m: [], weathercode: [], cloudcover: [] };
  const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() - 3);
  for (let i = 0; i < 288; i++) {
    const d = new Date(start.getTime() + i * 3600e3);
    h.time.push(`${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:00`);
    h.temperature_2m.push(-5); h.apparent_temperature.push(-9);
    h.precipitation.push(0); h.snowfall.push(0);
    h.surface_pressure.push(1013); h.windspeed_10m.push(4);
    h.winddirection_10m.push(180); h.weathercode.push(2); h.cloudcover.push(40);
  }
  const daily = { time: [], sunrise: [], sunset: [] };
  for (let dd = 0; dd < 13; dd++) {
    const b = new Date(start.getTime() + dd * 24 * 3600e3);
    const s = `${b.getFullYear()}-${p2(b.getMonth() + 1)}-${p2(b.getDate())}`;
    daily.time.push(s); daily.sunrise.push(s + 'T04:40'); daily.sunset.push(s + 'T19:00');
  }
  return { hourly: h, daily, elevation: 1500 };
}

const MAP_HINT_WAIT = 5200;   // sotoki_v4.html の MAP_HINT_MS(4500) より少し長く

(async () => {
  const fails = [];
  const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra)}` : '')); };

  const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || '/opt/pw-browsers/chromium', headless: true });
  const errors = [];
  const tileHits = [];
  const demHits = [];
  const nowcastHits = [];
  const satHits = [];
  const timesHits = [];

  async function newPage(initLocalStorage, opts) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 800 },
      permissions: ['geolocation'],
      geolocation: { latitude: 36.57, longitude: 137.65, accuracy: 25 },
      ...((opts && opts.colorScheme) ? { colorScheme: opts.colorScheme } : {}),
    });
    page.on('pageerror', e => errors.push(e.message));
    page.on('dialog', d => d.accept());
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url === 'https://sotoki.test/') return route.fulfill({ contentType: 'text/html', body: HTML });
      if (url.endsWith('/snowRanking.js')) return route.fulfill({ contentType: 'application/javascript', body: ENGINE });
      if (url.includes('uPlot.iife.min.js')) return route.fulfill({ contentType: 'application/javascript', body: UPLOT_JS });
      if (url.includes('uPlot.min.css')) return route.fulfill({ contentType: 'text/css', body: UPLOT_CSS });
      if (url.includes('leaflet.min.js') || url.includes('leaflet.js')) return route.fulfill({ contentType: 'application/javascript', body: LEAFLET_JS });
      if (url.includes('leaflet.min.css') || url.includes('leaflet.css')) return route.fulfill({ contentType: 'text/css', body: LEAFLET_CSS });
      if (url.endsWith('areas.json')) return route.fulfill({ contentType: 'application/json', body: AREAS });
      if (url.includes('data/spots.json')) return route.fulfill({ status: 404, body: '' });
      if (url.includes('/dem_png/')) { demHits.push(url); return route.fulfill({ contentType: 'image/png', body: DEM_PNG }); }
      if (url.includes('targetTimes_')) {
        timesHits.push(url);
        // 自動更新で時刻表を引き直しているか見るため、2回目以降は別の時刻を返す
        const isJp = url.includes('_jp');
        const isN2 = url.includes('_N2');
        const nth = timesHits.filter(u => u === url).length;
        const stamp = isJp ? (nth > 1 ? '20260131124000' : '20260131123000')
                    : isN2 ? '20260131123000'
                    : (nth > 1 ? '20260131121000' : '20260131120000');
        /* ⚠**古い順に複数件返すこと。** 本物の時刻表は1件ではなく、古い実況から
           新しい実況へ並んだ配列で来る。1件しか返さないと「先頭を拾う」実装でも
           テストが通ってしまい、実機で古い絵を貼る不具合を見逃す（実際に見逃した）。 */
        const stamps = ['20260131110000', '20260131111000', stamp];
        return route.fulfill({ contentType: 'application/json', body: JSON.stringify(
          stamps.map(s => ({ basetime: s, validtime: s, elements: [isN2 ? 'thns' : 'hrpns'] }))
        ) });
      }
      // 雷は一部だけ塗ったタイル（雷マークの置き場所を画像から決めているのを見るため）
      if (url.includes('/surf/thns/')) {
        nowcastHits.push(url);
        return route.fulfill({ contentType: 'image/png', body: THUNDER_PNG,
          headers: { 'access-control-allow-origin': '*' } });
      }
      // 雨雲だけ色を変える（地図タイルと見分けて「消えていないか」を画素で見るため）
      if (url.includes('/jmatile/')) { nowcastHits.push(url); return route.fulfill({ contentType: 'image/png', body: NOWCAST_PNG }); }
      // 衛星は**暗いタイル**を返す（ひまわりのJPEGは透明部分が無く、実機で全面真っ黒になった）
      if (url.includes('/himawari/')) {
        satHits.push(url);
        if (satTileMode === 'patchy') {
          // 1列だけ通し、残りは404（実機で見えた「帯だけ出る」状態）
          const m = /\/(\d+)\/(\d+)\/(\d+)\.jpg/.exec(url);
          const keep = m && (+m[2] % 3 === 0);
          if (!keep) return route.fulfill({ status: 404, body: '' });
        }
        return route.fulfill({ contentType: 'image/jpeg', body: satTileBody(url) });
      }
      if (url.includes('/amedas/data/latest_time.txt')) return route.fulfill({ contentType: 'text/plain', body: '2026-01-31T12:10:00+09:00' });
      if (url.includes('/amedas/const/amedastable.json')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify(AMEDAS_TABLE) });
      // ⚠ 実物と同じく、10 分ごとの map（12:10）には積雪が無く、正時の map（12:00）にだけある
      if (url.includes('/amedas/data/map/20260131121000')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify(AMEDAS_MAP_10MIN) });
      if (url.includes('/amedas/data/map/')) return route.fulfill({ contentType: 'application/json', body: JSON.stringify(AMEDAS_MAP_HOURLY) });
      if (url.includes('cyberjapandata.gsi.go.jp') || url.includes('tile.openstreetmap.org') ||
          url.includes('server.arcgisonline.com')) {
        tileHits.push(url);
        // no-store：新しい Chromium は読めた画像を覚えから出し、後で 404 に変えても要求を出さない
        return route.fulfill({ contentType: 'image/png', body: TILE_PNG, headers: { 'cache-control': 'no-store' } });
      }
      if (url.includes('nominatim.openstreetmap.org/search')) {
        return route.fulfill({ contentType: 'application/json', body: JSON.stringify(
          Array.from({ length: 8 }, (_, i) => ({
            lat: String(36.5 + i * 0.01), lon: String(137.6 + i * 0.01),
            display_name: `東町${i}, 矢板市, 栃木県, 日本`, name: `東町${i}`,
          }))) });
      }
      if (url.endsWith('/data/terrain_ref.json')) return route.fulfill({ contentType: 'application/json', body: terrainJson() });
      if (url.includes('api.open-meteo.com')) {
        // 風の格子（複数座標・wind_speed_10m）は配列で返す
        if (url.includes('wind_speed_10m')) {
          const n = new URL(url).searchParams.get('latitude').split(',').length;
          return route.fulfill({ contentType: 'application/json', body: JSON.stringify(windGridResponse(n)) });
        }
        return route.fulfill({ contentType: 'application/json', body: JSON.stringify(fakeWeather()) });
      }
      return route.abort();
    });
    await page.addInitScript(ls => {
      // 新しい Chromium には iOS と同じ方位センサーの許可の口があり、位置情報だけを許可した検査では「拒否」が返る。
      // ここで見たいのは許可の後の動きなので、口が無い端末として扱う（CI の版と同じ）
      if (typeof DeviceOrientationEvent !== 'undefined') delete DeviceOrientationEvent.requestPermission;
      localStorage.setItem('sotoki_last', JSON.stringify({ lat: 36.57, lon: 137.65, name: '立山・黒部' }));
      for (const [k, v] of Object.entries(ls || {})) localStorage.setItem(k, v);
    }, initLocalStorage || {});
    await page.goto('https://sotoki.test/');
    await page.waitForTimeout(1200);
    // スクリプトが評価に失敗すると読み込み中のまま固まり、以降のclickが30秒待ちになる。
    // （実際にTDZ＝constの宣言より前で参照して起きた）。ここで早く落として原因を出す。
    const boot = await page.evaluate(() => ({
      err: typeof mapPrefs === 'undefined' ? 'mapPrefs未定義（スクリプトが評価されていない）' : null,
      loading: (() => {
        const el = document.getElementById('loading-overlay');
        return !!el && getComputedStyle(el).display !== 'none';
      })(),
    })).catch(e => ({ err: e.message, loading: true }));
    if (boot.err || boot.loading) {
      throw new Error(`起動に失敗: ${boot.err || '読み込み中のまま'} / pageerror: ${errors.join(' / ') || 'なし'}`);
    }
    return page;
  }

  /* ================= 1. 既定状態とレイヤーパネル ================= */
  const page = await newPage();
  await page.click('#btn-map');
  await page.waitForTimeout(700);
  await page.click('#btn-layers');
  /* ⚠ パネルが止まってから測る（v4.216.0 からバネで動く）。遅い CI では 0.4 秒で止まりきらず、
     小数の位置のせいで 44px のボタンが 43.9999px と出た */
  await page.waitForFunction(() => { const p = document.getElementById('layer-panel'); return p.classList.contains('open') && !p.style.transform; }, null, { timeout: 10000 });

  const init = await page.evaluate(() => {
    const baseBtns = [...document.querySelectorAll('.layer-base')];
    const ovRows = [...document.querySelectorAll('.layer-ov')];
    const small = [...document.querySelectorAll('#layer-panel button, #layer-panel input[type=range], #btn-layers')]
      .map(el => ({ id: el.id || el.className, h: el.getBoundingClientRect().height }))
      .filter(x => x.h > 0 && x.h < 44);
    return {
      panelOpen: document.getElementById('layer-panel').classList.contains('open'),
      baseCount: baseBtns.length,
      baseNames: baseBtns.map(b => b.querySelector('.layer-base-name').textContent),
      activeBase: baseBtns.filter(b => b.classList.contains('active'))
        .map(b => b.querySelector('.layer-base-name').textContent),
      prefBase: mapPrefs.base,
      overlayNames: ovRows.map(r => r.querySelector('.layer-ov-name').textContent.trim().split('\n')[0]),
      // URL未確認の火山土地条件図はUIに出さない
      hasVolcano: ovRows.some(r => /火山/.test(r.textContent)),
      volcanoDefined: MAP_OVERLAYS.some(o => o.id === 'volcano' && o.pending),
      attribution: document.getElementById('map-attribution').textContent,
      attrLinks: [...document.querySelectorAll('#map-attribution a')].map(a => ({ href: a.href, text: a.textContent, target: a.target, rel: a.rel })),
      attrNoInnerHTML: !/innerHTML/.test(updateMapAttribution.toString()),
      tooSmall: small,
      // 既定はオーバーレイなし
      overlaysOn: mapPrefs.overlays.length,
      zoomRange: [leafletMap.getMinZoom(), leafletMap.getMaxZoom()],
    };
  });
  ok(init.panelOpen, 'レイヤーパネルが開く');
  ok(init.baseCount === 5, 'ベースマップは5種', init.baseCount);
  ok(init.prefBase === 'pale', '既定は淡色地図', init.prefBase);
  ok(init.activeBase.length === 1 && init.activeBase[0] === '淡色地図', '排他選択（1つだけactive）', init.activeBase);
  ok(init.overlaysOn === 0, '既定はオーバーレイなし');
  ok(!init.hasVolcano && init.volcanoDefined, '火山土地条件図はpendingでUIに出さない',
    { hasVolcano: init.hasVolcano, defined: init.volcanoDefined });
  ok(init.attribution.startsWith('地理院タイル / '), '出典が有効ベースと一致（地理院タイル）', init.attribution);
  ok(init.attribution.endsWith('地理院タイル（標高タイル）を加工して作成'), '★加工した標高タイルの出典を常に出す（地理院の回答 2026-10）', init.attribution);
  ok(init.attrLinks.length >= 1 && init.attrLinks.every(l => l.href === 'https://maps.gsi.go.jp/development/ichiran.html' && l.text === '地理院タイル' && l.target === '_blank' && /noopener/.test(l.rel)),
    '★「地理院タイル」はタイル一覧へのリンク（＝地理院タイル＋URL）', init.attrLinks);
  ok(init.attrNoInnerHTML, '出典は innerHTML を使わずに組み立てる');
  ok(init.tooSmall.length === 0, 'タッチターゲットは44px以上', init.tooSmall);
  ok(init.zoomRange[1] === 18, '最大ズームは18', init.zoomRange);

  /* ================= 2. ベースマップ切替 ================= */
  await page.click('.layer-base:nth-child(5)');   // 衛星画像（Esri）
  await page.waitForTimeout(400);
  const esri = await page.evaluate(() => ({
    pref: mapPrefs.base,
    url: baseTileLayer._url,
    saved: localStorage.getItem('sotoki.map.baseLayer'),
    attribution: document.getElementById('map-attribution').textContent,
    activeCount: document.querySelectorAll('.layer-base.active').length,
  }));
  ok(esri.pref === 'esri', 'ベースマップが切り替わる', esri.pref);
  ok(/\{z\}\/\{y\}\/\{x\}/.test(esri.url), 'EsriはURLのx/yが逆', esri.url);
  ok(esri.saved === 'esri', '選択が保存される', esri.saved);
  ok(esri.attribution.includes('Esri'), '出典がEsriに変わる', esri.attribution);
  ok(esri.attribution.startsWith('Esri') && esri.attribution.endsWith('地理院タイル（標高タイル）を加工して作成'),
    '★Esri だけでも加工した標高タイルの出典は出る（標高タイルはレイヤーと関係なく使う）', esri.attribution);
  ok(esri.activeCount === 1, '切替後もactiveは1つだけ', esri.activeCount);

  /* ================= 2.5 山域・百名山レイヤー =================
     areas.json から描く。タイルではないので通信は増えない（areas.json 1本だけ）。
     判定の色はランキングを開いた後にだけ付く（地図から気象データを取りに行かない）。 */
  await page.evaluate(() => { leafletMap.setView([36.4, 138.0], 8); toggleOverlay('areas'); });
  await page.waitForTimeout(400);
  const areas = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.area-label-box')];
    const tris = [...document.querySelectorAll('.peak-tri-box')];
    return {
      on: isOverlayOn('areas'),
      labels: boxes.length,
      tris: tris.length,
      // 円（面）はSVGのpathで出る。山域ラベルの数以上あるはず
      circles: document.querySelectorAll('.leaflet-pane path').length,
      labelText: boxes.length ? boxes[0].textContent : '',
      hasGrade: boxes.some(b => b.querySelector('.area-grade')),
      status: (document.querySelector('.layer-status[data-id="areas"]') || {}).textContent || '',
      // 回転補正（ヘディングアップで札が立つこと）
      rotates: boxes.length ? getComputedStyle(boxes[0]).transform !== 'none' : false,
      triRotates: tris.length ? getComputedStyle(tris[0]).transform !== 'none' : false,
    };
  });
  ok(areas.on, '山域レイヤーが有効になる');
  ok(areas.labels > 0, '山域ラベルが出る', areas.labels);
  ok(areas.circles > 0, '山域の面（円）が描かれる', areas.circles);
  ok(areas.tris > 0, '百名山の△が出る', areas.tris);
  ok(!areas.hasGrade, 'ランキング前は判定の色を付けない（勝手に取りに行かない）');
  ok(areas.status.includes('ランキング'),
    '判定の色がまだ無いことをパネルに出す（黙って灰色にしない）', areas.status);
  ok(areas.rotates && areas.triRotates,
    '★札と△は--map-rotで逆回転させる（ヘディングアップで倒れない）', areas);

  /* ★「いつの判定か」の表記。色の出所はランキングの選択日なので、
     ランキングを開く前は出さず、開いた後に日付＋行動時間帯を出す。
     地図側に独立した日付を持たせない（二重管理になり必ず食い違う）。 */
  const whenBefore = await page.evaluate(() => {
    const el = document.getElementById('map-when');
    return { hidden: el.classList.contains('hidden'), text: el.textContent };
  });
  ok(whenBefore.hidden, '★ランキング前は「いつの判定か」を出さない（色が無いので）', whenBefore);

  const whenAfter = await page.evaluate(() => {
    // ランキングを組んだ後の状態を作る（buildRankingは通信するのでここでは結果だけ渡す）
    areaGradeById = { fuji: 'A' };
    rankDates = [fmtDateISO(new Date(Date.now() + 86400e3))];   // 明日
    refreshWeatherPoints();
    const el = document.getElementById('map-when');
    return { hidden: el.classList.contains('hidden'), text: el.textContent.trim() };
  });
  ok(!whenAfter.hidden, '★ランキング後は「いつの判定か」を出す', whenAfter);
  ok(/\d+\/\d+\(.\)/.test(whenAfter.text) && whenAfter.text.includes('時'),
    '★日付と行動時間帯の両方を出す', whenAfter.text);

  // 山域レイヤーを切ると表記も消える（色が無いのに日付だけ残らない）
  const whenOff = await page.evaluate(() => {
    toggleOverlay('areas');
    const el = document.getElementById('map-when');
    const r = el.classList.contains('hidden');
    toggleOverlay('areas');
    return r;
  });
  ok(whenOff, '★レイヤーを切ると表記も消える', whenOff);

  /* ズームを引くと山域名は消え、面と△は残る（低ズームで札が重ならないように）
     ⚠⚠ **演出を止めて動かすこと。** `setView` は既定でアニメーションするので、
       固定待ち400msでは `moveend` に間に合わないことがある。すると `drawAreas` が
       まだ走っておらず、**前のズームの札（19枚）が残ったまま**測って落ちる。
       実装の不具合ではなく検査の競合（2026-09-20 に踏んだ）。 */
  await page.evaluate(() => leafletMap.setView([36.4, 138.0], 6, { animate: false }));
  await page.waitForTimeout(400);
  const areasFar = await page.evaluate(() => ({
    labels: document.querySelectorAll('.area-label-box').length,
    circles: document.querySelectorAll('.leaflet-pane path').length,
  }));
  ok(areasFar.labels === 0, '低ズームでは山域名を出さない（重なって読めなくなるため）',
    areasFar.labels);
  ok(areasFar.circles > 0, '低ズームでも山域の面は残る', areasFar.circles);

  await page.evaluate(() => { toggleOverlay('areas'); leafletMap.setView([36.57, 137.65], 11); });
  await page.waitForTimeout(200);
  const areasOff = await page.evaluate(() => ({
    labels: document.querySelectorAll('.area-label-box').length,
    tris: document.querySelectorAll('.peak-tri-box').length,
  }));
  ok(areasOff.labels === 0 && areasOff.tris === 0, 'オフにすると消える', areasOff);

  /* ================= 3. オーバーレイと透過スライダー ================= */
  await page.evaluate(() => toggleOverlay('relief'));
  await page.waitForTimeout(300);
  const relief = await page.evaluate(() => ({
    on: isOverlayOn('relief'),
    opacity: overlayTileLayers.relief.options.opacity,
    layerUrl: overlayTileLayers.relief._url,
    maxNative: overlayTileLayers.relief.options.maxNativeZoom,
    maxZoom: overlayTileLayers.relief.options.maxZoom,
    attribution: document.getElementById('map-attribution').textContent,
  }));
  ok(relief.on, 'オーバーレイが有効になる');
  ok(Math.abs(relief.opacity - 0.40) < 1e-6, '既定透過率40%', relief.opacity);
  // 図の上限は 19（Google の下地の間だけ 19 まで寄れる・ADR-0035）。ふだんは地図の側が 18 で止める
  ok(relief.maxNative === 15 && relief.maxZoom === 19,
    'ネイティブ上限を超えてもオーバーズームで埋める', relief);
  ok(relief.attribution.includes('Esri') && relief.attribution.includes('地理院タイル / '),
    '出典がベース＋オーバーレイになる', relief.attribution);

  // スライダーを動かすと即座に反映される
  await page.evaluate(() => setOverlayOpacity('relief', 0));
  const at0 = await page.evaluate(() => overlayTileLayers.relief.options.opacity);
  await page.evaluate(() => setOverlayOpacity('relief', 1));
  const at100 = await page.evaluate(() => ({
    op: overlayTileLayers.relief.options.opacity,
    label: document.querySelector('.layer-op-val[data-id="relief"]').textContent,
  }));
  ok(at0 === 0, '透過率0%が反映される', at0);
  ok(at100.op === 1 && at100.label === '100%', '透過率100%が反映される', at100);

  /* ================= 4. 赤色立体図風の合成と排他 ================= */
  await page.evaluate(() => { toggleOverlay('slope'); toggleOverlay('hillshade'); });
  await page.waitForTimeout(200);
  const before = await page.evaluate(() => mapPrefs.overlays.map(o => o.id));
  await page.evaluate(() => toggleOverlay('rrimLike'));
  await page.waitForTimeout(400);
  const rrim = await page.evaluate(() => {
    const slopePane = leafletMap.getPane('rrimSlope');
    const shadePane = leafletMap.getPane('rrimShade');
    return {
      ids: mapPrefs.overlays.map(o => o.id),
      layerCount: Array.isArray(overlayTileLayers.rrimLike) ? overlayTileLayers.rrimLike.length : 0,
      urls: (overlayTileLayers.rrimLike || []).map(l => l._url),
      blend: getComputedStyle(slopePane).mixBlendMode,
      shadeBlend: getComputedStyle(shadePane).mixBlendMode,
      paneOpacity: [Number(shadePane.style.opacity), Number(slopePane.style.opacity)],
      zIndex: [Number(shadePane.style.zIndex), Number(slopePane.style.zIndex)],
      maxNative: (overlayTileLayers.rrimLike || []).map(l => l.options.maxNativeZoom),
    };
  });
  ok(before.includes('slope') && before.includes('hillshade'), '前提：単独トグルが有効だった', before);
  ok(!rrim.ids.includes('slope') && !rrim.ids.includes('hillshade'),
    '赤色立体図風にすると傾斜量図・陰影起伏図は自動で外れる', rrim.ids);
  ok(rrim.layerCount === 2, '合成は2枚のタイルレイヤー', rrim.layerCount);
  ok(rrim.urls.some(u => u.includes('hillshademap')) && rrim.urls.some(u => u.includes('slopemap')),
    '陰影起伏図と傾斜量図を使う', rrim.urls);
  ok(rrim.blend === 'multiply', '傾斜量図のpaneがmultiply（pane単位で掛ける）', rrim.blend);
  ok(rrim.shadeBlend === 'normal', '陰影起伏図のpaneは通常合成', rrim.shadeBlend);
  ok(rrim.paneOpacity[0] === 0.7 && rrim.paneOpacity[1] === 0.7, '合成全体の不透明度はpaneで制御', rrim.paneOpacity);
  ok(rrim.zIndex[1] > rrim.zIndex[0], '傾斜量図が上に載る', rrim.zIndex);
  ok(rrim.maxNative.every(z => z === 15), '合成のネイティブ上限は傾斜量図に合わせる', rrim.maxNative);

  // 逆向きの排他：傾斜量図を入れると赤色立体図風が外れる
  await page.evaluate(() => toggleOverlay('slope'));
  await page.waitForTimeout(200);
  const backToSlope = await page.evaluate(() => mapPrefs.overlays.map(o => o.id));
  ok(backToSlope.includes('slope') && !backToSlope.includes('rrimLike'),
    '傾斜量図を入れると赤色立体図風が外れる', backToSlope);

  /* ================= 5. 標高タイル ================= */
  const elev = await page.evaluate(async () => {
    // 換算そのもの（RGB→標高）
    const dec = {
      normal: decodeDemPixel(2, 208, 247),
      zero: decodeDemPixel(0, 0, 0),
      invalid: decodeDemPixel(128, 0, 0),          // x = 2^23 は無効値
      negative: decodeDemPixel(255, 255, 255),     // x > 2^23 は負の標高
    };
    // タイル座標とタイル内画素
    const t = lonLatToTilePixel(35.3606, 138.7274, 14);   // 富士山付近
    // 実際に取りに行く（スタブが単色PNGを返す）
    const got = await fetchPointElevation(36.57, 137.65);
    return {
      dec, t, got,
      label: document.getElementById('map-elev').textContent,
      labelShown: getComputedStyle(document.getElementById('map-elev')).display !== 'none',
      display: displayElevation(),
      modelElevation: state.elevation,
    };
  });
  ok(Math.abs(elev.dec.normal - 1845.67) < 1e-6, 'RGB→標高の換算', elev.dec.normal);
  ok(elev.dec.zero === 0, '標高0m');
  ok(elev.dec.invalid === null, 'x=2^23 は無効値（null）', elev.dec.invalid);
  ok(elev.dec.negative < 0, 'x>2^23 は負の標高', elev.dec.negative);
  // 期待値は別式（0.5 − ln((1+sinφ)/(1−sinφ))/4π）で検算した値
  ok(elev.t.tx === 14505 && elev.t.ty === 6469 && elev.t.px === 163 && elev.t.py === 150,
    'タイル座標とタイル内画素の換算', elev.t);
  ok(elev.t.px >= 0 && elev.t.px < 256 && elev.t.py >= 0 && elev.t.py < 256, 'タイル内画素は0〜255', elev.t);
  ok(Math.abs(elev.got - 1845.67) < 0.02, '標高タイルから標高を読む', elev.got);
  ok(elev.labelShown && /1846m/.test(elev.label), '標高が表示される', elev.label);
  ok(Math.abs(elev.display - 1845.67) < 0.02, '表示用はDEM実測を優先', elev.display);
  ok(elev.modelElevation === 1500, 'Open-Meteoのモデル標高は変えない（API用）', elev.modelElevation);

  // 同一地点は再取得しない（通信が増えないことで確かめる）
  const demBefore = demHits.length;
  const refetch = await page.evaluate(() => fetchPointElevation(36.57, 137.65));
  await page.waitForTimeout(200);
  ok(demHits.length === demBefore, '同一地点は標高タイルを取り直さない',
    { before: demBefore, after: demHits.length });
  ok(Math.abs(refetch - 1845.67) < 0.02, '再取得でも同じ値を返す', refetch);

  // 取得失敗しても地図は止まらない
  const failElev = await page.evaluate(async () => {
    const v = await fetchPointElevation(0.0, 0.0);   // スタブは単色PNGを返すので値は入るが、経路の確認
    return { v, mapAlive: !!leafletMap && !!leafletMap.getCenter() };
  });
  ok(failElev.mapAlive, '標高取得の後も地図は生きている');

  /* ================= 5b. 複数レイヤーの重ね合わせ ================= */
  await page.evaluate(() => {
    // いったん全部外してから3枚重ねる
    mapPrefs.overlays.slice().forEach(o => toggleOverlay(o.id));
    toggleOverlay('hillshade'); toggleOverlay('relief'); toggleOverlay('gazo1');
  });
  await page.waitForTimeout(400);
  const stacked = await page.evaluate(() => {
    const ids = mapPrefs.overlays.map(o => o.id);
    const live = ids.filter(id => !!overlayTileLayers[id]);
    const onMap = ids.filter(id => leafletMap.hasLayer(overlayTileLayers[id]));
    return { ids, live, onMap, saved: JSON.parse(localStorage.getItem('sotoki.map.overlays') || '[]').map(o => o.id) };
  });
  ok(stacked.ids.length === 3, 'オーバーレイは同時に3枚載る', stacked.ids);
  ok(stacked.live.length === 3 && stacked.onMap.length === 3, '3枚とも地図に載っている', stacked);
  ok(stacked.saved.length === 3, '重ねた状態が保存される', stacked.saved);

  /* ================= 5c. 気象レイヤー ================= */
  /* CS立体図は保留中（v4.63.1）。実機で石川県が配信範囲外だったのでUIから隠してある。
     火山土地条件図と同じく、定義は残して pending でだけ止める。 */
  const csmap = await page.evaluate(() => {
    const def = MAP_OVERLAYS.find(o => o.id === 'csmap');
    return {
      defined: !!def,
      pending: !!(def && def.pending),
      shown: usableOverlays().some(o => o.id === 'csmap'),
      // ⚠ 名前で見ない。「CS立体図（栃木県）」（csmapTochigi）は別の行としてパネルに出る（v4.165.0）
      inPanel: !!document.querySelector('#layer-overlays [data-id="csmap"]'),
      // 保存済みの設定に残っていても復元しない
      restored: (() => {
        localStorage.setItem('sotoki.map.overlays', JSON.stringify([{ id: 'csmap', opacity: 0.7 }]));
        const p = loadMapPrefs();
        localStorage.removeItem('sotoki.map.overlays');
        return p.overlays.some(o => o.id === 'csmap');
      })(),
    };
  });
  ok(csmap.defined && csmap.pending, 'CS立体図は定義を残したまま保留（pending）', csmap);
  ok(!csmap.shown && !csmap.inPanel, '保留中はレイヤー一覧に出さない', csmap);
  ok(!csmap.restored, '保存済みに残っていても保留中のレイヤーは復元しない', csmap.restored);

  /* CS立体図（栃木県）（v4.165.0・#112）：県内だけの配信。bounds で外を取りに行かず、
     長方形の中の県外の 403 は「失敗」にしない（partialCoverage） */
  const csTochigi = await page.evaluate(() => {
    const def = MAP_OVERLAYS.find(o => o.id === 'csmapTochigi');
    const opts = tileOpts(def);
    const plain = tileOpts(MAP_OVERLAYS.find(o => o.id === 'slope'));
    // 一部だけ欠けたときの扱い（偽のレイヤーに tileload / tileerror を流す）
    const fake = L.tileLayer('');
    watchTileStatus(fake, def);
    for (let i = 0; i < 6; i++) fake.fire('tileload');
    for (let i = 0; i < 6; i++) fake.fire('tileerror', { coords: { z: 14 } });
    return {
      shown: usableOverlays().some(o => o.id === 'csmapTochigi'),
      blendable: isBlendable(def),
      hasBounds: !!opts.bounds && opts.bounds.contains([36.765, 139.491]) && !opts.bounds.contains([37.05, 138.9]),
      plainNoBounds: plain.bounds === undefined,
      attribution: def.attribution,
      wait: WX_FAIL_SETTLE_MS,
    };
  });
  ok(csTochigi.shown, 'CS立体図（栃木県）はレイヤー一覧に出る', csTochigi);
  ok(csTochigi.blendable, 'CS立体図（栃木県）は重ね方を選べる', csTochigi);
  ok(csTochigi.hasBounds && csTochigi.plainNoBounds, 'bounds は CS立体図（栃木県）にだけ付く', csTochigi);
  ok(/栃木県森林資源データ/.test(csTochigi.attribution) && /加工して作成/.test(csTochigi.attribution),
    '出典に栃木県森林資源データと加工の旨', csTochigi.attribution);
  await page.waitForTimeout(csTochigi.wait + 300);
  const csPartial = await page.evaluate(() => ({ text: layerStatus.csmapTochigi, failed: !!layerFailed.csmapTochigi }));
  ok(/配信の範囲外/.test(csPartial.text || '') && !csPartial.failed, '県境で一部欠けても失敗（赤帯）にしない', csPartial);

  /* ★ふつうのオーバーレイでも、タイルが取れなければ理由をパネルに出すこと。
     時刻つきタイルにしか報告を付けていなかったため、CS立体図が失敗しても
     黙って空になり「表示されない」としか分からなかった（v4.63.0で共通化）。 */
  await page.route('**/xyz/relief/**', r => r.fulfill({ status: 404, body: '' }));
  await page.evaluate(() => {
    if (isOverlayOn('relief')) toggleOverlay('relief');   // 先の検査で入っている場合がある
    toggleOverlay('relief');
    leafletMap.setView([36.57, 137.65], 11);
  });
  await page.waitForTimeout(2200);
  const reliefFail = await page.evaluate(() => {
    const el = document.querySelector('.layer-status[data-id="relief"]');
    return el ? el.textContent : null;
  });
  ok(reliefFail && /タイルが無い/.test(reliefFail),
    '★取れないオーバーレイは理由を出す（黙って空にしない）', reliefFail);
  ok(reliefFail && /z\d+/.test(reliefFail), '失敗したズームを添える（切り分けに要る）', reliefFail);
  // 後続の永続化の検査が relief を見るので、入れた状態に戻しておく
  await page.unroute('**/xyz/relief/**');
  await page.evaluate(() => { if (!isOverlayOn('relief')) toggleOverlay('relief'); });
  await page.waitForTimeout(400);

  const wxDefs = await page.evaluate(() => MAP_WEATHER.map(w => ({ id: w.id, kind: w.kind })));
  /* ⚠ **数だけを見ないこと。** 数を合わせるだけの検査は、入れ替わりを見逃す
       （1つ消して1つ足しても通ってしまう）。**顔ぶれで見る。** */
  // v4.116.0 で「風の流れ」（windFlow・粒子）を足した。矢印と同じ場を使う
  // v4.120.0 で「風の流れ（実験）」（windFlowGL・WebGL の PoC）を足した。Canvas 版と並べて比べる
  // v4.152.0 で「雷雨の目安」（thunderHint・#138）も足した（9種）
  // v4.151.0 で「降雪の目安」（snowHint・#131）を足した（風の矢印と同じ格子点に雨・みぞれ・雪の記号）
  // v4.178.0 で「風の強さ（地形）」（windDown・WindNinja の表・ADR-0019）を足した
  const WX_EXPECT = ['radar', 'satellite', 'thunder', 'amedas', 'windFlow', 'windFlowGL', 'windArrows', 'windDown', 'snowHint', 'thunderHint'];
  ok(JSON.stringify(wxDefs.map(w => w.id)) === JSON.stringify(WX_EXPECT),
    '気象レイヤーの顔ぶれ（10種）', wxDefs.map(w => w.id));

  // 降雨レーダー：targetTimes を引いてから basetime/validtime 入りのURLを組む
  await page.evaluate(() => toggleOverlay('radar'));
  await page.waitForTimeout(900);
  const radar = await page.evaluate(() => ({
    on: isOverlayOn('radar'),
    url: overlayTileLayers.radar ? overlayTileLayers.radar._url : null,
    opacity: overlayTileLayers.radar ? overlayTileLayers.radar.options.opacity : null,
    pane: overlayTileLayers.radar ? overlayTileLayers.radar.options.pane : null,
    attribution: document.getElementById('map-attribution').textContent,
  }));
  ok(radar.on && radar.url, '降雨レーダーが載る', radar);
  ok(/20260131120000/.test(radar.url) && /surf\/hrpns/.test(radar.url),
    'targetTimesのbasetime/validtimeでURLを組む', radar.url);
  // ナウキャストだけ別pane。現在地まわりのマスクをここに掛けるため
  ok(radar.pane === 'mapNowcast', 'ナウキャストは専用paneに載る（マスク用に分離）', radar.pane);
  ok(radar.attribution.includes('気象庁'), '出典に気象庁が入る', radar.attribution);

  // 雷は降水とは別のtargetTimes（N2）を見に行く
  await page.evaluate(() => toggleOverlay('thunder'));
  await page.waitForTimeout(900);
  const thunder = await page.evaluate(() => ({
    url: overlayTileLayers.thunder ? overlayTileLayers.thunder._url : null,
    maxNative: overlayTileLayers.thunder ? overlayTileLayers.thunder.options.maxNativeZoom : null,
  }));
  ok(timesHits.some(u => u.includes('targetTimes_N1')), '降水はN1のtargetTimes', timesHits);
  ok(timesHits.some(u => u.includes('targetTimes_N2')), '雷はN2のtargetTimes（降水とは別）', timesHits);
  ok(thunder.url && /20260131123000/.test(thunder.url) && /surf\/thns/.test(thunder.url),
    '雷はN2の時刻でURLを組む', thunder.url);
  ok(thunder.maxNative === 8, '雷はズーム上限が低い（降水より粗いメッシュ）', thunder.maxNative);

  /* ★雷を「雷らしく」見せる（v4.61.0）。べた塗りだと何の色か分からないという指摘。
     マークはタイル画像を読んで塗ってある所にだけ置く。 */
  await page.evaluate(() => leafletMap.setView([36.57, 137.65], 8));
  await page.waitForTimeout(1800);
  const bolts = await page.evaluate(() => {
    const pins = [...document.querySelectorAll('.thunder-pin')];
    const th = overlayTileLayers.thunder, rd = overlayTileLayers.radar;
    // マークが塗ってある所（＝タイルの左上1/4）に乗っているか、画素を読んで確かめる
    const cv = document.createElement('canvas');
    const size = leafletMap.getSize();
    cv.width = size.x; cv.height = size.y;
    const ctx = cv.getContext('2d');
    const ts = th.getTileSize();
    for (const k of Object.keys(th._tiles)) {
      const t = th._tiles[k];
      if (!t || !t.loaded || !t.el || !t.el.naturalWidth) continue;
      const c = th._keyToTileCoords(k);
      const nw = leafletMap.latLngToContainerPoint(leafletMap.unproject(L.point(c.x * ts.x, c.y * ts.y), c.z));
      const se = leafletMap.latLngToContainerPoint(leafletMap.unproject(L.point((c.x + 1) * ts.x, (c.y + 1) * ts.y), c.z));
      ctx.drawImage(t.el, nw.x, nw.y, se.x - nw.x, se.y - nw.y);
    }
    let data = null;
    try { data = ctx.getImageData(0, 0, cv.width, cv.height).data; } catch (e) { /* 読めない */ }
    /* マークの近くに塗りがあるか。真上の1画素で見ると、2つの塗りにまたがるマスの
       重心が「塗りの谷間」に落ちて誤検出するので、マス半分ぶんの範囲で探す。
       画像を読まずに格子状に置いていれば、塗りの無い3/4側にも出るので落ちる。 */
    const R = Math.round(THUNDER_CELL_PX / 2);
    const onPaint = pins.map(p => {
      const r = p.getBoundingClientRect();
      const mr = leafletMap.getContainer().getBoundingClientRect();
      const cxp = Math.round(r.left + r.width / 2 - mr.left);
      const cyp = Math.round(r.top + r.height / 2 - mr.top);
      if (!data) return null;
      for (let y = Math.max(0, cyp - R); y < Math.min(cv.height, cyp + R); y += 3) {
        for (let x = Math.max(0, cxp - R); x < Math.min(cv.width, cxp + R); x += 3) {
          if (data[(y * cv.width + x) * 4 + 3] > 40) return true;
        }
      }
      return false;
    }).filter(v => v !== null);
    return {
      count: pins.length,
      onPaint: onPaint.filter(Boolean).length,
      checked: onPaint.length,
      readable: !!data,
      max: THUNDER_MAX_ICONS,
      thunderGlow: !!th && th.getContainer().classList.contains('wx-glow'),
      radarGlow: !!rd && rd.getContainer().classList.contains('wx-glow'),
      glowFilter: (() => { const e = document.querySelector('.wx-glow'); return e ? getComputedStyle(e).filter : null; })(),
    };
  });
  ok(bolts.readable, '雷タイルの画素が読める（CORSが通っている）', bolts.readable);
  ok(bolts.count > 0 && bolts.count <= bolts.max, '★雷マークが置かれる（上限内）', bolts);
  ok(bolts.checked > 0 && bolts.onPaint === bolts.checked,
    '★雷マークは塗ってある所にだけ置く（画像を読んで位置を決めている）', bolts);
  ok(bolts.count >= 4, '複数の雷域にマークが散る', bolts.count);
  ok(bolts.thunderGlow && !bolts.radarGlow,
    '★ぼかしは雷のレイヤーだけに掛ける（雨雲まで滲ませない）', bolts);
  ok(/blur/.test(bolts.glowFilter || ''), '境目をぼかしている', bolts.glowFilter);

  await page.evaluate(() => toggleOverlay('thunder'));
  await page.waitForTimeout(500);
  const boltsOff = await page.evaluate(() => document.querySelectorAll('.thunder-pin').length);
  ok(boltsOff === 0, '雷を消したら雷マークも消える', boltsOff);
  await page.waitForTimeout(200);

  /* 衛星の雲（ひまわり）。レーダーは降っている所しか映らないので、
     「曇っているが降っていない」を見るのはこちらの役目。 */
  await page.evaluate(() => toggleOverlay('satellite'));
  await page.waitForTimeout(900);
  const SAT_PENDING_DEFINED = await page.evaluate(() =>
    SAT_BANDS.some(b => b.id === 'REP' && b.pending));
  const sat = await page.evaluate(() => ({
    url: overlayTileLayers.satellite ? overlayTileLayers.satellite._url : null,
    pane: overlayTileLayers.satellite ? overlayTileLayers.satellite.options.pane : null,
    chips: [...document.querySelectorAll('.amedas-el')].map(b => b.textContent),
  }));
  ok(sat.url && /himawari\/data\/satimg/.test(sat.url), '衛星タイルはひまわりの配信を見る', sat.url);
  ok(sat.url && /20260131123000/.test(sat.url), '衛星も targetTimes の時刻でURLを組む', sat.url);
  // 時刻表の先頭（＝一番古い実況）を拾うと、実機で雲が大きくずれる
  ok(sat.url && !/20260131110000/.test(sat.url),
    '時刻表の先頭ではなく最新の実況を貼る', sat.url);
  ok(sat.url && /\/jp\/.*\/B13\/TBB\//.test(sat.url), '既定は赤外（B13/TBB）', sat.url);
  /* カラーは実機で配信が虫食いだったので保留（定義は残しつつ出さない）。
     保存済みに残っていても復元しないこと。 */
  ok(!sat.chips.includes('カラー'), '★保留中のカラーはチップに出さない', sat.chips);
  ok(SAT_PENDING_DEFINED, 'カラーの定義自体は残してある（原因が分かれば戻せる）');
  ok(sat.pane === 'mapSat', '衛星は合成用の別pane（雨雲まで一緒に薄まらないように）', sat.pane);
  ok(timesHits.some(u => u.includes('targetTimes_jp')), '衛星は日本域の targetTimes', timesHits);
  ok(sat.chips.includes('赤外') && sat.chips.includes('雲頂'), 'バンド切替のチップが出る', sat.chips);
  ok(satHits.length > 0, '衛星タイルを実際に取りに行っている', satHits.length);

  /* 段階1（#127）：衛星のバンド注記。赤外は低層雲が見えにくい・雲海は予報の雲量に出ないことがある。
     ⚠ 高さの数字（500m・3km 等）は書かない（予報の雲量の高さの定義が未確認。docs/decisions.md 2026-10-02） */
  const satHintIr = await page.evaluate(() => {
    const el = document.querySelector('.sat-hint');
    return el ? el.textContent : null;
  });
  ok(satHintIr && /赤外/.test(satHintIr) && /見分けにくい/.test(satHintIr),
    '★衛星（赤外）の注記：低い雲は見分けにくい', satHintIr);
  ok(satHintIr && /雲海/.test(satHintIr) && /予報の雲量/.test(satHintIr),
    '★衛星の注記：雲海は予報の雲量に出ないことがある（共通）', satHintIr);
  ok(satHintIr && !/\d+\s*(m|km|ｍ)/.test(satHintIr) && !/\d+\s*hPa/.test(satHintIr),
    '★注記に高さの数字を書かない（定義が未確認）', satHintIr);

  /* バンドを変えるとURLと**合成方法**が変わり、選択は保存される。
     ⚠合成はバンドごと。赤外は背景が暗いので screen が効くが、
     色つきの雲頂を screen にすると明るい地図の上で潰れる（カラーで実際に潰れた）。 */
  await page.evaluate(() => {
    window.readSatOuter = () => ({
      blend: getComputedStyle(leafletMap.getPane('mapSatMask')).mixBlendMode,
      filter: getComputedStyle(leafletMap.getPane('mapSatMask')).filter,
      /* ⚠実機で透けたのは「1段・type=linear」だけ。2段でも table でも効かなかった */
      nodes: document.querySelectorAll('#sat-filter-defs feComponentTransfer').length,
      slope: +document.querySelector('#sat-filter-defs feFuncA').getAttribute('slope'),
      intercept: +document.querySelector('#sat-filter-defs feFuncA').getAttribute('intercept'),
      funcType: document.querySelector('#sat-filter-defs feFuncA').getAttribute('type'),
      matrix: (document.querySelector('#sat-filter-defs feColorMatrix')
        .getAttribute('values') || '').trim().split(/\s+/).map(Number),
      // ⚠ 着色は v4.99.0 で撤去。**復活していないこと**を見るために残してある
      tintChips: [...document.querySelectorAll('.sat-tints .amedas-el')].map(b => b.textContent),
    });
  });
  const irBlend = await page.evaluate(() => window.readSatOuter());
  ok(irBlend.blend === 'normal' && /satAlpha/.test(irBlend.filter),
    '★衛星は合成ではなく輝度→透明度で抜く', irBlend);
  // alpha = (輝度 - cut)/(1 - cut)。cutでalpha=0・1でalpha=1になる
  const curveAt = (c, L) => Math.max(0, Math.min(1, c.slope * L + c.intercept));
  ok(Math.abs(curveAt(irBlend, 0.45)) < 0.01 && Math.abs(curveAt(irBlend, 1) - 1) < 0.01,
    '赤外の曲線は0.45以下を透明・白を不透明にする', irBlend);
  /* ⚠形を変えないこと。実機で透けたのは「1段・type=linear」だけで、
     2段に繋いだ版も table にした版も、iOS Safariでフィルタが丸ごと効かなかった */
  ok(irBlend.nodes === 1 && irBlend.funcType === 'linear',
    '★曲線は1段のlinear（実機で効くのはこの形だけ）', irBlend);
  /* 実機の「晴れ」は輝度0.4前後。そこが完全に透けることが要（ベールの原因） */
  ok(curveAt(irBlend, 0.40) === 0,
    '★実機の晴れ（輝度0.40前後）は完全に透ける', { v: curveAt(irBlend, 0.40) });

  /* ⚠ かつてはここで着色を入れてから雲頂へ切り替えていた（「雲頂にも着色を掛ける」
     壊し方を捕まえるため）。着色は v4.99.0 で撤去したので、その手順は要らない。 */
  await page.evaluate(() => setSatBand('SND'));
  await page.waitForTimeout(900);
  const satBand = await page.evaluate(() => Object.assign(readSatOuter(), {
    url: overlayTileLayers.satellite ? overlayTileLayers.satellite._url : null,
    saved: localStorage.getItem('sotoki.map.satBand'),
  }));
  ok(satBand.url && /\/SND\/ETC\//.test(satBand.url), '雲頂に切り替わる（SND/ETC）', satBand.url);
  ok(satBand.saved === 'SND', '選んだバンドが保存される', satBand.saved);
  const satHintSnd = await page.evaluate(() => {
    const el = document.querySelector('.sat-hint');
    return el ? el.textContent : null;
  });
  ok(satHintSnd && /雲頂/.test(satHintSnd) && /雲底は分からない/.test(satHintSnd) && !/見分けにくい/.test(satHintSnd),
    '★バンドを切り替えたら注記も入れ替わる（赤外の注記が残らない）', satHintSnd);
  ok(satHintSnd && /雲海/.test(satHintSnd), '雲頂でも共通の注記（雲海）は残る', satHintSnd);
  ok(Math.abs(curveAt(satBand, 0.40)) < 0.01,
    '★バンドを変えたら曲線も書き換わる（前のバンドのcutが残らない）', satBand);

  ok(satBand.matrix[0] === 1 && satBand.matrix[6] === 1 && satBand.matrix[12] === 1,
    '★雲頂はRGBをそのまま通す（色分けを潰さない）', satBand.matrix.slice(0, 15));

  // 保留中のバンドは指定しても選ばれない
  const repIgnored = await page.evaluate(() => {
    setSatBand('REP');
    return { saved: mapPrefs.satBand,
             url: overlayTileLayers.satellite ? overlayTileLayers.satellite._url : null };
  });
  ok(repIgnored.saved !== 'REP', '★保留中のバンドは指定しても選ばれない', repIgnored);

  await page.evaluate(() => setSatBand('B13'));
  await page.waitForTimeout(700);

  /* 自動更新：時刻表を引き直して新しい basetime のレイヤーに貼り替える。
     雨雲も衛星も数分で更新されるので、開けっぱなしで古い絵のままにしない。 */
  const beforeRefresh = await page.evaluate(() => ({
    radar: overlayTileLayers.radar._url,
    sat: overlayTileLayers.satellite._url,
    interval: WX_REFRESH_MS,
    timerOn: wxRefreshTimer !== null,
  }));
  ok(beforeRefresh.interval === 5 * 60 * 1000, '自動更新は5分間隔', beforeRefresh.interval);
  ok(beforeRefresh.timerOn, '地図を開いている間はタイマーが動く', beforeRefresh.timerOn);
  await page.evaluate(() => refreshWeatherLayers());
  /* ⚠ 固定待ちにしないこと。古いレイヤーが外れるのは新しい方のタイルが
     読めたとき（`onLoad: dropPrev`）で、遅い環境では1秒では終わらない。
     固定1000msにしていたためCIで「3枚残っている」と落ちた。
     逃げ道の `WX_DROP_MS`（8秒）より長く待って、条件が満たされるまで見る。

     ⚠ **上限は WX_DROP_MS から導く。固定値に戻さないこと。**
     `addTimedTileLayer` は `await jmaTimes()` の**あと**に新しいレイヤーを作り、
     そこから逃げ道の8秒を数え始める。外れるのは「refreshから8秒後」ではなく
     「jmaTimes が解決してから8秒後」なので、固定値だと逃げ道より短くなりうる。
     条件が満たされ次第すぐ抜けるので、速い環境では待たされない。 */
  const dropMs = await page.evaluate(() => WX_DROP_MS);
  const wxLayerUrls = () => {
    const a = []; leafletMap.eachLayer(l => { if (l._url && /jmatile|himawari/.test(l._url)) a.push(l._url); }); return a;
  };
  const waitStart = Date.now();
  /* ⚠⚠ **「2枚」だけで抜けない。** 貼り替える前も2枚、雨雲だけ済んで衛星がまだのときも2枚なので、途中で抜けて
     次の瞬間の3枚を見て落ちていた（稀に落ちる原因・CI で待ち 120ms で抜けて1件失敗・2026-12-29）。
     新しい basetime に両方替わったうえで2枚、まで待つ */
  await page.waitForFunction(
    `/20260131121000/.test(overlayTileLayers.radar?._url) && /20260131124000/.test(overlayTileLayers.satellite?._url) && (${wxLayerUrls.toString()})().length === 2`, null, { timeout: dropMs + 12000 },
  ).catch(() => {});   // 落ちたときの中身は下の ok() に出させる
  const waited = Date.now() - waitStart;
  /* ⚠ 落ちたときに**残っているレイヤーのURLと staleWxLayers の中身**を出すこと。
     枚数だけ出していた頃はCIで「3」としか分からず、3枚目が
     「外れ損ねた古いレイヤー」なのか「別種のレイヤー」なのかも切り分けられなかった
     （2026-08-13、CIで2回連続。3回目の再実行では通り、原因不明のまま）。 */
  const afterRefresh = await page.evaluate(() => ({
    radar: overlayTileLayers.radar._url,
    sat: overlayTileLayers.satellite._url,
    layers: (() => { let n = 0; leafletMap.eachLayer(l => { if (l._url && /jmatile|himawari/.test(l._url)) n++; }); return n; })(),
    urls: (() => { const a = []; leafletMap.eachLayer(l => { if (l._url && /jmatile|himawari/.test(l._url)) a.push(l._url); }); return a; })(),
    stale: staleWxLayers.size,
    staleUrls: [...staleWxLayers].map(l => l._url),
    onNow: ['radar', 'satellite', 'thunder'].filter(id => isOverlayOn(id)),
  }));
  ok(/20260131121000/.test(afterRefresh.radar), '更新後は新しいbasetimeで貼り直す', afterRefresh.radar);
  ok(/20260131124000/.test(afterRefresh.sat), '衛星も新しいbasetimeで貼り直す', afterRefresh.sat);
  ok(afterRefresh.layers === 2, '古いレイヤーは残さない（重ならない）',
    { ...afterRefresh, waited, dropMs, budget: dropMs + 12000 });



  // 閉じたらタイマーを止める（見ていない間は通信しない）
  await page.evaluate(() => closeMap());
  await page.waitForTimeout(200);
  const wxTimerStopped = await page.evaluate(() => wxRefreshTimer === null);
  ok(wxTimerStopped, '地図を閉じたら自動更新を止める', wxTimerStopped);
  await page.evaluate(() => openMap());
  await page.waitForTimeout(900);

  await page.evaluate(() => toggleOverlay('satellite'));
  await page.waitForTimeout(200);

  // アメダス：z8以上で実測ピンが出る
  await page.evaluate(() => { leafletMap.setView([36.57, 137.65], 9); toggleOverlay('amedas'); });
  await page.waitForTimeout(1200);
  const amedas = await page.evaluate(() => {
    const pins = [...document.querySelectorAll('.amedas-box')];
    return {
      count: pins.length,
      texts: pins.map(p => p.textContent),
      status: (document.querySelector('.layer-status[data-id="amedas"]') || {}).textContent,
    };
  });
  ok(amedas.count >= 2, 'アメダスの実測ピンが出る', amedas);
  ok(amedas.texts.some(t => /-4\.8/.test(t)), '気温の実測値を出す', amedas.texts);
  ok(!amedas.texts.some(t => /-9\.9/.test(t)), '★気温は 10 分ごとの値（正時の map の古い値で上書きしない）', amedas.texts);
  ok(!amedas.texts.some(t => /正時のみ/.test(t)), '気温を持たない地点（正時の map にしか無い地点）は気温表示では出さない', amedas.texts);
  ok(!amedas.texts.some(t => /雨量のみ/.test(t)),
    '気温を持たない地点（雨量計のみ）は気温表示では出さない', amedas.texts);

  // 表示する要素を切り替えられる
  const byElement = await page.evaluate(async () => {
    const out = {};
    for (const id of ['wind', 'precip', 'snow', 'humidity', 'temp']) {
      setAmedasElement(id);
      await new Promise(r => setTimeout(r, 120));
      out[id] = {
        texts: [...document.querySelectorAll('.amedas-box')].map(p => p.textContent),
        arrows: document.querySelectorAll('.amedas-arrow').length,
        saved: localStorage.getItem('sotoki.map.amedasElement'),
      };
    }
    return out;
  });
  ok(byElement.wind.texts.some(t => /6\.2m\/s/.test(t)), '風速に切り替えられる', byElement.wind.texts);
  ok(byElement.wind.arrows > 0, '風のときは向きの矢印が付く', byElement.wind.arrows);
  ok(byElement.precip.texts.some(t => /3\.5mm/.test(t)) &&
     byElement.precip.texts.some(t => /雨量のみ/.test(t)),
    '降水では雨量計のみの地点も出る', byElement.precip.texts);
  ok(byElement.snow.texts.length === 2 && byElement.snow.texts.some(t => /180cm/.test(t)) && byElement.snow.texts.some(t => /95cm.*正時のみ/.test(t)),
    '★積雪は観測している地点だけ（10 分ごとの map に無い積雪を、正時の map で補う・正時にしか無い地点も出す）', byElement.snow.texts);
  ok(byElement.humidity.texts.some(t => /70%/.test(t)), '湿度に切り替えられる', byElement.humidity.texts);
  ok(byElement.temp.saved === 'temp', '選んだ要素が保存される', byElement.temp.saved);

  // ズームを引くと出さない（点が多すぎるため）。理由をパネルに出す
  await page.evaluate(() => leafletMap.setView([36.57, 137.65], 6));
  await page.waitForTimeout(700);
  const zoomedOut = await page.evaluate(() => ({
    pins: document.querySelectorAll('.amedas-box').length,
    status: (document.querySelector('.layer-status[data-id="amedas"]') || {}).textContent,
  }));
  ok(zoomedOut.pins === 0, 'ズームを引いたらアメダスは出さない', zoomedOut);
  ok(/拡大/.test(zoomedOut.status || ''), '出さない理由を平易な言葉で出す', zoomedOut.status);

  // 風の矢印（leaflet-velocityは使わない＝アニメーションなし）
  await page.evaluate(() => { leafletMap.setView([36.57, 137.65], 9); toggleOverlay('windArrows'); });
  /* ⚠ 固定の待ち（1.2秒）だと手元で3回中2回落ちた（count:0・2026-10-08）。CIでは通っていた。
     矢印が出るまで待つ。出なければ下の ok() に中身を出させる */
  await page.waitForFunction(() => document.querySelectorAll('.wind-box').length > 0, null, { timeout: 10000 })
    .catch(() => {});
  /* ⚠⚠ **画面上の向きで見ること。** 要素自身の transform だけを見ると、
     祖先（回転した #map と、文字を立てるため逆回転する .wind-box）を勘定できず、
     **ヘディングアップで矢印が地図と一緒に回っていなくても素通りする**。
     祖先の transform をすべて掛け合わせて、実際に画面上で何度を向いているかを測る。 */
  await page.evaluate(() => {
    window.__screenDeg = el => {
      let m = new DOMMatrix();
      for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
        const t = getComputedStyle(n).transform;
        if (t && t !== 'none') m = new DOMMatrix(t).multiply(m);
      }
      return ((Math.atan2(m.b, m.a) * 180 / Math.PI) % 360 + 360) % 360;
    };
  });
  const wind = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll('.wind-box')];
    return {
      count: boxes.length,
      rotated: boxes.filter(b => __screenDeg(b.querySelector('.wind-a')) > 0.5).length,
      usesVelocity: typeof L.velocityLayer !== 'undefined',
    };
  });
  ok(wind.count > 0, '風の矢印が出る', wind);
  // count が0だと 0 === 0 で素通りするので、矢印があることも条件に入れる
  ok(wind.count > 0 && wind.rotated === wind.count, '矢印が風向に回っている', wind);
  ok(!wind.usesVelocity, 'leaflet-velocityは使っていない（禁止ライブラリ）');

  // 気象レイヤーはSWのキャッシュ対象に入れない（時間で中身が変わるため）
  const wxHosts = await page.evaluate(() => ({
    nowcast: JMA_NOWCAST_BASE,
  }));
  ok(/www\.jma\.go\.jp/.test(wxHosts.nowcast), 'ナウキャストは気象庁ホスト', wxHosts);

  await page.screenshot({ path: __dirname + '/smoke_mapui.png' });

  /* ================= 5c'. 地図の上の情報を隠す（#185） ================= */
  await page.evaluate(() => {
    closeLayerPanel();
    const q = document.getElementById('map-search-input');
    q.value = '槍'; q.focus();                 // 入力の途中で押したときにキーボードを畳むか
    document.getElementById('map-time').classList.remove('hidden');   // つまみも隠れるかを見るため出しておく
  });
  await page.waitForTimeout(300);
  const DC_HIDE = ['map-search-row', 'map-results', 'map-when', 'map-hint', 'map-rain', 'map-trouble',
    'map-awake', 'map-time', 'map-picked', 'map-fav-slot'];
  // 右のボタン列（6つ）は隠さない（v4.162.0・利用者の指定）
  const DC_KEEP = ['map-attribution', 'btn-map-close', 'btn-declutter',
    'btn-layers', 'btn-orient', 'btn-locate', 'btn-wxmap', 'btn-about'];
  const dcState = () => page.evaluate(({ hide, keep }) => {
    const vis = id => getComputedStyle(document.getElementById(id)).visibility;
    // 中心を突いて、そのボタン自身（か子）に当たるか
    const hit = id => {
      const el = document.getElementById(id), r = el.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!t && (t === el || el.contains(t));
    };
    const b = document.getElementById('btn-declutter').getBoundingClientRect();
    const vw = innerWidth, vh = innerHeight;
    return {
      pressed: document.getElementById('btn-declutter').getAttribute('aria-pressed'),
      hidden: hide.filter(id => vis(id) === 'hidden'),
      keptVisible: keep.filter(id => vis(id) === 'visible'),
      btnHit: hit('btn-declutter'),
      closeHit: hit('btn-map-close'),
      // 隠した検索窓の位置を突くと、下の地図に抜ける（見えない部品が指を奪わない）
      searchHitsMap: (() => {
        const r = document.getElementById('map-search-row').getBoundingClientRect();
        const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return !!t && !!t.closest('#map');
      })(),
      size: [b.width, b.height],
      inView: b.left >= 0 && b.top >= 0 && b.right <= vw && b.bottom <= vh,
      activeIsSearch: document.activeElement === document.getElementById('map-search-input'),
      btnTop: b.top,
    };
  }, { hide: DC_HIDE, keep: DC_KEEP });
  const dcBefore = await dcState();
  ok(dcBefore.pressed === 'false' && dcBefore.hidden.length === 0, '隠す前はすべて見えている', dcBefore);
  await page.evaluate(() => toggleMapDeclutter());
  await page.waitForTimeout(250);
  const dcOn = await dcState();
  ok(dcOn.pressed === 'true', '隠すボタンが押された状態になる', dcOn.pressed);
  ok(JSON.stringify(dcOn.hidden) === JSON.stringify(DC_HIDE), '隠すものがすべて隠れる（時刻のつまみを含む）',
    DC_HIDE.filter(id => !dcOn.hidden.includes(id)));
  ok(dcOn.keptVisible.length === DC_KEEP.length, '★出典・閉じる・右のボタン列（6つ）は見えたまま', DC_KEEP.filter(id => !dcOn.keptVisible.includes(id)));
  ok(dcOn.btnHit, '隠している間も戻すボタンが押せる（elementFromPoint）', dcOn);
  ok(dcOn.closeHit, '隠している間も地図を閉じられる', dcOn);
  ok(dcOn.searchHitsMap, '隠した検索窓の位置は地図に抜ける', dcOn);
  ok(dcOn.size[0] >= 44 && dcOn.size[1] >= 44, '戻すボタンは44px以上', dcOn.size);
  ok(!dcOn.activeIsSearch, '入力の途中で隠したらキーボードを畳む（検索欄からフォーカスを外す）', dcOn);
  ok(dcOn.btnTop === dcBefore.btnTop, '隠してもボタンの位置が動かない', [dcBefore.btnTop, dcOn.btnTop]);
  // 横向きの低い画面でも、戻すボタンが画面に収まり押せる（#184 の前に見ておく）
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(250);
  const dcLand = await dcState();
  ok(dcLand.btnHit && dcLand.inView, '横向きの低い画面でも戻すボタンが押せる', dcLand);
  await page.setViewportSize({ width: 390, height: 800 });
  await page.waitForTimeout(250);
  await page.evaluate(() => toggleMapDeclutter());
  await page.waitForTimeout(250);
  const dcOff = await dcState();
  ok(dcOff.pressed === 'false' && dcOff.hidden.length === 0, 'もう一度押すと元に戻る', dcOff.hidden);
  // 状態は覚えない：隠したまま閉じて開き直すと表示に戻る
  await page.evaluate(() => { toggleMapDeclutter(); closeMap(); openMap(); });
  await page.waitForTimeout(400);
  const dcReopen = await dcState();
  ok(dcReopen.pressed === 'false' && dcReopen.hidden.length === 0, '開き直すと表示に戻る（状態を覚えない）', dcReopen.hidden);
  ok(await page.evaluate(() => { try { return !Object.keys(localStorage).some(k => /declutter/i.test(k)); } catch (e) { return true; } }),
    '隠した状態を端末に保存しない');
  await page.evaluate(() => {
    document.getElementById('map-search-input').value = '';
    document.getElementById('map-time').classList.add('hidden');
  });

  /* ================= 5d. 地図を閉じずに地点を選べる ================= */
  await page.evaluate(() => { closeLayerPanel(); leafletMap.setView([36.57, 137.65], 11); });
  await page.waitForTimeout(300);
  // お気に入り円柱がヘッダーから地図の下へ引っ越していること（実体は1つ）
  const rotary = await page.evaluate(() => {
    const el = document.getElementById('fav-rotary');
    return {
      count: document.querySelectorAll('#fav-rotary').length,
      inMap: document.getElementById('map-fav-slot').contains(el),
      // 「現在地」は右上の丸ボタンに統合した（下部からは消えている）
      gpsBtn: !!document.getElementById('btn-locate'),
      oldGpsBtn: !!document.getElementById('btn-map-gps'),
      gpsH: document.getElementById('btn-locate').getBoundingClientRect().height,
      // 実際に押せるか（高さだけ見ても、上に何かが被っていたら押せない）
      gpsHit: (() => {
        const b = document.getElementById('btn-locate').getBoundingClientRect();
        const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        return !!t && document.getElementById('btn-locate').contains(t);
      })(),
      rotaryHit: (() => {
        const b = el.getBoundingClientRect();
        const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        return !!t && el.contains(t);
      })(),
      width: el.getBoundingClientRect().width,
    };
  });
  /* ================= 5d-1. 地図は全画面（v4.60.0） =================
     以前はヘッダー・検索行・円柱・案内文が画面の3割（201px）を占めていた。
     いまは全部を地図の上に浮かせている。 */
  const full = await page.evaluate(() => {
    const stage = document.getElementById('map-stage').getBoundingClientRect();
    const hit = (x, y) => { const e = document.elementFromPoint(x, y); return e ? (e.id || e.className || e.tagName) : null; };
    const inMap = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && !!e.closest('#map'); };
    const fav = document.getElementById('map-fav-slot').getBoundingClientRect();
    const close = document.getElementById('btn-map-close').getBoundingClientRect();
    const search = document.getElementById('map-search-input').getBoundingClientRect();
    const inside = id => !!document.getElementById(id).closest('#map-overlay');
    return {
      screenH: window.innerHeight,
      stageH: Math.round(stage.height),
      /* 浮いた帯の「外側」は地図に触れる（器が pointer-events を食っていないこと）。
         地図上のマーカー（アメダスのピン等）に当たることもあるので、
         「#map の中かどうか」で見る。浮いた帯が食っていれば #map の外になる */
      centre: inMap(Math.round(stage.left + stage.width / 2), Math.round(stage.top + stage.height / 2)),
      besideFav: inMap(4, Math.round(fav.top + fav.height / 2)),
      underSearch: inMap(Math.round(stage.left + stage.width / 2), Math.round(search.bottom + 60)),
      // 当たった先の名前（落ちたときに何が食っているか分かるように）
      centreHit: hit(Math.round(stage.left + stage.width / 2), Math.round(stage.top + stage.height / 2)),
      besideFavHit: hit(4, Math.round(fav.top + fav.height / 2)),
      // 浮いているもの自体はちゃんと押せる
      closeHit: (() => { const t = document.elementFromPoint(close.left + close.width / 2, close.top + close.height / 2);
                         return !!t && document.getElementById('btn-map-close').contains(t); })(),
      searchHit: (() => { const t = document.elementFromPoint(search.left + search.width / 2, search.top + search.height / 2);
                          return !!t && document.getElementById('map-search-input').contains(t); })(),
      closeH: Math.round(close.height),
      // 出典表記は利用条件。浮かせても見えていること
      attrLinkHit: (() => { const a = document.querySelector('#map-attribution a'); if (!a) return null;
        const r = a.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return hit === a || a.contains(hit) ? true : (hit ? (hit.id || hit.className || hit.tagName) : null); })(),
      attrVisible: (() => { const a = document.getElementById('map-attribution').getBoundingClientRect();
                            return a.width > 0 && a.height > 0 && a.bottom <= window.innerHeight + 1; })(),
      // ★DOMの入れ子が壊れていないこと（他の画面が地図の中に入り込むと見えなくなる）
      rankOutside: !inside('rank-overlay'),
      favOverlayOutside: !inside('fav-overlay'),
      // 標準の +/- は出さない（左上は閉じるボタンの場所）
      zoomCtl: document.querySelectorAll('.leaflet-control-zoom').length,
    };
  });
  ok(full.stageH === full.screenH, '★地図が画面いっぱいを使う（上下の帯を無くした）', full);
  ok(full.centre && full.besideFav && full.underSearch,
    '★浮かせた帯の外側は地図に触れる（器がタップを食わない）', full);
  ok(full.closeHit && full.closeH >= 44, '閉じるボタンが押せる（44px以上）', full);
  ok(full.searchHit, '検索欄が押せる', full.searchHit);
  ok(full.attrVisible, '出典表記が見えている（利用条件）', full.attrVisible);
  ok(full.attrLinkHit === true, '★出典のリンクは押せる（#map-foot の pointer-events: none を打ち消す。パネルを閉じた状態）', full.attrLinkHit);
  /* 出典は円柱の下に横幅いっぱいの細い帯（v4.162.0）。⚠ 全文を出す（切り詰め・横スクロールで隠さない＝利用条件） */
  const attrStrip = await page.evaluate(() => {
    const el = document.getElementById('map-attribution');
    const a = el.getBoundingClientRect(), fav = document.getElementById('map-fav-slot').getBoundingClientRect();
    const st = document.getElementById('map-stage').getBoundingClientRect();
    const cs = getComputedStyle(el);
    const lh = parseFloat(cs.lineHeight);
    const bgA = (cs.backgroundColor.match(/rgba?\(([^)]+)\)/) || [, '0,0,0,1'])[1].split(',').map(Number)[3] ?? 1;
    // 帯の空いたところを突くと地図に抜ける（リンクの無い右端の少し内側）
    const t = document.elementFromPoint(a.right - 3, a.bottom - 2);
    return {
      belowFav: a.top >= fav.bottom - 0.5,
      inFoot: !!el.closest('#map-foot'),
      widthRatio: +(a.width / st.width).toFixed(2),
      lines: Math.round((a.height - 2) / lh),
      clipped: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1,
      nowrap: cs.whiteSpace === 'nowrap', overflowX: cs.overflowX,
      bgAlpha: bgA,
      passThrough: !!t && !!t.closest('#map'),
      bottomIn: a.bottom <= innerHeight + 0.5,
    };
  });
  ok(attrStrip.belowFav && !attrStrip.inFoot, '★出典は円柱の下に置く（地点名の行から外した）', attrStrip);
  ok(attrStrip.widthRatio >= 0.9, '出典は横幅いっぱいの帯', attrStrip.widthRatio);
  ok(attrStrip.lines <= 3, '出典の帯は細い（390px で3行以内）', attrStrip);
  ok(!attrStrip.clipped && !attrStrip.nowrap && attrStrip.overflowX !== 'scroll' && attrStrip.overflowX !== 'auto',
    '★出典は全文を出す（切り詰め・横スクロールで隠さない。利用条件）', attrStrip);
  ok(attrStrip.bgAlpha <= 0.6, '出典の地は薄い（透過）', attrStrip.bgAlpha);
  ok(attrStrip.passThrough, '出典の帯の空いたところは地図に抜ける（帯がタップを食わない）', attrStrip);
  ok(attrStrip.bottomIn, '出典の帯は画面の中に収まる', attrStrip);
  ok(full.rankOutside && full.favOverlayOutside,
    '★他の画面が地図の入れ子に紛れ込んでいない', full);
  ok(full.zoomCtl === 0, 'Leaflet標準の+/-は出さない（左上は閉じるボタン）', full.zoomCtl);

  // 案内文は開いた直後だけ出て、しばらくすると消える（地図を隠し続けない）
  const hintNow = await page.evaluate(() => document.getElementById('map-hint').classList.contains('hidden'));
  await page.evaluate(() => { showMapHint(); });
  const hintShown = await page.evaluate(() => document.getElementById('map-hint').classList.contains('hidden'));
  await page.waitForTimeout(MAP_HINT_WAIT);
  const hintGone = await page.evaluate(() => document.getElementById('map-hint').classList.contains('hidden'));
  ok(!hintShown, '開いた直後は案内文が出る', { hintNow, hintShown });
  ok(hintGone, '★案内文はしばらくすると消える（全画面を地図に譲る）', hintGone);

  /* ================= 5d-2. safe-area（ノッチ／ホームインジケータ） =================
     ⚠v4.60.0 で viewport-fit=cover を入れたのに、ランキングとお気に入りの
     ヘッダーに逃げ幅を入れ忘れ、「ランキング」の文字が時計に重なり ✕ が押せなくなった。
     env() は headless では 0 なので、**変数を差し替えて全画面ぶんまとめて検査する**。 */
  const SA_TOP = 47, SA_BOT = 34;   // iPhoneのノッチ／ホームインジケータ相当
  const safeArea = await page.evaluate(async ([top, bot]) => {
    const root = document.documentElement;
    root.style.setProperty('--sa-top', top + 'px');
    root.style.setProperty('--sa-bottom', bot + 'px');
    await new Promise(r => setTimeout(r, 120));
    // 各画面の「いちばん上にある押せるもの」が、ノッチの下にあり実際に押せること
    closeMap(); closeRank(); closeFav();          // まず全部たたんで本体から見る
    await new Promise(r => setTimeout(r, 250));
    const screens = [
      { name: '本体', open: null, btn: 'btn-map' },
      { name: '地図', open: 'openMap', btn: 'btn-map-close', close: 'closeMap' },
      { name: 'ランキング', open: 'openRank', btn: 'btn-rank-close', close: 'closeRank' },
      { name: 'お気に入り', open: 'openFav', btn: 'btn-fav-close', close: 'closeFav' },
    ];
    const out = [];
    for (const sc of screens) {
      if (sc.open) { window[sc.open](); await new Promise(r => setTimeout(r, 350)); }
      const el = document.getElementById(sc.btn);
      const r = el.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      out.push({
        name: sc.name,
        top: Math.round(r.top),
        clear: r.top >= top,                       // ノッチの下から始まっているか
        hit: !!t && el.contains(t),                // 本当に押せるか
      });
      if (sc.close) { window[sc.close](); await new Promise(r => setTimeout(r, 250)); }
    }
    root.style.removeProperty('--sa-top');
    root.style.removeProperty('--sa-bottom');
    openMap();                                   // 後続の検査のため地図に戻す
    await new Promise(r => setTimeout(r, 400));
    return out;
  }, [SA_TOP, SA_BOT]);
  await page.waitForTimeout(500);
  const sunk = safeArea.filter(x => !x.clear || !x.hit);
  ok(sunk.length === 0,
    '★どの画面も上端の操作がノッチに潜らず押せる（safe-area）', safeArea);
  // 変数を通していない書き方が混ざっていないか（env()直書きは検査をすり抜ける）
  const envDirect = await page.evaluate(() =>
    [...document.querySelectorAll('style')].map(s => s.textContent).join('')
      .match(/env\(safe-area-inset-[a-z]+\)(?!,)/g) || []);
  ok(envDirect.length === 0,
    'safe-area は --sa-top / --sa-bottom を通す（env()の直書きは検査をすり抜ける）', envDirect);

  /* ================= 5d-3. 横向き（#184） =================
     横向きでは地図を画面いっぱい（#map-overlay を fixed）。地図から開く画面は 480px の柱のまま。
     ⚠ このページは hasTouch 無し＝指で触らない窓（pointer: fine）。v4.188.0 のスマホの横向き（#app も全幅）は
       pointer: coarse のときだけなので、ここでは #app は 480px のまま。スマホの横向きは smoke_landscape が見る
     左右のノッチは --sa-left / --sa-right（headless の env() は 0 なので差し替えて見る） */
  const SA_SIDE = 47;
  // グラフは横にスクロールする幅広の canvas なので、横向きにする前の幅と比べる
  const chartWidths = () => page.evaluate(() => [...document.querySelectorAll('#app canvas')]
    .filter(c => c.offsetParent && !c.closest('#map-overlay')).map(c => Math.round(c.getBoundingClientRect().width)).join(','));
  const chartsBefore = await chartWidths();
  await page.setViewportSize({ width: 844, height: 390 });
  const land = await page.evaluate(async side => {
    const root = document.documentElement;
    root.style.setProperty('--sa-left', side + 'px');
    root.style.setProperty('--sa-right', side + 'px');
    if (!isMapOpen()) openMap();
    await new Promise(r => setTimeout(r, 400));
    const W = innerWidth;
    const inside = el => { const r = el.getBoundingClientRect(); return r.left >= side - 0.5 && r.right <= W - side + 0.5; };
    const hit = el => { const r = el.getBoundingClientRect();
      const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (t === el || el.contains(t)); };
    const ids = ['btn-map-close', 'map-search-row', 'map-topleft', 'map-tools', 'map-picked', 'map-attribution'];
    const out = {
      W, stageW: Math.round(document.getElementById('map-stage').getBoundingClientRect().width),
      appW: Math.round(document.getElementById('app').getBoundingClientRect().width),
      outside: ids.filter(id => !inside(document.getElementById(id))),
      // 意図して隠したボタン（横向きの低い画面の 3D・v4.193.0）は数えない
      toolsHit: [...document.querySelectorAll('#map-tools > button')].filter(b => getComputedStyle(b).display !== 'none' && !hit(b)).map(b => b.id),
      map3dHidden: getComputedStyle(document.getElementById('btn-map3d')).display === 'none',
      // 3D は列の左の2列目、「レイヤー」と同じ高さに出る（列を伸ばして「隠す」を押せなくしない）
      map3dBesideLayers: (() => { const m = document.getElementById('btn-map3d').getBoundingClientRect(), l = document.getElementById('btn-layers').getBoundingClientRect();
        return m.right <= l.left + 0.5 && Math.abs(m.top - l.top) < 1; })(),
      // 下の帯（時刻・地点名・円柱・出典）は右のボタン列と重ならない（v4.161.0 の実機で重なった）
      // ⚠ 列の外枠ではなくボタン1つずつと比べる（外枠は横長の「レイヤー」の幅を含み、丸ボタンの下の空きまで数えてしまう）
      bottomOverTools: (() => { const btns = [...document.querySelectorAll('#map-tools > button')].map(b => b.getBoundingClientRect());
        const out = [];
        ['map-time', 'map-picked', 'map-fav-slot', 'map-attribution'].forEach(id => {
          const el = document.getElementById(id); if (!el || el.offsetParent === null) return;
          const r = el.getBoundingClientRect(); if (!r.width) return;
          btns.forEach((t, i) => { if (r.right > t.left && r.left < t.right && r.top < t.bottom && r.bottom > t.top) out.push(id + '×' + i); });
        });
        return out; })(),
      // 出典の帯：横向きでは2行以内で、右のボタン列と重ならない
      attr: (() => { const el = document.getElementById('map-attribution'), a = el.getBoundingClientRect();
        const tools = document.getElementById('map-tools').getBoundingClientRect();
        return { lines: Math.round((a.height - 2) / parseFloat(getComputedStyle(el).lineHeight)),
                 overlapTools: a.top < tools.bottom && a.right > tools.left }; })(),
    };
    // レイヤーパネルの✕
    toggleLayerPanel();
    await new Promise(r => setTimeout(r, 350));
    const lc = document.getElementById('btn-layer-close');
    out.layerClose = { inside: inside(lc), hit: hit(lc) };
    closeLayerPanel();
    await new Promise(r => setTimeout(r, 300));
    // 地図から開く画面は 480px の中央のまま。✕はノッチの外で、地図の上に出ている
    const subs = [
      ['wxmap', () => openWxMap(), 'btn-wxmap-close', 'wxmap-overlay', () => closeWxMap()],
      ['fav', () => openFav(), 'btn-fav-close', 'fav-overlay', () => closeFav()],
      ['rank', () => openRank(), 'btn-rank-close', 'rank-overlay', () => closeRank()],
      ['coord', () => openCoordSheet(36.57, 137.65, '試験'), 'coord-sheet-close', 'coord-sheet', () => closeCoordSheet()],
    ];
    out.subs = [];
    for (const [name, open, closeId, boxId, close] of subs) {
      open();
      await new Promise(r => setTimeout(r, 350));
      const c = document.getElementById(closeId);
      out.subs.push({ name, w: Math.round(document.getElementById(boxId).getBoundingClientRect().width),
        inside: inside(c), hit: hit(c) });
      close();
      await new Promise(r => setTimeout(r, 300));
    }
    return out;
  }, SA_SIDE);
  ok(land.stageW === land.W, '★横向きでは地図が画面の幅いっぱいに広がる', land);
  ok(land.appW <= 480, '指で触らない横長の窓では本体（#app）の幅は480pxのまま（スマホの横向きの全幅は smoke_landscape）', land.appW);
  ok(land.outside.length === 0, '★横向きで地図の部品が左右のノッチに潜らない', land.outside);
  ok(land.toolsHit.length === 0, '横向きで右のボタン列がすべて押せる', land.toolsHit);
  ok(!land.map3dHidden && land.map3dBesideLayers, '★横向きの低い画面でも 3D の入口を出す（「レイヤー」の左隣・2列目。v4.196.0）', land);
  ok(land.attr.lines <= 2 && !land.attr.overlapTools, '横向きで出典の帯は2行以内・右のボタン列と重ならない', land.attr);
  ok(land.bottomOverTools.length === 0, '★横向きで下の帯が右のボタン列と重ならない', land.bottomOverTools);
  // ノッチが左（回転角 90）なら右のボタン列は右端まで寄せる。右（270）なら逃げ幅を取る
  const notchSide = await page.evaluate(async side => {
    const tryAngle = async a => {
      Object.defineProperty(screen, 'orientation', { configurable: true, get: () => ({ angle: a, addEventListener() {} }) });
      applyNotchSide();
      await new Promise(r => setTimeout(r, 100));
      const t = document.getElementById('map-tools').getBoundingClientRect();
      return Math.round(innerWidth - t.right);
    };
    const at90 = await tryAngle(90), at270 = await tryAngle(270);
    delete screen.orientation; applyNotchSide();
    return { at90, at270, side, cls: document.documentElement.className };
  }, SA_SIDE);
  ok(notchSide.at90 === 8, '★ノッチが左なら右のボタン列は右端（8px）まで寄せる', notchSide);
  ok(notchSide.at270 === 8 + SA_SIDE, 'ノッチが右なら右のボタン列はノッチを避ける', notchSide);
  ok(land.layerClose.inside && land.layerClose.hit, '横向きでレイヤーパネルの✕がノッチに潜らず押せる', land.layerClose);
  const badSubs = land.subs.filter(s => s.w > 480 || !s.inside || !s.hit);
  ok(badSubs.length === 0, '地図から開く画面は480pxのままで、✕がノッチに潜らず押せる', land.subs);
  // 地図を開いたまま横にして閉じ、縦に戻すと、グラフの幅は横にする前と同じ
  await page.evaluate(() => closeMap());
  await page.setViewportSize({ width: 390, height: 800 });
  await page.waitForTimeout(500);
  const chartsAfter = await chartWidths();
  ok(chartsBefore.length > 0 && chartsAfter === chartsBefore,
    '横向きのあと縦に戻すと、グラフの幅は元どおり', { chartsBefore, chartsAfter });
  await page.evaluate(() => {
    const root = document.documentElement;
    root.style.removeProperty('--sa-left'); root.style.removeProperty('--sa-right');
    openMap();
  });
  await page.waitForTimeout(400);

  ok(rotary.count === 1, 'お気に入り円柱の実体は1つだけ', rotary.count);
  ok(rotary.inMap, '地図を開くと円柱が地図画面へ移る', rotary);
  ok(rotary.gpsBtn && rotary.gpsH >= 44, '地図に「現在地」ボタンがある（44px以上）', rotary);
  ok(!rotary.oldGpsBtn, '下部の「現在地」ボタンは消えている（右上に統合）', rotary.oldGpsBtn);
  // ★閉じたレイヤーパネルが覆いかぶさって押せなくなっていたことがある
  ok(rotary.gpsHit, '「現在地」ボタンが他の要素に覆われていない', rotary.gpsHit);
  ok(rotary.rotaryHit, 'お気に入り円柱が他の要素に覆われていない', rotary.rotaryHit);
  ok(rotary.width > 100, '円柱は地図の幅を使える', rotary.width);

  /* ピンは長押しでだけ立つ（触れたところにすぐ置かれるのは不快、という指摘 v4.56.0）。
     まず「ただのタップでは動かない」ことを見る。 */
  const box = await page.evaluate(() => {
    const r = document.getElementById('map').getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  const beforeTap = await page.evaluate(() => ({
    ll: leafletMarker.getLatLng(), picked: document.getElementById('map-picked-name').textContent,
  }));
  await page.mouse.click(box.x + 30, box.y - 20);
  await page.waitForTimeout(1000);
  const shortTap = await page.evaluate(() => ({
    ll: leafletMarker.getLatLng(),
    picked: document.getElementById('map-picked-name').textContent,
    hint: document.getElementById('map-hint').classList.contains('flash'),
    hintText: document.getElementById('map-hint').textContent,
    open: document.getElementById('map-overlay').classList.contains('open'),
  }));
  ok(shortTap.ll.lat === beforeTap.ll.lat && shortTap.ll.lng === beforeTap.ll.lng,
    '★ただのタップではピンが動かない', { before: beforeTap.ll, after: shortTap.ll });
  ok(shortTap.picked === beforeTap.picked, 'ただのタップでは地点も変わらない', shortTap.picked);
  ok(shortTap.hint, '押しても何も起きない理由を案内する（長押しの文言を光らせる）', shortTap);
  ok(/長押し/.test(shortTap.hintText), '案内の文言が「長押し」になっている', shortTap.hintText);
  ok(shortTap.open, 'タップで地図は閉じない');

  // 途中で動かしたら取り消す（地図を動かしたいだけのとき）
  await page.mouse.move(box.x - 40, box.y + 10);
  await page.mouse.down();
  await page.waitForTimeout(150);
  await page.mouse.move(box.x - 40 + 40, box.y + 10 + 40);   // SLOPを超えて動かす
  await page.waitForTimeout(600);
  await page.mouse.up();
  await page.waitForTimeout(400);
  const dragged = await page.evaluate(() => leafletMarker.getLatLng());
  ok(dragged.lat === beforeTap.ll.lat && dragged.lng === beforeTap.ll.lng,
    '★押している途中で動かしたらピンは立たない（パンと取り合わない）', dragged);

  // 長押しすると立つ。押している間は輪が出る
  await page.mouse.move(box.x + 30, box.y - 20);
  await page.mouse.down();
  await page.waitForTimeout(200);
  const holding = await page.evaluate(() => ({
    on: document.getElementById('pin-hold').classList.contains('on'),
    dur: document.getElementById('pin-hold').style.animationDuration,
  }));
  ok(holding.on, '押している間は輪が出る（あとどれくらいで確定するか分かる）', holding);
  ok(holding.dur === '500ms', '輪が閉じる時間は PIN_HOLD_MS と同じ', holding.dur);
  await page.waitForTimeout(500);
  await page.mouse.up();
  await page.waitForTimeout(1200);
  const afterTap = await page.evaluate(() => ({
    open: document.getElementById('map-overlay').classList.contains('open'),
    picked: document.getElementById('map-picked-name').textContent,
    loading: getComputedStyle(document.getElementById('loading-overlay')).display,
    ll: leafletMarker.getLatLng(),
    ring: document.getElementById('pin-hold').classList.contains('on'),
  }));
  ok(afterTap.ll.lat !== beforeTap.ll.lat || afterTap.ll.lng !== beforeTap.ll.lng,
    '★長押しならピンが立つ', { before: beforeTap.ll, after: afterTap.ll });
  ok(!afterTap.ring, '確定したら輪は消える', afterTap.ring);
  ok(afterTap.open, '★地点を選んでも地図は閉じない');
  ok(afterTap.picked && afterTap.picked !== '—', '選んだ地点の名前が出る', afterTap.picked);
  ok(afterTap.loading === 'none', '地図を覆う読込オーバーレイを出さない', afterTap.loading);

  // 円柱で地点を選ぶと、一瞬で飛ばずになめらかに寄る
  const fly = await page.evaluate(() => {
    const calls = [];
    const orig = leafletMap.flyTo.bind(leafletMap);
    leafletMap.flyTo = (ll, z, o) => { calls.push({ ll, z, o }); return orig(ll, z, o); };
    selectFav(36.7583, 137.7583, '白馬岳');
    return { calls, open: document.getElementById('map-overlay').classList.contains('open') };
  });
  ok(fly.calls.length === 1, '円柱の選択でflyToが呼ばれる（setViewの瞬間移動ではない）', fly.calls);
  ok(fly.calls[0] && fly.calls[0].o && fly.calls[0].o.duration > 0, 'アニメーション時間が指定されている', fly.calls[0]);
  ok(fly.open, '円柱で選んでも地図は開いたまま');
  await page.waitForTimeout(1200);
  // #216：選んだら FAV_GO_ZOOM まで寄る。すでにそれより拡大していれば縮めない
  const favZoom = await page.evaluate(async () => {
    const z1 = leafletMap.getZoom();
    leafletMap.setZoom(17, { animate: false });
    selectFav(36.2899, 137.6480, '常念岳');
    await new Promise(r => setTimeout(r, 1200));
    const z2 = leafletMap.getZoom();
    return { z1, z2, go: FAV_GO_ZOOM };
  });
  ok(favZoom.z1 === favZoom.go, '★円柱で選ぶと FAV_GO_ZOOM まで寄る（#216）', favZoom);
  ok(favZoom.z2 === 17, '★すでに拡大していれば縮めない', favZoom);

  // 閉じると円柱は元の場所（グラフ画面の最下段 #fav-bar-slot。v4.105.0 でヘッダーから移した）へ戻る
  await page.evaluate(() => closeMap());
  await page.waitForTimeout(300);
  const rotaryHome = await page.evaluate(() => ({
    inSlot: document.getElementById('fav-bar-slot').contains(document.getElementById('fav-rotary')),
    count: document.querySelectorAll('#fav-rotary').length,
  }));
  ok(rotaryHome.inSlot && rotaryHome.count === 1, '地図を閉じると円柱はグラフ画面の最下段へ戻る', rotaryHome);
  await page.evaluate(() => openMap());
  await page.waitForTimeout(600);

  /* ================= 5e. 現在地の追跡とヘディングアップ ================= */
  await page.evaluate(() => { if (mapHeadingUp) setHeadingUp(false); if (geoWatchId != null) stopTracking(); });

  /* 現在地ボタンは押すたびに off → 現在地へ → 追跡 → off と回る（v4.58.0） */
  const locOff = await page.evaluate(() => ({
    mode: document.getElementById('btn-locate').dataset.mode,
    badge: getComputedStyle(document.getElementById('locate-badge')).display,
  }));
  ok(locOff.mode === 'off' && locOff.badge === 'none', '最初は何もしていない状態', locOff);

  await page.click('#btn-locate');
  await page.waitForTimeout(900);
  const locOnce = await page.evaluate(() => ({
    mode: document.getElementById('btn-locate').dataset.mode,
    watching: geoWatchId != null,
    follow: mapFollow,
    badge: getComputedStyle(document.getElementById('locate-badge')).display,
    // 現在地マーカーは矢尻（.me-arrow）。方位がまだ取れていない間だけ丸（.me-dot）
    dot: document.querySelectorAll('.me-dot, .me-arrow').length,
    circle: !!meCircle,
    picked: document.getElementById('map-picked-name').textContent,
    // ★追跡中は選択地点のピンを出さない（自位置は矢尻で分かる）
    pinShown: leafletMarker.getElement().style.display !== 'none',
    // 現在地マーカーは「選択地点のピン」とは別物
    separateFromPin: !!meMarker && !!leafletMarker && meMarker !== leafletMarker,
  }));
  ok(locOnce.mode === 'once' && locOnce.watching, '1回目は現在地へ寄る', locOnce);
  ok(locOnce.follow === false, '1回目はまだ追跡しない（見に行くだけ）', locOnce.follow);
  ok(locOnce.badge === 'none', '追跡していないので隅の印は出ない', locOnce.badge);
  ok(locOnce.dot === 1 && locOnce.circle, '現在地マーカーと誤差の輪が出る', locOnce);
  ok(locOnce.separateFromPin, '現在地は選択地点のピンとは別のマーカー', locOnce.separateFromPin);
  ok(!locOnce.pinShown, '★追跡中は選択地点のピンを出さない', locOnce.pinShown);
  ok(locOnce.picked && locOnce.picked !== '—',
    '★現在地ボタンで地点も選べる（下部の「現在地」ボタンの役目を引き継ぐ）', locOnce.picked);

  await page.click('#btn-locate');
  await page.waitForTimeout(700);
  const locFollow = await page.evaluate(() => ({
    mode: document.getElementById('btn-locate').dataset.mode,
    follow: mapFollow,
    badge: getComputedStyle(document.getElementById('locate-badge')).display,
    pressed: document.getElementById('btn-locate').getAttribute('aria-pressed'),
  }));
  ok(locFollow.mode === 'follow' && locFollow.follow === true, '★2回目で追跡モードになる', locFollow);
  ok(locFollow.badge !== 'none', '★追跡中はボタンの隅に印が出る', locFollow.badge);
  ok(locFollow.pressed === 'true', '押されている状態として読み上げる', locFollow.pressed);

  await page.click('#btn-locate');
  await page.waitForTimeout(400);
  const locBack = await page.evaluate(() => ({
    mode: document.getElementById('btn-locate').dataset.mode,
    watching: geoWatchId != null,
    dot: document.querySelectorAll('.me-dot, .me-arrow').length,
    pinShown: leafletMarker.getElement().style.display !== 'none',
  }));
  ok(locBack.mode === 'off' && !locBack.watching && locBack.dot === 0,
    '3回目で解除される（マーカーも消える）', locBack);
  ok(locBack.pinShown, '追跡をやめたら選択地点のピンが戻る', locBack.pinShown);

  /* --- 現在地で寄る倍率（v4.186.0）。それまでは 12／13 で、z10 で開いた地図から押しても広域のままだった（利用者の報告） --- */
  const locZoom = await page.evaluate(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const keep = { c: leafletMap.getCenter(), z: leafletMap.getZoom() };
    const out = { go: LOCATE_GO_ZOOM };
    // 1回目（現在地へ）：z10 から押しても寄る
    leafletMap.setView([36.2, 137.9], 10, { animate: false });
    setLocateMode('once'); await wait(1600);
    out.once = leafletMap.getZoom();
    // 追跡へ：引いてあっても寄る。⚠ 選択地点のピンは動かさない
    leafletMap.setZoom(12, { animate: false });
    const pin0 = leafletMarker.getLatLng();
    setLocateMode('follow'); await wait(1400);
    out.follow = leafletMap.getZoom();
    out.pinKept = leafletMarker.getLatLng().equals(pin0);
    // 追跡中に自分で引いたら、次の測位では寄り直さない（倍率を変えずに追う）
    leafletMap.setZoom(13, { animate: false });
    onGeoUpdate({ coords: { latitude: 36.57, longitude: 137.65, accuracy: 25 } }); await wait(800);
    out.noRezoom = leafletMap.getZoom();
    stopTracking();
    // 現在地がまだ無いまま追跡に入る（ヘディングアップから直に入ったとき）：最初の測位で寄る
    leafletMap.setView([36.2, 137.9], 11, { animate: false });
    setLocateMode('follow');
    out.pending = locateZoomPending; await wait(1800);
    out.first = leafletMap.getZoom();
    out.pendingAfter = locateZoomPending;
    stopTracking();
    // 現在地を一度押した後（once）に地図を引いてからヘディングアップへ：追跡に入る時に寄る
    // （方位センサーが使えず向きが変わらなくても、寄るのは先に起きる）
    setLocateMode('once'); await wait(1600);
    leafletMap.setZoom(11, { animate: false });
    const al = window.alert; window.alert = () => {};
    await toggleOrientation(); await wait(1400);
    window.alert = al;
    out.headingFromOnce = leafletMap.getZoom();
    out.headingMode = locateMode;
    stopTracking();
    // すでに拡大していれば縮めない
    leafletMap.setView([36.2, 137.9], 17, { animate: false });
    setLocateMode('once'); await wait(1600);
    out.keep17 = leafletMap.getZoom();
    stopTracking();
    // 百名山の△を地図で押したときは寄せない（山域を見ている途中の操作）
    leafletMap.setView(keep.c, 10, { animate: false });
    const calls = []; leafletMap.flyTo = function (ll, z) { calls.push(z); return this; };
    pickMapPoint(state.lat, state.lon, state.locationName, state.summitElev);
    delete leafletMap.flyTo;
    out.tri = calls[0];
    leafletMap.setView(keep.c, keep.z, { animate: false });
    return out;
  });
  ok(locZoom.go === 16 && locZoom.once === 16, '★★現在地ボタン（1回目）で z16 まで寄る', locZoom);
  ok(locZoom.follow === 16, '★★追跡に切り替えても z16 まで寄る', locZoom);
  ok(locZoom.pinKept, '★追跡で寄るとき、選択地点のピンは動かさない', locZoom);
  ok(locZoom.noRezoom === 13, '★追跡中に自分で引いた倍率は、次の測位で戻さない', locZoom);
  ok(locZoom.pending === true && locZoom.first === 16 && locZoom.pendingAfter === false, '★★現在地がまだ無いまま追跡に入っても、最初の測位で z16 まで寄る', locZoom);
  ok(locZoom.headingMode === 'follow' && locZoom.headingFromOnce === 16, '★★現在地を押した後にヘディングアップへ入っても z16 まで寄る', locZoom);
  ok(locZoom.keep17 === 17, '★すでに拡大していれば縮めない', locZoom);
  ok(locZoom.tri === 11, '★百名山の△を押したときは寄せない（11 のまま）', locZoom);

  // 以降のヘディングアップの検査のため、追跡に戻しておく
  await page.click('#btn-locate');
  await page.waitForTimeout(700);
  await page.click('#btn-locate');
  await page.waitForTimeout(700);
  const tracking = await page.evaluate(() => ({ watching: geoWatchId != null, follow: mapFollow }));
  ok(tracking.watching && tracking.follow, '追跡が始まる', tracking);

  /* ★追跡中に地点を選んだら追従をやめること。
     やめないと、選んだ地点へ飛んだ数秒後に**次のGPS更新で現在地へ引き戻される**
     （円柱で地域を選ぶと一度飛んでから戻る、という報告の正体）。
     現在地の点は残したいので、追跡ごと切らず 'once' に落とす。 */
  const followPick = await page.evaluate(async () => {
    const far = [35.36, 138.73];                 // 現在地(36.57,137.65)から十分離れた所
    selectFav(far[0], far[1], '遠くの山');
    await new Promise(r => setTimeout(r, 1200));
    const afterPick = leafletMap.getCenter();
    // 次のGPS更新が来た体で、引き戻されないことを見る
    onGeoUpdate({ coords: { latitude: 36.57, longitude: 137.65, accuracy: 20 } });
    await new Promise(r => setTimeout(r, 900));
    const afterGeo = leafletMap.getCenter();
    return {
      mode: document.getElementById('btn-locate').dataset.mode,
      follow: mapFollow, watching: geoWatchId != null,
      dot: document.querySelectorAll('.me-dot, .me-arrow').length,
      pinShown: leafletMarker.getElement().style.display !== 'none',
      movedToPick: Math.abs(afterPick.lat - far[0]) < 0.05,
      pulledBack: Math.abs(afterGeo.lat - 36.57) < 0.05,
      drift: Math.abs(afterGeo.lat - afterPick.lat),
    };
  });
  ok(followPick.movedToPick, '選んだ地点へ寄る', followPick);
  ok(followPick.follow === false && followPick.mode === 'once',
    '★地点を選んだら追従はやめる（現在地の表示は残す）', followPick);
  ok(followPick.watching && followPick.dot === 1, '追跡そのものは切らない（点は出たまま）', followPick);
  ok(followPick.pinShown,
    '★自分で地点を選んだときは、追跡中でもピンを出し直す（何を選んだか分かるように）', followPick);
  ok(!followPick.pulledBack && followPick.drift < 0.02,
    '★次のGPS更新が来ても現在地へ引き戻されない', followPick);

  // 拡大縮小の基準点も、追従していないなら現在地に引っぱられない
  const zoomAnchorAway = await page.evaluate(() => {
    const c = leafletMap.getCenter();
    const a = zoomAnchor(leafletMap);
    return { anchorLat: a.lat, centerLat: c.lat, myLat: myPos ? myPos.lat : null };
  });
  ok(Math.abs(zoomAnchorAway.anchorLat - zoomAnchorAway.centerLat) < 0.02,
    '★追従していないなら拡大の基準点も現在地に引っぱられない', zoomAnchorAway);

  // 以降のヘディングアップの検査のため、追跡に戻す
  await page.evaluate(() => setLocateMode('follow'));
  await page.waitForTimeout(700);

  // ノースアップのときの方位環の色（ヘディングアップと見分けが付くかの比較用）
  const northRim = await page.evaluate(() => {
    const r = document.querySelector('.orient-rim');
    return getComputedStyle(r).stroke;
  });
  const northRing = await page.evaluate(() =>
    document.getElementById('orient-ring').getAttribute('transform'));
  ok(/rotate\(0/.test(northRing || ''), 'ノースアップではNは真上（環は回らない）', northRing);

  // ヘディングアップ：地図が回り、手動パンは止まり、ラベルは逆回転で立つ
  const heading = await page.evaluate(async () => {
    // 方位センサーの許可ダイアログはこの環境に無いので、そのままイベントを流す
    await toggleOrientation();
    const ev = new Event('deviceorientation');
    ev.webkitCompassHeading = 90;          // 東を向いている
    window.dispatchEvent(ev);
    await new Promise(r => setTimeout(r, 200));
    const stage = document.getElementById('map-stage');
    return {
      headingUp: mapHeadingUp,
      rotation: mapRotationDeg,
      mapTransform: document.getElementById('map').style.transform,
      counterRot: getComputedStyle(stage).getPropertyValue('--map-rot').trim(),
      dragging: leafletMap.dragging.enabled(),
      rotating: stage.classList.contains('rotating'),
      // 方位バッジ：環は北へ向いて回り、Nの文字だけは立てておく
      ring: document.getElementById('orient-ring').getAttribute('transform'),
      nLabel: document.getElementById('orient-n-label').getAttribute('transform'),
      rimColor: getComputedStyle(document.querySelector('.orient-rim')).stroke,
      // スマホの絵は回らない（＝手に持っている端末の向き）
      phoneRotated: !!document.querySelector('.orient-phone').getAttribute('transform'),
      pressed: document.getElementById('btn-orient').getAttribute('aria-pressed'),
    };
  });
  ok(heading.headingUp, 'ヘディングアップに切り替わる', heading);
  ok(heading.rotation === -90, '東を向いたら地図は-90度回る（進行方向が上）', heading.rotation);
  ok(/rotate\(-90deg\)/.test(heading.mapTransform), '地図にrotateが掛かる', heading.mapTransform);
  ok(heading.counterRot === '90deg', '自前ラベルは逆回転で立てる', heading.counterRot);
  ok(heading.dragging === false, '★回転中は手動パンを止める（座標がねじれるため）', heading.dragging);
  /* ★方位バッジ（スーパー地形のような見た目）。ヘディングアップだと
     Nが真横を向くので、ノースアップとの違いが一目で分かる */
  ok(/rotate\(-90/.test(heading.ring || ''), '★方位環が北の方へ回る（東を向けば-90度）', heading.ring);
  ok(/rotate\(90/.test(heading.nLabel || ''), 'Nの文字だけは逆回転で立てる（読めるように）', heading.nLabel);
  ok(!heading.phoneRotated, '★スマホの絵は回さない（端末の向きを表すため）', heading.phoneRotated);
  ok(heading.pressed === 'true', 'ヘディングアップ中だと分かる状態にする', heading.pressed);
  ok(heading.rimColor !== northRim, '★ヘディングアップでは方位環の色が変わる', { heading: heading.rimColor, north: northRim });
  ok(heading.rotating, '地図の実体を広げるクラスが付く');

  /* 横向き（#184）：センサーの方位は端末の上端が基準なので、画面の回転ぶんを足す。
     端末を反時計回りに90°（screen.orientation.angle=90）回して北を向くと、画面の上は東 */
  const landHeading = await page.evaluate(async () => {
    const fire = h => { const ev = new Event('deviceorientation'); ev.webkitCompassHeading = h; window.dispatchEvent(ev); };
    Object.defineProperty(screen, 'orientation', { configurable: true, get: () => ({ angle: 90 }) });
    fire(0);
    await new Promise(r => setTimeout(r, 100));
    const at90 = headingDeg;
    Object.defineProperty(screen, 'orientation', { configurable: true, get: () => ({ angle: 270 }) });
    fire(30);
    await new Promise(r => setTimeout(r, 100));
    const at270 = headingDeg;
    delete screen.orientation;               // 元の getter（Screen.prototype）に戻す
    fire(90);                                // 後の検査のため、東向き・縦に戻す
    await new Promise(r => setTimeout(r, 100));
    return { at90, at270, back: headingDeg, angleNow: screenAngle() };
  });
  ok(landHeading.at90 === 90 && landHeading.at270 === 300,
    '横向きでは画面の回転ぶんを方位に足す（90°→+90・270°→+270）', landHeading);
  ok(landHeading.back === 90 && landHeading.angleNow === 0, '縦に戻せば補正は0', landHeading);

  /* 横向きで回転角の2つの取り口が食い違うとき（v4.183.1）：iOS のホーム画面の PWA で、横にしても
     ヘディングアップの地図が横へ流れた（回転角が 0 のままだった見込み）。画面の縦横と合う方を採る */
  const vp0 = page.viewportSize();
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(300);
  const mixed = await page.evaluate(async () => {
    const fire = h => { const ev = new Event('deviceorientation'); ev.webkitCompassHeading = h; window.dispatchEvent(ev); };
    const prevHeading = headingDeg;      // ⚠ 後の検査（矢尻・タップの補正）のため、最後に方位と回転を戻す
    Object.defineProperty(window, 'orientation', { configurable: true, get: () => 90 });
    Object.defineProperty(screen, 'orientation', { configurable: true, get: () => ({ angle: 0, addEventListener() {} }) });
    const a1 = screenAngle();
    fire(0);
    await new Promise(r => setTimeout(r, 100));
    const h1 = headingDeg;
    Object.defineProperty(window, 'orientation', { configurable: true, get: () => 0 });
    Object.defineProperty(screen, 'orientation', { configurable: true, get: () => ({ angle: 270, addEventListener() {} }) });
    const a2 = screenAngle();
    delete window.orientation; delete screen.orientation;
    /* 回した地図が画面の四隅を覆う（横向きで 45° 回しても黒く欠けない） */
    applyMapRotation(-45);
    await new Promise(r => setTimeout(r, 100));
    const st = document.getElementById('map-stage').getBoundingClientRect();
    const m = document.getElementById('map');
    const side = m.offsetWidth, cx = st.left + st.width / 2, cy = st.top + st.height / 2;
    // 回した正方形の中か：中心から見た座標を地図の向きへ戻して、半辺に収まるか
    const inside = (x, y) => {
      const t = 45 * Math.PI / 180, dx = x - cx, dy = y - cy;
      const u = dx * Math.cos(t) - dy * Math.sin(t), v = dx * Math.sin(t) + dy * Math.cos(t);
      return Math.abs(u) <= side / 2 && Math.abs(v) <= side / 2;
    };
    const corners = [[st.left, st.top], [st.right, st.top], [st.left, st.bottom], [st.right, st.bottom]].map(([x, y]) => inside(x, y));
    const square = m.offsetWidth === m.offsetHeight;
    fire(prevHeading);                   // 縦（回転角 0）で元の方位に戻す＝地図の回転も元どおり
    await new Promise(r => setTimeout(r, 100));
    return { a1, h1, a2, corners, square, side, stage: [st.width, st.height], restored: [headingDeg, mapRotationDeg] };
  });
  await page.setViewportSize(vp0);
  await page.waitForTimeout(300);
  ok(mixed.a1 === 90 && mixed.h1 === 90, '★★横なのに一方の回転角が 0 のままでも、画面の縦横と合う方（90）を足す', mixed);
  ok(mixed.a2 === 270, '★逆の食い違い（window.orientation が 0）でも合う方（270）を採る', mixed);
  ok(mixed.square && mixed.corners.every(Boolean), '★★横向きで地図を回しても画面の四隅が欠けない（対角線の正方形）', mixed);

  /* ★自位置は車のナビと同じ矢尻で描く（進行方向が一目で分かるように）。
     方位が取れたら丸（.me-dot）から矢尻（.me-arrow）へ入れ替わる。 */
  const arrowUp = await page.evaluate(() => {
    const a = document.querySelector('.me-arrow');
    return {
      arrow: !!a, dot: document.querySelectorAll('.me-dot').length,
      known: headingKnown,
      rot: a ? a.style.transform : '',
      画面上の向き: a ? +__screenDeg(a).toFixed(1) : null,
      headingDeg, mapRotationDeg,
      w: a ? Math.round(a.getBoundingClientRect().width) : 0,
      // 矢尻の重心が現在地に来るよう、marginで持ち上げてある
      shifted: a ? getComputedStyle(a).marginTop : '',
    };
  });
  ok(arrowUp.arrow && arrowUp.dot === 0 && arrowUp.known,
    '★方位が取れたら現在地は矢尻になる（丸は出さない）', arrowUp);
  /* ⚠⚠ **要素自身の transform を見ないこと。** 矢尻は Leaflet のマーカー＝
     回転した `#map` の中にあるので、**自分の transform が 0deg でも画面では回っている**。
     以前この検査は `a.style.transform` が `rotate(0deg)` であることだけを見ており、
     ヘディングアップで**矢尻が真後ろを向く不具合を通していた**（実機で指摘）。
     必ず祖先ぶんを掛け合わせた**画面上の向き**で見る。 */
  const near = (a, b, tol) => Math.abs(((a - b + 540) % 360) - 180) <= tol;
  ok(near(arrowUp.画面上の向き, 0, 1),
    '★★★ヘディングアップでは矢尻は画面で常に上を向く', arrowUp);

  /* ⚠⚠ **風向の矢印は地図と一緒に回ること。**
     風向は地理的な向きなので、ヘディングアップで地図が回ったら矢印も回らなければ
     指す方角が変わってしまう。⚠ 箱（.wind-box）は文字を立てるため逆回転しており、
     中の矢印は**放っておくと地図の回転を失う**（実際にそうなっていた）。
     ⚠ 「回っているか」だけを見る検査では拾えない。**指定した風向と一致するか**を見る。 */
  await page.evaluate(() => {
    if (!document.querySelector('.wind-a')) toggleOverlay('windArrows');
  });
  await page.waitForTimeout(1000);
  const windRot = await page.evaluate(() => {
    const arrows = [...document.querySelectorAll('.wind-a')];
    return {
      count: arrows.length, mapRotationDeg,
      ずれ: arrows.slice(0, 8).map(a => {
        const want = parseFloat(a.style.getPropertyValue('--wind-deg')) + mapRotationDeg;
        const got = __screenDeg(a);
        return +(((got - want + 540) % 360) - 180).toFixed(1);
      }),
    };
  });
  ok(windRot.count > 0, '前提: 風の矢印が出ている（検査が空振りしていない）', windRot);
  ok(windRot.mapRotationDeg !== 0, '前提: 地図が回っている（空振りでない）', windRot);
  ok(windRot.ずれ.every(d => Math.abs(d) <= 1),
    '★★★風向の矢印が地図と一緒に回る（ヘディングアップでも方角が合う）', windRot);
  ok(arrowUp.w >= 24, '矢尻は指で見て分かる大きさ', arrowUp.w);
  ok(parseFloat(arrowUp.shifted) < 0, '重心を現在地に合わせて持ち上げている', arrowUp.shifted);

  // ★回転中でもタップした場所が正しく取れること（補正が効いているか）
  const rotTap = await page.evaluate(() => {
    const c = leafletMap.getContainer();
    const r = c.getBoundingClientRect();
    // 画面上でコンテナ中心から右へ100pxの位置をタップしたことにする
    const fake = { clientX: r.left + r.width / 2 + 100, clientY: r.top + r.height / 2 };
    const p = leafletMap.mouseEventToContainerPoint(fake);
    return { x: Math.round(p.x - c.clientWidth / 2), y: Math.round(p.y - c.clientHeight / 2) };
  });
  // -90度回した地図で画面右は、地図座標では下（+y）にあたる
  ok(Math.abs(rotTap.x) <= 1 && Math.abs(rotTap.y - 100) <= 1,
    '回転中のタップ座標が逆回転で補正される', rotTap);

  // 北向きに戻す
  await page.evaluate(() => setHeadingUp(false));
  await page.waitForTimeout(200);
  const northUp = await page.evaluate(() => ({
    headingUp: mapHeadingUp,
    rotation: mapRotationDeg,
    dragging: leafletMap.dragging.enabled(),
    ring: document.getElementById('orient-ring').getAttribute('transform'),
    rimColor: getComputedStyle(document.querySelector('.orient-rim')).stroke,
    pressed: document.getElementById('btn-orient').getAttribute('aria-pressed'),
  }));
  ok(!northUp.headingUp && northUp.rotation === 0, 'ノースアップに戻る', northUp);
  ok(northUp.dragging === true, '戻したら手動パンが復活する', northUp.dragging);
  ok(/rotate\(0/.test(northUp.ring || ''), '戻したらNも真上へ戻る', northUp.ring);
  ok(northUp.rimColor === northRim && northUp.pressed === 'false',
    '戻したら方位環の色も元に戻る', northUp);

  // ノースアップでは矢尻が方位のぶん回る（東を向いていれば右向き＝90度）
  const arrowNorth = await page.evaluate(() => {
    const a = document.querySelector('.me-arrow');
    return { rot: a ? a.style.transform : '', heading: headingDeg };
  });
  ok(/rotate\(90(\.0)?deg\)/.test(arrowNorth.rot),
    '★ノースアップでは矢尻が方位のぶん回る（東を向けば右）', arrowNorth);

  // ★雨雲の中でも自位置が分かるよう、現在地のまわりだけ雨雲を抜く
  const spot = await page.evaluate(() => {
    const host = leafletMap.getPane('mapNowcastMask');
    const tiles = leafletMap.getPane('mapNowcast');
    const hr = host.getBoundingClientRect(), size = leafletMap.getSize();
    return {
      mask: host.style.maskImage || host.style.webkitMaskImage,
      tileMask: tiles.style.maskImage || tiles.style.webkitMaskImage,
      hostW: Math.round(hr.width), hostH: Math.round(hr.height),
      sizeX: size.x, sizeY: size.y,
      // マーカーは別paneなので抜かれない
      markerPane: meMarker.options.pane,
      nowcastPane: overlayTileLayers.radar ? overlayTileLayers.radar.options.pane : null,
    };
  });
  ok(/radial-gradient/.test(spot.mask || ''), '現在地のまわりにマスクが掛かる', spot.mask);
  ok(/rgba\(0, ?0, ?0, ?0\)/.test(spot.mask || ''), 'マスクの中心は透明（雨雲が抜ける）', spot.mask);
  ok(spot.markerPane === 'mapWeather' && spot.nowcastPane === 'mapNowcast',
    '現在地マーカーと雨雲は別pane（マーカーごと消さないため）', spot);
  /* ★マスクは「実寸のある箱」にしか効かない。Leafletのpaneは0×0なので、
     paneに直接掛けると塗り領域が無くレイヤーが丸ごと消える（実際に出した不具合）。
     入れ物を挟んで画面ぶんの寸法を持たせていること。 */
  ok(spot.hostW === spot.sizeX && spot.hostH === spot.sizeY,
    '★マスクを掛ける入れ物が画面と同じ実寸を持つ（0×0だとレイヤーごと消える）', spot);
  ok(!spot.tileMask, 'タイルのpane自体にはマスクを掛けない（0×0なので消える）', spot.tileMask);

  /* ★画素で確かめる。追跡のon/offで、離れた場所の雨雲は変わってはいけない
     （「追跡をonにするとレイヤーが変わる」という指摘の正体がこれだった）。 */
  await page.evaluate(() => {
    // 点で描くレイヤーは消しておく（矢印やピンが混ざると雨雲の変化と見分けられない）
    if (isOverlayOn('amedas')) toggleOverlay('amedas');
    if (isOverlayOn('windArrows')) toggleOverlay('windArrows');
    stopTracking();
    leafletMap.setView([36.57, 137.65], 11);      // 現在地と同じ中心＝追跡でも地図は動かない
  });
  await page.waitForTimeout(1500);
  const mapBox = await page.evaluate(() => {
    const r = document.getElementById('map').getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
  });
  const cx = Math.round(mapBox.x + mapBox.w / 2), cy = Math.round(mapBox.y + mapBox.h / 2);
  /* 遠く（穴の外＝中心から200px下）と、穴の中だがマーカーには掛からない場所。
     穴はマーカーのすぐ外側だけなので（v4.59.0で縮小）、近い方は中心の20px左を見る。
     方位の扇は右を向いている（先の検査で東を向けたまま）ので左が安全。 */
  const farClip = { x: cx - 12, y: cy + 190, width: 24, height: 24 };
  const nearClip = { x: cx - 23, y: cy - 3, width: 6, height: 6 };
  // 標本の場所に他の要素が乗っていないことを先に確かめる（乗っていると比較が無意味になる）
  const onTop = await page.evaluate(pts => pts.map(([x, y]) => {
    const e = document.elementFromPoint(x, y);
    return e ? (e.id || e.className || e.tagName) : null;
  }), [[cx, cy + 202], [cx - 20, cy]]);
  ok(onTop.every(t => t === 'map'), '画素を比べる場所に他の要素が乗っていない', onTop);
  const farOff = await page.screenshot({ clip: farClip });
  const nearOff = await page.screenshot({ clip: nearClip });
  await page.evaluate(() => startTracking());
  await page.waitForTimeout(1200);
  const farOn = await page.screenshot({ clip: farClip });
  const nearOn = await page.screenshot({ clip: nearClip });
  ok(farOn.equals(farOff), '★追跡をonにしても離れた場所の雨雲は変わらない（レイヤーが消えない）');
  ok(!nearOn.equals(nearOff), '★現在地のまわりだけは実際に薄くなる（マスクが効いている）');

  // ダブルタップ＋上下ドラッグで拡大縮小できる
  const dtap = await page.evaluate(async () => {
    const el = leafletMap.getContainer();
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const touch = (tx, ty) => [{ clientX: tx, clientY: ty, identifier: 1, target: el }];
    const fire = (type, tx, ty) => {
      const ev = new Event(type, { bubbles: true, cancelable: true });
      ev.touches = type === 'touchend' ? [] : touch(tx, ty);
      el.dispatchEvent(ev);
      return ev;
    };
    const before = leafletMap.getZoom();
    fire('touchstart', x, y); fire('touchend', x, y);       // 1回目
    await new Promise(r2 => setTimeout(r2, 60));
    const start = fire('touchstart', x, y);                  // 2回目（押したまま）
    fire('touchmove', x, y - 180);                           // 上へ180px＝2段ぶん
    // 変形の更新はrequestAnimationFrameに載せているので1フレーム待つ
    await new Promise(r2 => requestAnimationFrame(() => requestAnimationFrame(r2)));
    const during = leafletMap.getZoom();
    fire('touchend', x, y - 180);
    await new Promise(r2 => setTimeout(r2, 400));
    const c = leafletMap.getCenter();
    return { before, during, after: leafletMap.getZoom(), prevented: start.defaultPrevented,
             snap: leafletMap.options.zoomSnap,
             tracking: geoWatchId != null,
             centerOffMe: myPos ? Math.max(Math.abs(c.lat - myPos.lat), Math.abs(c.lng - myPos.lon)) : null,
             // ピンチと同じ道（_move）を通しているか。setZoomを毎フレーム呼ぶとカクつく
             usesPinchPath: typeof leafletMap._move === 'function' && typeof leafletMap._animateZoom === 'function' };
  });
  ok(dtap.during > dtap.before + 1.5, 'ダブルタップ＋上ドラッグで拡大する（指を動かしている最中に効く）', dtap);
  ok(Math.abs(dtap.during - dtap.after) < 0.01, '指を離した位置のズームで止まる', dtap);
  ok(dtap.prevented, '2回目のタップは地図のパンに取られない', dtap.prevented);
  ok(dtap.snap === 0, '小数ズームを許してなめらかにする', dtap.snap);
  ok(dtap.usesPinchPath, 'ピンチズームと同じ内部経路が使える（Leaflet 1.9系）', dtap.usesPinchPath);
  // ★追跡中は自分の位置を中心に拡大縮小する
  ok(dtap.tracking && dtap.centerOffMe != null && dtap.centerOffMe < 1e-4,
    '追跡中は自位置を中心に拡大縮小する', dtap);

  // 動かさずに離せば、ふつうのダブルタップとして1段拡大
  const dtapPlain = await page.evaluate(async () => {
    const el = leafletMap.getContainer();
    const r = el.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const fire = (type, tx, ty) => {
      const ev = new Event(type, { bubbles: true, cancelable: true });
      ev.touches = type === 'touchend' ? [] : [{ clientX: tx, clientY: ty, identifier: 1, target: el }];
      el.dispatchEvent(ev);
    };
    leafletMap.setZoom(10, { animate: false });
    await new Promise(r2 => setTimeout(r2, 200));
    const before = leafletMap.getZoom();
    fire('touchstart', x, y); fire('touchend', x, y);
    await new Promise(r2 => setTimeout(r2, 60));
    fire('touchstart', x, y); fire('touchend', x, y);
    await new Promise(r2 => setTimeout(r2, 400));
    return { before, after: leafletMap.getZoom() };
  });
  ok(Math.abs(dtapPlain.after - dtapPlain.before - 1) < 0.01,
    'その場のダブルタップは1段拡大', dtapPlain);

  // 追跡を止めるとマーカーも消える
  await page.evaluate(() => stopTracking());
  await page.waitForTimeout(200);
  const stopped = await page.evaluate(() => ({
    watching: geoWatchId != null,
    dot: document.querySelectorAll('.me-dot').length,
  }));
  ok(!stopped.watching && stopped.dot === 0, '追跡を止めると現在地マーカーが消える', stopped);
  const spotOff = await page.evaluate(() => {
    const host = leafletMap.getPane('mapNowcastMask');
    const tiles = leafletMap.getPane('mapNowcast');
    return {
      mask: host.style.maskImage || host.style.webkitMaskImage || '',
      hostW: host.style.width, tileLeft: tiles.style.left,
    };
  });
  ok(spotOff.mask === '', '追跡を止めたらマスクも外れる', spotOff.mask);
  ok(spotOff.hostW === '' && spotOff.tileLeft === '',
    '入れ物のずらしも元に戻す（掛けっぱなしにしない）', spotOff);

  /* ★自動更新でレイヤーが積み上がらないこと。
     「新しいタイルが1枚出たら古いのを外す」だけだと、新しい方が読み込まれも
     失敗もしない状況で古い方が地図に残り続け、5分ごとに積み上がる。
     iOSはメモリ上限が厳しく、放置するとページごと落ちる（実機で踏んだ）。
     ここではタイルを永久に返さない状態にして、それでも外れることを見る。 */
  // ⚠タイル画像だけ止めること。jmatile 全体を止めると targetTimes まで止まり、
  //   レイヤーが1枚も作られず検査が空振りする（実際に空振りした）。
  await page.route('**/surf/hrpns/**', route => new Promise(() => {}));   // 応答しない
  await page.evaluate(() => { refreshWeatherLayers(); refreshWeatherLayers(); });
  await page.waitForTimeout(1200);
  const piled = await page.evaluate(() => {
    let n = 0; leafletMap.eachLayer(l => { if (l._url && /jmatile/.test(l._url)) n++; });
    return { layers: n, stale: staleWxLayers.size, dropMs: WX_DROP_MS };
  });
  await page.waitForTimeout(piled.dropMs + 800);
  const afterDrop = await page.evaluate(() => {
    let n = 0; leafletMap.eachLayer(l => { if (l._url && /jmatile/.test(l._url)) n++; });
    return { layers: n, stale: staleWxLayers.size };
  });
  ok(afterDrop.layers <= 2 && afterDrop.stale === 0,
    '★タイルが返ってこなくても古いレイヤーは必ず外れる（積み上がらない）',
    { 貼り替え直後: piled, 待ったあと: afterDrop });
  await page.unroute('**/surf/hrpns/**');
  // 応答しなかったリクエストが残るので、積み直して綺麗な状態に戻す
  await page.evaluate(() => applyOverlays());
  await page.waitForTimeout(1500);

  /* ================= 6. 永続化と復元 ================= */
  const saved = await page.evaluate(() => ({
    base: localStorage.getItem('sotoki.map.baseLayer'),
    overlays: localStorage.getItem('sotoki.map.overlays'),
  }));
  ok(saved.base === 'esri', 'ベースが保存されている', saved.base);
  ok(/relief/.test(saved.overlays), 'オーバーレイが保存されている', saved.overlays);
  await page.close();

  // 保存済みの状態で開き直すと復元される
  const page2 = await newPage({
    'sotoki.map.baseLayer': 'photo',
    'sotoki.map.overlays': JSON.stringify([{ id: 'hillshade', opacity: 0.25 }]),
  });
  await page2.click('#btn-map');
  await page2.waitForTimeout(700);
  const restored = await page2.evaluate(() => ({
    base: mapPrefs.base,
    baseUrl: baseTileLayer._url,
    overlays: mapPrefs.overlays,
    liveOpacity: overlayTileLayers.hillshade ? overlayTileLayers.hillshade.options.opacity : null,
  }));
  ok(restored.base === 'photo', 'ベースが復元される', restored.base);
  ok(/seamlessphoto/.test(restored.baseUrl), '復元したURLが正しい', restored.baseUrl);
  ok(restored.overlays.length === 1 && restored.overlays[0].id === 'hillshade',
    'オーバーレイが復元される', restored.overlays);
  ok(restored.liveOpacity === 0.25, '透過率も復元される', restored.liveOpacity);
  await page2.close();

  // 不正値はデフォルトへ落とす
  const page3 = await newPage({
    'sotoki.map.baseLayer': 'nonexistent',
    'sotoki.map.overlays': JSON.stringify([
      { id: 'unknownLayer', opacity: 0.5 },
      { id: 'volcano', opacity: 0.6 },        // pendingは復元しない
      { id: 'relief', opacity: 99 },          // 範囲外の透過率
      'ゴミ',
    ]),
  });
  await page3.click('#btn-map');
  await page3.waitForTimeout(700);
  const fallback = await page3.evaluate(() => ({
    base: mapPrefs.base,
    overlays: mapPrefs.overlays,
  }));
  ok(fallback.base === 'pale', '未知のベースIDは既定（淡色地図）へ', fallback.base);
  ok(fallback.overlays.length === 1 && fallback.overlays[0].id === 'relief',
    '未知ID・pendingは捨てる', fallback.overlays);
  ok(fallback.overlays[0].opacity === 0.40, '範囲外の透過率は既定へ', fallback.overlays[0]);

  // 壊れたJSONでも落ちない
  await page3.close();
  const page4 = await newPage({ 'sotoki.map.overlays': '{壊れたJSON' });
  await page4.click('#btn-map');
  await page4.waitForTimeout(700);
  const broken = await page4.evaluate(() => ({ base: mapPrefs.base, n: mapPrefs.overlays.length }));
  ok(broken.base === 'pale' && broken.n === 0, '壊れた保存値でも既定で起動する', broken);
  await page4.close();

  /* ================= 検索結果とレイヤーパネルの重なり =================
     ★検索したままパネルを開くと、結果の札が浮いて残り**パネルの✕まで覆って
     閉じられなくなる**（実機で踏んだ）。地図の✕はパネルを開くと引っ込む決まりなので、
     パネルの✕が押せなくなると**戻る手段がひとつも無くなる**。 */
  const pageS = await newPage();
  await pageS.click('#btn-map');
  await pageS.waitForTimeout(700);
  await pageS.fill('#map-search-input', '東町');
  await pageS.click('#map-search-btn');
  await pageS.waitForTimeout(900);
  const searched = await pageS.evaluate(() => {
    const r = document.getElementById('map-results');
    return { n: r.querySelectorAll('.map-result-item').length,
             shown: getComputedStyle(r).display !== 'none' };
  });
  ok(searched.n > 0 && searched.shown, '検索結果が出る（以降の検査の前提）', searched);

  /* ★検索結果をタップしたら、その名前のまま地図がその地点へ飛ぶこと。
     以前は pickMapPoint が二重定義で、後から宣言された「長押しのピン」用
     （2引数・逆ジオコーディング）が3引数版を巻き上げで上書きしていた。
     そのせいで**渡した名前が捨てられ、mapFlyTo も呼ばれず地図が動かなかった**。
     長押しの方は pickPinPoint に分けてある。 */
  const picked = await pageS.evaluate(async () => {
    const before = [leafletMap.getCenter().lat, leafletMap.getCenter().lng];
    const item = document.querySelector('.map-result-item');
    const label = item.textContent.trim();
    item.click();
    await new Promise(r => setTimeout(r, 1200));
    const after = [leafletMap.getCenter().lat, leafletMap.getCenter().lng];
    return {
      label, name: state.locationName,
      picked: (document.getElementById('map-picked-name') || {}).textContent || '',
      moved: Math.abs(after[0] - before[0]) + Math.abs(after[1] - before[1]) > 1e-4,
      // 引数の数そのものではなく「名前つきで選ぶ版が生きているか」を見る
      // （標高など引数が増えても落とさない。長押し版は2引数のまま）
      twoArg: typeof pickPinPoint === 'function'
        && pickPinPoint.length === 2 && pickMapPoint.length >= 3,
    };
  });
  ok(picked.twoArg, '★名前つきで選ぶpickMapPointが生きている（長押しはpickPinPointに分離）', picked);
  ok(picked.moved, '★検索結果をタップすると地図がその地点へ飛ぶ', picked);
  /* 選んだ地点の緯度経度（#13）は v4.117.0 で外した（利用者判断。座標は地図の現在地から取る。
     山頂座標の検査は Actions「山頂座標の検査」）。標高の横に戻っていないか */
  const latlon = await pageS.evaluate(() => !!document.getElementById('map-latlon'));
  ok(!latlon, '地図の下の緯度経度は出さない（v4.117.0 で外した）', latlon);
  ok(picked.label.includes(picked.name) || picked.picked.includes(picked.name),
    '★タップした名前がそのまま地点名になる（逆ジオコーディングし直さない）', picked);

  await pageS.click('#btn-layers');
  await pageS.waitForTimeout(600);
  const trapped = await pageS.evaluate(() => {
    const btn = document.getElementById('btn-layer-close');
    const b = btn.getBoundingClientRect();
    const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
    const res = document.getElementById('map-results');
    return {
      panelOpen: document.getElementById('layer-panel').classList.contains('open'),
      // パネルの✕を押したとき、本当にその✕に当たるか
      hitsClose: !!hit && (hit === btn || btn.contains(hit)),
      hitId: hit ? (hit.id || hit.className || hit.tagName) : null,
      resultsCleared: res.querySelectorAll('.map-result-item').length === 0,
      resultsHidden: getComputedStyle(res).opacity === '0' ||
                     getComputedStyle(res).display === 'none',
      // 地図側の✕は引っ込んでいる（だからパネルの✕が唯一の出口）
      mapCloseHidden: getComputedStyle(document.getElementById('map-top')).opacity === '0',
    };
  });
  ok(trapped.panelOpen, 'レイヤーパネルが開く', trapped);
  ok(trapped.mapCloseHidden, 'パネルを開くと地図の✕は引っ込む（前提）', trapped);
  ok(trapped.resultsCleared && trapped.resultsHidden,
    '★パネルを開いたら検索結果は畳む', trapped);
  ok(trapped.hitsClose, '★パネルの✕が本当に押せる（閉じられなくならない）', trapped);
  /* 実際に閉じられることまで見る。
     ⚠**押せないと分かっているときはclickしないこと。** 覆われたままclickすると
     Playwrightが30秒待ってタイムアウトし、原因の見えない落ち方になる。 */
  if (trapped.hitsClose) {
    await pageS.click('#btn-layer-close');
    await pageS.waitForTimeout(500);
    const escaped = await pageS.evaluate(() => ({
      panelOpen: document.getElementById('layer-panel').classList.contains('open'),
      mapCloseBack: getComputedStyle(document.getElementById('map-top')).opacity !== '0',
    }));
    ok(!escaped.panelOpen && escaped.mapCloseBack, '★閉じれば地図の✕も戻る', escaped);
  }
  await pageS.close();

  /* ================= ダークモードで地図の札が読めること =================
     ★地図に浮かぶ札は下地を白で直書きしていたのに、文字色は var(--text) 系で
     テーマに追従していた。そのためダークモードで**白地に白文字**になり、
     検索ボタンと「気象データ取得中…」が読めなくなった（実機で踏んだ）。 */
  const pageD = await newPage(null, { colorScheme: 'dark' });
  await pageD.click('#btn-map');
  await pageD.waitForTimeout(900);
  const contrast = await pageD.evaluate(() => {
    // 相対輝度（WCAG）
    const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    const lum = c => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
    const parse = s => (s.match(/[\d.]+/g) || []).map(Number);
    /* 半透明の下地は「地図の上」なので、中間の灰色に重ねて近似する。
       白に重ねると壊れた版が通ってしまうため、意地悪な側で見ない */
    const over = (c, bg) => {
      const a = c.length > 3 ? c[3] : 1;
      return [0, 1, 2].map(i => c[i] * a + bg[i] * (1 - a));
    };
    const ratio = (fg, bg) => {
      const l1 = lum(fg), l2 = lum(bg);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const check = (sel, bgSel) => {
      const el = document.querySelector(sel);
      if (!el) return { sel, missing: true };
      const cs = getComputedStyle(el);
      const bgEl = bgSel ? document.querySelector(bgSel) : el;
      const bgc = parse(getComputedStyle(bgEl).backgroundColor);
      return { sel, ratio: +ratio(over(parse(cs.color), [128, 128, 128]),
                                  over(bgc, [128, 128, 128])).toFixed(2) };
    };
    document.getElementById('map-picked-name').textContent = '気象データ取得中…';
    return {
      dark: matchMedia('(prefers-color-scheme: dark)').matches,
      btn: check('#map-search-btn'),
      picked: check('#map-picked-name', '#map-picked'),
      elev: check('#map-elev', '#map-picked'),
    };
  });
  ok(contrast.dark, 'ダークモードで見ている（検査の前提）', contrast.dark);
  ok(contrast.btn.ratio >= 4.5, '★ダークモードでも検索ボタンの文字が読める', contrast.btn);
  ok(contrast.picked.ratio >= 4.5, '★ダークモードでも地点名・取得中の表示が読める', contrast.picked);
  ok(contrast.elev.ratio >= 3, 'ダークモードでも標高が読める', contrast.elev);
  await pageD.close();

  /* ================= 虫食い配信を黙って通さない =================
     ★以前の失敗報告は「1枚でも読めたら以降のエラーを全部無視」だった。
     そのせいで、ひまわりのカラーが大半404で帯状にしか出ていないのに
     画面には何も出ず、利用者からは「雲が写らない」としか見えなかった。
     「全部ダメ」だけでなく「ほとんどダメ」も言えることを見る。 */
  satTileMode = 'patchy';
  const pageP = await newPage({ 'sotoki.map.overlays': JSON.stringify([{ id: 'satellite', opacity: 1 }]) });
  await pageP.click('#btn-map');
  await pageP.waitForTimeout(1200);
  /* 引いて表示する。近づいたままだと衛星タイルは2枚しか要らず、
     枚数が判定の下限（WX_FAIL_MIN_TILES）に届かないので検査が空振りする */
  await pageP.evaluate(() => leafletMap.setZoom(5));
  await pageP.waitForTimeout(1500);
  await pageP.click('#btn-layers');
  await pageP.waitForTimeout(3000);            // WX_FAIL_SETTLE_MS より長く待つ
  const patchy = await pageP.evaluate(() => {
    const row = [...document.querySelectorAll('.layer-ov')]
      .find(r => /衛星/.test(r.textContent));
    const l = overlayTileLayers.satellite;
    return { text: row ? row.textContent.replace(/\s+/g, ' ') : null,
             status: layerStatus.satellite,
             tiles: l ? Object.keys(l._tiles).length : 0 };
  });
  ok(patchy.tiles >= 4, '検査に足るだけタイルを要求している（空振り防止）', patchy.tiles);
  ok(patchy.status && /一部しか取得できません/.test(patchy.status),
    '★大半が404なら「一部しか取得できません」と出す', patchy);
  ok(patchy.status && /%/.test(patchy.status), '取得できなかった割合を添える', patchy.status);
  await pageP.close();
  satTileMode = 'dark';

  /* 全部届いているときは何も言わないこと（言うと狼少年になる） */
  const pageQ = await newPage({ 'sotoki.map.overlays': JSON.stringify([{ id: 'satellite', opacity: 1 }]) });
  await pageQ.click('#btn-map');
  await pageQ.waitForTimeout(1200);
  await pageQ.evaluate(() => leafletMap.setZoom(5));
  await pageQ.waitForTimeout(1500);
  await pageQ.click('#btn-layers');
  await pageQ.waitForTimeout(3000);
  const healthy = await pageQ.evaluate(() => layerStatus.satellite || '');
  ok(!healthy, '全部届いているときは何も出さない', healthy);
  await pageQ.close();

  /* ================= 衛星の雲の合成（暗い所を透かす） =================
     ★ひまわりのタイルはJPEGで**透明部分が無い**。そのまま濃くすると雲の無い所まで
     塗り潰れて地図が消える（実機で「全面真っ黒」を踏んだ）。
     真っ黒なタイルを返したうえで、濃度100%でも下の地図が残ることを画素で確かめる。
     他のレイヤーが混ざると比較が無意味になるので、専用のページで衛星だけを載せる。 */
  const page5 = await newPage({ 'sotoki.map.overlays': JSON.stringify([{ id: 'satellite', opacity: 1 }]) });
  await page5.click('#btn-map');
  await page5.waitForTimeout(2000);
  const blend = await page5.evaluate(() => ({
    on: isOverlayOn('satellite'),
    pane: overlayTileLayers.satellite ? overlayTileLayers.satellite.options.pane : null,
    host: getComputedStyle(leafletMap.getPane('mapSatMask')).mixBlendMode,
    filter: getComputedStyle(leafletMap.getPane('mapSatMask')).filter,
    tilesFilter: getComputedStyle(leafletMap.getPane('mapSat')).filter,
    nowcast: getComputedStyle(leafletMap.getPane('mapNowcastMask')).mixBlendMode,
    satZ: +getComputedStyle(leafletMap.getPane('mapSatMask')).zIndex,
    nowZ: +getComputedStyle(leafletMap.getPane('mapNowcastMask')).zIndex,
  }));
  ok(blend.on && blend.pane === 'mapSat', '衛星は合成用の別pane（雨雲まで一緒に薄まらないように）', blend);
  ok(/satAlpha/.test(blend.filter), '★輝度→透明度のフィルタを外側のpaneに掛けている', blend);
  /* フィルタは**外側（z-indexを持つ箱）**に掛けること。内側に掛けても
     いちばん近いスタッキングコンテキストの中で閉じてしまう */
  ok(blend.tilesFilter === 'none', 'フィルタは内側のpaneには掛けない', blend);
  ok(blend.nowcast === 'normal', '雨雲・雷は素のまま（透明部分のあるPNGなので不要）', blend);
  ok(blend.satZ < blend.nowZ, '衛星は雨雲より下に敷く', blend);

  const satBox = await page5.evaluate(() => {
    const r = document.getElementById('map').getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
  });
  /* 標本は**縦に長い帯**にする。8px角だとタイルの継ぎ目をまたがないので、
     「継ぎ目に線が出る」不具合を素通ししてしまう（実機で線が見えた）。
     ピンや浮いた帯に掛からない左寄りの列を、縦にまるごと見る。 */
  const satClip = { x: Math.round(satBox.x + satBox.w * 0.2), y: Math.round(satBox.y + 120),
                    width: 4, height: Math.round(satBox.h - 300) };
  const onTopSat = await page5.evaluate(c => {
    const out = [];
    for (let y = c.y; y < c.y + c.height; y += 40) {
      const e = document.elementFromPoint(c.x + 2, y);
      out.push(e ? (e.id || e.className || e.tagName) : null);
    }
    return out;
  }, satClip);
  ok(onTopSat.every(t => t === 'map'), '画素を見る帯に他の要素が乗っていない', onTopSat);

  const satOn = await page5.screenshot({ clip: satClip });
  /* 対照実験：フィルタを外すと、暗いタイルが**そのまま黒で塗り潰す**。
     これが利用者の見た「濃度を上げると黒潰れして地図が見えない」症状そのもの。
     ここが変わらないなら、そもそも標本の帯に衛星が載っていない＝検査が無意味。 */
  await page5.evaluate(() => { leafletMap.getPane('mapSatMask').style.filter = 'none'; });
  await page5.waitForTimeout(500);
  const satFlat = await page5.screenshot({ clip: satClip });
  await page5.evaluate(() => { leafletMap.getPane('mapSatMask').style.filter = ''; });
  await page5.waitForTimeout(500);
  await page5.evaluate(() => { if (isOverlayOn('satellite')) toggleOverlay('satellite'); });
  await page5.waitForTimeout(800);
  const satOff = await page5.screenshot({ clip: satClip });
  ok(!satFlat.equals(satOff), '標本の帯は本当に衛星に覆われている（抜かないと塗り潰れる）');
  /* ベールの濃さを実測する。「一致するか」で見ると厳しすぎるうえ、
     **どれだけ沈んでいるか**が分からない（実機は薄いベールで地図が暗くなった）。 */
  const vOff = meanLum(satOff), vOn = meanLum(satOn), vFull = meanLum(satFlat);
  const veil = Math.abs(vOn - vOff) / Math.abs(vFull - vOff);
  ok(Math.abs(vFull - vOff) > 8, 'ベールの物差しが成立する', { vOff, vOn, vFull });
  ok(veil < 0.10,
    '★晴れの所はほぼ完全に透ける（濃度100%でも地図が沈まない・継ぎ目も出ない）',
    { veil: +veil.toFixed(3), vOff: +vOff.toFixed(1), vOn: +vOn.toFixed(1), vFull: +vFull.toFixed(1) });
  await page5.close();

  /* 暗部を切り捨てても**雲そのものは消えない**こと。
     切り捨てが強すぎると「線は消えたが雲も出ない」になり、レイヤーの意味が無くなる。 */
  satTileMode = 'cloud';
  const page6 = await newPage({ 'sotoki.map.overlays': JSON.stringify([{ id: 'satellite', opacity: 1 }]) });
  await page6.click('#btn-map');
  await page6.waitForTimeout(2000);
  const cloudOn = await page6.screenshot({ clip: satClip });
  // フィルタを外した状態＝雲を完全に不透明で載せたときの色（濃さの物差し）
  await page6.evaluate(() => { leafletMap.getPane('mapSatMask').style.filter = 'none'; });
  await page6.waitForTimeout(500);
  const cloudFull = await page6.screenshot({ clip: satClip });
  await page6.evaluate(() => { leafletMap.getPane('mapSatMask').style.filter = ''; });
  await page6.waitForTimeout(500);
  await page6.evaluate(() => { if (isOverlayOn('satellite')) toggleOverlay('satellite'); });
  await page6.waitForTimeout(800);
  const cloudOff = await page6.screenshot({ clip: satClip });
  ok(!cloudOn.equals(cloudOff), '★薄い雲も消さない（切り捨てが強すぎない）');

  /* ★フィルタを要素ごと作り直すこと。
     ⚠⚠ **着色（ピンク／シアン）は v4.99.0 で撤去した。** 実機（iOS）では最後まで
       白のままで、Chromium では正しく色が付く——つまり**ヘッドレスでは永久に
       捕まえられない**不具合だった。出せない色を選ばせるUIは嘘なので消した。
       詳細は sotoki_v4.html の SAT_BANDS の注意書き。**作り直さないこと。**
     → 作り直しの検査は**バンド切替**（赤外↔雲頂で cut が変わる）で行う。
     ⚠**これはChromiumでは絵が正しく変わるので、画素検査では捕まらない。**
       iOS Safari は一度評価したフィルタを使い回し、属性だけ書き換えても絵が
       変わらない（実機で踏んだ）。構造で見張るしかない。 */
  /* ⚠**レイヤーが載りきってから before を取ること。** タイルの取得は非同期なので、
     オンにした直後だと filter がまだ 'none' で、**何を比べても違って見える**
     （id を振り直さない壊し方が素通りした）。 */
  await page6.evaluate(() => { if (!isOverlayOn('satellite')) toggleOverlay('satellite'); });
  await page6.waitForTimeout(1200);
  const filterBefore = await page6.evaluate(() =>
    getComputedStyle(leafletMap.getPane('mapSatMask')).filter);
  ok(/satAlpha/.test(filterBefore), 'before の時点でフィルタが載っている（検査の前提）', filterBefore);
  const rebuilt = await page6.evaluate(async () => {
    /* 印を付けておき、あとで消えているか＝**要素が作り直されたか**を見る。
       idを振り直すだけでは iOS Safari が古い絵を使い回す（実機で踏んだ）。 */
    document.querySelector('#sat-filter-defs filter').dataset.mark = '1';
    setSatBand('SND');
    await new Promise(r => setTimeout(r, 900));
    return {
      rebuilt: !document.querySelector('#sat-filter-defs filter').dataset.mark,
      filterAfter: getComputedStyle(leafletMap.getPane('mapSatMask')).filter,
      matrix: (document.querySelector('#sat-filter-defs feColorMatrix')
        .getAttribute('values') || '').trim().split(/\s+/).map(Number),
    };
  });
  ok(rebuilt.rebuilt,
    '★フィルタは要素ごと作り直す（属性の書き換えだけでは iOS Safari に効かない）', rebuilt.rebuilt);
  ok(rebuilt.filterAfter !== filterBefore && /satAlpha/.test(rebuilt.filterAfter),
    '★フィルタの中身を変えたら参照するidも変える（iOS Safariが作り直さないため）',
    { filterBefore, filterAfter: rebuilt.filterAfter });

  /* ★★★ 着色が復活していないこと。
     出せない色を選ばせるのは嘘。**うっかり戻されないようにここで釘を刺す。** */
  {
    const gone = await page6.evaluate(() => ({
      chips: [...document.querySelectorAll('.sat-tints .amedas-el')].map(b => b.textContent),
      fn: typeof setSatTint,
      saved: localStorage.getItem('sotoki.map.satTint'),
      rgbPassThrough: (() => {
        const m = (document.querySelector('#sat-filter-defs feColorMatrix')
          .getAttribute('values') || '').trim().split(/\s+/).map(Number);
        return m[0] === 1 && m[6] === 1 && m[12] === 1;
      })(),
    }));
    ok(gone.chips.length === 0,
      '★★★着色のチップを出さない（実機で色が付かないので撤去した）', gone.chips);
    ok(gone.fn === 'undefined', '★★setSatTint を残さない（死んだ道を残さない）', gone.fn);
    ok(gone.saved === null, '★着色の設定を保存しない', gone.saved);
    ok(gone.rgbPassThrough,
      '★★RGBは常に素通し（定数に差し替える着色の経路が残っていない）');
  }

  await page6.evaluate(() => setSatBand('B13'));
  await page6.waitForTimeout(900);
  /* 濃さを測る。灰色160（輝度0.627）を cut=0.30 / gamma=1.8 で抜くと
     alpha = ((0.627-0.30)/0.70)^1.8 ≒ 0.25。地図と全不透明の間の1/4あたりに来るはず。
     ⚠フィルタの色空間指定（sRGB）を落とすと**線形RGBで計算されて4%まで落ちる**。
     「変わったか」だけ見ていると、この取りこぼしに気づけない。 */
  const lOff = meanLum(cloudOff), lOn = meanLum(cloudOn), lFull = meanLum(cloudFull);
  const frac = (lOn - lOff) / (lFull - lOff);
  ok(Math.abs(lFull - lOff) > 8, '全不透明との差が測れる（物差しが成立する）',
    { lOff, lOn, lFull });
  ok(frac > 0.15 && frac < 0.40,
    '★薄い雲の濃さが想定どおり（輝度→透明度がsRGBで計算されている）',
    { frac: +frac.toFixed(3), lOff: +lOff.toFixed(1), lOn: +lOn.toFixed(1), lFull: +lFull.toFixed(1) });
  await page6.close();
  /* 既定（保存なし）の見え方：雨雲と雷は通常、雷のタイルは mapThunder に入る（#194 の既定を守る） */
  const pageD0 = await newPage();
  await pageD0.click('#btn-map');
  await pageD0.waitForTimeout(700);
  await pageD0.evaluate(() => { toggleOverlay('radar'); toggleOverlay('thunder'); });
  await pageD0.waitForTimeout(300);
  const d0 = await pageD0.evaluate(() => ({
    radar: leafletMap.getPane('mapNowcastMask').style.mixBlendMode,
    thunder: leafletMap.getPane('mapThunderMask').style.mixBlendMode,
    thunderTiles: overlayTileLayers.thunder ? overlayTileLayers.thunder.options.pane : null,
    radarTiles: overlayTileLayers.radar ? overlayTileLayers.radar.options.pane : null,
  }));
  ok(d0.radar === 'normal' && d0.thunder === 'normal', '既定では雨雲・雷とも通常の合成（今の見え方どおり）', d0);
  ok(d0.thunderTiles === 'mapThunder' && d0.radarTiles === 'mapNowcast', '雷のタイルは mapThunder、雨雲は mapNowcast に入る', d0);
  await pageD0.close();

  /* ================= 9. 重ね方（レイヤーごと・覚える・#194） =================
     ⚠ 重ね方は pane に掛ける（タイルの div に掛けると継ぎ目が出る・下と混ざらない）。
     並び順は z-index（340〜）で決め、DOM は動かさない。外して入れ直しても覚えている。 */
  const pageB = await newPage({
    'sotoki.map.overlays': JSON.stringify([{ id: 'slope', opacity: 0.6 }, { id: 'relief', opacity: 0.8 }]),
    'sotoki.map.blend': JSON.stringify({ slope: 'screen', rrimLike: 'screen', radar: 'multiply', satellite: 'screen', bogus: 'multiply', relief: 'blur' }),
  });
  await pageB.click('#btn-map');
  await pageB.waitForTimeout(700);
  await pageB.click('#btn-layers');
  await pageB.waitForTimeout(400);
  const b0 = await pageB.evaluate(() => {
    const mp = leafletMap.getPanes().mapPane;
    const pane = id => leafletMap.getPane('mapOv_' + id);
    return {
      slope: { z: Number(pane('slope').style.zIndex), blend: pane('slope').style.mixBlendMode, parent: pane('slope').parentNode === mp },
      relief: { z: Number(pane('relief').style.zIndex), blend: pane('relief').style.mixBlendMode, parent: pane('relief').parentNode === mp },
      oldPane: !!leafletMap.getPane('mapOverlays'),
      thunderBox: (() => { const h = leafletMap.getPane('mapThunderMask'); const t = leafletMap.getPane('mapThunder'); return !!h && !!t && t.parentNode === h && h.parentNode === mp && Number(h.style.zIndex) === 381; })(),
      mapPrefsBlend: mapPrefs.blend,
      chips: document.querySelectorAll('.layer-blend-btn').length,
      // 行の右端が地図パネルの内側に収まるか（箱の中に収まる子では scrollWidth で見ても効かない）
      fits: (() => {
        const panel = document.getElementById('layer-overlays').getBoundingClientRect();
        return [...document.querySelectorAll('.layer-ov-op')].every(e => e.getBoundingClientRect().right <= panel.right + 1);
      })(),
    };
  });
  ok(b0.slope.blend === 'screen', '保存された重ね方（スクリーン）が地形図のpaneに掛かる', b0);
  ok(b0.relief.blend === 'normal', '不正な重ね方（blur）は通常に落ちる', b0.relief);
  ok(b0.mapPrefsBlend.slope === 'screen' && b0.mapPrefsBlend.rrimLike === 'screen' && b0.mapPrefsBlend.radar === 'multiply',
    '読み込み時、重ね方を選べるもの（地形図・赤色立体図風・雨雲）は残す', b0.mapPrefsBlend);
  ok(!('satellite' in b0.mapPrefsBlend) && !('bogus' in b0.mapPrefsBlend),
    '読み込み時、衛星（対象外）・未知のIDの重ね方は捨てる', b0.mapPrefsBlend);
  ok(b0.slope.parent && b0.relief.parent, '重ね方のpaneは地図の直下（mapOverlaysの子ではない）', b0);
  ok(b0.slope.z >= 340 && b0.relief.z > b0.slope.z && b0.relief.z < 360,
    '並び順は overlays の順（後ろほど上）で、赤色立体図風（360）より下', [b0.slope.z, b0.relief.z]);
  ok(b0.oldPane === false, '旧 mapOverlays の pane は作らない');
  ok(b0.thunderBox, '雷は雨雲と別の箱（mapThunderMask・z381）に入る', b0.thunderBox);
  ok(b0.chips === 6, '重ね方のボタンは on の重ね方を選べるレイヤーにだけ出る（2枚×3）', b0.chips);
  ok(b0.fits, '重ね方のボタンを足しても行が横にはみ出さない（390px）', b0);

  await pageB.evaluate(() => setOverlayBlend('relief', 'multiply'));
  await pageB.waitForTimeout(200);
  const b1 = await pageB.evaluate(() => ({
    pane: leafletMap.getPane('mapOv_relief').style.mixBlendMode,
    saved: JSON.parse(localStorage.getItem('sotoki.map.blend') || '{}'),
    activeMultiply: [...document.querySelectorAll('.layer-blend-btn.active')].map(b => b.textContent),
  }));
  ok(b1.pane === 'multiply' && b1.saved.relief === 'multiply', '重ね方を変えると、その場で pane が変わり保存される', b1);
  ok(b1.activeMultiply.length === 2 && b1.activeMultiply.includes('乗算'), '選んでいるボタンが表示に出る', b1.activeMultiply);

  // 外して入れ直しても重ね方は残る（#194の決定）
  await pageB.evaluate(() => { toggleOverlay('slope'); toggleOverlay('slope'); });
  await pageB.waitForTimeout(300);
  const b2 = await pageB.evaluate(() => ({
    slope: leafletMap.getPane('mapOv_slope').style.mixBlendMode,
    saved: JSON.parse(localStorage.getItem('sotoki.map.blend') || '{}'),
  }));
  ok(b2.slope === 'screen' && b2.saved.slope === 'screen', '外して入れ直しても重ね方が残る', b2);

  // 赤色立体図風の排他で外れた側も、重ね方は覚えている
  await pageB.evaluate(() => { toggleOverlay('rrimLike'); });
  await pageB.waitForTimeout(300);
  const b3 = await pageB.evaluate(() => ({
    ids: mapPrefs.overlays.map(o => o.id),
    saved: JSON.parse(localStorage.getItem('sotoki.map.blend') || '{}'),
    rrimBlend: getComputedStyle(leafletMap.getPane('rrimSlope')).mixBlendMode,
  }));
  ok(!b3.ids.includes('slope') && b3.saved.slope === 'screen',
    '赤色立体図風の排他で外れても、傾斜量図の重ね方は覚えている', b3);
  ok(b3.rrimBlend === 'screen', '傾斜量図の箱は保存された重ね方（スクリーン）に従う（既定の乗算は保存が無いときだけ）', b3.rrimBlend);

  // 雨雲と雷は、on のときそれぞれ重ね方のボタンを出す（雨雲と雷は別々に選べる）
  await pageB.evaluate(() => { toggleOverlay('radar'); toggleOverlay('thunder'); });
  await pageB.waitForTimeout(300);
  const b4 = await pageB.evaluate(() => {
    const rows = [...document.querySelectorAll('.layer-ov.on')].filter(r => r.querySelector('.layer-blend'));
    return rows.map(r => r.querySelector('.layer-ov-name').textContent.trim().slice(0, 4));
  });
  ok(b4.some(t => t.startsWith('降雨')) && b4.some(t => t.startsWith('雷')),
    '雨雲と雷は、on のとき重ね方のボタンを出す', b4);
  await pageB.evaluate(() => { setOverlayBlend('radar', 'screen'); setOverlayBlend('thunder', 'multiply'); });
  const b5 = await pageB.evaluate(() => ({
    thunder: leafletMap.getPane('mapThunderMask').style.mixBlendMode,
    radar: leafletMap.getPane('mapNowcastMask').style.mixBlendMode,
  }));
  ok(b5.thunder === 'multiply' && b5.radar === 'screen',
    '雷の重ね方は雨雲と別に掛かる（雷は乗算・雨雲はスクリーン）', b5);
  // 雨雲と雷の上下は overlays の順（後に入れた方が上）
  await pageB.evaluate(() => {
    if (isOverlayOn('radar')) toggleOverlay('radar');
    if (isOverlayOn('thunder')) toggleOverlay('thunder');
  });
  await pageB.evaluate(() => { toggleOverlay('radar'); toggleOverlay('thunder'); });
  await pageB.waitForTimeout(200);
  const z1 = await pageB.evaluate(() => [Number(leafletMap.getPane('mapNowcastMask').style.zIndex), Number(leafletMap.getPane('mapThunderMask').style.zIndex)]);
  await pageB.evaluate(() => { toggleOverlay('radar'); toggleOverlay('radar'); });   // 雨雲だけ外して入れ直す（一番後ろになる）
  await pageB.waitForTimeout(200);
  const z2 = await pageB.evaluate(() => [Number(leafletMap.getPane('mapNowcastMask').style.zIndex), Number(leafletMap.getPane('mapThunderMask').style.zIndex)]);
  ok(z1[1] > z1[0], '雷を後に入れたら雷が上（overlays の順）', z1);
  ok(z2[0] > z2[1], '雨雲を後から入れ直したら雨雲が上（overlays の順）', z2);
  await pageB.close();

  satTileMode = 'dark';

  await browser.close();
  if (errors.length) fails.push('ページエラー: ' + errors.join(' / '));
  if (fails.length) {
    console.log(`FAILED ${fails.length}件:`);
    for (const f of fails) console.log('  ✗ ' + f);
    console.log('MAPUI SMOKE FAILED');
    process.exit(1);
  }
  console.log(JSON.stringify({ init, esri, areas, whenAfter, latlon, areasFar, relief, rrim, elev: elev.dec, restored, fallback }, null, 2));
  console.log(`タイル取得 ${tileHits.length}件`);
  console.log('MAPUI SMOKE PASSED');
})();
