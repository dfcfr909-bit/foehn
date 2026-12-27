# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,268行／本体の `<script>` は 3217〜20265 行
- トップレベルの宣言 1310（関数 941・定数と状態 369）／ブロック 44
- `code_map.md` に説明があるもの：754／1310（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3218：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3298：STATE（16）
- 行 3500：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3742：DATA FETCH（31）
- 行 4254：GPS（2）
- 行 4291：RENDER MASTER（43）
- 行 4763：HUD（28）
- 行 5131：ABC JUDGMENT（6）
- 行 5210：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6691：SKY COLOR HELPER（1）
- 行 6715：WEATHER EMOJI（12）
- 行 6890：PARTICLES (雨・雪エフェクト)（5）
- 行 6981：時刻選択（18）
- 行 7344：MAP — レイヤー定義（55）
- 行 7799：MAP — 本体（140）
- 行 9250：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9520：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9641：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10234：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10352：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10505：風の流れ（Particle Engine）（13）
- 行 10686：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11209：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11414：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14284：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15202：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16217：検索の履歴（選んだ地点）（8）
- 行 16345：手元の山の検索（#171・第1段階）（33）
- 行 16755：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16893：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17107：FAVORITES（18）
- 行 17418：RANKING（全国山域ランキング）（21）
- 行 17755：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17963：LOCALSTORAGE – 最終地点（2）
- 行 17974：LOADING OVERLAY（2）
- 行 18028：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18341：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18837：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19189：3Dで見る（段1・ADR-0021）（90）
- 行 20042：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20184：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3218〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3229 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3230 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3231 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3232 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3233 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3237 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3257 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3271 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3276 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3298〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3301 | 82：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか76 |
| `PAST_HOURS` 📝 | 定数 | 3319 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3334 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3338 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3354 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3369 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3399 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3401 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3402 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3405 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3415 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3416 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3431 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3472 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3478 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3491 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3500〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3524 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3525 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3526 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3527 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3528 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3532 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3533 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3537 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3540 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3556 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3564 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3570 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3580 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3601 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3604 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3626 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3636 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3661 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3696 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3704 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3717 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3742〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3757 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3763 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3765 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3772 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3784 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3805 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3809 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3817 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3823 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3857 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3862 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3864 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3984 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3989 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4026 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4033 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4042 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4065 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4087 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4091 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4105 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4124 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4141 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4150 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4181 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4195 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4196 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4197 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4198 | 1：`processData` |
| `summitGustRange` | 関数 | 4203 | 1：`processData` |
| `processData` 📝 | 関数 | 4208 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4254〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4257 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4282 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4291〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4298 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4328 | 1：`render` |
| `FAV_STEP` | 定数 | 4335 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4337 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4338 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4351 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4352 | 1：`favCircular` |
| `favCount` | 関数 | 4353 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4354 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4356 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4362 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4372 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4381 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4387 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4394 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4396 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4411 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4415 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4416 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4422 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4434 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4439 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4450 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4455 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4462 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4472 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4484 | 0 |
| `saveHome` | 関数 | 4485 | 0 |
| `goHome` | 関数 | 4486 | 0 |
| `currentFavChip` | 関数 | 4490 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4496 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4501 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4547 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4582 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4617 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4630 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4648 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4660 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4672 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4677 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4678 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4680 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4692 | 1：（トップレベル） |

## HUD

行 4763〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4766 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4772 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4778 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4781 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4786 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4791 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4802 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4822 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4827 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4843 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4851 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4869 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4870 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4871 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4881 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4886 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4902 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4903 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4904 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4912 | 1：`peakAt` |
| `peakAt` | 関数 | 4913 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4927 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4955 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4999 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5015 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5094 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5109 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5110 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5131〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5136 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5137 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5139 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5145 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5152 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5196 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5210〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5216 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5217 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5218 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5219 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5220 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5222 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5231 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5232 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5236 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5241 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5250 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5251 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5257 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5258 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5266 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5267 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5268 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5269 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5270 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5272 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5273 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5274 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5277 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5278 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5279 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5287 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5290 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5293 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5295 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5470 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5471 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5472 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5484 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5485 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5486 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5487 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5488 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5491 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5509 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5521 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5533 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5542 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5561 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5576 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5685 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5696 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5821 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5880 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5898 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5902 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5903 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5905 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5908 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5912 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5915 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5928 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5942 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5957 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6000 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6014 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6028 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6031 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6032 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6033 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6034 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6036 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6045 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6086 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6095 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6102 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6267 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6312 | 1：`feelColor` |
| `feelColor` | 関数 | 6322 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6341 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6382 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6390 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6397 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6408 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6425 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6447 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6453 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6462 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6490 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6573 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6621 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6638 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6646 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6669 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6675 | 1：（HTML） |

