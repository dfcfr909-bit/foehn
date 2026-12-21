# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,238行／本体の `<script>` は 3060〜18235 行
- トップレベルの宣言 1156（関数 827・定数と状態 329）／ブロック 41
- `code_map.md` に説明があるもの：668／1156（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3061：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3136：STATE（16）
- 行 3338：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3580：DATA FETCH（31）
- 行 4092：GPS（2）
- 行 4129：RENDER MASTER（43）
- 行 4601：HUD（28）
- 行 4969：ABC JUDGMENT（6）
- 行 5048：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6529：SKY COLOR HELPER（1）
- 行 6553：WEATHER EMOJI（12）
- 行 6728：PARTICLES (雨・雪エフェクト)（5）
- 行 6819：時刻選択（18）
- 行 7182：MAP — レイヤー定義（55）
- 行 7633：MAP — 本体（140）
- 行 9084：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9354：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9475：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10068：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10186：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10339：風の流れ（Particle Engine）（13）
- 行 10520：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11043：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11248：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 14001：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（69）
- 行 14786：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15801：検索の履歴（選んだ地点）（8）
- 行 15929：手元の山の検索（#171・第1段階）（33）
- 行 16339：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16477：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16691：FAVORITES（18）
- 行 17002：RANKING（全国山域ランキング）（21）
- 行 17339：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17547：LOCALSTORAGE – 最終地点（2）
- 行 17558：LOADING OVERLAY（2）
- 行 17612：3Dで見る（段1・ADR-0021）（45）
- 行 18012：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18154：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3061〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3072 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3073 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3074 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3075 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3076 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3080 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3100 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3109 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3114 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3136〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3139 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3157 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3172 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3176 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3192 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3207 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3237 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3239 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3240 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3243 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3253 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3254 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3269 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3310 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3316 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3329 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3338〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3362 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3363 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3364 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3365 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3366 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3370 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3371 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3375 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3378 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3394 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3402 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3408 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3418 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3439 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3442 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3464 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3474 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3499 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3534 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3542 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3555 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3580〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3595 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3601 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3603 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3610 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3622 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3643 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3647 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3655 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3661 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3695 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3700 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3702 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3822 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3827 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3864 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3871 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3880 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3903 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3925 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3929 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3943 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3962 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 3979 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 3988 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4019 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4033 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4034 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4035 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4036 | 1：`processData` |
| `summitGustRange` | 関数 | 4041 | 1：`processData` |
| `processData` 📝 | 関数 | 4046 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4092〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4095 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4120 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4129〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4136 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4166 | 1：`render` |
| `FAV_STEP` | 定数 | 4173 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4175 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4176 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4189 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4190 | 1：`favCircular` |
| `favCount` | 関数 | 4191 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4192 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4194 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4200 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4210 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4219 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4225 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4232 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4234 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4249 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4253 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4254 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4260 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4272 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4277 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4288 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4293 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4300 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4310 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4322 | 0 |
| `saveHome` | 関数 | 4323 | 0 |
| `goHome` | 関数 | 4324 | 0 |
| `currentFavChip` | 関数 | 4328 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4334 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4339 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4385 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4420 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4455 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4468 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4486 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4498 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4510 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4515 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4516 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4518 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4530 | 1：（トップレベル） |

## HUD

行 4601〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4604 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4610 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4616 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4619 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4624 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4629 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4640 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4660 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4665 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4681 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4689 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4707 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4708 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4709 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4719 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4724 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4740 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4741 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4742 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4750 | 1：`peakAt` |
| `peakAt` | 関数 | 4751 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4765 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4793 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4837 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4853 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4932 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4947 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4948 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 4969〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 4974 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 4975 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 4977 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 4983 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 4990 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5034 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5048〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5054 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5055 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5056 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5057 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5058 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5060 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5069 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5070 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5074 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5079 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5088 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5089 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5095 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5096 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5104 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5105 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5106 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5107 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5108 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5110 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5111 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5112 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5115 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5116 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5117 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5125 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5128 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5131 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5133 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5308 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5309 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5310 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5322 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5323 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5324 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5325 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5326 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5329 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5347 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5359 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5371 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5380 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5399 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5414 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5523 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5534 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5659 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5718 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5736 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5740 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5741 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5743 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5746 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5750 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5753 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5766 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5780 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5795 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5838 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5852 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5866 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5869 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5870 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5871 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5872 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5874 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5883 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5924 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5933 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5940 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6105 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6150 | 1：`feelColor` |
| `feelColor` | 関数 | 6160 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6179 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6220 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6228 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6235 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6246 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6263 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6285 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6291 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6300 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6328 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6411 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6459 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6476 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6484 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6507 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6513 | 1：（HTML） |

