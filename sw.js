/* foehn Service Worker
 *
 * 目的はインストール可能にすることと、圏外でも画面が立ち上がること。
 * 「更新したのに古い画面のまま」を絶対に起こさないため、方針を厳密に分けている。
 *
 *   HTML（ナビゲーション）… ネットワーク優先。取れたら必ずそれを表示し、控えへの書き込みは裏で（待たない）。
 *                            通信できないときだけキャッシュへフォールバックする
 *   入口（./ と index.html）… 控えと通信を同時に始め、先に使える方を返す（v4.187.0 → 競争は #227）。
 *                            中身は「本体へ移れ」だけなので古くても害が無い。
 *                            ⚠ 本体（sotoki_v4.html）は上のネットワーク優先のまま
 *   同梱の静的ファイル      … 控えと通信の早い方＋裏で控えを更新（#227）
 *   地図タイル              … 別キャッシュにcache-firstで保存（訪問済みのみ・LRUで上限管理）
 *   保存した山域のタイル    … さらに別の箱（AREA_CACHE）。自動では消さない。タイルはまずここを引く（#244 段2）
 *   山行の地図のタイル      … もう1つの箱（TRIP_CACHE）。記録・案内中の自動保存と、ルートの「地図を保存」（#307・ADR-0031）
 *   気象API・地名検索等     … 一切キャッシュしない（常に最新を取りに行く）
 *
 * CACHE_VERSION を上げると古いキャッシュは activate 時に消える。
 * 本体を大きく変えたときは上げること。
 */
const CACHE_VERSION = 'sotoki-v2';
const CACHE_NAME = `${CACHE_VERSION}`;

