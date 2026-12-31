# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,573行／本体の `<script>` は 3396〜22570 行
- トップレベルの宣言 1520（関数 1108・定数と状態 412）／ブロック 46
- `code_map.md` に説明があるもの：875／1520（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3397：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3477：STATE（16）
- 行 3679：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3921：DATA FETCH（31）
- 行 4433：GPS（2）
- 行 4470：RENDER MASTER（43）
- 行 4942：HUD（28）
- 行 5310：ABC JUDGMENT（6）
- 行 5389：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6870：SKY COLOR HELPER（1）
- 行 6894：WEATHER EMOJI（12）
- 行 7069：PARTICLES (雨・雪エフェクト)（5）
- 行 7160：時刻選択（18）
- 行 7523：MAP — レイヤー定義（55）
- 行 7982：MAP — 本体（140）
- 行 9438：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9708：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9829：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10422：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10540：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10693：風の流れ（Particle Engine）（13）
- 行 10874：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11397：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11602：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14591：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（133）
- 行 16054：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17094：検索の履歴（選んだ地点）（8）
- 行 17222：手元の山の検索（#171・第1段階）（33）
- 行 17632：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17770：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17984：FAVORITES（18）
- 行 18295：RANKING（全国山域ランキング）（21）
- 行 18632：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18840：LOCALSTORAGE – 最終地点（2）
- 行 18851：LOADING OVERLAY（2）
- 行 18905：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19218：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19722：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20221：3Dで見る（段1・ADR-0021）（122）
- 行 21375：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21553：太陽と月の位置（#317・v4.233.0）（88）
- 行 22345：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22487：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3397〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3408 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3409 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3410 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3411 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3412 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3416 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3436 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3450 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3455 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3477〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3480 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3498 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3513 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3517 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3533 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3548 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3578 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3580 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3581 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3584 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3594 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3595 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3610 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3651 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3657 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3670 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3679〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3703 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3704 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3705 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3706 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3707 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3711 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3712 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3716 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3719 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3735 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3743 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3749 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3759 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3780 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3783 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3805 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3815 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3840 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3875 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3883 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3896 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3921〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3936 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3942 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3944 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3951 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3963 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3984 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3988 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3996 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4002 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4036 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4041 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4043 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4163 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4168 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4205 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4212 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4221 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4244 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4266 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4270 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4284 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4303 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4320 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4329 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4360 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4374 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4375 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4376 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4377 | 1：`processData` |
| `summitGustRange` | 関数 | 4382 | 1：`processData` |
| `processData` 📝 | 関数 | 4387 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4433〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4436 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4461 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4470〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4477 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4507 | 1：`render` |
| `FAV_STEP` | 定数 | 4514 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4516 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4517 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4530 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4531 | 1：`favCircular` |
| `favCount` | 関数 | 4532 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4533 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4535 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4541 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4551 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4560 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4566 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4573 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4575 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4590 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4594 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4595 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4601 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4613 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4618 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4629 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4634 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4641 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4651 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4663 | 0 |
| `saveHome` | 関数 | 4664 | 0 |
| `goHome` | 関数 | 4665 | 0 |
| `currentFavChip` | 関数 | 4669 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4675 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4680 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4726 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4761 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4796 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4809 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4827 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4839 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4851 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4856 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4857 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4859 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4871 | 1：（トップレベル） |

## HUD

行 4942〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4945 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4951 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4957 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4960 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4965 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4970 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4981 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5001 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5006 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5022 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5030 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5048 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5049 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5050 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5060 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5065 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5081 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5082 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5083 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5091 | 1：`peakAt` |
| `peakAt` | 関数 | 5092 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5106 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5134 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5178 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5194 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5273 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5288 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5289 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5310〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5315 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5316 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5318 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5324 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5331 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5375 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5389〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5395 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5396 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5397 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5398 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5399 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5401 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5410 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5411 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5415 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5420 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5429 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5430 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5436 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5437 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5445 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5446 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5447 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5448 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5449 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5451 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5452 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5453 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5456 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5457 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5458 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5466 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5469 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5472 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5474 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5649 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5650 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5651 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5663 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5664 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5665 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5666 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5667 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5670 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5688 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5700 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5712 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5721 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5740 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5755 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5864 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5875 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6000 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6059 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6077 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6081 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6082 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6084 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6087 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6091 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6094 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6107 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6121 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6136 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6179 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6193 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6207 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6210 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6211 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6212 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6213 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6215 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6224 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6265 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6274 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6281 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6446 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6491 | 1：`feelColor` |
| `feelColor` | 関数 | 6501 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6520 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6561 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6569 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6576 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6587 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6604 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6626 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6632 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6641 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6669 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6752 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6800 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6817 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6825 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6848 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6854 | 1：（HTML） |