## SKY COLOR HELPER

行 6529〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6532 | 0 |

## WEATHER EMOJI

行 6553〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6562 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6569 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6588 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6589 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6590 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6599 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6621 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6634 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6647 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6661 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6709 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6723 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6728〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6731 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6734 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6787 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6804 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6812 | 1：`updateParticles` |

## 時刻選択

行 6819〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6834 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6835 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6842 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6850 | 0 |
| `positionScrubLine` 📝 | 関数 | 6856 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6877 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6893 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6915 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6935 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6940 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6946 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 6978 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 6986 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 6996 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7009 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7107 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7139 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7148 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7182〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7187 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7188 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7191 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7204 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7208 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7211 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7302 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7303 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7305 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7309 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7316 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7317 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7324 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7326 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7327 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7329 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7330 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7331 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7332 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7333 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7334 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7335 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7336 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7338 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7339 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7340 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7341 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7342 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7345 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7348 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7349 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7350 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7356 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7364 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7367 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7368 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7373 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7374 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7384 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7398 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7403 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7420 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7421 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7426 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7428 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7488 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7489 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7493 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7494 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7497 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7505 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7520 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7532 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7539 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7619 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7633〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7638 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7643 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7646 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7663 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7667 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7671 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7681 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7696 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7717 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7718 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7719 | 0 |
| `DEM_SRC` 📝 | 定数 | 7722 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7728 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7729 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7732 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7740 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7749 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7773 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7778 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7783 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7785 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7797 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7839 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7842 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7866 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7870 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7893 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7930 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7934 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7954 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7965 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 7969 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 7985 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 7990 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8003 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8023 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8045 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8059 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8063 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8064 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8065 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8068 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8069 | 1：`csCompute` |
| `csPushTime` | 関数 | 8070 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8071 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8074 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8083 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8092 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8094 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8106 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8127 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8141 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8155 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8164 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8170 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8184 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8215 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8216 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8218 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8219 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8220 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8221 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8223 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8224 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8225 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8232 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8238 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8244 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8254 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8268 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8281 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8282 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8283 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8284 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8293 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8307 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8329 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8339 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8343 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8348 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8366 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8367 | 1：`wdPlan` |
| `wd` | 状態 | 8369 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8371 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8381 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8397 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8402 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8404 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8409 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8415 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8437 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8447 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8455 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8465 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8490 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8492 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8496 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8498 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8507 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8529 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8552 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8577 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8588 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8641 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8643 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8658 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8666 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8670 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8673 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8690 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8692 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8697 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8708 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8737 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8739 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8784 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8799 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8832 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8836 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8841 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8866 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8867 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8870 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8871 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8873 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8884 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8909 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8910 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8911 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8912 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8915 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8926 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8933 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8944 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8959 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8964 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 8987 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 8990 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9004 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9067 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9084〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9101 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9102 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9107 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9111 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9116 | 0 |
| `radarNowWet` | 関数 | 9155 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9163 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9176 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9185 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9217 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9227 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9234 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9263 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9264 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9265 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9266 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9309 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9310 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9321 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9322 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9323 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9324 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9338 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9354〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9369 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9370 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9371 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9372 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9375 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9379 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9380 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9381 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9383 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9389 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9430 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9475〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9490 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9498 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9502 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9504 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9505 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9507 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9508 | 1：`windBand` |
| `windBand` | 関数 | 9509 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9511 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9513 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9514 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9515 | 1：（トップレベル） |
| `windDirName` | 関数 | 9517 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9523 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9533 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9538 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9613 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9632 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9633 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9640 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9647 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9682 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9687 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9695 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9714 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9734 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9751 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9803 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9817 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9818 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9819 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9821 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9822 | 1：`ensureWindField` |
| `windError` | 関数 | 9823 | 1：`ensureWindField` |
| `windClear` | 関数 | 9824 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9828 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9898 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9917 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9932 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9960 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10064 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10068〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10083 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10096 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10100 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10104 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10113 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10127 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10142 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10144 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10160 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10176 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10186〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10200 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10214 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10223 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10230 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10231 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10232 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10234 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10249 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10264 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10279 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10294 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10296 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10312 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10327 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10339〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10352 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10371 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10373 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10384 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10397 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10399 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10414 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10426 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10439 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10445 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10447 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10459 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10463 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10520〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10542 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10561 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10579 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10583 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10594 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10619 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10632 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10638 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10659 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10674 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10677 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10678 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10679 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10684 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10685 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10686 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10687 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10693 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10698 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10702 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10707 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10712 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10718 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10725 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10732 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10741 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10747 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10771 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10781 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10786 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10802 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10855 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10862 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10863 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10867 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10909 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10917 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10919 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10961 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 10970 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11043〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11061 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11071 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11084 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11090 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11091 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11093 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11101 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11108 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11116 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11131 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11142 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11217 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11242 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11248〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11272 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11278 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11287 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11303 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11304 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11307 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11330 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11358 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11364 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11409 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11435 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11442 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11541 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11556 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11557 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11756 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11773 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11785 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11793 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11800 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11805 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11806 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11807 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11808 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11809 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11824 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11837 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11866 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11899 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11927 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11945 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11958 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 11988 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 11998 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12021 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12022 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12054 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12101 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12105 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12123 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12130 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12131 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12156 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12206 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12216 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12217 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12235 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12237 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12250 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12272 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12276 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12285 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12292 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12297 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12298 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12299 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12304 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12319 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12334 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12348 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12352 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12365 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12385 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12395 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12404 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12418 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12445 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12541 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12559 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12599 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12611 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12623 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12625 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12630 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12640 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12668 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12697 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12728 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12737 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12747 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12752 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12760 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12761 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12767 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12774 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12781 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12783 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12808 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12823 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12824 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12825 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12826 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12830 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12839 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12851 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12867 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12943 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12944 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12945 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12946 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12947 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12948 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12950 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12955 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 12970 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 12976 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 12982 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 12991 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 12999 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13050 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13090 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13098 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13116 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13121 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13127 | 1：（HTML） |
| `stepMapTime` | 関数 | 13128 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13129 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13141 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13142 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13143 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13150 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13154 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13159 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13162 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13165 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13171 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13172 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13177 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13240 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13241 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13244 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13257 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13291 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13301 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13313 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13320 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13326 | 1：`blendChips` |
| `blendChips` | 関数 | 13335 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13342 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13343 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13350 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13371 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13376 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13404 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13412 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13420 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13505 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13524 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13542 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13543 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13550 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13569 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13577 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13584 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13598 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13606 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13627 | 1：（HTML） |
| `sectionLayers` | 関数 | 13631 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13632 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13634 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13643 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13652 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13660 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13682 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13694 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13695 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13696 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13697 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13698 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13701 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13704 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13709 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13723 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13746 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13757 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13780 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13786 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13796 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13803 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13818 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13821 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13833 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13865 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13876 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13883 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13890 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13899 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13931 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14001〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14004 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14005 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14008 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14022 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14030 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14036 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14063 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14072 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14076 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14103 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14107 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14128 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14134 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14173 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14177 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14184 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14210 | 5：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14220 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14224 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14249 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14250 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14251 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14255 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14259 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14269 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14276 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14298 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14305 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14312 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14335 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14338 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14355 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14371 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14381 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14386 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14392 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14397 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14405 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14407 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14408 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14410 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14417 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14456 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14494 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14499 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14506 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14524 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14531 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14539 | 1：（HTML） |
| `AREA_LS` | 定数 | 14554 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14555 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14556 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14557 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14559 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14566 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14571 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14581 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14596 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14606 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14611 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14616 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14621 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14622 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14623 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14701 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14714 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14756 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14771 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14778 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14786〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14812 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14813 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14819 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14824 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14830 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14837 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14859 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 14877 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 14879 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 14885 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 14891 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 14909 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 14928 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 14941 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 14959 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 14981 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15014 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15046 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15065 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15071 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15088 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15096 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15105 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15116 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15128 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15138 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15174 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15175 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15176 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15179 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15185 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15186 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15192 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15234 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15235 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15236 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15242 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15247 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15321 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15322 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15327 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15339 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15343 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15351 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15368 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15369 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15383 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15401 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15453 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15474 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15478 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15482 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15501 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15504 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15517 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15518 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15544 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15561 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15564 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15570 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15631 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15632 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15649 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15772 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15773 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15774 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15781 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15801〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15809 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15810 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15812 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15819 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15823 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15827 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15837 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15846 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 15929〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 15937 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 15947 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 15955 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 15956 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 15966 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 15981 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 15996 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16003 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16007 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16013 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16024 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16043 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16071 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16078 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16088 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16093 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16100 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16103 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16111 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16117 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16126 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16141 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16146 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16157 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16163 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16173 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16190 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16226 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16236 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16252 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16253 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16329 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16330 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16339〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16344 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16349 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16354 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16358 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16369 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16370 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16382 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16403 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16406 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16420 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16441 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16477〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16487 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16490 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16493 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16494 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16495 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16496 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16497 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16500 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16526 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16527 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16528 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16529 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16534 | 1：`utmResult` |
| `utmResult` | 関数 | 16539 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16546 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16570 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16582 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16616 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16629 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16637 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16679 | 1：（HTML） |