// 起動に必要な同梱ファイル。Leaflet も同梱して入れる（CDN だと圏外で地図が開かなかった → ADR-0017）
const PRECACHE = [
  './',
  './index.html',
  './sotoki_v4.html',
  // 説明ページ。⚠ ここに無いと、圏外で開いたとき下の HTML フォールバックが
  //   './sotoki_v4.html' 固定なので**アプリ本体が返る**（山では圏外がふつう）
  './about.html',
  './manifest.webmanifest',
  './areas.json',
  './snowRanking.js',
  './data/spots.json',
  // 施設（OSM・#199）。山では圏外がふつうなので、最初にまとめて入れる（約75KB）
  './data/poi.json',
  './vendor/uPlot.iife.min.js',
  './vendor/uPlot.min.css',
  // Leaflet 1.9.4。images は選択地点のピン（既定のアイコン）とレイヤー切替の絵
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/images/marker-icon.png',
  './vendor/leaflet/images/marker-icon-2x.png',
  './vendor/leaflet/images/marker-shadow.png',
  './vendor/leaflet/images/layers.png',
  './vendor/leaflet/images/layers-2x.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // 1つでも失敗すると全部落ちるので個別に入れる（CDN不通などで詰まらせない）
    await Promise.all(PRECACHE.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();          // 新しいSWをすぐ有効化する
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    // 地図タイルはアプリシェルと寿命が別。バージョンを上げても巻き添えで消さないこと
    await Promise.all(keys
      .filter(k => k !== CACHE_NAME && k !== TILE_CACHE && k !== AREA_CACHE && k !== TRIP_CACHE)
      .map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// このオリジンの同梱ファイルかどうか
function isAppAsset(url) {
  return url.origin === self.location.origin;
}

/* 入口（start_url の ./ と index.html）かどうか（v4.187.0・#227）。
   ホーム画面の PWA は ./ から入り、index.html が sotoki_v4.html へ移すだけ。ここをネットワーク優先で待つと、
   起動のたびに HTML の取得が2本直列になる（弱電波では入口の往復だけで待たされる）。
   入口だけは控えと通信の早い方を返し、裏で取り直す（v4.187.0 は控えを即返す、#227 で競争に）。
   ⚠ **本体（sotoki_v4.html）には広げない。** 本体をネットワーク優先にしているのは「古い画面を出さない」ため（利用者の決定）
   ⚠ この SW の置き場（/foehn/ などのサブパス）から数える。読めなければ空＝今までどおりネットワーク優先 */
const ENTRY_PATHS = (() => {
  try {
    const base = new URL('./', self.location.href).pathname;
    return [base, base + 'index.html'];
  } catch (err) { return []; }
})();
function isEntry(url) {
  return isAppAsset(url) && ENTRY_PATHS.includes(url.pathname);
}

/* 控えと通信の競争（#227）。iPhone では SW が起きて最初の控えの操作（caches.open）が 6〜13 秒かかることがある
   （起動の内訳の実測。控えが重いほど伸びる見込み・推測）。電波があるときは、それを待たずに通信の応答を使う。
   ・先に「使える」値を出した方を返す。片方が null（外れ・通信の失敗）なら、もう片方を待つ。両方 null なら null
   ・圏外では通信がすぐ失敗するので、控えを待つ＝今までどおり（速くはならない） */
function firstUsable(a, b) {
  return new Promise(resolve => {
    let left = 2;
    const done = v => { if (v) resolve(v); else if (--left === 0) resolve(null); };
    a.then(done, () => done(null));
    b.then(done, () => done(null));
  });
}

/* 控えが温まったか（#227）。SW が起きて最初の控えの操作は iPhone で 6〜13 秒かかる（2026-12-24 の実測で、山頂の標高タイルが
   これに詰まり、予報の表示が 9 秒台に延びた）。一度でも開けた後は数 ms なので、タイルは今までどおり控えを先に引く。
   開けていない間だけ、**標高タイル（dem_png）に限り**、HEDGE_MS 待っても控えが来なければ通信も出す（isHedgeTile）。
   ⚠ 通信が増えるのは SW の起動直後（控えが開くまでの数秒〜十数秒）だけだが、その間は控えにある標高タイルも通信が先に勝てば取り直す。控えが先なら通信は打ち切る */
let cacheWarm = false;
const HEDGE_MS = 250;
/* 競争させるタイル。地理院の標高タイル dem_png だけ（v4.206.0・利用者の決定）。狙いは予報の判定が待つ山頂の標高（本体の DEM_TILE_URL）。
   同じ dem_png を読む地形・風のレイヤーと 3D の地形も、この間は競争に入る（URL では見分けられない）。
   ⚠ 標準地図や写真など、ほかのタイルには広げない。起動のたびに、控えにある画面ぶんの枚数を取り直してしまう */
const isHedgeTile = url => url.hostname === 'cyberjapandata.gsi.go.jp' && url.pathname.startsWith('/xyz/dem_png/');
const openCache = name => caches.open(name).then(c => { cacheWarm = true; return c; });

/* 入口の処理の時間（v4.192.0・起動の入口が約10秒の切り分け。**測るだけ**）。
   iPhone では SW が返した応答の Navigation Timing が欠ける（応答の始まりが 0）ので、SW の中で測る。
   本体の起動の内訳が message 'entry-timing' で問い合わせる。前の起動の値かどうかは本体が at で判定する。
   ⚠ performance が無い環境では時間は null（応答はいつもどおり返す） */
let lastEntryTiming = null;
const swNow = () => (typeof performance !== 'undefined' && performance && typeof performance.now === 'function' ? performance.now() : null);
const msBetween = (a, b) => (a == null || b == null ? null : Math.max(0, Math.round(b - a)));

/* ============================================================
   地図タイルのキャッシュ（訪問済みのみ。前もって取るのは別の箱＝AREA_CACHE・TRIP_CACHE）

   ・アプリシェルとは別のキャッシュに入れる（消すときに巻き添えにしない）
   ・cache-first。ヒットしたら即返し、裏での更新もしない（地形図は変わらないため）
   ・上限を超えたら最終アクセスが古いものから消す（LRU）
   ・最終アクセス時刻と容量は IndexedDB で管理する
   仕様は docs/map-selector-requirements.md §7
   ============================================================ */
const TILE_CACHE = 'sotoki-tiles-v1';
/* 保存した山域（#244 段2・ADR-0020）。利用者が「この山域を保存」で前もって入れたタイル。
   ⚠ LRU の上限・tiles-clear・CACHE_VERSION の更新・activate の掃除のどれでも消さない。消すのは area-delete だけ */
const AREA_CACHE = 'sotoki-areas-v1';
/* 山行の地図（#307・ADR-0031）。記録・案内中にページが頼んで入れるタイルと、ルートの沿線。
   ⚠ ここも LRU・tiles-clear・CACHE_VERSION・activate では消さない。上限（300MB）と古い山行から消すのはページの台帳（foehn-trips）が持つ */
const TRIP_CACHE = 'sotoki-trips-v1';
const TILE_CACHE_LIMIT_BYTES = 150 * 1024 * 1024;   // 150MB。iOS実測後に調整する
const TILE_TOUCH_INTERVAL_MS = 60 * 60 * 1000;      // LRUの更新はこの間隔に間引く（書き込み過多を防ぐ）

// キャッシュ対象のタイル配信元。ここに無いホストは一切触らない
const TILE_HOSTS = [
  'cyberjapandata.gsi.go.jp',
  'tile.openstreetmap.org',
  'server.arcgisonline.com',
  'map.ecoris.info',           // CS立体図（保留中・#10）
  'rinya-tochigi.geospatial.jp',  // CS立体図（栃木県）・#112
  'tiles.openfreemap.org',        // 3D の OSM（ベクトル地図）・ADR-0022
];
function isTileRequest(url) {
  // OpenFreeMap はタイル（.pbf）だけ。/planet（今の URL を引く TileJSON）を控えると、版が替わったときに古い URL を返し続ける
  if (url.hostname === 'tiles.openfreemap.org') return url.pathname.endsWith('.pbf');
  return TILE_HOSTS.includes(url.hostname);
}

/* --- IndexedDB（url -> {t: 最終アクセス, size}）と合計サイズのメタ --- */
const IDB_NAME = 'sotoki-tiles';
const IDB_STORE = 'tiles';
const IDB_META = 'meta';
let idbPromise = null;
function idb() {
  if (idbPromise) return idbPromise;
  idbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'url' }).createIndex('t', 't');
      }
      if (!db.objectStoreNames.contains(IDB_META)) db.createObjectStore(IDB_META);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return idbPromise;
}
function tx(store, mode) {
  return idb().then(db => db.transaction(store, mode).objectStore(store));
}
function idbReq(r) {
  return new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}