## SKY COLOR HELPER

行 6870〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6873 | 0 |

## WEATHER EMOJI

行 6894〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6903 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6910 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6929 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6930 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6931 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6940 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6962 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6975 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6988 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7002 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7050 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7064 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7069〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7072 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7075 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7128 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7145 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7153 | 1：`updateParticles` |

## 時刻選択

行 7160〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7175 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7176 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7183 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7191 | 0 |
| `positionScrubLine` 📝 | 関数 | 7197 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7218 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7234 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7256 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7276 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7281 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7287 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7319 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7327 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7337 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7350 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7448 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7480 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7489 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7523〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7528 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7529 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7532 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7545 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7549 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7552 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7651 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7652 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7654 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7658 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7665 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7666 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7673 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7675 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7676 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7678 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7679 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7680 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7681 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7682 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7683 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7684 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7685 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7687 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7688 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7689 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7690 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7691 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7694 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7697 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7698 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7699 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7705 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7713 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7716 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7717 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7722 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7723 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7733 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7747 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7752 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7769 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7770 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7775 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7777 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7837 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7838 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7842 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7843 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7846 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7854 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7869 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7881 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7888 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7968 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7982〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7987 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7992 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 7995 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8012 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8016 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8020 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8030 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8045 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8066 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8067 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8068 | 0 |
| `DEM_SRC` 📝 | 定数 | 8071 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8077 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8078 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8081 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8089 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8098 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8122 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8127 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8132 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8134 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8146 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8188 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8191 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8215 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8219 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8242 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8279 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8283 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8303 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8314 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8318 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8334 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8339 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8352 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8372 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8394 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8408 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8412 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8413 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8414 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8417 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8418 | 1：`csCompute` |
| `csPushTime` | 関数 | 8419 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8420 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8423 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8432 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8441 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8443 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8455 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8476 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8490 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8504 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8513 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8519 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8533 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8564 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8565 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8567 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8568 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8569 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8570 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8572 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8573 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8574 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8581 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8587 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8593 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8603 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8617 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8630 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8631 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8632 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8633 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8642 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8656 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8678 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8688 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8692 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8697 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8715 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8716 | 1：`wdPlan` |
| `wd` | 状態 | 8718 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8720 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8730 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8746 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8751 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8753 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8758 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8764 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8786 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8796 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8804 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8814 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8839 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8841 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8845 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8847 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8856 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8878 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8901 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8926 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8937 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8995 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8997 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9012 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9020 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9024 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9027 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9044 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9046 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9051 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9062 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9091 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9093 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9138 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9153 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9186 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9190 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9195 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9220 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9221 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9224 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9225 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9227 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9238 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9263 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9264 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9265 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9266 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9269 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9280 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9287 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9298 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9313 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9318 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9341 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9344 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9358 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9421 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9438〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9455 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9456 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9461 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9465 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9470 | 0 |
| `radarNowWet` | 関数 | 9509 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9517 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9530 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9539 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9571 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9581 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9588 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9617 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9618 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9619 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9620 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9663 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9664 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9675 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9676 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9677 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9678 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9692 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9708〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9723 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9724 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9725 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9726 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9729 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9733 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9734 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9735 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9737 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9743 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9784 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9829〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9844 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9852 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9856 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9858 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9859 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9861 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9862 | 1：`windBand` |
| `windBand` | 関数 | 9863 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9865 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9867 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9868 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9869 | 1：（トップレベル） |
| `windDirName` | 関数 | 9871 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9877 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9887 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9892 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9967 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9986 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9987 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9994 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10001 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10036 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10041 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10049 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10068 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10088 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10105 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10157 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10171 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10172 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10173 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10175 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10176 | 1：`ensureWindField` |
| `windError` | 関数 | 10177 | 1：`ensureWindField` |
| `windClear` | 関数 | 10178 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10182 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10252 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10271 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10286 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10314 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10418 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10422〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10437 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10450 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10454 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10458 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10467 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10481 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10496 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10498 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10514 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10530 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10540〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10554 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10568 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10577 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10584 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10585 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10586 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10588 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10603 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10618 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10633 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10648 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10650 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10666 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10681 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10693〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10706 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10725 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10727 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10738 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10751 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10753 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10768 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10780 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10793 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10799 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10801 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10813 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10817 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10874〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10896 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10915 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10933 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10937 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10948 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10973 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10986 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10992 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11013 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11028 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11031 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11032 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11033 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11038 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11039 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11040 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11041 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11047 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11052 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11056 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11061 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11066 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11072 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11079 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11086 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11095 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11101 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11125 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11135 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11140 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11156 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11209 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11216 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11217 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11221 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11263 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11271 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11273 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11315 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11324 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11397〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11415 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11425 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11438 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11444 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11445 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11447 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11455 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11462 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11470 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11485 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11496 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11571 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11596 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11602〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11626 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11632 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11641 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11657 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11658 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11661 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11684 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11712 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11718 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11763 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11789 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11796 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11895 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11910 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11911 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12110 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12127 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12139 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12147 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12154 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12159 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12160 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12161 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12162 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12163 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12178 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12191 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12220 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12253 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12281 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12299 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12312 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12342 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12352 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12375 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12376 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12408 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12455 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12459 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12477 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12484 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12485 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12510 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12560 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12570 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12571 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12589 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12591 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12604 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12626 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12630 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12639 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12646 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12651 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12652 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12653 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12658 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12673 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12688 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12702 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12706 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12719 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12739 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12749 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12758 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12772 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12799 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12895 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12913 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12953 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12965 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12977 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12979 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12984 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12994 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13022 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13051 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13082 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13091 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13101 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13106 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13114 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13115 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13121 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13128 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13135 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13137 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13162 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13177 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13178 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13179 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13180 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13184 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13193 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13205 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13221 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13297 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13298 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13299 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13300 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13301 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13302 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13304 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13309 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13325 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13334 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13340 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13349 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13357 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13416 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13417 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13418 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13419 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13424 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13441 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13452 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13457 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13466 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13507 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13548 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13556 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13574 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13579 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13585 | 1：（HTML） |
| `stepMapTime` | 関数 | 13586 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13587 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13599 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13600 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13601 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13608 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13612 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13617 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13620 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13623 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13629 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13630 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13635 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13698 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13699 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13702 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13715 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13749 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13759 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13771 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13778 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13784 | 1：`blendChips` |
| `blendChips` | 関数 | 13793 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13800 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13801 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13808 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13829 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13834 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13862 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13870 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13878 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13975 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13977 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13983 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13984 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13994 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14018 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14036 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14042 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14049 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14071 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14083 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14084 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14085 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14087 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14092 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14094 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14095 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14097 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14167 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14174 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14188 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14196 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14217 | 1：（HTML） |
| `sectionLayers` | 関数 | 14221 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14222 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14224 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14233 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14242 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14250 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14272 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14284 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14285 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14286 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14287 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14288 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14291 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14294 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14299 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14313 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14336 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14347 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14370 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14376 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14386 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14393 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14408 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14411 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14423 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14455 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14466 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14473 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14480 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14489 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14521 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14591〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14594 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14595 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14598 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14612 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14620 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14626 | 4：`doMapSearch`、`fetchPointElevation`、`prefetchFavs`、（トップレベル） |
| `fetchPointElevation` 📝 | 関数 | 14653 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14662 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14666 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14693 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14696 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14702 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14734 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14740 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14779 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14783 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14790 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14816 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14826 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14830 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14855 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14856 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14857 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14861 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14865 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14875 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14882 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14904 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14911 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14918 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14941 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14944 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14945 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14974 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14990 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15000 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15005 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15011 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15016 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15024 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15026 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15027 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15029 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15036 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15075 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15119 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15124 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15131 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15149 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15156 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15171 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15174 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15198 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15203 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15262 | 1：（HTML） |
| `AREA_LS` | 定数 | 15277 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15278 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15279 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15281 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15282 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15285 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15291 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15298 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15303 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15313 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15330 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15341 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15346 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15351 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15356 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15357 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15358 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15435 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15448 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15499 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15500 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15501 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15502 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15503 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15504 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15505 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15506 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15508 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15512 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15517 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15518 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15528 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15534 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15545 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15554 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15572 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15582 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15584 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15599 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15613 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15630 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15638 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15644 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15661 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15677 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15724 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15740 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15745 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15757 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15761 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15775 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15790 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15797 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15803 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15807 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15823 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15832 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15871 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15872 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15873 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15874 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15882 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15903 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15914 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15926 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15932 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15951 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15960 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15968 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15983 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 15991 | 1：`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 15992 | 2：`openGmaps`、（トップレベル） |
| `openGmaps` 📝 | 関数 | 15995 | 1：（HTML） |
| `gmapViewMsg` | 関数 | 16020 | 1：`openGmapView` |
| `dropGmapView` 📝 | 関数 | 16021 | 3：`closeMap`、`openGmapView`、`openMap3d` |
| `openGmapView` 📝 | 関数 | 16022 | 1：（HTML） |
| `closeGmapView` 📝 | 関数 | 16038 | 2：`closeMap`、（HTML） |
| `mapFlyTo` 📝 | 関数 | 16046 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16054〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16080 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16081 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16087 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16092 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16098 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16105 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16127 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16145 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16147 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16153 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16159 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16177 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16196 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16209 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16227 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16249 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16284 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16286 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16296 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16303 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16337 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16356 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16362 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16379 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16387 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16396 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16407 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16419 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16429 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16466 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16467 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16468 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16471 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16477 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16478 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16484 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16526 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16527 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16528 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16534 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16539 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16613 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16614 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16619 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16631 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16635 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16643 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16660 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16661 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16675 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16694 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16746 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16767 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16771 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16775 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16794 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16797 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16810 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16811 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16837 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16854 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16857 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16863 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16924 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16925 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16942 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17065 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17066 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17067 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17074 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17094〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17102 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17103 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17105 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17112 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17116 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17120 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17130 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17139 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17222〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17230 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17240 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17248 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17249 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17259 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17274 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17289 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17296 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17300 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17306 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17317 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17336 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17364 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17371 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17381 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17386 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17393 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17396 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17404 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17410 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17419 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17434 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17439 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17450 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17456 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17466 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17483 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17519 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17529 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17545 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17546 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17622 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17623 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17632〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17637 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17642 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17647 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17651 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17662 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17663 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17675 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17696 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17699 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17713 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17734 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17770〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17780 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17783 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17786 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17787 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17788 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17789 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17790 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17793 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17819 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17820 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17821 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17822 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17827 | 1：`utmResult` |
| `utmResult` | 関数 | 17832 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17839 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17863 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17875 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17909 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17922 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17930 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17972 | 1：（HTML） |

## FAVORITES

行 17984〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17987 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17991 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18004 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18005 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18006 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18007 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18008 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18010 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18015 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18024 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18027 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18028 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18089 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18121 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18125 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18131 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18135 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18284 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18295〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18301 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18302 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18303 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18306 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18307 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18310 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18319 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18324 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18349 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18392 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18401 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18424 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18462 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18463 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18468 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18478 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18562 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18571 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18606 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18616 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18628 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18632〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18648 | 1：（HTML） |
| `setWindMode` | 関数 | 18657 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18664 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18672 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18680 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18688 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18697 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18730 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18742 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18755 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18763 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18774 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18833 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18840〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18843 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18846 | 1：（トップレベル） |

## LOADING OVERLAY

行 18851〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18854 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18860 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18905〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18912 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19218〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19224 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19225 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19227 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19228 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19229 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19230 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19231 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19232 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19233 | 11：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか5 |
| `gpxNav` 📝 | 状態 | 19234 | 29：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか23 |
| `gpxDbReset` 📝 | 関数 | 19237 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19242 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19265 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19273 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19278 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19282 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19292 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19293 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19299 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19306 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19332 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19340 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19341 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19348 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19355 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19366 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19373 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19381 | 3：`drawGpxRoutes`、`map3dRouteGeojson`、（トップレベル） |
| `gpxDot` | 関数 | 19390 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19391 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19426 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19461 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19482 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19488 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19503 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19506 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19507 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19513 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19516 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19523 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19528 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19547 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19556 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19565 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19567 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19575 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19589 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19594 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19600 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19607 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19610 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19625 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19666 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19678 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19684 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19713 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19722〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19728 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19729 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19730 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19731 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19732 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19733 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19734 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19735 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19736 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19737 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 19739 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19740 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19741 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19749 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19760 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19785 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19792 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19795 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19799 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19809 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19812 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19825 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19831 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19838 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19840 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19860 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19890 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19908 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19925 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19930 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19975 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19985 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19990 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19998 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20010 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20011 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20015 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20053 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20054 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20064 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20070 | 1：`renderRecBar` |
| `recEle` | 状態 | 20085 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20086 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20093 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20129 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20141 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20149 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20156 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20171 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20179 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20180 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20195 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20203 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20221〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20233 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20234 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20235 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20236 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20237 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20239 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20245 | 51：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか45 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20249 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20251 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20255 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20256 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20259 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20271 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20284 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20295 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20301 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20302 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20304 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20312 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20323 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20330 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20344 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20345 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20368 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20390 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20392 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20414 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20427 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20446 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20460 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20461 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20463 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20464 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20465 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20466 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20467 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20491 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20497 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20502 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20537 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20564 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20565 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20572 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20573 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20598 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20604 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20610 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20616 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20629 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20643 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20647 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20648 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20656 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20669 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20689 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20691 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20699 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20720 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20721 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20731 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20732 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20733 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20736 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20779 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20791 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20795 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20796 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20798 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20799 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20800 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20801 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20802 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20851 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20864 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20869 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20875 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20876 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20880 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20896 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20917 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20933 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20934 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20955 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20957 | 3：`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20963 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20967 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 20978 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 20987 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 20994 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 21056 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21068 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21081 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21095 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21107 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21108 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21114 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21122 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21145 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21160 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21161 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21162 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21172 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21175 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21179 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21189 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21195 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21204 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 21205 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21219 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21232 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21246 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21262 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21283 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21284 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21294 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21297 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21301 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21321 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21351 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21357 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21358 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21367 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21375〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21383 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21553〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21560 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21623 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21624 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21625 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21627 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21628 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21629 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21631 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21642 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21643 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21644 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21655 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21664 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21680 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21720 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21724 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21725 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21733 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21748 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21751 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 21752 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21814 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21815 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21816 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21817 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21820 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21849 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21855 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21864 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21903 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21908 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21916 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21929 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21947 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21958 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21959 | 1：（HTML） |
| `panoName` | 関数 | 21960 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21962 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21966 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21968 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21976 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22002 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22003 | 1：`panoLight` |
| `panoTime` | 関数 | 22008 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22009 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22011 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22020 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22027 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22053 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22059 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22061 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22076 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22091 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22095 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22096 | 1：（HTML） |
| `panoSetDate` | 関数 | 22097 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22099 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22105 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22119 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22120 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22121 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22126 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22127 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22144 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22145 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22150 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22169 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22183 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22187 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22201 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22206 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22210 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22225 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22245 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22253 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22254 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22257 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22258 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22265 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22269 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22270 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22271 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22279 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22285 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22291 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22309 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22315 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22316 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22345〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22361 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22362 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22372 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22377 | 1：（HTML） |
| `closeWxMap` | 関数 | 22381 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22384 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22390 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22398 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22414 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22424 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22433 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22448 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22458 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22487〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22490 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22493 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22514 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22524 | 1：（トップレベル） |

