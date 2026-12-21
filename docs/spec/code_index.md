# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,409行／本体の `<script>` は 3093〜18406 行
- トップレベルの宣言 1161（関数 830・定数と状態 331）／ブロック 41
- `code_map.md` に説明があるもの：671／1161（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3094：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3174：STATE（16）
- 行 3376：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3618：DATA FETCH（31）
- 行 4130：GPS（2）
- 行 4167：RENDER MASTER（43）
- 行 4639：HUD（28）
- 行 5007：ABC JUDGMENT（6）
- 行 5086：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6567：SKY COLOR HELPER（1）
- 行 6591：WEATHER EMOJI（12）
- 行 6766：PARTICLES (雨・雪エフェクト)（5）
- 行 6857：時刻選択（18）
- 行 7220：MAP — レイヤー定義（55）
- 行 7671：MAP — 本体（140）
- 行 9122：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9392：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9513：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10106：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10224：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10377：風の流れ（Particle Engine）（13）
- 行 10558：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11081：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11286：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 14046：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（74）
- 行 14948：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15963：検索の履歴（選んだ地点）（8）
- 行 16091：手元の山の検索（#171・第1段階）（33）
- 行 16501：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16639：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16853：FAVORITES（18）
- 行 17164：RANKING（全国山域ランキング）（21）
- 行 17501：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17709：LOCALSTORAGE – 最終地点（2）
- 行 17720：LOADING OVERLAY（2）
- 行 17774：3Dで見る（段1・ADR-0021）（45）
- 行 18183：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18325：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3094〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3105 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3106 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3107 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3108 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3109 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3113 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3133 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3147 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3152 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3174〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3177 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3195 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3210 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3214 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3230 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3245 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3275 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3277 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3278 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3281 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3291 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3292 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3307 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3348 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3354 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3367 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3376〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3400 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3401 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3402 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3403 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3404 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3408 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3409 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3413 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3416 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3432 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3440 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3446 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3456 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3477 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3480 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3502 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3512 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3537 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3572 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3580 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3593 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3618〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3633 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3639 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3641 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3648 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3660 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3681 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3685 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3693 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3699 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3733 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3738 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3740 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3860 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3865 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3902 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3909 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3918 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3941 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3963 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3967 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3981 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4000 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4017 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4026 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4057 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4071 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4072 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4073 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4074 | 1：`processData` |
| `summitGustRange` | 関数 | 4079 | 1：`processData` |
| `processData` 📝 | 関数 | 4084 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4130〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4133 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4158 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4167〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4174 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4204 | 1：`render` |
| `FAV_STEP` | 定数 | 4211 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4213 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4214 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4227 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4228 | 1：`favCircular` |
| `favCount` | 関数 | 4229 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4230 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4232 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4238 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4248 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4257 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4263 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4270 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4272 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4287 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4291 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4292 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4298 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4310 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4315 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4326 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4331 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4338 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4348 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4360 | 0 |
| `saveHome` | 関数 | 4361 | 0 |
| `goHome` | 関数 | 4362 | 0 |
| `currentFavChip` | 関数 | 4366 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4372 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4377 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4423 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4458 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4493 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4506 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4524 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4536 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4548 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4553 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4554 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4556 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4568 | 1：（トップレベル） |

## HUD

行 4639〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4642 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4648 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4654 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4657 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4662 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4667 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4678 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4698 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4703 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4719 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4727 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4745 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4746 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4747 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4757 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4762 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4778 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4779 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4780 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4788 | 1：`peakAt` |
| `peakAt` | 関数 | 4789 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4803 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4831 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4875 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4891 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4970 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4985 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4986 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5007〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5012 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5013 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5015 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5021 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5028 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5072 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5086〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5092 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5093 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5094 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5095 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5096 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5098 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5107 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5108 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5112 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5117 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5126 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5127 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5133 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5134 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5142 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5143 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5144 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5145 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5146 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5148 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5149 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5150 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5153 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5154 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5155 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5163 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5166 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5169 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5171 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5346 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5347 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5348 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5360 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5361 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5362 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5363 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5364 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5367 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5385 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5397 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5409 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5418 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5437 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5452 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5561 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5572 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5697 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5756 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5774 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5778 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5779 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5781 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5784 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5788 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5791 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5804 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5818 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5833 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5876 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5890 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5904 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5907 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5908 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5909 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5910 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5912 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5921 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5962 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5971 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5978 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6143 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6188 | 1：`feelColor` |
| `feelColor` | 関数 | 6198 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6217 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6258 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6266 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6273 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6284 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6301 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6323 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6329 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6338 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6366 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6449 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6497 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6514 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6522 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6545 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6551 | 1：（HTML） |