async function getTotalBytes() {
  const st = await tx(IDB_META, 'readonly');
  const v = await idbReq(st.get('totalBytes'));
  return typeof v === 'number' ? v : 0;
}
async function setTotalBytes(v) {
  const st = await tx(IDB_META, 'readwrite');
  return idbReq(st.put(Math.max(0, v), 'totalBytes'));
}

// タイルを保存し、最終アクセスと合計サイズを記録する
async function putTile(url, response) {
  const size = (await response.clone().blob()).size;
  const cache = await caches.open(TILE_CACHE);
  await cache.put(url, response.clone());
  const st = await tx(IDB_STORE, 'readwrite');
  const prev = await idbReq(st.get(url));
  await idbReq(st.put({ url, t: Date.now(), size }));
  await setTotalBytes((await getTotalBytes()) - (prev ? prev.size : 0) + size);
  await enforceTileLimit();
}

// ヒット時の最終アクセス更新。毎回書くと重いので間引く
async function touchTile(url) {
  const st = await tx(IDB_STORE, 'readwrite');
  const rec = await idbReq(st.get(url));
  if (!rec) return;
  const now = Date.now();
  if (now - rec.t < TILE_TOUCH_INTERVAL_MS) return;
  rec.t = now;
  await idbReq(st.put(rec));
}

// 上限超過ぶんを、最終アクセスが古い順に消す
async function enforceTileLimit() {
  let total = await getTotalBytes();
  if (total <= TILE_CACHE_LIMIT_BYTES) return;
  const cache = await caches.open(TILE_CACHE);
  const db = await idb();
  const store = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE);
  const victims = [];
  await new Promise(resolve => {
    // 't' の昇順＝最終アクセスが古い順
    const cur = store.index('t').openCursor();
    cur.onsuccess = () => {
      const c = cur.result;
      if (!c || total - victims.reduce((a, v) => a + v.size, 0) <= TILE_CACHE_LIMIT_BYTES * 0.9) return resolve();
      victims.push({ url: c.value.url, size: c.value.size || 0 });
      c.continue();
    };
    cur.onerror = () => resolve();
  });
  for (const v of victims) {
    await cache.delete(v.url);
    const st = await tx(IDB_STORE, 'readwrite');
    await idbReq(st.delete(v.url));
    total -= v.size;
  }
  await setTotalBytes(total);
}

