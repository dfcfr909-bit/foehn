# PWA（manifest / sw.js / タイルキャッシュ）

デスクトップ／ホーム画面にインストールできる。
**インストール手順とアイコンの再生成は `docs/install.md`。**

## `manifest.webmanifest`

| キー | 値 |
|---|---|
| `name` / `short_name` | `NAGI NAV` |
| `start_url` / `scope` | `./`（**相対**。GitHub Pages のサブパス配信でも動く） |
| `display` | `standalone` |
| `orientation` | `any`（v4.161.0・#184。以前は `portrait`。地図は v4.161.0、グラフ画面は v4.188.0 でスマホの横向きに対応。ランキング・お気に入り等は縦の割り付けのまま中央の 480px） |
| `background_color` | `#f5f4f0` |
| `theme_color` | `#ffffff` |
| `icons` | 192 / 512（`purpose: any`）＋ maskable 512 |

`start_url` と `scope` を相対にしてあるのは、GitHub Pages が
**サブパス配信（`/foehn/`）**だから。絶対パスにするとPWAが壊れる
→ `docs/adr/0003-github-pages.md`

## アイコン

- **原図は `icons/icon.svg`**
- PNG は `node scripts/gen-icons.mjs` で書き出して**コミットする**
  （ImageMagick 等が無い環境なので、同梱の Chromium で描画している）

## `sw.js` — キャッシュ方針

配信物の種類ごとに方針を分けてある。

| 対象 | 方針 |
|---|---|
| HTML（ナビゲーション） | **ネットワーク優先。** 取れたら必ずそれを表示し、控えへの書き込みは裏で（待たない・#227）。通信できないときだけキャッシュへフォールバック |
| 入口（`./` と `index.html`） | **控えと通信を同時に始め、先に使える方を返す**（v4.187.0 の「控えを即返す」を #227 で競争に）。中身は「本体へ移れ」だけなので古くても害が無い。控えも使える通信も無ければ、通信の応答（404 等）→ 本体の控え → 503 |
| 同梱の静的ファイル | **控えと通信の早い方**＋裏で控えを更新（#227。それまでは stale-while-revalidate。通信は今までも毎回出していたので量は増えない） |
| 地図タイル | **別キャッシュ**に cache-first で保存（訪問済みのみ・LRU で上限管理）。⚠ 標高タイル（`dem_png`）だけは、SW の起動直後で控えがまだ開けていない間、0.25 秒待って控えが来なければ通信も出して早い方（v4.201.0 → v4.206.0 で標高だけに・#227） |
| 保存した山域のタイル | さらに別の箱 `AREA_CACHE`（`sotoki-areas-v1`）。**タイルはまずここを引く**。自動では消さない（#244 段2・v4.183.0） |
| 気象API・地名検索・`outlook.json` | **一切キャッシュしない** |

⚠ **気象APIをここへ足さないこと。** 古い数字が黙って出るようになる。
圏外で予報を出すのは**アプリ側の控え**の役目で、そちらは取得時刻と取得地点を
画面に出せる（→ `data.md`「圏外の控え」）。

HTML をネットワーク優先にしてあるので、「更新したのに古い画面のまま」は起きない。

⚠ **入口の扱い（`isEntry`）を本体（`sotoki_v4.html`）へ広げないこと。** ホーム画面の PWA は `start_url`（`./`）から入り、
`index.html` が `sotoki_v4.html` へ移すだけなので、入口をネットワーク優先で待つと起動のたびに HTML の取得が2本直列になる。
入口だけ控えと通信の早い方を返す（以前は控えを即返した）のはそのため。本体をネットワーク優先にしているのは「古い画面を出さない」ためで（利用者の決定 2026-10-22）、ここは変えていない。
入口かどうかは SW の置き場（`/foehn/` などのサブパス）から数える。検査は `tests/smoke_swentry.js`。

- **「古くても害が無い」の前提**：`index.html` が本体へ移るだけであること、移り先のファイル名（`sotoki_v4.html`）が変わらないこと。
  **入口の中身を変えたら、反映は1起動遅れる。** 本体のファイル名を変えるなら、旧名のファイルも残す（古い入口が旧名へ移すため）。
  `CACHE_VERSION` を上げても、最初の1回は古い SW と古い控えで動く
- 引く鍵と入れる鍵は、`?` を落とした同じ鍵（`origin + pathname`）にそろえる。`?付き` で開かれても同じ控えを返し、控えを `?` の種類ごとに増やさない
- リダイレクトを経た応答（`res.redirected`）は返さない・控えない（ナビゲーションに返すとブラウザが拒む）
- **入口の中の時間を覚えておく**（v4.192.0・#227）：入口を返すたびに、SW の起動からの経過・控えを開く・引くの所要・当たり／外れと時刻（`Date.now()`）を `lastEntryTiming` に上書きし、本体の「起動の内訳」が message `entry-timing` で問い合わせる（→ `data.md`「起動の内訳」）。**返す応答と順序は変えない。** `performance` が無ければ所要は null。SW が止まれば消える（その起動の値でなければ本体が時刻で捨てる）