## SKY COLOR HELPER

行 6567〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6570 | 0 |

## WEATHER EMOJI

行 6591〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6600 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6607 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6626 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6627 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6628 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6637 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6659 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6672 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6685 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6699 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6747 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6761 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6766〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6769 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6772 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6825 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6842 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6850 | 1：`updateParticles` |

## 時刻選択

行 6857〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6872 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6873 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6880 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6888 | 0 |
| `positionScrubLine` 📝 | 関数 | 6894 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6915 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6931 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6953 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6973 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6978 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6984 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7016 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7024 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7034 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7047 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7145 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7177 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7186 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7220〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7225 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7226 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7229 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7242 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7246 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7249 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7340 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7341 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7343 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7347 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7354 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7355 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7362 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7364 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7365 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7367 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7368 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7369 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7370 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7371 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7372 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7373 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7374 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7376 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7377 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7378 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7379 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7380 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7383 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7386 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7387 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7388 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7394 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7402 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7405 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7406 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7411 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7412 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7422 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7436 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7441 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7458 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7459 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7464 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7466 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7526 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7527 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7531 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7532 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7535 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7543 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7558 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7570 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7577 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7657 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7671〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7676 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7681 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7684 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7701 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7705 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7709 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7719 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7734 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7755 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7756 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7757 | 0 |
| `DEM_SRC` 📝 | 定数 | 7760 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7766 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7767 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7770 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7778 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7787 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7811 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7816 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7821 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7823 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7835 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7877 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7880 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7904 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7908 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7931 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7968 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7972 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7992 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8003 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8007 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8023 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8028 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8041 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8061 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8083 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8097 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8101 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8102 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8103 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8106 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8107 | 1：`csCompute` |
| `csPushTime` | 関数 | 8108 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8109 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8112 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8121 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8130 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8132 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8144 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8165 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8179 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8193 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8202 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8208 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8222 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8253 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8254 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8256 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8257 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8258 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8259 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8261 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8262 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8263 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8270 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8276 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8282 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8292 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8306 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8319 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8320 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8321 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8322 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8331 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8345 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8367 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8377 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8381 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8386 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8404 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8405 | 1：`wdPlan` |
| `wd` | 状態 | 8407 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8409 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8419 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8435 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8440 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8442 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8447 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8453 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8475 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8485 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8493 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8503 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8528 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8530 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8534 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8536 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8545 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8567 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8590 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8615 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8626 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8679 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8681 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8696 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8704 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8708 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8711 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8728 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8730 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8735 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8746 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8775 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8777 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8822 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8837 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8870 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8874 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8879 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8904 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8905 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8908 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8909 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8911 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8922 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8947 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8948 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8949 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8950 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8953 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8964 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8971 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8982 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8997 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9002 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9025 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9028 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9042 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9105 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9122〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9139 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9140 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9145 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9149 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9154 | 0 |
| `radarNowWet` | 関数 | 9193 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9201 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9214 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9223 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9255 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9265 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9272 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9301 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9302 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9303 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9304 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9347 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9348 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9359 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9360 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9361 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9362 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9376 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9392〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9407 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9408 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9409 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9410 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9413 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9417 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9418 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9419 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9421 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9427 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9468 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9513〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9528 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9536 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9540 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9542 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9543 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9545 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9546 | 1：`windBand` |
| `windBand` | 関数 | 9547 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9549 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9551 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9552 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9553 | 1：（トップレベル） |
| `windDirName` | 関数 | 9555 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9561 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9571 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9576 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9651 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9670 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9671 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9678 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9685 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9720 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9725 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9733 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9752 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9772 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9789 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9841 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9855 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9856 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9857 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9859 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9860 | 1：`ensureWindField` |
| `windError` | 関数 | 9861 | 1：`ensureWindField` |
| `windClear` | 関数 | 9862 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9866 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9936 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9955 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9970 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9998 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10102 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10106〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10121 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10134 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10138 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10142 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10151 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10165 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10180 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10182 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10198 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10214 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10224〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10238 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10252 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10261 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10268 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10269 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10270 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10272 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10287 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10302 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10317 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10332 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10334 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10350 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10365 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10377〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10390 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10409 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10411 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10422 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10435 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10437 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10452 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10464 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10477 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10483 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10485 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10497 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10501 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10558〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10580 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10599 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10617 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10621 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10632 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10657 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10670 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10676 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10697 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10712 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10715 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10716 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10717 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10722 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10723 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10724 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10725 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10731 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10736 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10740 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10745 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10750 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10756 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10763 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10770 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10779 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10785 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10809 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10819 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10824 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10840 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10893 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10900 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10901 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10905 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10947 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10955 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10957 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10999 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11008 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11081〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11099 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11109 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11122 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11128 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11129 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11131 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11139 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11146 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11154 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11169 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11180 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11255 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11280 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11286〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11310 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11316 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11325 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11341 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11342 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11345 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11368 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11396 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11402 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11447 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11473 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11480 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11579 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11594 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11595 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11794 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11811 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11823 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11831 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11838 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11843 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11844 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11845 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11846 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11847 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11862 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11875 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11904 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11937 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11965 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11983 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11996 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12026 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12036 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12059 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12060 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12092 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12139 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12143 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12161 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12168 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12169 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12194 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12244 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12254 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12255 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12273 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12275 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12288 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12310 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12314 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12323 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12330 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12335 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12336 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12337 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12342 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12357 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12372 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12386 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12390 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12403 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12423 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12433 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12442 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12456 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12483 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12579 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12597 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12637 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12649 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12661 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12663 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12668 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12678 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12706 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12735 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12766 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12775 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12785 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12790 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12798 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12799 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12805 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12812 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12819 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12821 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12846 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12861 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12862 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12863 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12864 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12868 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12877 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12889 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12905 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12981 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12982 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12983 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12984 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12985 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12986 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12988 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12993 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 13008 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13014 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13020 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13029 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13037 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13088 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13128 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13136 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13154 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13159 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13165 | 1：（HTML） |
| `stepMapTime` | 関数 | 13166 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13167 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13179 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13180 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13181 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13188 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13192 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13197 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13200 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13203 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13209 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13210 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13215 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13278 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13279 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13282 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13295 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13329 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13339 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13351 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13358 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13364 | 1：`blendChips` |
| `blendChips` | 関数 | 13373 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13380 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13381 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13388 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13409 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13414 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13442 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13450 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13458 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13545 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13564 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13582 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13588 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13595 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13614 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13622 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13629 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13643 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13651 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13672 | 1：（HTML） |
| `sectionLayers` | 関数 | 13676 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13677 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13679 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13688 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13697 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13705 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13727 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13739 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13740 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13741 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13742 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13743 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13746 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13749 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13754 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13768 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13791 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13802 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13825 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13831 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13841 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13848 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13863 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13866 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13878 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13910 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13921 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13928 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13935 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13944 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13976 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14046〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14049 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14050 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14053 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14067 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14075 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14081 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14108 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14117 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14121 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14148 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14152 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14173 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14179 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14218 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14222 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14229 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14255 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14265 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14269 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14294 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14295 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14296 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14300 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14304 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14314 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14321 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14343 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14350 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14357 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14380 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14383 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14384 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14413 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14429 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14439 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14444 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14450 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14455 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14463 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14465 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14466 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14468 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14475 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14514 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14558 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14563 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14570 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14588 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14595 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14610 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14613 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14637 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14642 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14701 | 1：（HTML） |
| `AREA_LS` | 定数 | 14716 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14717 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14718 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14719 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14721 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14728 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14733 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14743 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14758 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14768 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14773 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14778 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14783 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14784 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14785 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14863 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14876 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14918 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14933 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14940 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14948〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14974 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14975 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14981 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14986 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14992 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14999 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15021 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15039 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15041 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15047 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15053 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15071 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15090 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15103 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15121 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15143 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15176 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15208 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15227 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15233 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15250 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15258 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15267 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15278 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15290 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15300 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15336 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15337 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15338 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15341 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15347 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15348 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15354 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15396 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15397 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15398 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15404 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15409 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15483 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15484 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15489 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15501 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15505 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15513 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15530 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15531 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15545 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15563 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15615 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15636 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15640 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15644 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15663 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15666 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15679 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15680 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15706 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15723 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15726 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15732 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15793 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15794 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15811 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15934 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15935 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15936 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15943 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15963〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15971 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15972 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15974 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15981 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15985 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15989 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15999 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16008 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16091〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16099 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16109 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16117 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16118 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16128 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16143 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16158 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16165 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16169 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16175 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16186 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16205 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16233 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16240 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16250 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16255 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16262 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16265 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16273 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16279 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16288 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16303 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16308 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16319 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16325 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16335 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16352 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16388 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16398 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16414 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16415 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16491 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16492 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16501〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16506 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16511 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16516 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16520 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16531 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16532 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16544 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16565 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16568 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16582 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16603 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16639〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16649 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16652 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16655 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16656 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16657 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16658 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16659 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16662 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16688 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16689 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16690 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16691 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16696 | 1：`utmResult` |
| `utmResult` | 関数 | 16701 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16708 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16732 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16744 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16778 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16791 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16799 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16841 | 1：（HTML） |