async function tileCacheUsage() {
  const st = await tx(IDB_STORE, 'readonly');
  const count = await idbReq(st.count());
  return { count, bytes: await getTotalBytes(), limit: TILE_CACHE_LIMIT_BYTES };
}

async function clearTiles() {
  await caches.delete(TILE_CACHE);
  const st = await tx(IDB_STORE, 'readwrite');
  await idbReq(st.clear());
  await setTotalBytes(0);
  return { ok: true };
}

// 画面からの問い合わせ（使用量・削除）
self.addEventListener('message', e => {
  const msg = e.data || {};
  const reply = r => { if (e.ports && e.ports[0]) e.ports[0].postMessage(r); };
  if (msg.type === 'tiles-usage') {
    e.waitUntil(tileCacheUsage().then(reply).catch(() => reply(null)));
  } else if (msg.type === 'tiles-clear') {
    e.waitUntil(clearTiles().then(reply).catch(() => reply(null)));
  } else if (msg.type === 'area-fetch') {
    e.waitUntil(areaFetch(msg.urls || []).then(reply).catch(() => reply(null)));
  } else if (msg.type === 'area-delete') {
    e.waitUntil(areaDelete(msg.urls || []).then(reply).catch(() => reply(null)));
  } else if (msg.type === 'trip-fetch') {
    e.waitUntil(tripFetch(msg.urls || []).then(reply).catch(() => reply(null)));
  } else if (msg.type === 'trip-delete') {
    e.waitUntil(areaDelete(msg.urls || [], TRIP_CACHE).then(reply).catch(() => reply(null)));
  } else if (msg.type === 'entry-timing') {
    reply(lastEntryTiming);
  }
});

/* 山域の保存（#244 段2）：ページが小分け（数枚ずつ）に頼み、間隔もページが管理する（毎秒4枚まで）。
   ⚠ SW 自身の fetch はこの SW の fetch ハンドラを通らない＝LRU（TILE_CACHE）に二重に入らない。
   結果は1枚ずつ {url, status, size}。status は HTTP の値（0＝通信の失敗）。保存するのは ok で opaque でないものだけ */
async function areaFetch(urls) {
  const cache = await caches.open(AREA_CACHE);
  const out = [];
  for (const u of urls) {
    if (!isTileRequest(new URL(u))) { out.push({ url: u, status: -1, size: 0 }); continue; }   // 地図の配信元だけ
    try {
      const res = await fetch(u, { mode: 'cors' });
      let size = 0;
      if (res.ok && res.type !== 'opaque') {
        size = (await res.clone().blob()).size;
        await cache.put(u, res);
      }
      out.push({ url: u, status: res.status, size });
    } catch (err) {
      out.push({ url: u, status: 0, size: 0 });
    }
  }
  return out;
}
/* 山行の地図（#307）：もう端末にあるもの（この箱・見た範囲・保存した山域）は写す。無いものだけ配信元へ取りに行く（1枚ずつ）。
   ⚠ message の型を area-fetch と分けている：引数で箱を変える作りだと、更新前の古い SW が引数を見ずに山域の箱へ入れ、消せない残りになる */
