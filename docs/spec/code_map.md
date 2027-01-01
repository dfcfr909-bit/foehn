# コードマップ（`sotoki_v4.html` の関数索引）

**本体を読む前にまずこれを見る。**

`sotoki_v4.html` は単一HTML構成で、**約14,000行・関数 約560**（2026-10-05 時点）。
全文を読むと消費が大きいので、「どのブロックの、どの関数か」をここで当たってから
その周辺だけを読む。

**全関数・全定数の一覧と「誰が使っているか（参照元）」は [`code_index.md`](code_index.md)（自動生成）。**
ここ（手書き）は説明・地雷・読む順番を書く場所で、全部は載せていない。
変更の影響範囲を見るときは `code_index.md` の参照元を当たる。

## 使い方

1. **まず機能ブロックの見出しを見る**（下の目次）
2. そのブロックの表から関数を選ぶ
3. 目安行を頼りに読む。**ズレていたら関数名で grep する**

⚠ **目安行は ±50行の目安。** 改修のたびにズレるが、逐一直すことはしない。
関数名は変わらないので、行がズレたら `grep -n 'function 名前' sotoki_v4.html` で引く。

⚠ 全関数を載せてはいない（約3割が未掲載）。漏れは `code_index.md` で引く。

このファイルだけは spec の「1ファイル150〜250行」の目安を外れている。索引なので
割ると引けなくなるため、代わりに**機能ブロックの見出しで区切って**上から読まなくて
済むようにしてある。

## ファイルの大まかな区切り

| 範囲 | 中身 |
|---|---|
| 1〜29 | `<head>`・同梱スクリプト（Leaflet / uPlot / `snowRanking.js`・ADR-0017）・Web フォント（止めない形） |
| 28〜1629 | `<style>`（16ブロック。下記） |
| 1630〜1886 | `<body>` のマークアップ |
| 1887〜7137 | `<script>`（本体。以下すべてここ） |

### `<style>` の内訳（目安行）

| 行 | ブロック |
|---|---|
| 29 | BASE & TYPOGRAPHY |
| 88 | APP SHELL |
| 103 | HEADER |
| 228 | 日付・曜日・時刻バー |
| 268 | HUD – 大型数値表示 |
| 317 | ABC CARD |
| 369 | AI全国概況カード |
| 440 | CHARTS AREA |
| 581 | FOOTER |
| 666 | MAP OVERLAY（方位バッジ 862 / 現在地ボタン 876） |
| 1155 | FAVORITES OVERLAY |
| 1216 | RANKING OVERLAY |
| 1390 | SNOW RANKING |
| 1517 | LOADING / ERROR |
| 1543 | PARTICLES CANVAS |
| 1554 | LEGEND |

## 目次（機能ブロック）

