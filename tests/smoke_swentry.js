// Service Worker の入口（./ と index.html）の扱いを検証する（v4.187.0・#227）。
//   ホーム画面の PWA は start_url（./）から入り、index.html が sotoki_v4.html へ移すだけ。
//   ここをネットワーク優先で待つと、起動のたびに HTML の取得が2本直列になる。
//   ・入口は控えと通信の早い方を返す（#227。控えを開くのが遅くても通信を待てる）。裏で取り直して控えを更新する
//   ・⚠⚠ 本体（sotoki_v4.html）はネットワーク優先のまま（古い画面を出さない・利用者の決定）
//   ・⚠ エラー応答（404・500）を控えに焼き付けない
//   ・控えが無い初回は通信で取る。圏外なら本体の控えへ
//   ・サブパス配信（/foehn/）でも入口を見分ける。入口でないもの（about.html など）は巻き込まない
//
// sw.js を vm で読み込み、caches / fetch を差し替えて実際に動かす（smoke_tilecache と同じやり方）。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const SW_SRC = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');

const fails = [];
const ok = (c, label, extra) => { if (!c) fails.push(label + (extra !== undefined ? ` … ${JSON.stringify(extra)}` : '')); };
const tick = () => new Promise(r => setImmediate(r));
const settle = async (n = 30) => { for (let i = 0; i < n; i++) await tick(); };

const ORIGIN = 'https://sotoki.test';
function makeCaches(base) {
  const store = new Map();
  // 相対の鍵（'./index.html'）は SW の置き場から解く（本物の Cache と同じ）。
  // ⚠ ? は鍵の一部（本物と同じ）。sw.js が ? を落とした鍵にそろえていることを、この厳密さで見る
  const key = k => new URL(typeof k === 'string' ? k : k.url, ORIGIN + base).href;
  const api = {
    _store: store,
    open: async name => {
      if (!store.has(name)) store.set(name, new Map());
      const m = store.get(name);
      return {
        match: async k => m.get(key(k)) || undefined,
        put: async (k, v) => { m.set(key(k), v); },
        delete: async k => m.delete(key(k)),
        add: async () => {},
      };
    },
    match: async k => { for (const m of store.values()) { const hit = m.get(key(k)); if (hit) return hit; } return undefined; },
    keys: async () => [...store.keys()],
    delete: async name => store.delete(name),
  };
  return api;
}
const makeResponse = (body, status = 200) => ({ ok: status >= 200 && status < 300, status, type: 'basic', body,
  clone() { return makeResponse(body, status); }, async blob() { return { size: 10 }; } });

function loadSw({ base = '/', fetchImpl, noHref = false, perf = null }) {
  const handlers = {};
  const caches = makeCaches(base);
  const self = {
    addEventListener: (type, fn) => { handlers[type] = fn; },
    location: noHref ? { origin: ORIGIN } : { origin: ORIGIN, href: `${ORIGIN}${base}sw.js` },
    skipWaiting: async () => {}, clients: { claim: async () => {} },
  };
  const ctx = { self, caches, indexedDB: { open: () => ({}) }, fetch: fetchImpl, URL,
    Response: class { constructor(body, init) { Object.assign(this, init || {}); this.body = body; this.ok = false; } },
    setTimeout, clearTimeout, setImmediate, Promise, console, AbortController };
  if (perf) ctx.performance = perf;   // 既定は performance 無し（無い環境でも落ちないことを見る）
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(SW_SRC, ctx);
  return { handlers, caches, get: name => vm.runInContext(name, ctx) };
}
// fetch イベントを1回流す。respondWith の結果と、裏の仕事（waitUntil）を返す
function fire(sw, url, { navigate = true } = {}) {
  let responded; const waited = [];
  const req = { method: 'GET', url, mode: navigate ? 'navigate' : 'no-cors', headers: { get: () => (navigate ? 'text/html' : '') } };
  sw.handlers.fetch({ request: req, respondWith: p => { responded = p; }, waitUntil: p => { waited.push(p); } });
  return { responded, waited, intercepted: responded !== undefined };
}
const SHELL = 'sotoki-v2';