async function tripFetch(urls) {
  const cache = await caches.open(TRIP_CACHE);
  const out = [];
  for (const u of urls) {
    if (!isTileRequest(new URL(u))) { out.push({ url: u, status: -1, size: 0 }); continue; }
    try {
      const mine = await cache.match(u);
      const res = mine || (await (await caches.open(TILE_CACHE)).match(u)) || (await (await caches.open(AREA_CACHE)).match(u)) ||
                  (await fetch(u, { mode: 'cors' }));
      let size = 0;
      if (res.ok && res.type !== 'opaque') {
        size = (await res.clone().blob()).size;
        if (!mine) await cache.put(u, res);
      }
      out.push({ url: u, status: res.type === 'opaque' ? 0 : res.status, size });
    } catch (err) {
      out.push({ url: u, status: 0, size: 0 });
    }
  }
  return out;
}
async function areaDelete(urls, name = AREA_CACHE) {
  const cache = await caches.open(name);
  let n = 0;
  for (const u of urls) if (await cache.delete(u)) n++;
  return { deleted: n };
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 地図タイルはcache-first（訪問済みのぶんが圏外でも出るように）
  //   ⚠ ただし標高タイル（dem_png）だけは、SW が起きて控えがまだ一度も開けていない間、通信も出して早い方を使う（isHedgeTile・cacheWarm・HEDGE_MS の注記）
  if (isTileRequest(url)) {
    e.respondWith((async () => {
      // 保存した山域を先に引く（LRU に押し出されない・圏外でも出る）
      // ⚠ 読めなくても（例外）LRU・ネットへ進む。ここで落とすとタイルが全部出なくなる
      const fromCache = (async () => {
        try { const saved = await (await openCache(AREA_CACHE)).match(req.url); if (saved) return { r: saved, lru: false }; } catch (err) { /* 先へ */ }
        try { const hit = await (await openCache(TILE_CACHE)).match(req.url); if (hit) return { r: hit, lru: true }; } catch (err) { /* 先へ */ }
        const trip = await (await openCache(TRIP_CACHE)).match(req.url);
        return trip ? { r: trip, lru: false } : null;
      })().catch(() => null);
      const useHit = h => {
        if (h.lru) e.waitUntil(touchTile(req.url).catch(() => {}));
        return h.r;                       // ヒットしたら裏でも取り直さない
      };
      // 不透明レスポンス(opaque)はサイズが0に見えLRUが破綻するので保存しない
      const store = res => { if (res && res.ok && res.type !== 'opaque') e.waitUntil(putTile(req.url, res.clone()).catch(() => {})); };

      if (cacheWarm || !isHedgeTile(url)) {
        const h = await fromCache;
        if (h) return useHit(h);
      } else {
        // 控えが開くのを HEDGE_MS だけ待つ。間に合わなければ通信も出し、早く使える方を返す
        const early = await Promise.race([fromCache, new Promise(r => setTimeout(() => r(undefined), HEDGE_MS))]);
        if (early) return useHit(early);
        if (early === undefined) {
          // 控えが勝ったら通信は打ち切る（控えにあるタイルを取り直す通信を減らす）
          const ctl = typeof AbortController === 'function' ? new AbortController() : null;
          const netP = fetch(req, ctl ? { signal: ctl.signal } : undefined).catch(() => null);
          const w = await firstUsable(fromCache.then(h => h && { h }),
                                      netP.then(res => (res && (res.ok || res.type === 'opaque') ? { res } : null)));
          if (w && w.h) { if (ctl) ctl.abort(); return useHit(w.h); }
          if (w) { store(w.res); return w.res; }
          return (await netP) || new Response('', { status: 504 });
        }
        // early === null：控えは間に合って外れ。下の通信へ（今までどおり）
      }
      try {
        const res = await fetch(req);
        store(res);
        return res;
      } catch (err) {
        return new Response('', { status: 504 });
      }
    })());
    return;
  }

  // 気象API・地名検索・AI概況は常にネットワーク（キャッシュしない）
  if (!isAppAsset(url) || url.pathname.endsWith('/outlook.json')) return;

  // 入口（./ と index.html）は控えと通信を同時に始め、先に使える方を返す（isEntry・firstUsable の注記）
  if (isEntry(url)) {
    const t0 = swNow(), at = Date.now();
    /* ./ でも index.html でも中身は同じ。?付きで開かれても同じものを返す。
       ⚠ **引く鍵と入れる鍵を、? を落とした同じ鍵にそろえる。** ignoreSearch で引いて req のまま入れると、
         ?付きの古い控えが先に当たり、取り直しは別の鍵に入って、古い入口を返し続ける（控えも ? の種類ごとに増える） */
    const key = url.origin + url.pathname;
    // ⚠ リダイレクトを経た応答は使わない・控えない（ナビゲーションに返すとブラウザが拒む＝起動できなくなる）
    const usable = r => (r && !r.redirected ? r : null);
    /* 入口の中の時間（測るだけ）。要求ごとに新しく作り、控え側（open・match・hit）と通信側（net）は終わったときに、
       出どころ（via：'cache'／'net'／'none'）は応答を決めたときに、同じ物へ書く。
       hit は「控えに使える入口があったか」。通信が先に勝ち、控えを引き終えていなければ null（未確定。本体は「開き終わらず」と出す）
       ⚠ swNow() は t0 より前に呼ばない（age は SW の起動からの経過） */
    const timing = { at, age: t0 == null ? null : Math.round(t0), open: null, match: null, hit: null, via: null, net: null };
    lastEntryTiming = timing;
    // 通信を控えより先に始める。⚠ 写しは届いた時点で作る（返した応答を読まれた後では clone できない）
    const netP = fetch(req).then(res => {
      timing.net = msBetween(t0, swNow());
      return { res, copy: res && res.ok && !res.redirected ? res.clone() : null };
    }).catch(() => ({ res: null, copy: null }));
    const cacheP = (async () => {
      const cache = await openCache(CACHE_NAME);
      const t1 = swNow();
      timing.open = msBetween(t0, t1);
      const hit = usable(await cache.match(key)) ||
                  usable(await cache.match('./index.html')) || usable(await cache.match('./'));
      timing.match = msBetween(t1, swNow());
      timing.hit = !!hit;
      return hit;
    })().catch(() => null);
    // ⚠ res.ok を見てから控える（404や500を焼き付けない）。控えに入れ終わるまでを1つの仕事にする。書けなくても応答は返す
    const store = netP.then(n => n.copy && caches.open(CACHE_NAME).then(c => c.put(key, n.copy))).catch(() => {});
    e.waitUntil(Promise.all([store, cacheP]));
    e.respondWith((async () => {
      const w = await firstUsable(cacheP.then(r => r && { r, via: 'cache' }),
                                  netP.then(n => (n.copy ? { r: n.res, via: 'net' } : null)));
      if (w) { timing.via = w.via; return w.r; }
      timing.via = 'none';
      // 控えも使える通信も無い：通信の応答（404 等。リダイレクトを経たものは除く）か、本体の控えへ
      return usable((await netP).res) || (await caches.match('./sotoki_v4.html')) ||
             new Response('オフラインです', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  // HTMLはネットワーク優先。更新が即座に反映されるようにする
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    /* ⚠ 控えへの書き込みは待たない（#227）。SW が起きて最初の caches.open は iPhone で数秒〜十数秒かかることがあり、
         待つと「取れた新しい版」を返すのがその分だけ遅れる。写しは届いた時点で作り、書き込みは裏（waitUntil・同期部分で登録）で
       ⚠ res.ok を必ず見る。404や500を焼き付けると、以後は圏外でも
         そのエラーが返り「圏外でも画面が立ち上がる」という目的が壊れる */
    const netP = fetch(req).then(fresh => ({ fresh, copy: fresh && fresh.ok ? fresh.clone() : null })).catch(() => null);
    e.waitUntil(netP.then(n => {
      if (n && n.copy && n.fresh.ok) return caches.open(CACHE_NAME).then(cache => cache.put(req, n.copy));
    }).catch(() => {}));
    e.respondWith((async () => {
      const n = await netP;
      if (n) return n.fresh;
      return (await caches.match(req)) || (await caches.match('./sotoki_v4.html')) ||
             new Response('オフラインです', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }

  // それ以外の同梱ファイルは、控えと通信の早い方を返し、裏で控えを更新する（#227・firstUsable の注記）
  //   通信は今までも毎回出していた（stale-while-revalidate）ので、通信量は増えない
  const netP = fetch(req).then(res => ({ res, copy: res && res.ok ? res.clone() : null })).catch(() => ({ res: null, copy: null }));
  e.waitUntil(netP.then(n => n.copy && caches.open(CACHE_NAME).then(c => c.put(req, n.copy))).catch(() => {}));
  e.respondWith((async () => {
    const w = await firstUsable(caches.match(req).catch(() => null), netP.then(n => (n.copy ? n.res : null)));
    return w || (await netP).res || new Response('', { status: 504 });
  })());
});