### 控えと通信の競争（#227）

- **なぜ**：iPhone の実測（起動の内訳・2026-12-21〜22）で、SW が起きて最初の `caches.open` が 6〜13 秒かかっていた（後の `match` は数 ms）。
  同じ時期の「控えを調べる」は、タイルの控え（`sotoki-tiles-v1`）が件数を数えきれず時間切れ、IndexedDB のタイルの記録が 17,407 枚・141 MB。
  **控え（特にタイルの控え）が大きいほど最初の open が遅い、と推測している（確かめていない）**
- **どう**：入口・同梱の静的ファイルは、控えと通信を同時に始め、先に「使える」応答を出した方を返す（`firstUsable`）。
  片方が外れ・失敗なら、もう片方を待つ。本体 HTML は今までどおりネットワーク優先で、控えへの書き込みを待たなくした
- **効くのは電波があるときだけ。** 圏外では通信がすぐ失敗し、控えを待つ（今までどおり）。圏外の起動を速くするのは、控えを小さくする側（タイルの控えの分け方・上限、またはタイルを IndexedDB へ）の仕事
- ⚠ 通信の応答の写し（`clone`）は届いた時点で作る。返した応答を読まれた後では写せない
- ⚠ `e.waitUntil` は respondWith より前（イベントの同期部分）で呼ぶ。勝負が控えで決まった後に通信が届いても、書き込みを打ち切らせない
- 入口の中の時間（`lastEntryTiming`）に `via`（`cache`／`net`／`none`）と `net`（通信の所要 ms）を足した。`hit` は「控えの応答を返したか」。
  控え側の `open`・`match`・`hit` は終わったときに同じ記録へ足す（通信が勝った起動では、本体が問い合わせた時点で空のことがある）。
  `hit` は「控えに使える入口があったか」で、通信が先に勝ち控えを引き終えていなければ `null`（未確定）。本体の表示は v4.199.0 から出どころと当たり外れを分けて出す（→ `data.md`「起動の内訳」）
- 本体 HTML の枝も、通信を始めてから `e.waitUntil` を同期部分で登録し、写しは届いた時点で作る（入口・静的ファイルと同じ形）

- **標高タイルの「起動直後だけの競争」**（v4.201.0・2026-12-24。v4.206.0 で全部の地図タイルから `dem_png` だけに絞った・`isHedgeTile`）：v4.199.0 で入口は 0.04 秒になったが、予報が 9 秒台に延びた。予報の応答は 1.5〜3.7 秒で届いていたのに、
  一緒に待つ山頂の標高（地理院の標高タイル＝タイルの枝）が、同じ「最初に控えを開く」9.7 秒に詰まっていた（6 秒で控えの予報を先に出していた）。
  タイルは cache-first のままにし、**控えが一度も開けていない間（`cacheWarm` が false）だけ**、`HEDGE_MS`（0.25 秒）待って控えが来なければ通信も出す。
  ⚠ その間（控えが開くまでの数秒〜十数秒）は、控えにある標高タイルでも通信が先に勝てば取り直す＝**起動直後だけ通信が増える**（ふつうは山頂の標高の1枚。`dem_png` を使う地形・風のレイヤーや 3D を開くとその枚数ぶん）。
  地図の絵のタイルは競争させず、控えが開くのを待つ（起動直後の地図は約10秒遅れることがある・利用者の決定）。控えが先に勝てば通信は打ち切る（`AbortController`）。
  一度開けた後は今までどおり控えを待つ（通信は増えない）。圏外では控えを待つ（速くならない）

⚠ **キャッシュに入れてよいのは `res.ok` の応答だけ。** 404や500を焼き付けると、
以後は圏外でもそのエラーが返り、**「圏外でも画面が立ち上がる」という目的が壊れる**。
HTML・静的ファイル・タイルの3つとも `res.ok` を見てから保存する
（HTMLだけ見落としていて、2026-08-13 に直した）。

### バージョン

`CACHE_VERSION`（現在 `sotoki-v2`）。**本体を大きく変えたら上げる。**
`activate` で `CACHE_NAME` と `TILE_CACHE` 以外のキャッシュを消す。

⚠ **タイルキャッシュはアプリシェルと寿命が別。`activate` の掃除で巻き添えにしない**
（バージョンを上げたときにユーザーの地図が消えると圏外で困る）。

### プリキャッシュ（`PRECACHE`）

起動に必要な同梱ファイルだけ。**Leaflet も同梱して入れる**（v4.175.0・ADR-0017。CDN だと圏外・弱電波で地図が開かなかった）。

```
./  ./index.html  ./sotoki_v4.html  ./manifest.webmanifest
./areas.json  ./snowRanking.js  ./data/spots.json
./vendor/uPlot.iife.min.js  ./vendor/uPlot.min.css
./vendor/leaflet/leaflet.js  ./vendor/leaflet/leaflet.css
./vendor/leaflet/images/（marker-icon・marker-icon-2x・marker-shadow・layers・layers-2x）
./icons/icon-192.png  ./icons/icon-512.png
```