## SKY COLOR HELPER

行 6691〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6694 | 0 |

## WEATHER EMOJI

行 6715〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6724 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6731 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6750 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6751 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6752 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6761 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6783 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6796 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6809 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6823 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6871 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6885 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6890〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6893 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6896 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6949 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6966 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6974 | 1：`updateParticles` |

## 時刻選択

行 6981〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6996 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6997 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7004 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7012 | 0 |
| `positionScrubLine` 📝 | 関数 | 7018 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7039 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7055 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7077 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7097 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7102 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7108 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7140 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7148 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7158 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7171 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7269 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7301 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7310 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7344〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7349 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7350 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7353 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7366 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7370 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7373 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7468 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7469 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7471 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7475 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7482 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7483 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7490 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7492 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7493 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7495 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7496 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7497 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7498 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7499 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7500 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7501 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7502 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7504 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7505 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7506 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7507 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7508 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7511 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7514 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7515 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7516 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7522 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7530 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7533 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7534 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7539 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7540 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7550 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7564 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7569 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7586 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7587 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7592 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7594 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7654 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7655 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7659 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7660 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7663 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7671 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7686 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7698 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7705 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7785 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7799〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7804 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7809 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7812 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7829 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7833 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7837 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7847 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7862 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7883 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7884 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7885 | 0 |
| `DEM_SRC` 📝 | 定数 | 7888 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7894 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7895 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7898 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7906 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7915 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7939 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7944 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7949 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7951 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7963 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8005 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8008 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8032 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8036 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8059 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8096 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8100 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8120 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8131 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8135 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8151 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8156 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8169 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8189 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8211 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8225 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8229 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8230 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8231 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8234 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8235 | 1：`csCompute` |
| `csPushTime` | 関数 | 8236 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8237 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8240 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8249 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8258 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8260 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8272 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8293 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8307 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8321 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8330 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8336 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8350 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8381 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8382 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8384 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8385 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8386 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8387 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8389 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8390 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8391 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8398 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8404 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8410 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8420 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8434 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8447 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8448 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8449 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8450 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8459 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8473 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8495 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8505 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8509 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8514 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8532 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8533 | 1：`wdPlan` |
| `wd` | 状態 | 8535 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8537 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8547 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8563 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8568 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8570 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8575 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8581 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8603 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8613 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8621 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8631 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8656 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8658 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8662 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8664 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8673 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8695 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8718 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8743 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8754 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8807 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8809 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8824 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8832 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8836 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8839 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8856 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8858 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8863 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8874 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8903 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8905 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8950 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8965 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8998 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9002 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9007 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9032 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9033 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9036 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9037 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9039 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9050 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9075 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9076 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9077 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9078 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9081 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9092 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9099 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9110 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9125 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9130 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9153 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9156 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9170 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9233 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9250〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9267 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9268 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9273 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9277 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9282 | 0 |
| `radarNowWet` | 関数 | 9321 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9329 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9342 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9351 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9383 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9393 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9400 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9429 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9430 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9431 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9432 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9475 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9476 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9487 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9488 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9489 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9490 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9504 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9520〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9535 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9536 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9537 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9538 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9541 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9545 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9546 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9547 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9549 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9555 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9596 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9641〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9656 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9664 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9668 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9670 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9671 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9673 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9674 | 1：`windBand` |
| `windBand` | 関数 | 9675 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9677 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9679 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9680 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9681 | 1：（トップレベル） |
| `windDirName` | 関数 | 9683 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9689 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9699 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9704 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9779 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9798 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9799 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9806 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9813 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9848 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9853 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9861 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9880 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9900 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9917 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9969 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9983 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9984 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9985 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9987 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9988 | 1：`ensureWindField` |
| `windError` | 関数 | 9989 | 1：`ensureWindField` |
| `windClear` | 関数 | 9990 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9994 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10064 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10083 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10098 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10126 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10230 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10234〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10249 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10262 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10266 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10270 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10279 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10293 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10308 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10310 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10326 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10342 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10352〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10366 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10380 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10389 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10396 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10397 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10398 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10400 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10415 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10430 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10445 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10460 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10462 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10478 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10493 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10505〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10518 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10537 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10539 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10550 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10563 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10565 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10580 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10592 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10605 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10611 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10613 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10625 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10629 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10686〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10708 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10727 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10745 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10749 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10760 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10785 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10798 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10804 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10825 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10840 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10843 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10844 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10845 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10850 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10851 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10852 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10853 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10859 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10864 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10868 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10873 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10878 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10884 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10891 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10898 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10907 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10913 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10937 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10947 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10952 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10968 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11021 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11028 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11029 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11033 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11075 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11083 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11085 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11127 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11136 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11209〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11227 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11237 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11250 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11256 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11257 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11259 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11267 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11274 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11282 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11297 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11308 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11383 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11408 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11414〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11438 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11444 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11453 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11469 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11470 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11473 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11496 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11524 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11530 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11575 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11601 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11608 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11707 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11722 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11723 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11922 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11939 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11951 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11959 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11966 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11971 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11972 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11973 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11974 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11975 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11990 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12003 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12032 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12065 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12093 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12111 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12124 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12154 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12164 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12187 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12188 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12220 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12267 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12271 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12289 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12296 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12297 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12322 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12372 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12382 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12383 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12401 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12403 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12416 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12438 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12442 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12451 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12458 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12463 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12464 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12465 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12470 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12485 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12500 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12514 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12518 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12531 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12551 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12561 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12570 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12584 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12611 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12707 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12725 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12765 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12777 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12789 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12791 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12796 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12806 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12834 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12863 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12894 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12903 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12913 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12918 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12926 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12927 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12933 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12940 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12947 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12949 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12974 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12989 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12990 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12991 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12992 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12996 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13005 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13017 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13033 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13109 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13110 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13111 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13112 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13113 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13114 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13116 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13121 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13137 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13146 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13152 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13161 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13169 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13228 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13229 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13230 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13231 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13236 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13253 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13264 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13269 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13278 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13319 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13360 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13368 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13386 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13391 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13397 | 1：（HTML） |
| `stepMapTime` | 関数 | 13398 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13399 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13411 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13412 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13413 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13420 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13424 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13429 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13432 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13435 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13441 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13442 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13447 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13510 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13511 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13514 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13527 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13561 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13571 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13583 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13590 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13596 | 1：`blendChips` |
| `blendChips` | 関数 | 13605 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13612 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13613 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13620 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13641 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13646 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13674 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13682 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13690 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13779 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13801 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13819 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13825 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13832 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13852 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13860 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13867 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13881 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13889 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13910 | 1：（HTML） |
| `sectionLayers` | 関数 | 13914 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13915 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13917 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13926 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13935 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13943 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13965 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13977 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13978 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13979 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13980 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13981 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13984 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13987 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13992 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14006 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14029 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14040 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14063 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14069 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14079 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14086 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14101 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14104 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14116 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14148 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14159 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14166 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14173 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14182 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14214 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14284〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14287 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14288 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14291 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14305 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14313 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14319 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14346 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14355 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14359 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14386 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14389 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14395 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14427 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14433 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14472 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14476 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14483 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14509 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14519 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14523 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14548 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14549 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14550 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14554 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14558 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14568 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14575 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14597 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14604 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14611 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14634 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14637 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14638 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14667 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14683 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14693 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14698 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14704 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14709 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14717 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14719 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14720 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14722 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14729 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14768 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14812 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14817 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14824 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14842 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14849 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14864 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14867 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14891 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14896 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14955 | 1：（HTML） |
| `AREA_LS` | 定数 | 14970 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14971 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14972 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14973 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14975 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14982 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14987 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14997 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15012 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15022 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15027 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15032 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15037 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15038 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15039 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15117 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15130 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15172 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15187 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15194 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15202〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15228 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15229 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15235 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15240 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15246 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15253 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15275 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15293 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15295 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15301 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15307 | 6：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`recStart`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15325 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15344 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15357 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15375 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15397 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15430 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15462 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15481 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15487 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15504 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15512 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15521 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15532 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15544 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15554 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15590 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15591 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15592 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15595 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15601 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15602 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15608 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15650 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15651 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15652 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15658 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15663 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15737 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15738 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15743 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15755 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15759 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15767 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15784 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15785 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15799 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15817 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15869 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15890 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15894 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15898 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15917 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15920 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15933 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15934 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15960 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15977 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15980 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15986 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16047 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16048 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16065 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16188 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16189 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16190 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16197 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16217〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16225 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16226 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16228 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16235 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16239 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16243 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16253 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16262 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16345〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16353 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16363 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16371 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16372 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16382 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16397 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16412 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16419 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16423 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16429 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16440 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16459 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16487 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16494 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16504 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16509 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16516 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16519 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16527 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16533 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16542 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16557 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16562 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16573 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16579 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16589 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16606 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16642 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16652 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16668 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16669 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16745 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16746 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16755〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16760 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16765 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16770 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16774 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16785 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16786 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16798 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16819 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16822 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16836 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16857 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16893〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16903 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16906 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16909 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16910 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16911 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16912 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16913 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16916 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16942 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16943 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16944 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16945 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16950 | 1：`utmResult` |
| `utmResult` | 関数 | 16955 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16962 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16986 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16998 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17032 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17045 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17053 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17095 | 1：（HTML） |