(async () => {
  /* ---------- 1. 控えがある入口：通信を待たずに返す。裏で取り直す ---------- */
  for (const base of ['/', '/foehn/']) {
    for (const entry of ['', 'index.html', '?source=pwa']) {
      let release, hits = 0;
      const gate = new Promise(r => { release = r; });
      const sw = loadSw({ base, fetchImpl: async () => { hits++; await gate; return makeResponse('新しい入口'); } });
      const cache = await sw.caches.open(sw.get('CACHE_NAME'));
      await cache.put('./index.html', makeResponse('控えの入口'));
      const url = `${ORIGIN}${base}${entry}`;
      const f = fire(sw, url);
      const res = await Promise.race([f.responded, new Promise(r => setTimeout(() => r('待たされた'), 300))]);
      ok(res && res.body === '控えの入口', `★★入口（${base}${entry}）は控えを即返す（通信を待たない）`, res && res.body);
      ok(hits === 1 && f.waited.length === 1, `入口（${base}${entry}）は裏で取り直す`, { hits, waited: f.waited.length });
      release();
      await Promise.allSettled(f.waited); await settle();
      // 取り直したものは ? を落とした鍵で控える。次の起動（同じ SW・同じ控え）は新しい方が返る
      const again = await fire(sw, url).responded;
      ok(again && again.body === '新しい入口', `★入口（${base}${entry}）は次の起動で新しい方を返す`, again && again.body);
      const keys = [...sw.caches._store.get(sw.get('CACHE_NAME')).keys()];
      ok(keys.every(k => !k.includes('?')), `入口（${base}${entry}）の控えを ? の種類ごとに増やさない`, keys);
    }
  }

  /* ---------- 1b. ⚠⚠ ?付きの古い控えが残っていても、返す控えと取り直す控えは同じ鍵 ---------- */
  {
    // 今までの HTML の分岐は ?付きの鍵のまま控えていた（CACHE_VERSION は据え置きなので残っている）
    // 通信は控えの後に届くよう止めておく（ここで見るのは鍵。競争の勝ち負けは 7 で見る）
    let release; const gate = new Promise(r => { release = r; });
    const sw = loadSw({ base: '/foehn/', fetchImpl: async () => { await gate; return makeResponse('新しい入口'); } });
    const cache = await sw.caches.open(sw.get('CACHE_NAME'));
    await cache.put(`${ORIGIN}/foehn/?old=1`, makeResponse('?付きの古い控え'));
    await cache.put(`${ORIGIN}/foehn/`, makeResponse('控えの入口'));
    const f = fire(sw, `${ORIGIN}/foehn/`);
    const res = await f.responded; release(); await Promise.allSettled(f.waited); await settle();
    ok(res && res.body === '控えの入口', '★★?付きの古い控えを、素の入口に返さない', res && res.body);
    // ?付きで開く：返るのは素の鍵の控え（さっき取り直した新しい方）。取り直しも素の鍵に入る
    let release2; const gate2 = new Promise(r => { release2 = r; });
    const sw2 = loadSw({ base: '/foehn/', fetchImpl: async () => { await gate2; return makeResponse('もっと新しい入口'); } });
    sw2.caches._store.set(sw.get('CACHE_NAME'), sw.caches._store.get(sw.get('CACHE_NAME')));
    const g = fire(sw2, `${ORIGIN}/foehn/?old=1`);
    g.responded.then(() => release2());
    const res2 = await g.responded; await Promise.allSettled(g.waited); await settle();
    ok(res2 && res2.body === '新しい入口', '★★?付きで開いても、取り直した新しい入口を返す（古い ?付きの控えを返し続けない）', res2 && res2.body);
  }

  /* ---------- 2. エラー応答を控えに焼き付けない ---------- */
  {
    const sw = loadSw({ fetchImpl: async () => makeResponse('Not Found', 404) });
    const cache = await sw.caches.open(SHELL);
    await cache.put('./index.html', makeResponse('控えの入口'));
    const f = fire(sw, `${ORIGIN}/`);
    await f.responded; await Promise.allSettled(f.waited); await settle();
    const kept = await cache.match(`${ORIGIN}/`) || await cache.match('./index.html');
    ok(kept && kept.body === '控えの入口', '★★404 を控えに焼き付けない', kept && kept.body);
  }

  /* ---------- 2b. リダイレクトを経た応答は使わない・控えない（ナビゲーションに返すと起動できなくなる） ---------- */
  {
    const redir = body => Object.assign(makeResponse(body), { redirected: true, clone() { return redir(body); } });
    const sw = loadSw({ fetchImpl: async () => redir('リダイレクト後の入口') });
    const cache = await sw.caches.open(SHELL);
    await cache.put(`${ORIGIN}/`, redir('リダイレクトの控え'));
    await cache.put('./index.html', makeResponse('控えの入口'));
    const f = fire(sw, `${ORIGIN}/`);
    const res = await f.responded; await Promise.allSettled(f.waited); await settle();
    ok(res && res.body === '控えの入口', '★リダイレクトを経た控えは返さない（別の鍵の控えを使う）', res && res.body);
    ok(((await cache.match(`${ORIGIN}/`)) || {}).body === 'リダイレクトの控え', '★リダイレクトを経た応答は控えない（上書きしていない）');
  }

  {
    // 控えが無い初回の通信がリダイレクトを経た応答だった：返さず、本体の控えへ
    const redir = body => Object.assign(makeResponse(body), { redirected: true, clone() { return redir(body); } });
    const sw = loadSw({ fetchImpl: async () => redir('リダイレクト後の入口') });
    const cache = await sw.caches.open(SHELL);
    await cache.put('./sotoki_v4.html', makeResponse('本体の控え'));
    const res = await fire(sw, `${ORIGIN}/`).responded; await settle();
    ok(res && res.body === '本体の控え', '★初回の通信がリダイレクトを経た応答なら返さない（本体の控えへ）', res && res.body);
    ok((await cache.match(`${ORIGIN}/`)) === undefined, 'リダイレクトを経た応答は初回でも控えない');
  }
  {
    // 控えに書けない端末（容量切れなど）でも、応答は返す
    const sw = loadSw({ fetchImpl: async () => makeResponse('通信の入口') });
    const cache = await sw.caches.open(SHELL);
    const realOpen = sw.caches.open;
    sw.caches.open = async name => { const c = await realOpen(name); return { ...c, put: async () => { throw new Error('書けない'); } }; };
    const res = await fire(sw, `${ORIGIN}/`).responded; await settle();
    ok(res && res.body === '通信の入口', '控えに書けなくても応答は返す', res && res.body);
  }

  /* ---------- 3. 控えが無い初回：通信で取り、控える。圏外なら本体の控え → 503 ---------- */
  {
    const sw = loadSw({ fetchImpl: async () => makeResponse('通信の入口') });
    const f = fire(sw, `${ORIGIN}/`);
    const res = await f.responded; await settle();
    ok(res && res.body === '通信の入口', '控えが無ければ通信で取る', res && res.body);
    const cache = await sw.caches.open(SHELL);
    ok(((await cache.match(`${ORIGIN}/`)) || {}).body === '通信の入口', '取れたものは控える');
  }
  {
    const sw = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
    const cache = await sw.caches.open(SHELL);
    await cache.put('./sotoki_v4.html', makeResponse('本体の控え'));
    const res = await fire(sw, `${ORIGIN}/`).responded;
    ok(res && res.body === '本体の控え', '入口の控えが無く圏外なら、本体の控えを返す', res && res.body);
    const sw2 = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
    const res2 = await fire(sw2, `${ORIGIN}/`).responded;
    ok(res2 && res2.status === 503, '何も無ければ 503（黙って空を返さない）', res2 && res2.status);
  }

  /* ---------- 4. ⚠⚠ 本体はネットワーク優先のまま ---------- */
  for (const base of ['/', '/foehn/']) {
    for (const page of ['sotoki_v4.html', 'about.html']) {
      const sw = loadSw({ base, fetchImpl: async () => makeResponse('新しい画面') });
      const cache = await sw.caches.open(SHELL);
      await cache.put(`./${page}`, makeResponse('古い画面'));
      const res = await fire(sw, `${ORIGIN}${base}${page}`).responded;
      ok(res && res.body === '新しい画面', `★★★${base}${page} はネットワーク優先のまま（古い画面を出さない）`, res && res.body);
      const off = loadSw({ base, fetchImpl: async () => { throw new Error('圏外'); } });
      await (await off.caches.open(SHELL)).put(`./${page}`, makeResponse('古い画面'));
      const res2 = await fire(off, `${ORIGIN}${base}${page}`).responded;
      ok(res2 && res2.body === '古い画面', `${base}${page} は圏外のときだけ控え`, res2 && res2.body);
    }
  }

  /* ---------- 5. 入口の見分け ---------- */
  {
    const sw = loadSw({ base: '/foehn/', fetchImpl: async () => makeResponse('x') });
    const is = p => sw.get(`isEntry(new URL(${JSON.stringify(ORIGIN + p)}))`);
    ok(is('/foehn/') && is('/foehn/index.html') && is('/foehn/?a=1'), 'サブパス配信でも入口を見分ける', sw.get('ENTRY_PATHS'));
    ok(!is('/foehn/sotoki_v4.html') && !is('/foehn/about.html') && !is('/') && !is('/foehn/sub/') && !is('/foehn/sub/index.html'),
      '★入口でないものは巻き込まない');
    ok(!sw.get(`isEntry(new URL('https://example.com/foehn/'))`), '別のオリジンは入口にしない');
    // 置き場が読めない環境では入口を作らない＝今までどおりネットワーク優先
    const bare = loadSw({ fetchImpl: async () => makeResponse('新しい入口'), noHref: true });
    ok(bare.get('ENTRY_PATHS').length === 0, '置き場が読めなければ入口の扱いをしない', bare.get('ENTRY_PATHS'));
    await (await bare.caches.open(SHELL)).put(`${ORIGIN}/`, makeResponse('控えの入口'));
    const res = await fire(bare, `${ORIGIN}/`).responded;
    ok(res && res.body === '新しい入口', '置き場が読めなければネットワーク優先のまま', res && res.body);
  }

  /* ---------- 6. 入口の中の時間（起動の内訳の問い合わせ・v4.192.0） ---------- */
  {
    const ask = sw => new Promise(res => {
      sw.handlers.message({ data: { type: 'entry-timing' }, ports: [{ postMessage: res }], waitUntil: () => {} });
      setTimeout(() => res('返事なし'), 500);
    });
    // performance の無い環境
    let release; const gate = new Promise(r => { release = r; });
    const sw = loadSw({ fetchImpl: async () => { await gate; return makeResponse('新しい入口'); } });
    ok((await ask(sw)) === null, '入口を担当する前は null を返す');
    await (await sw.caches.open(SHELL)).put(`${ORIGIN}/`, makeResponse('控えの入口'));
    const fe = fire(sw, `${ORIGIN}/`);
    const res = await fe.responded; release(); await Promise.allSettled(fe.waited); await settle();
    ok(res && res.body === '控えの入口', '計測を足しても、控えが先なら控えを返す', res && res.body);
    const t = await ask(sw);
    ok(t && t.hit === true && t.via === 'cache' && Number.isFinite(t.at) && t.age === null && t.open === null && t.match === null,
      '★performance が無くても落ちず、当たり・時刻だけ返す', t);
    // 入口でない要求では書き換えない
    await fire(sw, `${ORIGIN}/sotoki_v4.html`).responded;
    ok(JSON.stringify(await ask(sw)) === JSON.stringify(t), '入口でない要求では入口の時間を書き換えない');
    // performance のある環境（時計を進める偽物）
    let clock = 100;
    // 通信は控え（外れ）を引き終えた後に届く。届く前に書かれた控えで「当たり」にならないように
    const sw2 = loadSw({ fetchImpl: async () => { await new Promise(r => setTimeout(r, 20)); return makeResponse('新しい入口'); }, perf: { now: () => (clock += 7) } });
    const f2 = fire(sw2, `${ORIGIN}/`);
    const res2 = await f2.responded; await Promise.allSettled(f2.waited); await settle();
    ok(res2 && res2.body === '新しい入口', '控えが無ければ通信の入口', res2 && res2.body);
    const t2 = await ask(sw2);
    ok(t2 && t2.hit === false && t2.via === 'net' && Number.isFinite(t2.net) && t2.age === 107 && Number.isFinite(t2.open) && t2.open >= 0 && Number.isFinite(t2.match) && t2.match >= 0,
      '★SW の起動からの経過・控えを開く・引く・外れを返す', t2);
  }

  /* ---------- 7. 控えと通信の競争（#227）。控えを開くのが遅い端末で、電波があれば通信を待たずに使う ---------- */
  {
    // 控えを開くのが遅い（iPhone で SW が起きて最初の caches.open が 6〜13 秒）。open を止められる偽物にする
    const slowOpen = sw => {
      let release; const gate = new Promise(r => { release = r; });
      const realOpen = sw.caches.open;
      sw.caches.open = async name => { await gate; return realOpen(name); };
      const realMatch = sw.caches.match;
      sw.caches.match = async k => { await gate; return realMatch(k); };
      return () => release();
    };
    const within = (p, ms = 300) => Promise.race([p, new Promise(r => setTimeout(() => r('待たされた'), ms))]);

    // 入口：控えはあるが開くのが遅い・通信はすぐ → 通信の応答
    for (const base of ['/', '/foehn/']) {
      const sw = loadSw({ base, fetchImpl: async () => makeResponse('通信の入口') });
      await (await sw.caches.open(SHELL)).put('./index.html', makeResponse('控えの入口'));
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}${base}`);
      const res = await within(f.responded);
      ok(res && res.body === '通信の入口', `★★★入口（${base}）は控えを開くのが遅ければ通信の応答を返す（待たない）`, res && res.body);
      const tm = sw.get('lastEntryTiming');
      ok(tm && tm.via === 'net' && tm.hit === null && tm.open === null, `★入口（${base}）は通信が先なら via=net・控えは未確定（hit=null）`, tm);
      open(); await Promise.allSettled(f.waited); await settle();
      ok(tm.hit === true, `入口（${base}）の控えを引き終えたら hit を足す`, tm);
      const kept = await (await sw.caches.open(SHELL)).match(`${ORIGIN}${base}`);
      ok(kept && kept.body === '通信の入口', `入口（${base}）は控えを開けた後で通信の応答を控える`, kept && kept.body);
    }
    // 入口：圏外・控えを開くのが遅い → 控えを待って返す（今までどおり）
    {
      const sw = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
      await (await sw.caches.open(SHELL)).put('./index.html', makeResponse('控えの入口'));
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}/`);
      setTimeout(open, 50);
      const res = await within(f.responded, 1000);
      ok(res && res.body === '控えの入口', '★★入口は圏外なら控えを待って返す（圏外でも立ち上がる）', res && res.body);
    }
    // 入口：通信が 404・リダイレクト → 使わず控え
    for (const [label, mk] of [['404', () => makeResponse('Not Found', 404)],
                               ['リダイレクト', () => Object.assign(makeResponse('リダイレクト後'), { redirected: true, clone() { return this; } })]]) {
      const sw = loadSw({ fetchImpl: async () => mk() });
      await (await sw.caches.open(SHELL)).put('./index.html', makeResponse('控えの入口'));
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}/`);
      setTimeout(open, 50);
      const res = await within(f.responded, 1000);
      ok(res && res.body === '控えの入口', `★入口は通信が${label}なら使わず控えを返す`, res && res.body);
    }
    // 入口：控えも無く通信が 404 → 通信の 404 を返す（今までどおり）
    {
      const sw = loadSw({ fetchImpl: async () => makeResponse('Not Found', 404) });
      const res = await fire(sw, `${ORIGIN}/`).responded;
      ok(res && res.status === 404, '入口は控えが無く通信が 404 ならその応答を返す', res && res.status);
    }

    // 本体（ネットワーク優先）：控えを開くのが遅くても、取れた新しい版をすぐ返す。書き込みは裏
    {
      const sw = loadSw({ fetchImpl: async () => makeResponse('新しい画面') });
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}/sotoki_v4.html`);
      const res = await within(f.responded);
      ok(res && res.body === '新しい画面', '★★★本体は控えを開くのを待たずに、取れた新しい版を返す', res && res.body);
      ok(f.waited.length === 1, '本体の控えへの書き込みは裏の仕事（waitUntil）', f.waited.length);
      open(); await Promise.allSettled(f.waited); await settle();
      const kept = await (await sw.caches.open(SHELL)).match(`${ORIGIN}/sotoki_v4.html`);
      ok(kept && kept.body === '新しい画面', '本体は控えを開けた後で控える');
    }

    // 同梱の静的ファイル：控えを開くのが遅い・通信はすぐ → 通信。圏外なら控え。控えに書くのは ok だけ
    {
      const sw = loadSw({ fetchImpl: async () => makeResponse('新しい leaflet') });
      await (await sw.caches.open(SHELL)).put(`${ORIGIN}/vendor/leaflet/leaflet.js`, makeResponse('控えの leaflet'));
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}/vendor/leaflet/leaflet.js`, { navigate: false });
      const res = await within(f.responded);
      ok(res && res.body === '新しい leaflet', '★★★静的ファイルは控えを開くのが遅ければ通信の応答を返す', res && res.body);
      ok(f.waited.length === 1, '静的ファイルの控えの更新は裏の仕事（waitUntil）', f.waited.length);
      open(); await Promise.allSettled(f.waited); await settle();
    }
    {
      let release; const gate = new Promise(r => { release = r; });
      const sw = loadSw({ fetchImpl: async () => { await gate; return makeResponse('新しい leaflet'); } });
      await (await sw.caches.open(SHELL)).put(`${ORIGIN}/vendor/leaflet/leaflet.js`, makeResponse('控えの leaflet'));
      const f = fire(sw, `${ORIGIN}/vendor/leaflet/leaflet.js`, { navigate: false });
      const res = await within(f.responded);
      ok(res && res.body === '控えの leaflet', '★静的ファイルは通信が遅ければ控えを返す（今までどおり）', res && res.body);
      release(); await Promise.allSettled(f.waited); await settle();
      const kept = await (await sw.caches.open(SHELL)).match(`${ORIGIN}/vendor/leaflet/leaflet.js`);
      ok(kept && kept.body === '新しい leaflet', '静的ファイルは裏で控えを更新する', kept && kept.body);
    }
    {
      const sw = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
      await (await sw.caches.open(SHELL)).put(`${ORIGIN}/vendor/leaflet/leaflet.js`, makeResponse('控えの leaflet'));
      const open = slowOpen(sw);
      const f = fire(sw, `${ORIGIN}/vendor/leaflet/leaflet.js`, { navigate: false });
      setTimeout(open, 50);
      const res = await within(f.responded, 1000);
      ok(res && res.body === '控えの leaflet', '★★静的ファイルは圏外なら控えを待って返す', res && res.body);
    }
    {
      const sw = loadSw({ fetchImpl: async () => makeResponse('Server Error', 500) });
      await (await sw.caches.open(SHELL)).put(`${ORIGIN}/vendor/leaflet/leaflet.js`, makeResponse('控えの leaflet'));
      const f = fire(sw, `${ORIGIN}/vendor/leaflet/leaflet.js`, { navigate: false });
      const res = await f.responded; await Promise.allSettled(f.waited); await settle();
      ok(res && res.body === '控えの leaflet', '★静的ファイルは通信が 500 なら控えを返す', res && res.body);
      const kept = await (await sw.caches.open(SHELL)).match(`${ORIGIN}/vendor/leaflet/leaflet.js`);
      ok(kept && kept.body === '控えの leaflet', '★★静的ファイルの 500 を控えに焼き付けない', kept && kept.body);
      const sw2 = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
      const res2 = await fire(sw2, `${ORIGIN}/vendor/x.js`, { navigate: false }).responded;
      ok(res2 && res2.status === 504, '静的ファイルは何も無ければ 504', res2 && res2.status);
    }
  }

  /* ---------- 8. 地図タイル：SW の起動直後で控えが開けない間だけ、通信も出す（#227・2026-12-24） ---------- */
  {
    const TILE = 'https://cyberjapandata.gsi.go.jp/xyz/dem_png/14/14000/6000.png';
    const fireTile = (sw, tileUrl = TILE) => {
      let responded; const waited = [];
      const req = { method: 'GET', url: tileUrl, mode: 'cors', headers: { get: () => '' } };
      sw.handlers.fetch({ request: req, respondWith: p => { responded = p; }, waitUntil: p => { waited.push(p); } });
      return { responded, waited };
    };
    const slow = sw => {
      let release; const gate = new Promise(r => { release = r; });
      const realOpen = sw.caches.open;
      sw.caches.open = async name => { await gate; return realOpen(name); };
      return () => release();
    };
    const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(() => r('待たされた'), ms))]);
    // 控えが開けない・通信はすぐ → 通信のタイル（0.25 秒ほどで）
    {
      let hits = 0;
      const sw = loadSw({ fetchImpl: async () => { hits++; return makeResponse('通信のタイル'); } });
      await (await sw.caches.open('sotoki-tiles-v1')).put(TILE, makeResponse('控えのタイル'));
      const open = slow(sw);
      const f = fireTile(sw);
      const res = await within(f.responded, 800);
      ok(res && res.body === '通信のタイル' && hits === 1, '★★★タイルは控えが開けなければ 0.25 秒ほどで通信のものを返す（標高が予報を待たせない）', { body: res && res.body, hits });
      ok(f.waited.length === 1, '通信で取れたタイルは裏で控えに入れる（waitUntil）', f.waited.length);
      open(); await settle();   // ⚠ 裏の仕事は待たない（偽の indexedDB は返事をしない）
    }
    // 標高（dem_png）以外のタイルは、控えが開けなくても競争させない（v4.206.0・利用者の決定）
    for (const [name, other] of [
      ['標準地図', 'https://cyberjapandata.gsi.go.jp/xyz/std/14/14000/6000.png'],
      ['5m の標高', 'https://cyberjapandata.gsi.go.jp/xyz/dem5a_png/14/14000/6000.png'],
    ]) {
      let hits = 0;
      const sw = loadSw({ fetchImpl: async () => { hits++; return makeResponse('通信のタイル'); } });
      await (await sw.caches.open('sotoki-tiles-v1')).put(other, makeResponse('控えのタイル'));
      const open = slow(sw);
      const f = fireTile(sw, other);
      setTimeout(open, 600);
      const res = await within(f.responded, 1500);
      ok(res && res.body === '控えのタイル' && hits === 0, `★★${name}のタイルは控えが遅くても通信を足さず、控えを待つ`, { body: res && res.body, hits });
    }
    // 競争させる条件が、本体の山頂の標高の取得先と合っているか（片方だけ変えると予報がまた待たされる）
    {
      const html = require('fs').readFileSync(require('path').join(__dirname, '..', 'sotoki_v4.html'), 'utf8');
      const m = html.match(/const DEM_TILE_URL = '([^']+)'/);
      ok(m && m[1].startsWith('https://cyberjapandata.gsi.go.jp/xyz/dem_png/'), '★本体の山頂の標高は dem_png から取る（sw.js の isHedgeTile と同じ）', m && m[1]);
    }
    // 控えがすぐ開けて当たり → 通信しない（cache-first のまま）
    {
      let hits = 0;
      const sw = loadSw({ fetchImpl: async () => { hits++; return makeResponse('通信のタイル'); } });
      await (await sw.caches.open('sotoki-tiles-v1')).put(TILE, makeResponse('控えのタイル'));
      const res = await fireTile(sw).responded;
      ok(res && res.body === '控えのタイル' && hits === 0, '★★タイルは控えが間に合えば通信しない', { body: res && res.body, hits });
      // 温まった後は、控えが遅くても待つ（通信を増やさない）
      const open = slow(sw);
      const f = fireTile(sw);
      setTimeout(open, 400);
      const res2 = await within(f.responded, 1500);
      ok(res2 && res2.body === '控えのタイル' && hits === 0, '★温まった後は通信を足さない（控えを待つ）', { body: res2 && res2.body, hits });
    }
    // 控えが開けない・控えが通信より先に来た → 控えを返し、通信は打ち切る
    {
      let aborted = false;
      const sw = loadSw({ fetchImpl: (r, opt) => new Promise((res, rej) => {
        if (opt && opt.signal) opt.signal.addEventListener('abort', () => { aborted = true; rej(new Error('abort')); });
        setTimeout(() => res(makeResponse('通信のタイル')), 600);
      }) });
      await (await sw.caches.open('sotoki-tiles-v1')).put(TILE, makeResponse('控えのタイル'));
      const open = slow(sw);
      const f = fireTile(sw);
      setTimeout(open, 350);
      const res = await within(f.responded, 1500);
      ok(res && res.body === '控えのタイル' && aborted, '★控えが通信より先なら控えを返し、通信を打ち切る', { body: res && res.body, aborted });
    }
    // 控えが開けない・圏外 → 控えを待って返す
    {
      const sw = loadSw({ fetchImpl: async () => { throw new Error('圏外'); } });
      await (await sw.caches.open('sotoki-areas-v1')).put(TILE, makeResponse('保存した山域のタイル'));
      const open = slow(sw);
      const f = fireTile(sw);
      setTimeout(open, 400);
      const res = await within(f.responded, 1500);
      ok(res && res.body === '保存した山域のタイル', '★★タイルは圏外なら控え（保存した山域）を待って返す', res && res.body);
    }
    // 控えが開けない・通信が 404・控えに無い → 404
    {
      const sw = loadSw({ fetchImpl: async () => makeResponse('Not Found', 404) });
      const open = slow(sw);
      const f = fireTile(sw);
      setTimeout(open, 400);
      const res = await within(f.responded, 1500);
      ok(res && res.status === 404, 'タイルは控えにも無く通信が 404 ならその応答', res && res.status);
    }
  }

  if (fails.length) {
    console.log(`FAILED ${fails.length}件:`);
    for (const f of fails) console.log('  ✗ ' + f);
    console.log('SWENTRY SMOKE FAILED');
    process.exit(1);
  }
  console.log('SWENTRY SMOKE PASSED');
})();
