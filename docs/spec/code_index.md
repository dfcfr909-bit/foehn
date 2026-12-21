# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,139行／本体の `<script>` は 3055〜18136 行
- トップレベルの宣言 1147（関数 819・定数と状態 328）／ブロック 41
- `code_map.md` に説明があるもの：660／1147（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3056：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3131：STATE（16）
- 行 3333：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3575：DATA FETCH（31）
- 行 4087：GPS（2）
- 行 4124：RENDER MASTER（43）
- 行 4596：HUD（28）
- 行 4964：ABC JUDGMENT（6）
- 行 5043：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6524：SKY COLOR HELPER（1）
- 行 6548：WEATHER EMOJI（12）
- 行 6723：PARTICLES (雨・雪エフェクト)（5）
- 行 6814：時刻選択（18）
- 行 7177：MAP — レイヤー定義（55）
- 行 7628：MAP — 本体（140）
- 行 9079：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9349：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9470：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10063：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10181：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10334：風の流れ（Particle Engine）（13）
- 行 10515：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11038：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11243：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 13996：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（69）
- 行 14781：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15793：検索の履歴（選んだ地点）（8）
- 行 15921：手元の山の検索（#171・第1段階）（33）
- 行 16331：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16469：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16683：FAVORITES（18）
- 行 16994：RANKING（全国山域ランキング）（21）
- 行 17331：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17539：LOCALSTORAGE – 最終地点（2）
- 行 17550：LOADING OVERLAY（2）
- 行 17604：3Dで見る（段1・ADR-0021）（36）
- 行 17913：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18055：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3056〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3067 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3068 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3069 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3070 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3071 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3075 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3095 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3104 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3109 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3131〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3134 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3152 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3167 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3171 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3187 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3202 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3232 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3234 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3235 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3238 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3248 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3249 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3264 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3305 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3311 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3324 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3333〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3357 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3358 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3359 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3360 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3361 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3365 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3366 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3370 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3373 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3389 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3397 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3403 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3413 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3434 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3437 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3459 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3469 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3494 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3529 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3537 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3550 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3575〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3590 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3596 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3598 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3605 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3617 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3638 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3642 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3650 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3656 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3690 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3695 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3697 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3817 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3822 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3859 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3866 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3875 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3898 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3920 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3924 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3938 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3957 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 3974 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 3983 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4014 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4028 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4029 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4030 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4031 | 1：`processData` |
| `summitGustRange` | 関数 | 4036 | 1：`processData` |
| `processData` 📝 | 関数 | 4041 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4087〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4090 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4115 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4124〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4131 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4161 | 1：`render` |
| `FAV_STEP` | 定数 | 4168 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4170 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4171 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4184 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4185 | 1：`favCircular` |
| `favCount` | 関数 | 4186 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4187 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4189 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4195 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4205 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4214 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4220 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4227 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4229 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4244 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4248 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4249 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4255 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4267 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4272 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4283 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4288 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4295 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4305 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4317 | 0 |
| `saveHome` | 関数 | 4318 | 0 |
| `goHome` | 関数 | 4319 | 0 |
| `currentFavChip` | 関数 | 4323 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4329 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4334 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4380 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4415 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4450 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4463 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4481 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4493 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4505 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4510 | 2：`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4511 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4513 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4525 | 1：（トップレベル） |

## HUD

行 4596〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4599 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4605 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4611 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4614 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4619 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4624 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4635 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4655 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4660 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4676 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4684 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4702 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4703 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4704 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4714 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4719 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4735 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4736 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4737 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4745 | 1：`peakAt` |
| `peakAt` | 関数 | 4746 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4760 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4788 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4832 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4848 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4927 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4942 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4943 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 4964〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 4969 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 4970 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 4972 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 4978 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 4985 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5029 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5043〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5049 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5050 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5051 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5052 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5053 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5055 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5064 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5065 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5069 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5074 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5083 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5084 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5090 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5091 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5099 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5100 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5101 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5102 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5103 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5105 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5106 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5107 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5110 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5111 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5112 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5120 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5123 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5126 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5128 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5303 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5304 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5305 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5317 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5318 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5319 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5320 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5321 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5324 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5342 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5354 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5366 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5375 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5394 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5409 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5518 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5529 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5654 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5713 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5731 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5735 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5736 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5738 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5741 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5745 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5748 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5761 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5775 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5790 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5833 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5847 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5861 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5864 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5865 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5866 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5867 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5869 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5878 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5919 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5928 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5935 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6100 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6145 | 1：`feelColor` |
| `feelColor` | 関数 | 6155 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6174 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6215 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6223 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6230 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6241 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6258 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6280 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6286 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6295 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6323 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6406 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6454 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6471 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6479 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6502 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6508 | 1：（HTML） |

## SKY COLOR HELPER

行 6524〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6527 | 0 |

## WEATHER EMOJI

行 6548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6557 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6564 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6583 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6584 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6585 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6594 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6616 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6629 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6642 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6656 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6704 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6718 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6723〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6726 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6729 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6782 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6799 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6807 | 1：`updateParticles` |

## 時刻選択

行 6814〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6829 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6830 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6837 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6845 | 0 |
| `positionScrubLine` 📝 | 関数 | 6851 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6872 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6888 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6910 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6930 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6935 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6941 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 6973 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 6981 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 6991 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7004 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7102 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7134 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7143 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7177〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7182 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7183 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7186 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7199 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7203 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7206 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7297 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7298 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7300 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7304 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7311 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7312 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7319 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7321 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7322 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7324 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7325 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7326 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7327 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7328 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7329 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7330 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7331 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7333 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7334 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7335 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7336 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7337 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7340 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7343 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7344 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7345 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7351 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7359 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7362 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7363 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7368 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7369 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7379 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7393 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7398 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7415 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7416 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7421 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7423 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7483 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7484 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7488 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7489 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7492 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7500 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7515 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7527 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7534 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7614 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7628〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7633 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7638 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7641 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7658 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7662 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7666 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7676 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7691 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7712 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7713 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7714 | 0 |
| `DEM_SRC` 📝 | 定数 | 7717 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7723 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7724 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7727 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7735 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7744 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7768 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7773 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7778 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7780 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7792 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7834 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7837 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7861 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7865 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7888 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7925 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7929 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7949 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7960 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 7964 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 7980 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 7985 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 7998 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8018 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8040 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8054 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8058 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8059 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8060 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8063 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8064 | 1：`csCompute` |
| `csPushTime` | 関数 | 8065 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8066 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8069 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8078 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8087 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8089 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8101 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8122 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8136 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8150 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8159 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8165 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8179 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8210 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8211 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8213 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8214 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8215 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8216 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8218 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8219 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8220 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8227 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8233 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8239 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8249 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8263 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8276 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8277 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8278 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8279 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8288 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8302 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8324 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8334 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8338 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8343 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8361 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8362 | 1：`wdPlan` |
| `wd` | 状態 | 8364 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8366 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8376 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8392 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8397 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8399 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8404 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8410 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8432 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8442 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8450 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8460 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8485 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8487 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8491 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8493 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8502 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8524 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8547 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8572 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8583 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8636 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8638 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8653 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8661 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8665 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8668 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8685 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8687 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8692 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8703 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8732 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8734 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8779 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8794 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8827 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8831 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8836 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8861 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8862 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8865 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8866 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8868 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8879 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8904 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8905 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8906 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8907 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8910 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8921 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8928 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8939 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8954 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8959 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 8982 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 8985 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 8999 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9062 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9079〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9096 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9097 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9102 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9106 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9111 | 0 |
| `radarNowWet` | 関数 | 9150 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9158 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9171 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9180 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9212 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9222 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9229 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9258 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9259 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9260 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9261 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9304 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9305 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9316 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9317 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9318 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9319 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9333 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9349〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9364 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9365 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9366 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9367 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9370 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9374 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9375 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9376 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9378 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9384 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9425 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9470〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9485 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9493 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9497 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9499 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9500 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9502 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9503 | 1：`windBand` |
| `windBand` | 関数 | 9504 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9506 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9508 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9509 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9510 | 1：（トップレベル） |
| `windDirName` | 関数 | 9512 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9518 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9528 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9533 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9608 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9627 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9628 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9635 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9642 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9677 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9682 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9690 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9709 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9729 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9746 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9798 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9812 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9813 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9814 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9816 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9817 | 1：`ensureWindField` |
| `windError` | 関数 | 9818 | 1：`ensureWindField` |
| `windClear` | 関数 | 9819 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9823 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9893 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9912 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9927 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9955 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10059 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10063〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10078 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10091 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10095 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10099 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10108 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10122 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10137 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10139 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10155 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10171 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10181〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10195 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10209 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10218 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10225 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10226 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10227 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10229 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10244 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10259 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10274 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10289 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10291 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10307 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10322 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10334〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10347 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10366 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10368 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10379 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10392 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10394 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10409 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10421 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10434 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10440 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10442 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10454 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10458 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10515〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10537 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10556 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10574 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10578 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10589 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10614 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10627 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10633 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10654 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10669 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10672 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10673 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10674 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10679 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10680 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10681 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10682 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10688 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10693 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10697 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10702 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10707 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10713 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10720 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10727 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10736 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10742 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10766 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10776 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10781 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10797 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10850 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10857 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10858 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10862 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10904 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10912 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10914 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10956 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 10965 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11038〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11056 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11066 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11079 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11085 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11086 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11088 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11096 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11103 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11111 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11126 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11137 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11212 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11237 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11243〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11267 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11273 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11282 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11298 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11299 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11302 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11325 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11353 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11359 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11404 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11430 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11437 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11536 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11551 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11552 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11751 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11768 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11780 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11788 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11795 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11800 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11801 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11802 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11803 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11804 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11819 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11832 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11861 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11894 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11922 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11940 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11953 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 11983 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 11993 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12016 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12017 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12049 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12096 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12100 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12118 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12125 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12126 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12151 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12201 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12211 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12212 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12230 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12232 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12245 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12267 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12271 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12280 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12287 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12292 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12293 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12294 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12299 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12314 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12329 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12343 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12347 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12360 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12380 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12390 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12399 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12413 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12440 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12536 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12554 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12594 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12606 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12618 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12620 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12625 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12635 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12663 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12692 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12723 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12732 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12742 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12747 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12755 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12756 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12762 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12769 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12776 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12778 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12803 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12818 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12819 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12820 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12821 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12825 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12834 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12846 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12862 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12938 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12939 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12940 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12941 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12942 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12943 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12945 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12950 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 12965 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 12971 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 12977 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 12986 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 12994 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13045 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13085 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13093 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13111 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13116 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13122 | 1：（HTML） |
| `stepMapTime` | 関数 | 13123 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13124 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13136 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13137 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13138 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13145 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13149 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13154 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13157 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13160 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13166 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13167 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13172 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13235 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13236 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13239 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13252 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13286 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13296 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13308 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13315 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13321 | 1：`blendChips` |
| `blendChips` | 関数 | 13330 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13337 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13338 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13345 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13366 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13371 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13399 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13407 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13415 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13500 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13519 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13537 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13538 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13545 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13564 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13572 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13579 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13593 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13601 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13622 | 1：（HTML） |
| `sectionLayers` | 関数 | 13626 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13627 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13629 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13638 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13647 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13655 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13677 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13689 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13690 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13691 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13692 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13693 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13696 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13699 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13704 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13718 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13741 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13752 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13775 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13781 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13791 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13798 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13813 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13816 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13828 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13860 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13871 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13878 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13885 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13894 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13926 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 13996〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 13999 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14000 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14003 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14017 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14025 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14031 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14058 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14067 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14071 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14098 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14102 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14123 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14129 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14168 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14172 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14179 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14205 | 5：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14215 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14219 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14244 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14245 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14246 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14250 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14254 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14264 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14271 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14293 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14300 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14307 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14330 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14333 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14350 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14366 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14376 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14381 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14387 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14392 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14400 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14402 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14403 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14405 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14412 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14451 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14489 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14494 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14501 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14519 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14526 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14534 | 1：（HTML） |
| `AREA_LS` | 定数 | 14549 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14550 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14551 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14552 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14554 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14561 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14566 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14576 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14591 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14601 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14606 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14611 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14616 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14617 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14618 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14696 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14709 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14751 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14766 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14773 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14781〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14807 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14808 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14814 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14819 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14825 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14832 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14854 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 14872 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 14874 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 14880 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 14886 | 2：`cycleLocate`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 14904 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 14923 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 14936 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 14953 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 14974 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15007 | 1：`toggleOrientation` |
| `screenAngle` | 関数 | 15039 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15058 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15064 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15081 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15089 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15097 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15108 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15120 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15130 | 3：`releaseFollow`、`stopTracking`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15166 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15167 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15168 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15171 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15177 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15178 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15184 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15226 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15227 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15228 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15234 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15239 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15313 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15314 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15319 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15331 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15335 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15343 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15360 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15361 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15375 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15393 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15445 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15466 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15470 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15474 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15493 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15496 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15509 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15510 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15536 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15553 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15556 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15562 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15623 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15624 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15641 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15764 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15765 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15766 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15773 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15793〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15801 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15802 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15804 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15811 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15815 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15819 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15829 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15838 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 15921〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 15929 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 15939 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 15947 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 15948 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 15958 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 15973 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 15988 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 15995 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 15999 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16005 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16016 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16035 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16063 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16070 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16080 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16085 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16092 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16095 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16103 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16109 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16118 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16133 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16138 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16149 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16155 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16165 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16182 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16218 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16228 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16244 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16245 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16321 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16322 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16336 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16341 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16346 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16350 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16361 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16362 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16374 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16395 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16398 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16412 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16433 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16469〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16479 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16482 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16485 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16486 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16487 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16488 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16489 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16492 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16518 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16519 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16520 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16521 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16526 | 1：`utmResult` |
| `utmResult` | 関数 | 16531 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16538 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16562 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16574 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16608 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16621 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16629 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16671 | 1：（HTML） |

## FAVORITES

行 16683〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16686 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16690 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16703 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16704 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16705 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16706 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16707 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16709 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16714 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16723 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16726 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16727 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16788 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16820 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16824 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16830 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16834 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 16983 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 16994〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17000 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17001 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17002 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17005 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17006 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17009 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 17018 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17023 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17048 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17091 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17100 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17123 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17161 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17162 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17167 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17177 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17261 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17270 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17305 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17315 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17327 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17347 | 1：（HTML） |
| `setWindMode` | 関数 | 17356 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17363 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17371 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17379 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17387 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17396 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17429 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17441 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17454 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17462 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17473 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17532 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17539〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17542 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17545 | 1：（トップレベル） |

## LOADING OVERLAY

行 17550〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17553 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17559 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17604〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17615 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17616 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17617 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17618 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17619 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17621 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17626 | 10：`closeMap3d`、`map3dDemTile`、`map3dLoadLib`、`map3dPaintControls`、`map3dSavePrefs`、`map3dStyle` ほか4 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17628 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17630 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17634 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17635 | 3：`closeMap3d`、`map3dShowDemFail`、`openMap3d` |
| `gsiToTerrarium` 📝 | 関数 | 17638 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17650 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17663 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17674 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17680 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17681 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17683 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17691 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17711 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 17733 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 17735 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 17752 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 17765 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17784 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17793 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17798 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17801 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17820 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17826 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 17843 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 17844 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 17886 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 17892 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 17902 | 1：（HTML） |
| `setMap3dExag` 📝 | 関数 | 17905 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 17913〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 17929 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 17930 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 17940 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 17945 | 1：（HTML） |
| `closeWxMap` | 関数 | 17949 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 17952 | 1：（HTML） |
| `setWxMapArea` | 関数 | 17958 | 1：（HTML） |
| `loadWxMapList` | 関数 | 17966 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 17982 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 17992 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18001 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18016 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18026 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18055〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18058 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18061 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18082 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18092 | 1：（トップレベル） |