## FAVORITES

行 17107〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17110 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17114 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17127 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17128 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17129 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17130 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17131 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17133 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17138 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17147 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17150 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17151 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17212 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17244 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17248 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17254 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17258 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17407 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17418〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17424 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17425 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17426 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17429 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17430 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17433 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17442 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17447 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17472 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17515 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17524 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17547 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17585 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17586 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17591 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17601 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17685 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17694 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17729 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17739 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17751 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17755〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17771 | 1：（HTML） |
| `setWindMode` | 関数 | 17780 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17787 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17795 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17803 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17811 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17820 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17853 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17865 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17878 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17886 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17897 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17956 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17963〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17966 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17969 | 1：（トップレベル） |

## LOADING OVERLAY

行 17974〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17977 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17983 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18028〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18035 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18341〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18347 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18348 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18350 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18351 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18352 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18353 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18354 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18355 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18356 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18357 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18360 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18365 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18388 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18396 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18401 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18405 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18415 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18416 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18422 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18429 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18455 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18463 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18464 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18471 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18478 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18489 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18496 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18504 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18513 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18514 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18548 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18583 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18602 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18608 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18623 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18626 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18627 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18633 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18636 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18643 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18648 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18664 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18673 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18682 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18684 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18691 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18705 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18710 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18716 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18723 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18727 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18741 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18782 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18793 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18799 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18828 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18837〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18843 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18844 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18845 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18846 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18847 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18848 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18850 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18851 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18852 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18860 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18871 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18896 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18903 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18906 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18910 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18920 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18923 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18936 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18942 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18949 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18951 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 18971 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19000 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19051 | 1：`recLayer` |
| `recLayer` | 関数 | 19061 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19066 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19073 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19083 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19084 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19088 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19118 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19124 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19139 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19147 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19148 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19163 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19171 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19189〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19200 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 19201 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19202 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19203 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19204 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19206 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19212 | 33：`closeMap3d`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe` ほか27 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19216 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19218 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19222 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19223 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19226 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19238 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19251 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19262 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19268 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19269 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19271 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 19279 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19299 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19321 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19323 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19340 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19353 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19372 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19387 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19391 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19392 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19400 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19413 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19433 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19435 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19443 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19463 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19464 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19474 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19475 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19476 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19479 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19522 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19534 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19538 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19539 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19541 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19542 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19543 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19544 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19545 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19594 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19606 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19611 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 19614 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19634 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19647 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19648 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19669 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19670 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19725 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19738 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19751 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19765 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19777 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19778 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19784 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19792 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19813 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19828 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19829 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19830 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19840 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19843 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19847 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19857 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19863 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19872 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19873 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19887 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19900 | 4：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19914 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19930 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 19951 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 19952 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 19963 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 19966 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 19970 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 19990 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20020 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20025 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20026 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20034 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 20042〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20058 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20059 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20069 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20074 | 1：（HTML） |
| `closeWxMap` | 関数 | 20078 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20081 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20087 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20095 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20111 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20121 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20130 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20145 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20155 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20184〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20187 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20190 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20211 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20221 | 1：（トップレベル） |