## FAVORITES

行 16853〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16856 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16860 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16873 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16874 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16875 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16876 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16877 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16879 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16884 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16893 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16896 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16897 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16958 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16990 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16994 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17000 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17004 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17153 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17164〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17170 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17171 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17172 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17175 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17176 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17179 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 17188 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17193 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17218 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17261 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17270 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17293 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17331 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17332 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17337 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17347 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17431 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17440 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17475 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17485 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17497 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17501〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17517 | 1：（HTML） |
| `setWindMode` | 関数 | 17526 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17533 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17541 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17549 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17557 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17566 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17599 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17611 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17624 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17632 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17643 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17702 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17709〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17712 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17715 | 1：（トップレベル） |

## LOADING OVERLAY

行 17720〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17723 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17729 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17774〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17785 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17786 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17787 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17788 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17789 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17791 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17796 | 18：`closeMap3d`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo`、`map3dOnHeading` ほか12 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17799 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17801 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17805 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17806 | 4：`closeMap3d`、`map3dShowDemFail`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17809 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17821 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17834 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17845 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17851 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17852 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17854 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17862 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17882 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 17904 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 17906 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 17923 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 17936 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17955 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17964 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17969 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17972 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17991 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17998 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 18015 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 18016 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18063 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18073 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18083 | 1：（HTML） |
| `MAP3D_CAM_MS` | 定数 | 18093 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18094 | 3：`closeMap3d`、`map3dPaintControls`、`map3dSetFollow` |
| `map3dSetFollow` 📝 | 関数 | 18100 | 4：`map3dOnStopTracking`、`openMap3d`、`resetMap3dView`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18109 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18120 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18136 | 3：`map3dOnGeo`、`map3dOnHeading`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18162 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18167 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18168 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18175 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18183〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18199 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18200 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18210 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18215 | 1：（HTML） |
| `closeWxMap` | 関数 | 18219 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18222 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18228 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18236 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18252 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18262 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18271 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18286 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18296 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18325〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18328 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18331 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18352 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18362 | 1：（トップレベル） |