## FAVORITES

行 16691〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16694 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16698 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16711 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16712 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16713 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16714 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16715 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16717 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16722 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16731 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16734 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16735 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16796 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16828 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16832 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16838 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16842 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 16991 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17008 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17009 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17010 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17013 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17014 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17017 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 17026 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17031 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17056 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17099 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17108 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17131 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17169 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17170 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17175 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17185 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17269 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17278 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17313 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17323 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17335 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17339〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17355 | 1：（HTML） |
| `setWindMode` | 関数 | 17364 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17371 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17379 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17387 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17395 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17404 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17437 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17449 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17462 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17470 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17481 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17540 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17547〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17550 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17553 | 1：（トップレベル） |

## LOADING OVERLAY

行 17558〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17561 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17567 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17612〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17623 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17624 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17625 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17626 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17627 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17629 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17634 | 18：`closeMap3d`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo`、`map3dOnHeading` ほか12 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17637 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17639 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17643 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17644 | 4：`closeMap3d`、`map3dShowDemFail`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17647 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17659 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17672 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17683 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17689 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17690 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17692 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17700 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17720 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 17742 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 17744 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 17761 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 17774 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17793 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17802 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17807 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17810 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17829 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17836 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 17853 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 17854 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 17900 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 17910 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 17920 | 1：（HTML） |
| `MAP3D_CAM_MS` | 定数 | 17930 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 17931 | 3：`closeMap3d`、`map3dPaintControls`、`map3dSetFollow` |
| `map3dSetFollow` 📝 | 関数 | 17937 | 4：`map3dOnStopTracking`、`openMap3d`、`resetMap3dView`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 17945 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 17956 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 17972 | 3：`map3dOnGeo`、`map3dOnHeading`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 17991 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 17996 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 17997 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18004 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18012〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18028 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18029 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18039 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18044 | 1：（HTML） |
| `closeWxMap` | 関数 | 18048 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18051 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18057 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18065 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18081 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18091 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18100 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18115 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18125 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18154〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18157 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18160 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18181 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18191 | 1：（トップレベル） |