| 行 | ブロック | 仕様 |
|---|---|---|
| 1888 | [状態と閾値](#状態と閾値) | `overview.md` / `judge.md` |
| 2320 | [圏外の控え（オフラインキャッシュ）](#圏外の控えオフラインキャッシュ) | `data.md` |
| 1920 | [気象データ取得](#気象データ取得) | `data.md` |
| 2119 | [GPS・地点名](#gps地点名) | `data.md` |
| 2156 | [レンダリング統括](#レンダリング統括) | `overview.md` |
| 2184 | [お気に入り円柱ピッカー](#お気に入り円柱ピッカー) | `ui.md` |
| 2438 | [日付バッジ・祝日・ポップアップ](#日付バッジ祝日ポップアップ) | `ui.md` |
| 2612 | [ABC評価（変更禁止）](#abc評価変更禁止) | `judge.md` |
| 2686 | [チャート — 組み立てと座標系](#チャート--組み立てと座標系) | `chart.md` |
| 2904 | [チャート — 気圧パネル](#チャート--気圧パネル) | `chart.md` |
| 3138 | [チャート — 軸ガター](#チャート--軸ガター) | `chart.md` |
| 3286 | [チャート — 昼夜シェーディング・背景](#チャート--昼夜シェーディング背景) | `chart.md` |
| 3423 | [チャート — 雲の無段階描画](#チャート--雲の無段階描画) | `chart.md` |
| 3594 | [チャート — 各パネルの描画hook](#チャート--各パネルの描画hook) | `chart.md` |
| 3879 | [天気記号と月齢](#天気記号と月齢) | `chart.md` |
| 4054 | [雨雪のパーティクル](#雨雪のパーティクル) | `chart.md` |
| 4144 | [時刻選択・スクロール・スクラバー帯](#時刻選択スクロールスクラバー帯) | `ui.md` |
| 4479 | [地図 — レイヤー定義](#地図--レイヤー定義) | `map.md` |
| 4723 | [地図 — 本体とタイルレイヤー](#地図--本体とタイルレイヤー) | `map.md` |
| 5013 | [雨の予告](#雨の予告) | `data.md` |
| 5185 | [タイル取得の失敗報告](#タイル取得の失敗報告) | `data.md` |
| 5235 | [点で描く気象レイヤー・雷マーク](#点で描く気象レイヤー雷マーク) | `map.md` |
| 5521 | [地図 — 開閉・レイヤーパネル](#地図--開閉レイヤーパネル) | `map.md` |
| 5769 | [標高タイル](#標高タイル) | `map.md` |
| 5845 | [タイルキャッシュ（SW連携）](#タイルキャッシュsw連携) | `pwa.md` |
| 5885 | [地図 — 地点の確定・移動・検索](#地図--地点の確定移動検索) | `map.md` |
| 5916 | [現在地の追跡と地図の向き](#現在地の追跡と地図の向き) | `map.md` |
| 6224 | [地図 — 拡大縮小・長押しピン](#地図--拡大縮小長押しピン) | `map.md` |
| 6491 | [お気に入り](#お気に入り) | `ui.md` |
| 6559 | [全国山域ランキング](#全国山域ランキング) | `judge.md` |
| 6857 | [新雪ランキング（表示）](#新雪ランキング表示) | `docs/snow_ranking.md` |
| 7011 | [雑多（保存・読込・リサイズ・SW・BOOT）](#雑多保存読込リサイズswboot) | — |
| 約 17860 | [3Dで見る](#3dで見る) | `map.md`・ADR-0021 |
| 7072 | [AI全国概況](#ai全国概況) | `docs/ai_outlook.md` |

---

## 状態と閾値

| 名前 | 役割 | 目安行 |
|---|---|---|
| `state` | アプリの状態（地点・データ・選択index・標高） | 約 1891 |
| `PAST_HOURS` | 実績で遡る時間数（72） | 約 1905 |
| `THRESH` | **ABC判定の閾値。調整するのはここだけ** | 約 1930 |
| `WIND_LEVELS` | 判定に使う気圧面と高度（ADR-0006） | 約 1913 |
| `windLevelFor(elevM)` | 山頂高度に最も近い気圧面 | 約 1920 |
| `pickWindSource(summitM)` | **気圧面と地上10mのどちらで判定するか**（ADR-0011。モデル標高は見ない） | 約 1932 |
| `windSourceLabel(src)` | どこの風か画面に出す文言 | 約 1950 |
| `GSM_LEVELS` / `windInterpLevels()` | GSM が持つ気圧面／判定の補間に使う層（WIND_LEVELS＋500） | 約 2570 |
| `windModelPhases(h, len)` | 時刻ごとのモデル（MSM / 移行 / GSM）。GSM に無い層が null かで見る | 約 2585 |
| `summitWindAt(h, i, src, model)` | **判定に使う1時間ぶんの風**。層が無い時刻は上下の層から山頂高度へ補間、無理なら「データなし」（v4.113.0） | 約 2600 |
| `gradeOf(d)` | **判定の入口**。風データなしを A にしない（`abcScore(null)`＝0 の手前で止める） | 約 2640 |
| `windTraceLabel(d, src)` | その時刻の判定に使った風を一言で（ポップアップの @） | 約 2650 |

## 圏外の控え（オフラインキャッシュ）

圏外で、直近に取れた予報を出す仕組み。**`sw.js` ではなくアプリ側**に置いてある
（古さと取得地点を画面に出せる場所が要るため）。仕様は `data.md`。

⚠⚠ **黙って古い数字を出さないこと。** ここでいちばん危ない失敗の仕方で、
ADR-0011 と同じ形になる。`setWxSource` の帯がその唯一の歯止め。

| 名前 | 役割 | 行 |
|---|---|---|
| `WX_MAX_AGE_MS` | **これより古い控えは使わない**（7日・#228。もとは24時間） | — |
| `WX_STALE_MS` | 24時間。これを超えた控えは帯を `stale` にして「1日以上前の予報です」。弱電波の6秒の先出しはこれ以内だけ | — |
| `WX_MAX_BYTES` / `WX_MAX_ENTRIES` | 容量の上限（20MB・予報と風の合計・取得の古い順に消す）／件数は暴走よけの300 | — |
| `WX_NEAR_KM` | 完全一致が無いとき流用してよい距離（20km） | 2354 |
| `wxDb()` / `wxReq(r)` / `wxStore(mode, name)` | IndexedDB（`sotoki-wx` 版2 / `points`・`wind`）の包み | 2357 |
| `wxKey(lat, lon)` | 座標のキー（小数3桁に丸める） | 2382 |
| `wxUpdate(key, mutate)` | **1つのトランザクションの中で読んで書き戻す**（同時実行で古い `at` が戻る事故の対策） | 2389 |
| `saveWxCache(lat, lon, json, dem, name)` | 本体の応答を控える。⚠ **名前は引数**（`state.locationName` を読むと取得中の地点移動で入れ替わる） | 2404 |
| `saveWxSupplemental(lat, lon, h)` | 補助データを後付けする（`at` は触らない） | 2425 |
| `loadWxCache(lat, lon)` | 完全一致 → 無ければ最寄り。**古くても返す**（古さの判断は呼び手） | 2435 |
| `trimWxCache()` | 7日超と容量超過（`points`＋`wind`・取得の古い順）を消す | 2456 |
| `wxRecSize(json, sup)` | 控え1件のおよその大きさ（容量の見積もり） | — |
| `wxAgeText(ms)` / `wxStampText(at)` | 経過時間・取得時刻の言い方 | 2472 |
| `WX_SOFT_MS` / `WX_HARD_MS` / `wxReqSeq` / `wxNormalBusy` | 弱電波（#227・v4.182.0）。通常の取得は6秒で控えを先に出し（帯「通信を続けています」）、届いた新しいデータは帯の「押すと更新」で替える（勝手に描き直さない）。strict は30秒で打ち切る。`wxReqSeq` で追い越された取得は画面に触らない（控えへの保存だけ）。通常の取得の最中は `switchModel` しない（`wxNormalBusy`） | — |
| `setWxSource(info)` | **帯（`#offline-note`）の出し分け。** 通信で取れたら `null` で必ず消す | 2490 |

## 気象データ取得

| 関数 | 役割 | 目安行 |
|---|---|---|
| `fetchWeather(lat, lon)` | Open-Meteo（`jma_seamless`）本体。**`wind_speed_unit=ms` 必須** | 2510 |
| `applyWeatherJson(json, dem, lat, lon)` | **応答を状態へ入れて描画まで。通信でも控えでも必ずここを通す** | 2561 |
| `wxForecastUrl(lat, lon, fm)` | 本体の URL（お気に入りの裏取りも同じもの） | — |
| `fetchSupplemental(lat, lon)` | 突風・気圧面ごとの雲量（models未指定の補助リクエスト） | 2595 |
| `fetchSupplementalHourly(lat, lon, elevation)` | 補助を取るだけ（画面に混ぜない。裏取りが使う） | — |
| `prefetchFavs(opts)` / `renderFavPrefetch()` | **お気に入りの予報と風を裏で控える（#228）。画面の state に触らない。** 起動15秒後・`online`・一覧の「予報と風をいま保存」。3時間以内の地点は自動では飛ばす（`wxRecordExact` の完全一致で見る）。429 は `windBackoffUntil` と共有 | — |
| `favWindPoints(lat, lon)` | お気に入りのまわりの風の格子点（k=1・±2） | — |
| `applySupplemental(h, redraw)` | 補助データを状態へ混ぜる（通信・控えで共通） | 2620 |
| `CLOUD_LEVELS` | 気圧面14層の定義 | 約 1957 |
| `cloudProfileAt(d)` | 時刻→高度別の雲量プロファイル | 約 2017 |
| `cloudSlopes(prof)` | 高度方向の単調3次補間（Fritsch–Carlson）の傾き | 約 2031 |
| `cloudAt(prof, alt, slopes)` | 任意高度の雲量を読む | 約 2050 |
| `indexOfNow(data)` | 現在時刻の index | 約 2067 |
| `applyRange()` | `fullData` → `allData` の切り出し | 約 2076 |
| `processData(json)` | API応答の整形。`dpress` 算出・末尾nullの切り落とし | 約 2087 |
| `isoHour(t)` | 時刻キー | 約 2013 |

## GPS・地点名

| 関数 | 役割 | 目安行 |
|---|---|---|
| `fetchGPS(opts)` | `navigator.geolocation` の包み | 約 2122 |
| `reverseGeocode(lat, lon)` | 緯度経度→地点名 | 約 2147 |
| `updateLocationName()` | 地点名の表示更新 | 約 2180 |
| `sameLoc(a, b)` | 同一地点の判定 | 約 2198 |

## レンダリング統括

| 関数 | 役割 | 目安行 |
|---|---|---|
| `render()` | **描画の入口。** チャート組み立て・帯・バッジ・ポップアップを一括更新 | 約 2159 |

## お気に入り円柱ピッカー

| 関数 | 役割 | 目安行 |
|---|---|---|
| `favRotaryItems()` | 駒に並べる地点の一覧 | 約 2203 |
| `renderFavRotary()` | 駒のDOMを作る（顔ぶれが同じなら作り直さない） | 約 2224 |
| `layoutFavRotary()` | **枠の広さから `FAV_R` / `FAV_ANGLE` を決める** | 約 2267 |
| `updateFavRotaryTransforms()` | 円柱座標→transform（88deg超は非表示）。循環は `favWrapD` / `favTargetPos`（`FAV_CYCLES` 周ぶんの真ん中から回す） | 約 2296 |
| `spinToIndex(i, select)` | 指定の駒を正面へ回す | 約 2329 |
| `centerActiveChip(smooth)` | 選択中の駒を正面へ | 約 2342 |
| `centeredChip()` | いま正面にある駒 | 約 2389 |
| `selectFav(lat, lon, name)` | 駒を選んで地点を切り替える（`releaseFollow` を呼ぶ） | 約 2378 |
| `toggleFavStar` / `updateFavStar` | ヘッダーの★ | 約 2360 / 2369 |
| `loadSpot` / `saveSpot` / `goSpot` / `updateSpotButtons` | **自宅🏠・職場🏥**（`SPOTS`。`sotoki_home` / `sotoki_work`。円柱には並べない。v4.105.0 / v4.106.0） | 約 3109 |

## 日付バッジ・祝日・ポップアップ

| 関数 | 役割 | 目安行 |
|---|---|---|
| `jpHoliday(date)` | **祝日の判定**（振替休日・国民の休日を含む） | 約 2477 |
| `jpHolidayBase(y, m, d)` | 固定日・ハッピーマンデー・春分秋分 | 約 2466 |
| `nthMondayDate(y, m, n)` | 第n月曜 | 約 2456 |
| `equinoxDate(y, spring)` | 春分・秋分の近似（1980〜2099） | 約 2461 |
| `isRestDay(date)` | 土日・祝日 | 約 2497 |
| `updateDateBadge()` | ヘッダー左の日付・時刻・祝日名 | 約 2502 |
| `updatePopup()` | 選択情報。`judgeBreakdown` で数値を色分け | 約 2536 |
| `positionPopupAt(x, y)` | 指追従の位置 | 約 2592 |
| `resetPopupPosition()` | `POPUP_HOME`(13%) へ戻す | 約 2606 |
| `rainWord(mm)` / `windWord(ms)` | 言い回し | 約 2518 / 2526 |

## ABC評価（変更禁止）

> ⚠ **`abcScore` / `abcScoreInv` / `judgePoint` は変更禁止。**
> 調整は `THRESH` の値だけ。→ `judge.md` / `docs/adr/0005-wind-unit-ms.md`

| 関数 | 役割 | 目安行 |
|---|---|---|
| `GRADE_COL` / `GRADE_COL_NONE` | 判定の色。スクラバー帯と地図の山域レイヤーで共通 | 約 2613 |
| `abcScore(val, a, b)` | 高いほど悪い項目のスコア（0/1/2） | 約 2615 |
| `abcScoreInv(val, a, b)` | 低いほど悪い項目のスコア（体感気温） | 約 2621 |
| `judgePoint(d)` | **ABC判定本体。** `{ grade, reasons }` を返す | 約 2628 |
| `judgeBreakdown(d)` | 項目別スコア（ポップアップの色分け用。読み取り専用） | 約 2672 |

## チャート — 組み立てと座標系

| 名前 | 役割 | 目安行 |
|---|---|---|
| `WIDE_GRAPH_MQ` / `isWideGraph()` / `hoursPerScreen()` | スマホの横向き（高さ 500px 以下・指で触る端末）か・1画面の時間数（横向き 48・縦 24）。⚠ CSS の `@media` と同じ文字列（v4.188.0・`ui.md`「スマホの横向き」） | 約 4960 |
| `computeChartHeights(outerH)` | 4パネルへの高さ配分 | 約 2698 |
| `chartsTotalH()` | 4枚の合計高 | 約 2696 |
| `niceRange(vals, …)` | 軸レンジの丸め | 約 2710 |
| `PADDING_L` / `PADDING_R` / `SKY_TOP_PAD` ほか | 座標系の定数 | 約 2719-2727 |
| `chartTotalW()` | 全時間ぶんの論理幅 | 約 2735 |
| `idxToX(idx)` | index → x座標。**帯と共通** | 約 2738 |
| `canvasRatio(u)` | canvas の実倍率 | 約 2741 |
| `buildCharts()` | **uPlot 4枚を組み立てる（この関数が一番大きい）** | 約 2743 |

## チャート — 気圧パネル

| 関数 | 役割 | 目安行 |
|---|---|---|
| `pressWindowFor(idx)` | 選択時刻に追従する縦窓の範囲 | 約 2935 |
| `applyPressWindow(threshold)` | 窓の適用（coarse/fine の二段構え） | 約 2953 |
| `updatePressWindow()` | なぞり中／落ち着いてからの切り替え | 約 2965 |
| `pressSegStyle(dp)` | ΔP6h → 線の色と太さ（下降=暖色 / 上昇=寒色） | 約 2977 |
| `pressBombIndices(data)` | 急降下の区間ごとに最も急な1点 | 約 3005 |
| `drawPressBomb(ctx, x, y, r)` | 爆弾マーク | 約 2986 |
| `drawPressOverlay(u)` | **上段の線＋下段のバー＋警告帯** | 約 3020 |
| `pressGutterLayout(top, bottom)` | ガターのhPa目盛りを上段の範囲で割る | 約 3129 |

## チャート — 軸ガター

| 関数 | 役割 | 目安行 |
|---|---|---|
| `drawAxisGutter()` | 左の固定軸（気温／降水／風速／気圧） | 約 3140 |
| `drawAxisGutterRight()` | 右の固定軸（高度km／突風） | 約 3228 |

## チャート — 昼夜シェーディング・背景

| 関数 | 役割 | 目安行 |
|---|---|---|
| `dayBandsFracs()` | 昼の帯（日の出〜日の入り。無ければ5〜19時） | 約 3287 |
| `nightBandsFracs()` | 夜の帯 | 約 3335 |
| `moonIllum(date)` | 輝面比 | 約 3312 |
| `nightAlphaAt(date)` | 月齢による夜の濃さ（0.38〜0.20） | 約 3315 |
| `softEdgePx(pr)` / `softGradient(…)` | 帯の境界を約1.6時間ぶんぼかす | 約 3319 / 3322 |
| `paintNightOverlay(u, ctx, H, scale)` | **夜の帯だけを塗る**（全パネル共通） | 約 3349 |
| `drawDayBackground(u)` | 共通背景（地色＋グリッド＋日付区切り） | 約 3364 |
| `drawTimeLabels(u, pr)` | 下部の時刻ラベル | 約 3407 |

## チャート — 雲の無段階描画

| 関数 | 役割 | 目安行 |
|---|---|---|
| `cloudAlpha(cov)` | 雲量→濃さの連続カーブ。**凡例とセットで直す** | 約 3443 |
| `buildCloudRaster(data)` | `CLOUD_SUB`×`CLOUD_ROWS` のラスタを組む | 約 3452 |
| `cloudRasterFor(data)` | ラスタのキャッシュ | 約 3493 |
| `cloudPlotBox(u)` | 雲パネルの描画領域 | 約 3502 |

定数: `CLOUD_RGB` / `SKY_TOP` / `SKY_BOTTOM` / `CLOUD_ROWS` / `CLOUD_SUB` … 約 3435-3441

## チャート — 各パネルの描画hook

| 関数 | 役割 | 目安行 |
|---|---|---|
| `drawCloudPrecip(u)` | 雲のラスタ＋降水バー（drawClear hook） | 約 3509 |
| `drawCloudOverlay(u)` | 標高ライン＋時刻ラベル | 約 3595 |
| `drawFreezingLine(u)` | **0℃の線**（濃い青の点線。drawAxes の hook＝気温の線の下。範囲に0℃が無ければ引かない） | 約 5250 |
| `drawTempOverlay(u)` | 日付ヘッダー・**天気アイコン**・最高最低注記 | 約 3625 |
| `FORECAST_MODELS` / `DEFAULT_MODEL` / `forecastModel(key)` | **予報モデルの登録簿**（JMA/GFS/ICON/ECMWF・取得の入口。v4.144.0） | 約 3010 |
| `updateModelChip` / `openModelSheet` / `switchModel(key)` / `showModelNote` | **予報モデルの切り替え UI**（ヘッダーのチップ・選択シート・失敗の帯。v4.146.0） | 約 3050 |
| `drawModelBand(u, pr)` / `modelBandSegments(data)` | **予報モデルの帯**（MSM/移行/GSM を横につなげて塗る。v4.142.0） | 約 5375 |
| `drawPrecipBars(u)` | 降水・降雪バー | 約 3706 |
| `drawWindOverlay(u)` | 風速バー（`THRESH` で色分け）＋風向矢印 | 約 3737 |
| `drawWindArrow(ctx, x, y, dirFrom, len)` | 矢印1本（向きは風向+180°） | 約 3785 |
| `nowIndexFrac()` / `drawNowMarker(u)` | 現在時刻の印 | 約 3802 / 3810 |
| `updateNowButton()` / `jumpToNow()` | ヘッダーの「現在」ボタン | 約 3833 / 3839 |
| `getSkyColor(hour, cloud, wcode)` | 空の色 | 約 3858 |

## 天気記号と月齢

| 関数 | 役割 | 目安行 |
|---|---|---|
| `drawWeatherGlyph(ctx, code, night, cx, cy, r, date)` | **記号のベクター描画（入口）** | 約 3987 |
| `wxSun` / `wxCloud` / `wxDrops` / `wxBolt` | 各パーツ | 約 3895 / 3947 / 3960 / 3973 |
| `moonPhase(date)` | 平均朔望月からの位相の近似（誤差±0.5日） | 約 3916 |
| `wxMoon(ctx, cx, cy, r, phase)` | **実際の満ち欠けを1パスで描く** | 約 3925 |
| `weatherEmoji(code, night)` | 絵文字（ポップアップ用） | 約 4035 |
| `isNightIdx(i)` | その index が夜か | 約 4049 |

⚠ `destination-out` で抜かない → `docs/adr/0004-vector-glyph.md`

## 雨雪のパーティクル

| 関数 | 役割 | 目安行 |
|---|---|---|
| `updateParticles()` | 選択時刻の風速・風向に合わせて横に流す | 約 4060 |
| `makeParticle(W, H, isSnow, reset, drift)` | 1粒 | 約 4112 |
| `drawRaindrop` / `drawSnowflake` | 描画 | 約 4129 / 4137 |

## 時刻選択・スクロール・スクラバー帯

| 関数 | 役割 | 目安行 |
|---|---|---|
| `chartMaxOffset()` / `setChartOffset(x)` | **CSS transform でチャートを動かす** | 約 4159 / 4160 |
| `indexFromClientX(clientX)` | 画面x → index | 約 4167 |
| `indexScreenX(idx)` | index → 画面x | 約 4175 |
| `positionScrubLine(at)` | 上下の選択線を同じ値で置く | 約 4181 |
| `setSelectedIndex(idx, scroll, smooth)` | 選択の確定 | 約 4202 |
| `cursorX(scrollLeft)` | **選択線の画面内位置**（中央固定＋両端ランプ） | 約 4218 |
| `scrollToIndex(idx, smooth)` | 不動点反復で解く | 約 4240 |
| `setScrollBoth(left)` | チャートと帯を同時に動かす | 約 4260 |
| `animateScrollTo(target, ms)` | **自前のrAFアニメーション**（標準のsmoothは使わない） | 約 4271 |
| `cancelScrollAnim()` | 指が触れたら即中断 | 約 4265 |
| `scrubberIndexFromScroll()` | 帯のスクロール量 → index | 約 4303 |
| `mirrorScrollToScrubber()` | チャート→帯の同期 | 約 4311 |
| `layoutScrubber()` | 帯の寸法 | 約 4321 |
| `drawScrubber()` | 帯の canvas（昼夜・ABCバー・降水・日付区切り） | 約 4334 |
| `scrubFrame()` | **なぞり中の rAF ループ**（scrollイベントに依存しない） | 約 4422 |
| `selectFromPointer(clientX, clientY)` | チャートのタップ／ドラッグ選択 | 約 4454 |

## 地図 — レイヤー定義

> **URLやズーム範囲を変えるときは、コードではなくこの表だけを直す。**

| 名前 | 中身 | 目安行 |
|---|---|---|
| `MAP_ZOOM_MIN` / `MAP_ZOOM_MAX` | 4 / 18 | 約 4484 |
| `MAP_BASES` | ベース5種（地理院std/pale/photo・OSM・Esri） | 約 4488 |
| `MAP_OVERLAYS` | 地形系オーバーレイ | 約 4504 |
| `RRIM_SHADE` / `RRIM_SLOPE` / `RRIM_CONFLICTS` | 赤色立体図風の合成 | 約 4544 |
| `AMEDAS_ELEMENTS` / `AMEDAS_DIR16` | アメダスの要素と16方位 | 約 4551 / 4566 |
| `MAP_LS_*` | localStorage のキー | 約 4571 |
| `JMA_NOWCAST_BASE` / `JMA_TIMES_PRECIP` / `JMA_TIMES_THUNDER` | ナウキャスト | 約 4583 |
| `JMA_SAT_BASE` / `JMA_TIMES_SAT` | ひまわり | 約 4592 |
| `SAT_BANDS` | 衛星のバンド（赤外・雲頂）。⚠ 着色 `SAT_TINTS` は v4.99.0 で撤去 | 約 4603 |
| `MAP_WEATHER` | 気象レイヤーの表 | 約 4634 |
| `WX_REFRESH_MS` | 自動更新の間隔（5分） | 約 4632 |
| `findBase` / `findOverlay` / `usableOverlays` / `usableWeather` | 表の引き当て（`pending` を除く） | 約 4668-4674 |
| `satBandDef` / `satBands` | 同上（衛星） | 約 4625 |
| `amedasElementDef` / `amedasDirName` / `amedasDirDeg` | 同上（アメダス） | 約 4559-4569 |

## 地図 — 本体とタイルレイヤー

| 関数 | 役割 | 目安行 |
|---|---|---|
| `loadMapPrefs()` / `saveMapPrefs()` | 設定の永続化（不正値は既定へ落とす） | 約 4677 / 4713 |
| `tileOpts(def, extra)` | TileLayer の共通オプション | 約 4734 |
| `applyBaseLayer()` | ベースマップの適用 | 約 4744 |
| `buildRrimLayers(opacity)` | 赤色立体図風（pane単位の multiply） | 約 4754 |
| `applyOverlays()` | オーバーレイの適用 | 約 4767 |
| `jmaTimesList(url)` | 気象庁の時刻表を**全部**返す | 約 4802 |
| `latestObsTime(list)` | **一番新しい実況を選ぶ** | 約 4817 |
| `jmaTimes(url)` | 地図に貼る用（実況だけ） | 約 4825 |
| `clearWxTimes()` | 時刻表のキャッシュ破棄 | 約 4829 |
| `timedTileUrl(def, t)` | 時刻つきタイルのURL | 約 4832 |
| `dropStaleWxLayer` / `dropAllStaleWxLayers` | 古いレイヤーを必ず外す（`WX_DROP_MS`=8秒） | 約 4851 / 4856 |
| `wxPaneFor(def)` | pane の振り分け（衛星=`mapSat`／雷=`mapThunder`／他=`mapNowcast`） | 約 4867 |
| `buildSatFilter(tint, cut)` | **輝度→透明度のSVGフィルタを毎回作り直す** | 約 4899 |
| `applyWxBlend(def)` | 旧方式（`blend`/`floor`）の適用と解除 | 約 4942 |
| `addTimedTileLayer(def, op, replace)` | **時刻つきタイルの貼り替え**（新しいのが出るまで消さない） | 約 4957 |
| `startWxRefresh` / `stopWxRefresh` / `refreshWeatherLayers` | 5分ごとの自動更新 | 約 4989-4998 |

### CIマップ（栃木県）（#202・v4.168.0）

栃木県の標高タイル（Terrain-RGB）から収束度（CI）を端末で計算して描く。仕様は `map.md`「CIマップ（栃木県）」。`applyOverlays` の直前。

| 関数 | 役割 |
|---|---|
| `decodeTochigiDem` / `ciGaussBlur` / `ciAcos` / `ciMargin` / `ciAssembleGrid` / `computeCiTile` | 計算。⚠⚠ **Worker に `fn.toString()` で渡す**（`CI_WORKER_FNS`）。外の定数・ほかの関数を参照しない（定数は `CI_PRM` を引数で渡す）。足したら `CI_WORKER_FNS` にも足す |
| `ciWorkerMain()` | Worker の本体（これも toString で渡す）。1枚ずつ順に、取り消しは飛ばす |
| `getCiWorker()` / `ciBreakWorker()` | Worker を初回に作る。無い・壊れたら以後はメイン |
| `ciFetchBlob(z,x,y)` | 標高タイルの取得は**メイン**（Service Worker のタイルキャッシュを通す）。通信の失敗は覚えない |
| `ciComputeMain(job)` / `ciDecodeMain` | Worker が使えないときの計算（1枚ずつ譲る） |
| `DEM_SRC` / `decodeGsiDem` / `demFetchBlob(src,z,x,y)` | 標高タイルの源（栃木・地理院 DEM5A・DEM10B・DEM1A）。`demFetchBlob` は `{blob}`／`{missing}`（403・404）／`{error}`（通信の失敗・覚えない）。鍵は `ciTileKey(z,x,y,src)`（栃木は従来の `z/x/y`）。`ciFetchBlob` は栃木用の薄い包み（戻り値は従来どおり） |
| `csMargin` / `computeCsTile` / `CS_PRM` | CS立体図風の計算（曲率＋傾斜）。Worker に toString で渡す（`CI_WORKER_FNS`） |
| `sxMargin` / `computeSxTile` | 風の当たり方の計算（風上の仰角 Sx・Float32 を返す）。Worker に toString で渡す（`CI_WORKER_FNS`）。余白は DMAX ぶん |
| `windExp` / `windExpDir` / `sxSync` / `sxRenderTile` / `sxColorize` / `sxParent` / `sxCropQuarter` / `SxLayerClass()` / `windExpSettings` | 風の当たり方のレイヤー（v4.177.0）。風向は自動（`state.allData[i].wdir`）か16方位。源の選び方は CS と同じ（`csGather`・`csCompute` に alg='sx'） |
| `WIND_TABLE_AREAS` / `WD` / `wdLoadTable` / `wdDecodePng` / `wdDirWeights` / `wdCell` / `wdPlan` / `wdPaint` / `wdTablesFor` / `wdSync` / `windDownSettings` | 風の強さ（地形）（v4.178.0・ADR-0019）。WindNinja の表（`data/wind/`）× 判定の風 ÷ 基準の峰の倍率。画像1枚（`L.imageOverlay`）。塗らない条件は `wdPlan` |
| `csRenderTile` / `csGather` / `csCompute` / `csParent` / `csCropPart` / `csMiss*` / `CsLayerClass()` | CS立体図風の1枚（ADR-0018）。DEM5A の9枚で1枚でも 404 なら9枚とも DEM10B。504 では落とさず、`demMiss5a` の記録（30日）があれば 10B。z15 の 10B は z14 の親を共有して切り出す（`csCropPart(pix,k,qx,qy)`） |
| `csRender1m` / `csStretch15` / `csZ15` / `CS_PRM_1M` / `CS_MISS1A_KEY` | z16〜17 の 1m（ADR-0020）。DEM1A の9枚が欠け無く揃えば 1m、だめなら z15 の結果を切り出して引き伸ばす。`demMiss1a` の記録がある9枚は取りに行かない。`csMiss*` は保存先の鍵を引数で受ける（既定 `demMiss5a`） |
| `csStats` | 計数と時間（検査用・画面には出さない）。行の下の計測は #231 で iPhone を測り終えて v4.176.1 で外した |
| `ciRenderTile` / `ciCancel` / `CiMapLayerClass()` | GridLayer。中心タイルが無ければ `done(Error)` → `watchTileStatus` が文言を決める。地図から外れたタイルは取り消す。⚠ GridLayer の派生は**使うときに作る**（最上位で `L.` を呼ぶと、Leaflet が取れないとき本体ごと止まる） |
| `updateCiZoomNote()` | z13 未満で「拡大すると表示（z13 から）」 |
| `ciStats` | どちらの経路で何枚計算したか（検査用） |

## 雨の予告

| 関数 | 役割 | 目安行 |
|---|---|---|
| `rainOutlookHourly(data, fromIdx)` | **1段目。** 毎時データだけ。通信ゼロで必ず出せる | 約 5041 |
| `rainOutlookNowcast(lat, lon)` | **2段目。** ナウキャストのタイルを**1画素だけ**読む | 約 5123 |
| `nowcastSeries(list)` | 「実況→予報」の並びに直す | 約 5090 |
| `tilePixelAt(lat, lon, z)` | 緯度経度 → タイル番号＋タイル内画素 | 約 5072 |
| `loadTileImage(url)` / `probeTileAlpha(img, px, py)` | 1画素の不透明度を読む | 約 5111 / 5101 |
| `parseJmaTime(s)` | 気象庁の時刻文字列 | 約 5083 |
| `timeBandWord(d)` / `dayWord(d, from)` | 「明日夕方」の言い回し | 約 5028 / 5030 |
| `updateRainOutlook()` | 入口。**地図を閉じている間は取りに行かない** | 約 5161 |
| `setRainText(text, fromNowcast)` | `#map-rain` の書き換え | 約 5154 |

## タイル取得の失敗報告

| 関数 | 役割 | 目安行 |
|---|---|---|
| `watchTileStatus(layer, def, hooks)` | **全タイルレイヤーに必ず付ける。** 割合で「ほとんどダメ」も言う | 約 5193 |
| `setLayerError/Note(id, text)` | パネルへの表示 | 約 5228 |

## 点で描く気象レイヤー・雷マーク

| 関数 | 役割 | 目安行 |
|---|---|---|
| `clearWeatherMarkers()` | 点レイヤーの掃除 | 約 5249 |
| `drawAreas(bounds, opacity)` | **山域の面＋ラベル＋百名山の△**（`areas.json` から描く） | 約 5315 |
| `drawOsmPeaks` / `loadOsmPeaks` / `pickOsmPeak` / `osmPeakAreaOf` / `osmPeakCard` / `osmAttribution` | 山名（OSM・v4.198.0）：z10 から升目で高い方を描く／data/peaks.json を1回読む／押すと地点に選び札（標高は判定に入れない）／山域の円で山域名／札の中身／OSM の出典を1つにまとめる | — |
| `updateMapWhen()` | 山域の色が「いつの判定か」を上部に出す（`#map-when`） | 約 5297 |
| `areaShape(area)` | 山域の中心（峰の重心）と半径 | 約 5285 |
| `haversineKm(...)` | 2点間の距離(km)。山域の広がりを測る | 約 5275 |
| `loadAmedas()` | アメダス実測の取得。10 分ごとの map に無い項目（積雪など）は正時の map で補う（v4.190.0） | 約 5255 |
| `drawAmedas(bounds, opacity)` | 表示範囲ぶんの点を描く（最大140地点） | 約 5283 |
| `WIND_FIELD_LEVELS` / `WIND_FIELD_MODES` | 高度別の風の場の層の表（10m/925/900/850/800/700・どのモデルにあるか）と AUTO＋手動 | 約 7200 |
| `loadTerrainRef()` / `zRefAt(i, j)` | 地形表（基準標高 z_ref）→ ADR-0012 | 約 7240 |
| `WindVertical.auto / .layer / .nearSurface` | **鉛直の決め方（独立モジュール）**。AUTO＝気圧面の高さで按分／手動＝層そのもの／地表付近の埋め方 | 約 7260 |
| `windFieldLattice(bounds, z)` | 地図に固定の格子（MSM 上空の格子を k 点おき） | 約 7330 |
| `fetchWindColumns(pts, span)` | 全部の層を1回で取る（AUTO と手動で分けない）。`elevation=nan`・`wind_speed_unit=ms` | 約 7350 |
| `resolveWindAt(rec, timeKey, mode)` | 1点・1時刻の風と根拠（trace）。時刻は完全一致だけ | 約 7400 |
| `buildWindField(bounds, z, mode, timeKey)` | **統合した U/V の場**（描画・粒子が見るのはこれだけ） | 約 7410 |
| `sampleWindField(f, lat, lon)` | 場の任意の点の U/V（双線形） | 約 7435 |
| `windTraceText(res)` | 矢印を押したときの根拠の文 | 約 7450 |
| `ensureWindField(bounds)` | **矢印と流れが使う場を用意**（取得・控え・429・状態の文） | 約 7590 |
| `fetchWindRaw(pts, span)` / `windRecHydrate(r)` | 問い合わせて保存できる形の記録を返す／`idx`・`phases` を付ける（保存した風を戻すときも通す） | — |
| `windOffline` / `windUseSaved(pts)` / `windSavedNote(f)` | 圏外で保存した風（#228）を使う。`windRecord` は `saved` を `windOffline` の間だけ通す。描き直しのとき2分たっていれば（`WIND_OFFLINE_RETRY_MS`）・`online` ではすぐ、取り直しを試す | — |
| `WIND_FLOW` / `windFlow` | 風の流れ（粒子）の設定と状態 | 約 7700 |
| `buildFlowGrid(f)` / `flowAt(g, x, y)` | 場を画面の速度の格子に写す／粒の位置の速度 | 約 7740 |
| `updateWindFlow(f)` / `stopWindFlow()` / `pauseWindFlow()` | 流す・止める（動かしている間・閉じた・隠れた） | 約 7780 |
| `windFlowFrame(ts)` | 1コマ（薄める→色ごとにまとめて描く。30コマ／秒） | 約 7800 |
| `WIND_GL` / `windGL` | 風の流れ（実験・WebGL・ADR-0013）の設定と状態 | 約 7927 |
| `windGLParticleCount()` | **粒の数を決める1か所**（PoC は 8,000／20,000 固定。adaptive へ育てる所） | 約 7958 |
| `windGLInit()` / `windGLFail(reason)` | WebGL の用意（webgl2→webgl＋instanced）／使えなければ Canvas 版へ | 約 8037 |
| `windFlowWanted()` | Canvas 版を流すか（`windFlow` が入っている、または実験の層で WebGL が使えない） | 約 8090 |
| `buildGLGrid(f, z0)` / `glGridSample(g, wx, wy)` / `glWindAt` | 場を世界座標の格子に写す／双線形（配列を作らない）／時刻を変えた直後の按分 | 約 8094 |
| `glView()` / `windGLZoomAnim(e)` | 地図の今の見え方（左上の世界座標・倍率）／ズームの演出を CSS で合わせる | 約 8145 |
| `windGLStep(dt, v, now)` / `windGLRender(v, dt)` / `windGLFrame(ts)` | 移流（CPU）／尾を写して薄める→線分→画面（GPU）／1コマ | 約 8214 |
| `WIND_TERRAIN` / `windDemTile` / `windDemAt` | 段階1：地形の高さの風の設定／標高タイル（dem_png・控え16枚）／世界座標の標高 | 約 8129 |
| `windGLTerrainHeight(g, f)` | **段階1**：格子点の標高で `WindVertical.auto` を引き直した格子（元は変えない。AUTO だけ） | 約 8185 |
| `WIND_SHELTER` / `shelterFactor` / `terrainSx` / `windGLShelter(g)` | **段階3a**：風下の遮蔽（Sx → 倍率。粒の格子だけ・既定は切・AUTO だけ）／`windShelterProbeLines`・`windGLToggleShelter` | 約 8300 |
| `windFlowSettings()` / `windFlowSettingsSync()` / `windGLSetHud(on)` | 「風の流れ」の行の設定（v4.141.0・ADR-0014）／見た目の更新／計測表示（開発用）の入切 | 約 10680 |
| `WIND_SLIDER` / `windPref` / `windGLSetCount` / `windGLSetBgAlpha` / `windBgAlpha` | 計測表示のスライダー（粒の数・背景の濃さ。端末に覚える・v4.139.0） | 約 8045 |
| `WIND_BG` / `windBgRGB` / `windGLBgTexture(g)` / `windGLToggleColor` | **色:背景**（v4.138.0）：粒の格子の速さで背景を塗り粒は白（Windy 型・既定）。`WIND_GL_BG_VS/FS` | 約 8045 |
| `WIND_CONV` / `turnDeg` | **段階3c-①**：コルで気流を寄せる向きの補正（上限30°・速さは変えない。`windGLShelter` の中） | 約 8300 |
| `WIND_COL` / `colBoostFactor` / `windColMinDepth` | **段階3b**：コルの加速（横断角・深さ・距離 → 倍率・上限1.3。`windGLShelter` の中で遮蔽と掛け合わせる） | 約 8300 |
| `TERRAIN_SCALES` / `TERRAIN_AN` / `terrainAn` | **段階2**：地形の構造の抽出の縮尺・しきい値・状態（検証用。風は変えない） | 約 8306 |
| `terrainAnalyzeScale(sc, view, lat)` / `terrainAnalyze()` | 縮尺ごとのヘッセ行列（「中心を解析」の参考だけ）／共通の升目→鞍部→尾根・沢 | 約 8403 |
| `terrainDemGrid(view, lat)` / `terrainGridIndex` | **共通の地形の升目**（z12・画面＋3km・高い順の並び）。鞍部・尾根・沢・将来の風の遮蔽が共有 | 約 8450 |
| `COL` / `terrainFindCols(G)` | **鞍部＝峰どうしがつながる点**（union-find・深さ＝prominence・両側の峰・向き。閾値は固定しない） | 約 8490 |
| `FLOW` / `terrainFlow(G, cols)` / `terrainLinkColsToRidges` | **尾根・沢＝水の流れ**（多方向流の比集水面積で沢筋・分水界＋横断で稜線・HAND・稜線からの深さ・稜線の番号）／鞍部が稜線の上か | 約 8570 |
| `terrainBandImage(res)` / `terrainCycleBand(kind)` | 尾根・沢の帯を1枚の画像に（尾根≦◯m・沢≦◯m） | 約 8690 |
| `TERRAIN_VERIFY_COLS` / `terrainVerifyCols()` | 検証8地点（実在のコル）を順に回って表にする。Actions は `scripts/verifyCols.mjs` | 約 8640 |
| `terrainDraw()` / `terrainColText(c)` | 尾根・沢の帯と鞍部の◎（深さ・横断角）／◎を押したときの説明（稜線の上か） | 約 8720 |
| `terrainProbeCenter()` / `terrainRefresh()` | 地図の中心を全部の縮尺で調べる（検証用）／表示範囲が変わったら解析し直す | 約 8607 |
| `RIDGE_SRC` / `terrainRidgeWhy(G, F, cols, gi)` | 稜線の出自（頂・分水界・鞍部からのつなぎ）／中心の近くの稜線の升目がなぜ稜線か・横断の高低差（v4.128.0） | 約 9090 |
| `windGLTerrainText()` / `windGLToggleTerrain()` | 計測表示の谷底・尾根の比べ／「高さ:地形・升目」の切り替え | 約 8576 |
| `updateWindFlowGL(f)` / `stopWindFlowGL()` | 場が変わったら格子だけ作り直す（粒は撒き直さない）／止める | 約 8334 |
| `windFlowStat` / `windGLMeasure()` | 計測（FPS・CPU 時間。Canvas 版も）／10秒計測 | 約 8371 |
| `updateMapTime()` / `setMapTime(idx)` | **地図のタイムスライダー**（風の層があるときだけ出す・グラフと同じ選択時刻を動かして風を描き直す） | 約 8050 |
| `drawWindArrows(f, opacity)` | 場の格子点に矢印（向きは風向+180°）。推定値は点線・地中は「地中」 | 約 7500 |
| `snowTypeOf(tC)` / `snowTempAt(t2m, zModel, zRef)` | 降雪の目安：気温→雨／みぞれ／雪（閾値は `SNOW_HINT`・仮置き）／モデル標高→基準標高の気温補正 | 約 8100 |
| `makeHintEngine(o)` / `hintModelText` | 格子点の目安の共通部分（取得 `fetchColumns`・控え・差分・429 待ち・状態の文 `ensure`）。降雪・雷雨の目安が使う | 約 8140 |
| `snowHintAt(rec, timeKey)` | 1点・1時刻の目安（`ok`/`dry`/`noTime`/`missing`/`sea`。降水は先の1時間） | 約 8150 |
| `ensureSnowHint(bounds)` / `drawSnowHint(cells, opacity)` / `snowHintLegend()` | 取得・控え・状態の文／記号を置く（押すと根拠）／レイヤー行の凡例 | 約 8170 |
| `showalterIndex(t850, td850, t500)` / `moistAscentC` / `lclTempK` | 雷雨の目安：ショワルター安定指数（SSI）の自前計算（MetPy と最大 0.04℃差） | 約 8430 |
| `thunderLevelOf(ssi)` / `thunderHintAt(rec, timeKey)` | SSI→区分（＞0 は null）／1点・1時刻（`ok`/`stable`/`noTime`/`missing`/`underground`） | 約 8420 |
| `ensureThunderHint(bounds)` / `drawThunderHint(cells, opacity)` / `thunderHintLegend()` | 雷雨の目安：取得・状態の文／記号（押すと根拠）／凡例 | 約 8480 |
| `loadPressureGrid(bounds)` | 画面を9×9に割った海面気圧を1リクエストで（#26） | 約 5626 |
| `pressAt(g, i, j)` | 格子の添字→気圧。欠測は null | 約 5670 |
| `pressureExtremes(g)` | 高気圧/低気圧の中心。⚠ **縁は極値と呼ばない**・起伏0.8hPa以上 | 約 5685 |
| `isobarSegments(g, level)` | 等圧線（marching squares）。⚠ 鞍部は4隅の平均で向きを決める | 約 5719 |
| `isobarLevels(g)` | 引くべき等圧線の値（4hPaごと） | 約 5763 |
| `drawPressure(bounds, opacity)` | H(青)/L(赤)と等圧線。⚠ 拡大しすぎは案内を出す | 約 5773 |
| `refreshWeatherPoints()` | 地図が動くたびに描き直す | 約 5402 |
| `updateThunderIcons()` / `paintThunderIcons()` | **タイル画像を走査して雷マークを置く** | 約 5453 / 5458 |
| `releaseThunderScan()` / `clearThunderIcons()` | 走査canvasの解放（メモリ） | 約 5435 / 5446 |

## 地図 — 開閉・レイヤーパネル

| 関数 | 役割 | 目安行 |
|---|---|---|
| `map3dFitScreen()` / `paintMapFit()` / `mapTyping()` / `mapUnscroll()` | 画面の高さが端末より短いぶんを `--map3d-gap`・`--map-full`・`--map-app-h` に入れる（2D・3D 共通・ADR-0036）／測った値をレイヤーの一覧に出す／文字の入力中か／ずれたページを戻す | `openMap3d` の前 |
| `openMap()` / `closeMap()` / `isMapOpen()` | 開閉。閉じたら追跡とタイマーも止める | 約 5608 / 5673 / 5683 |
| `updateMapAttribution()` | **出典表記（消さない）** | 約 5521 |
| `setMapBase(id)` | ベースの切り替え | 約 5534 |
| `isOverlayOn` / `overlayOpacity` / `toggleOverlay` / `setOverlayOpacity` | オーバーレイの操作 | 約 5542-5570 |
| `moveFavRotaryTo(slot)` / `restoreFavRotary()` | **🏠＋円柱の器（`#fav-bar`）の引っ越し（DOMは1つだけ）** | 約 5592 / 5600 |
| `toggleLayerPanel` / `closeLayerPanel` / `renderLayerPanel` | レイヤーパネル | 約 5689-5730 |
| `fluidSheet` / `layerSheet` | 指に付いてくるシート（v4.216.0）。つかむ・離す・バネ。`sync()` は `.open` を変えた後に呼ぶ | `closeLayerPanel` の直後 |
| `sheetSpringStep` / `sheetShouldClose` / `sheetPull` / `sheetUnpull` | バネの1歩・閉じるかの判定・上へ引いたときの重さとその逆（純関数） | 同上 |
| `baseOpacity` / `setBaseOpacity` / `paintBaseFaded` | 下地の透過率（#211）。下地ごと・既定 1・地は白（`#map.base-faded`） | `applyBaseLayer` の上 |
| `orderLayers` / `layerSectionDefs` / `sanitizeLayerOrder` / `sanitizeLayerHiddenIds` | 一覧の並び（#205 段階1）。保存順＋版で足したものは末尾。⚠ 重ね順（`mapPrefs.overlays`）とは別 | `loadMapPrefs` の上 |
| `toggleLayerEdit` / `moveLayer` / `toggleLayerHidden` / `resetLayerOrder` / `layerEditRows` / `layerHiddenSummary` | 並べ替え・隠すの編集モード（覚えない）。選択中の下地は隠せない | `renderLayerPanel` の上 |
| `sanitizeLayerSets` / `captureLayerSet` / `applyLayerSet` / `saveCurrentLayerSet` / `renameLayerSet` / `overwriteLayerSet` / `deleteLayerSet` / `moveLayerSet` / `isLayerSetActive` / `renderLayerSets` | レイヤーセット（#205 段階2）。丸ごと置き換え・重ね方は実効値・分からない項目は変えない・端末だけ8件 | `renderLayerPanel` の上 |
| `setMapDeclutter(on)` / `toggleMapDeclutter()` | 地図の上の情報を隠す（#185）。隠すものは CSS `#map-stage.declutter`。状態は覚えない。スマホの横向きは隠して開き、縦横の切り替えで合わせる（v4.197.0） | `closeMap` の直後 |
| `amedasElementChips()` / `satBandChips()` | パネル内のチップ | 約 5712 / 5719 |
| `setAmedasElement` / `setSatTint` / `setSatBand` | 選択の確定（localStorageへ） | 約 6877-6893 |

## 地図 — 取得失敗の知らせ

| 名前 | 役割 |
|---|---|
| `setLayerError(id, text)` | 本当の失敗。地図の上の赤帯に出る |
| `setLayerNote(id, text)` | 失敗ではない知らせ（表示なし・要拡大・取得中）。赤帯に出さない |
| `clearLayerStatus(id)` | 消す |
| ⚠ `setLayerStatus(id,text,isError)` | **廃止**。旗の付け忘れで狼少年になった（v4.96.1） |
| `layerFailed` | id → 本当の失敗か |
| `paintTileTrouble()` | `#map-trouble` の帯。⚠ パネルの中だけに閉じ込めない |

⚠ `applyBaseLayer` で下地にも `watchTileStatus` を付ける（付いていなかった）。

## 地図 — 画面を消さない

⚠⚠ 「充電中だけ」は作れない（Battery Status API を WebKit が実装していない）。
⚠⚠ 握れなかったときに黙らない。仕様は `map.md`「画面を消さない」。

| 名前 | 役割 |
|---|---|
| `wantsWakeLock()` | 地図を開いて・ヘディングアップ・追跡中・切っていない |
| `syncWakeLock()` | 取る／手放すを状態に合わせる。失敗は `wakeLockFailed` に残す |
| `toggleWakeLock()` | 帯のボタン（やめる／消さない） |
| `paintWakeBadge()` | **いま握れているか**をそのまま出す（つもりではなく状態） |

## 地図 — 縮尺のメジャー

⚠⚠ `#map` の**外**（`#map-bottom`）に置く。中だとヘディングアップで目盛りごと傾く。
仕様は `map.md`「縮尺のメジャー」。

| 名前 | 役割 |
|---|---|
| `MAP_SCALE_MAX_PX` | 目盛り棒の最大の長さ（110px） |
| `niceScaleMeters(max)` | 1 / 2 / 5 × 10ⁿ に丸める |
| `updateMapScale()` | 画面の2点を実測して棒とラベルを更新（⚠ 緯度で変わるので固定式にしない） |

## 標高タイル

| 関数 | 役割 | 目安行 |
|---|---|---|
| `lonLatToTilePixel(lat, lon, z)` | タイル座標＋画素 | 約 5776 |
| `decodeDemPixel(r, g, b)` | RGB→標高。**`2^23` は無効値（null）** | 約 5790 |
| `fetchPointElevation(lat, lon)` | 地理院 `dem_png`（z14）から読む | 約 5800 |
| `displayElevation()` | **DEM優先、無ければモデル標高** | 約 5833 |
| `updateElevationLabel()` | 表示（失敗時は隠すだけ） | 約 5837 |

## タイルキャッシュ（SW連携）

| 関数 | 役割 | 目安行 |
|---|---|---|
| `swMessage(payload)` | Service Worker とのやり取り | 約 5848 |
| `refreshTileCacheUsage()` | 使用量の取得（レイヤーパネル最下段） | 約 5862 |
| `clearTileCache()` | 削除（見た範囲の LRU だけ。保存した山域は消さない） | 約 5880 |
| `areaPlan(lat, lon, missKeys)` / `areaTilesIn` / `areaTiles10b` / `areaTile` / `areaTileRange` | 山域の保存の範囲（#244 段2）。5A z13〜15・10B（5A の範囲の z13〜14 はいつも・上限の外。5A の 404 の周り1枚も）・1A z16・1A z17（中心から近い順）で標高 `AREA_DEM_MAX`=1,100、標準地図 z12〜16 で `AREA_STD_MAX`=750。URL は demFetchBlob と同じ式 | `clearTileCache` の下 |
| `saveArea(fav)` / `deleteArea(id)` / `renderAreaPanel()` / `loadSavedAreas()` / `storeSavedAreas()` / `areaMissHas(keys)` | 保存の流れ（SW に 8 枚ずつ頼み 2 秒あける・やめる・続きは箱を見る）・削除（重なるタイルは残す）・パネル。`areaMissHas` は保存した山域の 404（期限切れにならない）で、`csRender1m`（1A は圏内でも取らない）と `csRenderTile`／`sxRenderTile`（5A が通信の失敗のときだけ）が引く。⚠ ランキングの `loadAreas()`（areas.json）と名前が別 | 同上 |
| `areaPace()` | 取りに行く順番待ち（山域の保存と山行の地図を合わせて毎秒4枚） | 同上 |
| `tripOnFix(lat, lon, acc)` / `tripPlan(points)` / `tripPath` / `tripAhead` | 山行の地図（#307・ADR-0031）の範囲。測位のたびに `gpxOnPosition` から呼ばれ、300m 動くごとに足す | `renderAreaPanel` の下 |
| `tripWant` / `tripRun` / `tripRoom` / `tripDrop` / `tripLoad` / `tripCheckBox` / `tripSum` | 台帳（IndexedDB `foehn-trips`）に書く→取る→上限で古い山行から消す・箱との突き合わせ | 同上 |
| `tripRouteTap(rid)` / `tripBtnText` / `tripPaint` / `renderTripPanel` | ルートの「地図を保存」とレイヤーパネルの「山行の地図」 | 同上 |
| `savedMapCells(have)` / `savedMapSync(now)` / `savedMapRead` / `savedMapPaint` / `SavedMapLayerClass` | 保存済みの地図の色（#307 第3段）。箱の URL から升を判定し、canvas のタイルに塗る。`tripPaint` と保存・削除の終わりから呼ばれる（待たせない・例外を投げない） | `renderTripPanel` の下 |
| `formatBytes(n)` | 表示整形 | 約 5858 |

SW 側の実装は `sw.js` → `pwa.md`

### 起動の内訳の計測（v4.185.0・#227）

「PWA の初回が 8〜10 秒」の内訳を実機で読むための印。**測るだけで、起動の流れ（待ち合わせ・順序）は変えない。**
端末の中（`BOOT_LS_LOG`）に直近10件だけ残し、**外へは送らない。緯度経度・地点名は入れない。**
表示はレイヤーパネルの下の方（`#layer-boot`・「地図を開いた回数」の上）。仕様は `data.md`「起動の内訳」。検査は `tests/smoke_boottime.mjs`。

| 関数 | 役割 | 目安行 |
|---|---|---|
| `bootTime` / `bootMark(key)` / `bootOrigin()` | 入れ物と印（**メインの script の先頭**）。印は `performance.now()`・同じ印は最初の1回だけ。入口（`index.html`）が `sessionStorage`（`BOOT_SS_HOP`）に置いた出発時刻もここで読んで消す | script 先頭 |
| `bootOut(v)` / `bootFinish(out)` / `bootAmend()` / `bootSave()` | 経路（`net`／`soft`／`cache`／`fail`）を決め、最初の描画で記録を書く。**先出しの後に届いた通信・画面に出た頃は、同じ記録（`t` が同じ）に足す** | 地図を開いた回数の後ろ |
| `bootNavInfo()` / `bootRecord()` | Navigation Timing（HTML の取得・SW の起動）・同梱の部品の所要・FCP を読み、1件の記録にまとめる | 同上 |
| `bootLogPush(log, rec)` / `loadBootLog()` | 純関数：同じ起動は置き換え・直近 `BOOT_LOG_KEEP` 件・壊れた値は捨てる | 同上 |
| `bootRows(rec)` / `bootTotal(rec)` / `bootHeadline(rec)` / `bootSec` / `bootWhen` | 純関数：記録 → 表の行・合計・見出し。⚠ 経路ごとに印の有無と順序が違う（ある印だけで組む） | 同上 |
| `refreshBootLogView()` / `bootLogText()` / `copyBootLog()` | パネルの表示（直近1件は表・以前は1行ずつ）と、貼り付け用の文面（行＋生の値） | 同上 |

控えの診断：`cacheDiagSummarize(urls, origin)`（純関数：URL の一覧を種類・ホスト名ごとに数える）／`cacheDiagTimed(p)`（20 秒で待ちを打ち切る）／`runCacheDiag()`（「控えを調べる」。押したときだけ・読むだけ・二重押しは無視）。結果の文面は `cacheDiagLast` に持ち、`bootLogText` が末尾に足す。

入口の内訳（v4.192.0）：`bootHopExtras(h)`（`index.html` が置いた Navigation Timing・URL の形・時計を検査して取り込む）／`bootHopRows(hop)`（入口の行の下の `└ ` の行・start は持たない）／`bootAcceptSwEntry(hop, origin, reply)`（SW の返事を時刻の窓で採るか捨てる）／`bootAskSwEntry()`（`boot` の印の直後に SW へ message `entry-timing`）。いずれも純関数（最後だけ問い合わせ）。

印を付けている所：`boot`（`boot`・`geo0`・`geo1`）／`fetchWeather` の1本目だけ（`wx0`・`wxRes`・`wxJson`・`dem1`）／`applyWeatherJson`（`apply`）／`render`（`render0`・`render1`・`paint`）。

### 地図を開いた回数（#210 段階0・v4.167.0）

Google マップを下地にした場合の費用の当たりをつけるための目安。**端末の中（`MAP_LS_OPENS`）だけで数え、外へは送らない。**
表示はレイヤーパネル最下段（`#layer-map-opens`）。仕様は `map.md`「地図を開いた回数」。

| 関数 | 役割 | 目安行 |
|---|---|---|
| `recordMapOpen()` | `openMap()` の先頭から。⚠ **開いたまま呼ばれたら数えない**（`isMapOpen()` で弾く） | `clearTileCache` の直前 |
| `bumpMapOpens(log, dayKey)` / `summarizeMapOpens(log, dayKey)` | 純関数。⚠ **数え始め `since` は日ごとの表と別に持つ**（表は60日で切り落とす） | 同上 |
| `localDayKey(d)` | ⚠ **端末のローカル日付**（UTC だと日本の 0〜9時が前日に入る） | 同上 |
| `refreshMapOpensView()` | 表示。読めなければ「回数を読めません」 | 同上 |

## 地図 — 地点の確定・移動・検索

| 関数 | 役割 | 目安行 |
|---|---|---|
| `pickMapPoint(lat, lon, name, elev, zoom)` | **名前つきの地点確定**（検索結果・百名山の△）。`mapFlyTo` で飛ぶ。`zoom` は検索の結果が `SEARCH_GO_ZOOM`(16) を渡す。省くと 11（△・v4.186.0） | 約 6002 |
| `pickPinPoint(lat, lng)` | **長押しのピン**。逆ジオコーディングで名前を引く。⚠ 上と混ぜない | 約 6481 |
| `setPickedName(name)` | 地点名の表示 | 約 5901 |
| `openGmaps(a)` / `gmapsUrl(lat, lon)` / `gmapsLeaveOk()` | 地点名の札の「Googleマップ↗」（`setPickedName` の下・#210）／記録中・案内中に外へ出る前の確かめ（🏪 と共通） | — |
| `toggleGbase()` / `gbaseOn` / `gbaseOff` / `gbaseShow` / `gbaseMake` / `gbaseRefresh` / `gbasePaint` / `gbaseRest` | 🏪 下地を Google の地図に入り切り（ADR-0035）：読み込み／切る／出す／部品を1回だけ作る／下地と図を合わせる／見た目／3D の間は休ませる | — |
| `gbaseSync` / `gbaseZoomAnim` / `gbaseFollow` / `gbaseFollowEnd` / `gbaseBind` | 中心と縮尺を合わせる／拡大の途中／店の吹き出しで Google が動いた分だけ Leaflet を動かす | — |
| `gbaseTap` / `gbaseSend` / `gbasePick` | タップを Google の部品へ渡す／押した店のリンクと、吹き出しの間の薄め | — |
| `open3d` / `gbase3dOpen` / `gbase3dClose` / `window.g3dHost` | 「3D」ボタンの振り分け（🏪 の間は Google の3D）／iframe で開く／閉じる／中身（gmap3d_trial.html）へ渡す窓口（ADR-0038） | — |
| `gbaseChips` / `gbaseType` / `gbaseTraffic` / `gbaseKeyOpen` ほか `gbaseKey*` / `blendShown(id)` | レイヤー一覧の Google の行／種類／混雑／キーのシート／Google の間の重ね方 | — |
| `mapFlyTo(lat, lon, zoom)` | `flyTo` 0.8s（`setView` の瞬間移動は使わない） | 約 5908 |
| `updatePinVisibility()` | 追跡中は選択地点のピンを出さない | 約 5941 |
| `updateMapToolButtons()` | 右上3ボタンの状態 | 約 5948 |
| `parseCoordInput()` / `goCoordPoint()` / `coordGoRow()` | **座標を打って移る**（v4.158.0・v4.159.0）。十進度・DDM・DMS・UTM・MGRS を読む純関数／長押しと同じく `pickPinPoint`・地名の履歴に印 `coord` で残す／入力中の先頭行。座標なら `doMapSearch` は外に投げない。返り値に `{bad:'band'}`（UTM・MGRS の緯度帯の文字と北距が合わない）がある＝呼び手は `lat` があるときだけ移る | 約 12795（移動）／約 13590（読む） |
| `fromUTM()` / `parseUtmMgrs()` / `utmCellInBand()` | UTM → 緯度経度（`toUTM` の逆・北半球のみ）／UTM・MGRS の入力を読む／緯度帯の照合（表示の精度の升目の4隅で見る） | 約 13440／約 13567 |
| `doMapSearch()` | 地名検索。OSMと地理院を同時に回す（Nominatimの中は直列）。`fetchJsonWithTimeout`（`SEARCH_TIMEOUT_MS`=5秒） | 約 8391 |
| `renderSearchHist()` / `addSearchHist()` | **検索の窓の中身**（手元の山の候補・山の履歴 → 地名の履歴。空の窓で全件・打つと絞り込み）。地名の履歴は `sotoki_search_hist` に100件 | 約 8491 |
| `mtnSearch()` / `mtnKey()` / `buildPeakIndex()` / `renderMtnSection()` | **手元の山の検索**（#171）。areas.json の110峰＋`data/peak_meta.json`（読み等）。一致度＋履歴＋名山（`MTN_SEARCH`）。山の履歴は `mtnSearchHistory.v1` に50件（`addMtnHist`）。選ぶと `pickMtn` が公称の標高を渡す | 約 13000 |
| `showMapHint()` / `flashPinHint()` | 案内文（`MAP_HINT_MS`=4.5秒） | 約 6359 / 6341 |

## 現在地の追跡と地図の向き

| 関数 | 役割 | 目安行 |
|---|---|---|
| `cycleLocate()` | **3段階（off → once → follow）を回す** | 約 5986 |
| `setLocateMode(mode)` / `locateFlyToMe()` / `LOCATE_GO_ZOOM` | モードの適用。現在地・追跡に入った時に z16 まで寄る（追跡はピンを動かさない。現在地がまだ無ければ最初の測位で・`locateZoomPending`・v4.186.0） | 約 5992 |
| `startTracking(follow)` / `stopTracking()` | `watchPosition` の開始・停止 | 約 6007 / 6038 |
| `onGeoUpdate(pos)` / `gpsCourseUsable(c)` / `compassHeadingAllowed(now)` | GPS更新。動いている間（2.5 m/s 以上・向きが 0〜360）は GPS の進む向きでヘディングアップし、止まってから 8 秒は方位センサーを使わない（v4.189.0） | 約 6053 |
| `releaseFollow()` | **意思を持って地点を選んだら追従をやめる**（follow→once） | 約 6026 |
| `drawMe()` | 現在地マーカー（矢尻。半径 `ME_DOT_R`=14px） | 約 6063 |
| `mapViewSave()` / `mapViewSaved()` / `mapViewForget()` | 地図を開いたまま終わったときの位置と縮尺の控え | `closeMap` の直前 |
| `headingAccStep(acc, now)` / `headingAccClear()` | 方位の精度が悪いときの知らせ | `enableHeading` の直前 |
| `enableHeading()` | iOS の `requestPermission()` を操作の中で呼ぶ | 約 6089 |
| `setHeading(deg)` | iOS=`webkitCompassHeading` / 他=360−alpha。仮の表示は `showOrientDiag`（出どころ・GPS の向きと速さ・傾き `screenTiltDeg`） | 約 6108 |
| `applyMapRotation(deg)` | **`#map` をCSSで回す**（Leafletに回転機能は無い） | 約 6115 |
| `toggleOrientation()` / `setHeadingUp(on)` | ノースアップ↔ヘディングアップ | 約 6127 / 6135 |
| `patchRotatedInput(map)` | **回転中のタップ座標を逆回転で補正**（外すと誤爆する） | 約 6437 |
| `paintCompass()` | 方位バッジ（Nだけ逆回転で立てる） | 約 5969 |
| `updateMeSpotlight()` / `paintMeSpotlight()` / `paintSpotlightPane(host, tiles)` | **現在地のまわりだけ雨雲を抜く** | 約 6169-6182 |
| `zoomAnchor(map, fallbackLatLng)` | 拡大の基準点（判定は `mapFollow`） | 約 6232 |

## 地図 — 拡大縮小・長押しピン

| 関数 | 役割 | 目安行 |
|---|---|---|
| `bindDoubleTapZoom(map)` | **ダブルタップ＋上下ドラッグの拡大縮小**（自前実装） | 約 6237 |
| `bindPinLongPress(map)` | **長押しでピンを立てる**（`PIN_HOLD_MS`=500ms） | 約 6385 |
| `showPinHold` / `hidePinHold` / `cancelPinHold` | 締まる輪 `#pin-hold` | 約 6317-6333 |

定数: `DTAP_MS` / `DTAP_SLOP_PX` / `DTAP_PX_PER_ZOOM`（約 6224）、
`PIN_HOLD_MS` / `PIN_HOLD_SLOP_PX`（約 6311）

## お気に入り

| 関数 | 役割 | 目安行 |
|---|---|---|
| `loadFavs()` / `saveFavs(favs)` | localStorage | 約 6494 / 6498 |
| `openFav()` / `closeFav()` / `renderFavList()` | 一覧オーバーレイ | 約 6502-6510 |
| `saveCurrentAsFav()` | 現在地点を登録 | 約 6548 |

## 全国山域ランキング

**ABC判定は `judgePoint` をそのまま使う。**

| 関数 | 役割 | 目安行 |
|---|---|---|
| `loadAreas()` | `areas.json` の読み込み | 約 6574 |
| `resolveRankDates(kind)` / `setRankDate(kind)` | 対象日の解決 | 約 6588 / 6831 |
| `fetchRankData(dates)` | 全地点ぶんの気象データ | 約 6613 |
| `rankHourWindow(dateStr)` | 行動時間帯（`RANK_WINDOW_START`=6時〜18時） | 約 6643 |
| `judgePeakDay(hourData, dateStr)` | **時間帯の最悪値を採る** | 約 6652 |
| `buildRanking(dates)` | 山域ごとに集計 | 約 6672 |
| `bestPeakOf(row)` | 山域の代表峰（いちばん良い判定を出した峰） | 約 6713 |
| `renderRankList(rows, dates)` | 一覧の描画 | 約 6723 |
| `gotoPeak(name, lat, lon)` | **一覧からメテオグラムへ飛ぶ** | 約 6803 |
| `refreshRanking()` | 再取得 | 約 6811 |
| `openRank()` / `closeRank()` / `setRankTab(tab)` | オーバーレイとタブ | 約 6841-6868 |

## 新雪ランキング（表示）

**推定は `snowRanking.js` が担う。ここは表示だけ。** → `docs/snow_ranking.md`

| 関数 | 役割 | 目安行 |
|---|---|---|
| `loadSnowSpots()` | `data/spots.json`（無ければ案内文だけ） | 約 6909 |
| `refreshSnowRanking()` | `snowRanking.js` を呼ぶ | 約 6918 |
| `renderSnowList()` | 一覧の描画（`.spot-link` で飛べる） | 約 6947 |
| `startSnowAnalysis(spots)` | 気象庁の解析を、推定と切り離して取る（世代の番号で古い応答を捨てる・古いエンジンでは何もしない） | 約 17261 |
| `snowAnalysisLine(id)` / `snowAnalysisNote()` | 地点の「気象庁解析 積雪…／24h降雪…」の1行／一覧の下の注記（時刻は JST） | 約 17273 |
| `renderSnowAnalysisOnly()` | 推定が取れないとき（圏外）に解析の控えだけを地点名つきで出す | 約 17294 |
| `setSnowFilter(kind)` | 絞り込み | 約 6901 |
| `degToDir(deg)` | 度→方位名 | 約 7004 |

## 雑多（保存・読込・リサイズ・SW・BOOT）

| 関数 | 役割 | 目安行 |
|---|---|---|
| `saveLast(lat, lon, name)` / `loadLast()` | 最終地点の localStorage | 約 7014 / 7017 |
| `BOOT_GEO_WAIT_MS` / `boot`（即時関数） | 起動：前回の地点 → 無ければ位置情報（成功・失敗・8秒の時間切れの最初の1回だけ）→ 既定の地点（v4.159.1）。起動の内訳の印（`bootMark`）は上の「起動の内訳の計測」 | 末尾（約 17240） |
| `showLoading(msg)` / `hideLoading()` | **地図を開いている間は出さない** | 約 7025 / 7031 |
| resize ハンドラ | 150ms デバウンスでチャートを組み直す | 約 7038 |
| Service Worker 登録 | 失敗してもアプリの動作に影響させない | 約 7058 |
| BOOT | 起動 | 約 7069 |

## ルート（GPX）

3D の節の直前。仕様は `map.md`「ルート（GPX）の案内」・ADR-0024。検査は `tests/smoke_gpx.mjs`。

| 名前 | 役割 |
|---|---|
| `gpxCore` | 計算だけの塊（読み取り `parse`／線 `buildLine`／候補 `candidates`／追跡 `newTracker`・`track`・`force`／残り `progress`／外れ `newOff`・`offStep`）。⚠ 外の物を参照しない |
| `gpxState` / `gpxNav` | 一覧と描いた層／案内の状態 |
| `gpxDb()` / `gpxWrite()` / `gpxLoadRoutes()` | IndexedDB `foehn-gpx`。書き込みはトランザクションの完了まで待つ |
| `gpxImportFiles(files)` / `gpxDecode(buf)` | 読み込み（1件の失敗でほかを止めない）／文字コード |
| `drawGpxRoutes()` / `gpxDrawArrows()` / `gpxPaintAhead()` | 線と地点／向きの矢印（見えている範囲だけ）／この先の道・ルートまでの点線 |
| `gpxStartNav(id, resume)` / `gpxStopNav()` / `gpxOnFix(pos)` | 案内の開始・終了・測位 |
| `renderGpxBar()` / `gpxProfileHtml(line, s)` / `renderGpxPanel()` | 案内の帯／その中の標高の断面／シート |
| `gpxAudioUnlock()` / `gpxBeep(freqs)` | 音。タップの中で作る（iOS） |
| `wakeLockScene()` | 画面を消さずにおく場面か（地図を開いた追跡のヘディングアップ・GPX の案内中・軌跡の記録中。後の2つは地図を閉じていても） |
| `gpxWatchSync(restart)` / `gpxOnPosition(pos)` | 測位の受け口（案内と記録で1本）。両方へ配る |
| `recState` / `recStart()` / `recPause()` / `recResume()` / `recFinish()` | 軌跡の記録（試験版）の状態と操作 |
| `recTick()` / `recLoadList()` / `recReadPoints(id)` / `recDelete(id)` / `recDiag(e)` | 数秒おきの書き直しと画面の保持の取り直し／読み出し／削除／診断の1行 |
| `gpxLeaveOk()` / `gpxDbReset()` / `gpxSetBar(el, html)` | 別のページへ移る前の確認／切れた接続を捨てる／帯の書き換え（押している間は待つ） |
| `recOnFix(fix)` / `recFlush()` | 点の取捨と途切れの判定／保存（書けなかった点は残して書き直す） |
| `recHoldJump(fix)` / `recTake(fix)` / `recDropHold()` | 歩けない速さで飛んだ点を預けて見分ける／使うと決めた点を入れる／預けた分を捨てる |
| `recPressStart()` / `recPressEnd()` / `recPressClick()` | 一時停止の長押し。⚠ 指を離したときの click を「再開」へ届かせない |
| `recFillEle(id)` / `recFillAll()` / `recEleTile(x, y)` / `recEleText(m)` | 記録の標高を地理院の値に（GPS の値は残す）／済んでいない記録を順に／1枚／一覧の文 |
| `recLines()` / `drawRecCur()` / `drawRecs()` | 線と途切れの点線 |
| `renderRecBar()` / `recPanelHtml()` | 帯と札／シートの中 |
| `recToGpx()` / `recExport()` / `recToRoute()` / `recCopyDiag()` | 書き出し／ルートへ写す／診断（位置は入れない） |

## 眺め

3D の節の後・天気図の節の直前。仕様は `map.md`「眺め」・ADR-0025。検査は `tests/smoke_pano.mjs`。

| 名前 | 役割 |
|---|---|
| `map3dPatchGaps` / `map3dTen` / `map3dTenAt` | 3D の地形：5A の中の欠けを 10B で補う・10B の覚え・その1枚に合わせた切り出し |
| `map3dRouteGeojson` / `map3dSyncRoutes` / `map3dPaintRoutes` | 3D のルート（GPX）と軌跡。中身を作る・入口・層を足して順を直す |
| `MAP3D_OV` / `map3dOvTile` / `map3dSyncOverlays` / `map3dPaintPanel` / `map3dOvCredit` | 3D に重ねる図の一覧・1枚の取得か計算・層の出し入れ・一覧の画面・出典 |
| `panoCore` | 計算の塊（`tilesFor`＝要るタイル・`sampler`＝標高を双線形で読む・`ray`＝方位1本と尾根・`link`＝尾根をつなぐ・`onlyPeaks`＝隠れた尾根を山頂につながる稜線だけに絞る・`trail`＝道を見える所だけの線にする・`peaks`＝見える山・30km までの隠れた山）。DOM とほかのグローバルに触らない |
| `openPano` / `closePano` / `panoCompute` / `panoLoadTiles` | 開閉・計算（12ms ごとに画面へ譲る）・タイル |
| `panoCam` / `panoCamToggle` / `panoCamStart` / `panoCamStop` | カメラの映像に重ねる。入切・許可・止める |
| `panoCamPose` / `panoCamOrient` / `panoProject` / `panoDrawCam` / `panoLabel` | 3つの角度→方位・仰角・傾き（純関数）／北との差を足す／中心投影（純関数）／稜線と山名を描く／山名の札（眺めと共有） |
| `panoRidges` / `panoHidden` | 尾根の線を描く（眺めとカメラで共通）／隠れた尾根の点線（透かす） |
| `skyCore` | 太陽と月の計算の塊（`body`＝方位・高さ・`phase`＝月の形・`track`＝その日の通り道と、稜線から出る・隠れる時刻・`skyline`＝稜線の高さ・`tidy`＝短い出入りを捨てる）。DOM とほかのグローバルに触らない。天気グラフの `moonPhase` とは別（v4.233.0） |
| `panoTracks` / `panoDrawSky` / `panoDrawTimes` / `panoMoon` | 通り道（`view.sun` に控える）／線と丸／矢印と時刻／月の形 |
| `panoLight` / `PANO_LIGHTS` | 太陽の高さから空と山の色を決める。カメラでは昼のまま |
| `panoSunToggle` / `panoSetTime` / `panoSunPaint` / `panoFace` / `panoClock` | 日・月の入切／見ている時刻（null は「いま」）／足元の行／その向きを向く／30秒ごとに進める |
| `panoTrailToggle` / `panoTrails` / `panoReadRoads` | 登山道：入切／取って見える所だけの線にする／ベクトルタイルから道を読む |
| `panoDrawTrail` / `panoTrailTip` / `panoTrailKeys` / `panoTrailFarKeys` | 赤い線を描く／足元の文／要るタイル（近く／遠い山のまわり。上限は `PANO_TRAIL_FAR_TILES`） |
| `panoGroups` / `PANO_GROUPS` | 主峰の札に添える総称（那須岳・高原山など） |
| `panoBadge` | 山名の札に付ける百名山の印 |
| `panoXray` / `panoNames` | 「透かす」の入切・名前を出す山（透かしている間は隠れた山も） |
| `panoRank` / `panoSlot` | 名前を出す優先・札を置く横の位置（近くの山はずらしてでも置く） |
| `panoFame` / `PANO_MIN_DEG` | `areas.json` の山に加点し、低い丘を落とす（名前を出す優先） |
| `panoDrawNow` / `panoPaint` | canvas・ボタンと文字 |
| `panoTap` / `panoGo` / `panoBack` / `panoStay` / `panoRestart` / `panoForget` | 山名を押して選ぶ・その山頂へ移る・戻る・移れないとき残る・計算し直す・忘れる（場所は `panoState.spot`、戻り先は `trail`） |
| `panoToggleFollow` / `panoOnGeo` / `panoOnHeading` / `panoOnStop` | 追従。`map3dOnGeo` などから呼ばれる |

## 3Dで見る

天気図の節の直前（smoke_wxmap が天気図〜AI全国概況の間を天気図の節として読むため）。仕様は `map.md`「3Dで見る」・ADR-0021。検査は `tests/smoke_map3d.mjs`。

| 名前 | 役割 |
|---|---|
| `MAP3D_LIB` / `MAP3D_CSS` / `MAP3D_BASES` / `map3dState` | 部品の場所（押したときだけ import）／下地は地理院の3つ・衛星画像（Esri）・OSM（ベクトル）／開いている地図・部品・下地・強調 |
| `toggleMap3dBare(on)` | 3D の 👁。地図と出典だけにする／戻す（隠すものは CSS の `#map3d-overlay.bare`） |
| `map3dPark()` / `map3dDropMap()` / `panoResume()` / `panoCamMark(on)` | 山座同定のカメラの間、3D の地図を片付ける／片付けの中身（`closeMap3d` と共有）／読み直された後に山座同定へ戻す／その目印（v4.232.0） |
| `openMap3d()` / `closeMap3d()` / `isMap3dOpen()` | 開く（WebGL・部品の読み込み・Leaflet の中心とズーム −1）／閉じる（`map.remove()`） |
| `setMap3dBase(id)` / `setMap3dExag(v)` / `resetMap3dView()` | 下地の切り替え（`setTiles`）／高さの強調（`sotoki.map3d` に覚える）／北を上・傾き 70° に戻す |
| `map3dLoadLib()` | `import()` と css の `<link>`。初回に `addProtocol('gsidem'／'gsimap')` |
| `map3dDemTile` / `map3dDemElev` / `map3dDem10b` | 地形の protocol。源の選び方は `csRenderTile` と同じ（5A→404 は記録して 10B→通信の失敗は記録があれば 10B・無ければ reject） |
| `map3dBaseTile` | 下地の protocol（メインの fetch） |
| `toggleMap3dFollow()` / `map3dSetFollow(on)` / `map3dPaintFollow()` | 「追従」：2D の追従とヘディングアップを入れて 3D のカメラを付ける／追従の入り切り（入った後の最初の寄せで z15）／ボタンの見た目 |
| `map3dSyncCamera(force)` / `map3dOnGeo()` / `map3dOnHeading()` / `map3dOnStopTracking()` / `map3dDrawMe()` | カメラを現在地・向きへ（1秒に1回・間引いた分は後追いで1回・3°未満は動かさない）／`onGeoUpdate`・`setHeading`・`stopTracking` から呼ぶ（2D が止まれば 3D の追従とマーカーも外す）／自分の位置の矢印 |
| `map3dOsmTile` / `map3dOsmLayers()` / `MAP3D_POI` / `MAP3D_POI_DROP` / `MAP3D_MEDICAL_WORDS` / `map3dPoiIcon` / `map3dAddPoiIcons` | OSM のベクトル地図（ADR-0022）：取得（latest → 404 なら TileJSON）／スタイル／出す施設の種類と記号／種類で落とす店／名前で落とす語／記号の絵／まとめて登録 |
| `map3dShowSpot(f)` / `map3dSpotKind(f)` / `MAP3D_KIND` / `gmapsSpotUrl` / `gmapsNavUrl` | 3D の施設を押したときの吹き出し（名前・種類・Google マップとナビへのリンク・#210） |
| `map3dOnTap(e)` / `map3dHitAt(pt, ids)` / `map3dDrawPin()` | 3D の山名を押したらその山へ・施設なら吹き出し（`pickMapPoint` を 2D と共有・追従は外す）／押した所の山名／選択地点のピン（追従中は出さない） |
| `map3dOsmGet` / `map3dOsmRead` / `map3dOnOsmFail()` / `map3dOsmCovers(map)` / `map3dApplyBase(id)` | OSM のタイルを1回だけ取る（30秒で打ち切り）／取れないとき標準地図に替えるか案内だけ出すか／画面の中心が出ているか／下地を替える（覚えない。`setMap3dBase` は覚える） |
| `map3dSyncOnsen()` / `MAP3D_ICON_PATHS` / `MAP3D_TONES` / `MAP3D_SKY` | 温泉の層（`loadPoi` を 2D と共有）／記号の絵柄（Maki・CC0）／記号の色の組／空 |
| `map3dFade()` / `map3dFadeNow()` / `map3dTurnMe()` | 自分の位置のまわりの記号・文字・山名を薄くする（150ms に1回・変わった値だけ）／矢印だけ回す |
| `map3dSyncPeaks()` / `toggleMap3dPeaks()` / `map3dPeakGeojson` / `map3dPeakIcon` | 山名の層を足す・見せる・隠す（`loadOsmPeaks` を 2D と共有）／「山名」ボタン／peaks.json → GeoJSON／▲の絵 |
| `map3dOnUserMove()` / `map3dOnUserRotate()` / `map3dGestureActive(map)` / `map3dBackToHeading()` | 利用者の操作（追従は外さない）：3秒待ってから現在地へ寄せる／回した向きを保つ／指が触れているか／進行方向へ戻す |
| `map3dFillGaps(elev, n)` / `map3dDemElevFilled` / `map3dParentFilled` | 欠けの塊を縁の陸の最低で埋める／全部の戻りに埋めを通す（map3dDemTile が呼ぶ）／陸に接しない欠けは親の 10B（最大6段）で埋める |
| `gsiToTerrarium(elev, n)` / `map3dCropElev` | 標高 → terrarium（欠けは 0m）／z15 の 10B は z14 の親を双線形で切り出す |

## AI全国概況

| 関数 | 役割 | 目安行 |
|---|---|---|
| `loadOutlook()` | `outlook.json` を読むだけ（未生成なら非表示） | 約 7078 |
| `toggleOutlook()` | カードの開閉 | 約 7075 |
| `escapeHtml(s)` | 生成文の埋め込み | 約 7099 |

生成側は `scripts/gen-outlook.mjs` → `docs/ai_outlook.md`

---

## 別ファイル

### `snowRanking.js`（455行）

UMD で `self.snowRanking` に生やす。**ABC評価とは完全に独立**
（`judgePoint` / `THRESH` / `abcScore` を参照しない。テストで固定してある）。
仕様は `docs/snow_ranking.md`。

| 関数 | 役割 | 目安行 |
|---|---|---|
| `fetchSnowRanking(spots, opts)` | **入口。** 通信は初回4回・以降3回で地点数に依存しない | 約 378 |
| `rankSpots(…)` | 順位付け | 約 279 |
| `slrFromTemp(t)` / `slrLabel(slr)` | 気温から雪水比（SLR） | 約 70 / 79 |
| `effectiveSnowCm(precipMm, tempC)` | 降水量→新雪深 | 約 87 |
| `computeK(stationSnow24hCm, modelSnow24hCm)` | 近傍アメダスの実測で作る補正係数 | 約 98 |
| `snowStations(amedasMap, amedasTable)` | 積雪観測アメダスの抽出 | 約 113 |
| `pickStation(spot, stations)` / `confidenceOf(pick)` | 近傍局の選定と信頼度 | 約 139 / 152 |
| `buildOpenMeteoUrl(points, opts)` | **`wind_speed_unit=ms` を必ず付ける** | 約 245 |
| `normalizeSeries(json)` | 複数地点応答の正規化 | 約 263 |
| `accumulate` / `sumSnowfall` / `windStats` | 期間の集計 | 約 192 / 219 / 227 |
| `loadAmedasTable(fetchImpl, storage)` | アメダス地点表（キャッシュあり） | 約 357 |
| `haversineKm` / `dmsToDeg` / `parseLatestTime` | 補助 | 約 58 / 44 / 52 |

座標の生成は `scripts/buildSpots.mjs`（ビルド時に `data/spots.json` を作る）。

### `sw.js`

Service Worker。キャッシュ方針・タイルキャッシュのLRU → `pwa.md`

## 関連

- 仕様 → このディレクトリの各ファイル（`overview.md` から）
- 設計判断の理由 → `docs/adr/`
- 軽い判断・地雷 → `docs/decisions.md`
- 過去の経緯 → `docs/archive/handoff_v4.md`（原本。更新しない）