**1つでも失敗すると全部落ちる**ので、`cache.addAll` ではなく個別に `cache.add` して
失敗を握りつぶす。

⚠ **3D の部品（`vendor/maplibre/`・約1.6MB）は PRECACHE に入れない**（v4.193.0・ADR-0021）。起動の経路に無く、初回のインストールを重くしないため。
「3D」を押したときに読み、同一オリジンの静的ファイルの枝（キャッシュ優先＋裏で更新）で `CACHE_NAME` に控える。
- 一度も 3D を開いていないと、圏外では 3D が出ない
- `CACHE_VERSION` を上げると `activate` で消える → 圏内で一度開き直すまで 3D が出ない
- 3D のタイルは protocol 経由のメインの `fetch` で取るので、`TILE_CACHE`・`AREA_CACHE` をそのまま通る
- 3D の OSM（`tiles.openfreemap.org`）は `.pbf` だけを `TILE_CACHE` に控える。TileJSON（`/planet`）は控えない（ADR-0022）

## 地図タイルのキャッシュ

訪問済みのタイルだけを `sotoki-tiles-v1` に cache-first で保存する。
この箱に前もっては入れない（前もって取るのは下の2つの箱）。仕様は `docs/map-selector-requirements.md` §7。

| 定数 | 値 |
|---|---|
| `TILE_CACHE` | `sotoki-tiles-v1` |
| `TILE_CACHE_LIMIT_BYTES` | 150MB |
| `TILE_TOUCH_INTERVAL_MS` | 1時間（LRU の更新をこの間隔に間引く） |

- cache-first。ヒットしたら即返し、裏での更新もしない（地形図は変わらないため）
- 上限を超えたら最終アクセスが古い順に **90%** まで削る
- 最終アクセス時刻と合計サイズは **IndexedDB**（`sotoki-tiles` / store `tiles` `meta`）で持つ
- **サイズの分からない opaque レスポンスは保存しない**（LRU の合計が壊れるため）

### 保存した山域（`AREA_CACHE`・#244 段2＋#229・v4.183.0）

- 利用者が「この山域を保存」で前もって入れたタイル。**LRU の上限・`tiles-clear`・`CACHE_VERSION` の更新・`activate` の掃除のどれでも消さない**。消すのは `area-delete` だけ
- タイルの要求は `AREA_CACHE` → `TILE_CACHE`（LRU）→ `TRIP_CACHE`（山行の地図）→ ネットの順に引く。1つの箱が読めなくても次へ進む
- 取得は SW が行う（message `area-fetch` {urls} → 1 枚ずつ {url, status, size}）。**SW 自身の fetch は自分の fetch ハンドラを通らない**ので LRU に二重に入らない。間隔（毎秒 4 枚）はページが管理
- 範囲・上限・続き・削除（重なるタイルは残す）はページ側（`sotoki_v4.html` の `areaPlan` ほか・`docs/requirements_dem1m.md` 段2）

### 山行の地図（`TRIP_CACHE`＝`sotoki-trips-v1`・#307・v4.228.0・ADR-0031）

- 記録中・案内中の自動保存と、ルートの「地図を保存」で入れたタイル。LRU・`tiles-clear`・`CACHE_VERSION`・`activate` では消さない。消すのは `trip-delete` だけ
- message `trip-fetch` {urls}：この箱・LRU・山域の箱にあれば写し、無いものだけ取りに行く。→ 1 枚ずつ {url, status, size}
- ⚠ `area-fetch` と型を分けている（更新前の SW が山域の箱へ入れないように）
- 範囲・間隔・上限 300MB・古い山行から消す・やり直しはページ側（`tripRun` ほか）。台帳は IndexedDB `foehn-trips`

### 対象ホスト（`TILE_HOSTS`）

```
cyberjapandata.gsi.go.jp    国土地理院
tile.openstreetmap.org      OSM
server.arcgisonline.com     Esri
map.ecoris.info             CS立体図（保留中・#10）
rinya-tochigi.geospatial.jp CS立体図（栃木県）
```

**ここに無いホストは一切触らない。**

⚠ **気象レイヤー（気象庁のナウキャスト・ひまわり）は `TILE_HOSTS` に足さない。**
時間で中身が変わるため。

### 使用量の表示と削除

本アプリに設定画面が無いので、**レイヤーパネルの最下段**に置いてある。
本体側は `swMessage(payload)` で SW とやり取りし、
`refreshTileCacheUsage()` が件数・容量・上限を取り、`clearTileCache()` が消す。
表示の整形は `formatBytes(n)`。

## 関連

- インストール手順・アイコン再生成 → `docs/install.md`
- タイルキャッシュの要件 → `docs/map-selector-requirements.md` §7
- 地図画面 → `map.md`
- GitHub Pages 配信 → `docs/adr/0003-github-pages.md`
