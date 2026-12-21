# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,383行／本体の `<script>` は 3091〜18380 行
- トップレベルの宣言 1166（関数 833・定数と状態 333）／ブロック 41
- `code_map.md` に説明があるもの：668／1166（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3092：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3167：STATE（16）
- 行 3369：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3611：DATA FETCH（31）
- 行 4123：GPS（2）
- 行 4160：RENDER MASTER（43）
- 行 4632：HUD（28）
- 行 5000：ABC JUDGMENT（6）
- 行 5079：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6560：SKY COLOR HELPER（1）
- 行 6584：WEATHER EMOJI（12）
- 行 6759：PARTICLES (雨・雪エフェクト)（5）
- 行 6850：時刻選択（18）
- 行 7213：MAP — レイヤー定義（55）
- 行 7668：MAP — 本体（140）
- 行 9119：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9389：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9510：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10103：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10221：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10374：風の流れ（Particle Engine）（13）
- 行 10555：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11078：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11283：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（198）
- 行 14146：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（69）
- 行 14931：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15946：検索の履歴（選んだ地点）（8）
- 行 16074：手元の山の検索（#171・第1段階）（33）
- 行 16484：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16622：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16836：FAVORITES（18）
- 行 17147：RANKING（全国山域ランキング）（21）
- 行 17484：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17692：LOCALSTORAGE – 最終地点（2）
- 行 17703：LOADING OVERLAY（2）
- 行 17757：3Dで見る（段1・ADR-0021）（45）
- 行 18157：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18299：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3092〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3103 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3104 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3105 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3106 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3107 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3111 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3131 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3140 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3145 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3167〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3170 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3188 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3203 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3207 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3223 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3238 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3268 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3270 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3271 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3274 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3284 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3285 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3300 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3341 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3347 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3360 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3369〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3393 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3394 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3395 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3396 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3397 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3401 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3402 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3406 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3409 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3425 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3433 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3439 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3449 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3470 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3473 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3495 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3505 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3530 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3565 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3573 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3586 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3611〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3626 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3632 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3634 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3641 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3653 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3674 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3678 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3686 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3692 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3726 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3731 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3733 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3853 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3858 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3895 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3902 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3911 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3934 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3956 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3960 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3974 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3993 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4010 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4019 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4050 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4064 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4065 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4066 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4067 | 1：`processData` |
| `summitGustRange` | 関数 | 4072 | 1：`processData` |
| `processData` 📝 | 関数 | 4077 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4123〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4126 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4151 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4160〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4167 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4197 | 1：`render` |
| `FAV_STEP` | 定数 | 4204 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4206 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4207 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4220 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4221 | 1：`favCircular` |
| `favCount` | 関数 | 4222 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4223 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4225 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4231 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4241 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4250 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4256 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4263 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4265 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4280 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4284 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4285 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4291 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4303 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4308 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4319 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4324 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4331 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4341 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4353 | 0 |
| `saveHome` | 関数 | 4354 | 0 |
| `goHome` | 関数 | 4355 | 0 |
| `currentFavChip` | 関数 | 4359 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4365 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4370 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4416 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4451 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4486 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4499 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4517 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4529 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4541 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4546 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4547 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4549 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4561 | 1：（トップレベル） |

## HUD

行 4632〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4635 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4641 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4647 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4650 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4655 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4660 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4671 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4691 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4696 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4712 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4720 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4738 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4739 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4740 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4750 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4755 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4771 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4772 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4773 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4781 | 1：`peakAt` |
| `peakAt` | 関数 | 4782 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4796 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4824 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4868 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4884 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4963 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4978 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4979 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5000〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5005 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5006 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5008 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5014 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5021 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5065 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5079〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5085 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5086 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5087 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5088 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5089 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5091 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5100 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5101 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5105 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5110 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5119 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5120 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5126 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5127 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5135 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5136 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5137 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5138 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5139 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5141 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5142 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5143 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5146 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5147 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5148 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5156 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5159 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5162 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5164 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5339 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5340 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5341 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5353 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5354 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5355 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5356 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5357 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5360 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5378 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5390 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5402 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5411 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5430 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5445 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5554 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5565 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5690 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5749 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5767 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5771 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5772 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5774 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5777 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5781 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5784 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5797 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5811 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5826 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5869 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5883 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5897 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5900 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5901 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5902 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5903 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5905 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5914 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5955 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5964 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5971 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6136 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6181 | 1：`feelColor` |
| `feelColor` | 関数 | 6191 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6210 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6251 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6259 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6266 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6277 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6294 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6316 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6322 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6331 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6359 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6442 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6490 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6507 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6515 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6538 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6544 | 1：（HTML） |

## SKY COLOR HELPER

行 6560〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6563 | 0 |

## WEATHER EMOJI

行 6584〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6593 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6600 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6619 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6620 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6621 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6630 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6652 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6665 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6678 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6692 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6740 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6754 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6759〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6762 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6765 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6818 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6835 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6843 | 1：`updateParticles` |

## 時刻選択

行 6850〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6865 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6866 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6873 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6881 | 0 |
| `positionScrubLine` 📝 | 関数 | 6887 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6908 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6924 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6946 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6966 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6971 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6977 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7009 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7017 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7027 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7040 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7138 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7170 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7179 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7213〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7218 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7219 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7222 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7235 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7239 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7242 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7337 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7338 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7340 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7344 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7351 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7352 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7359 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7361 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7362 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7364 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7365 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7366 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7367 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7368 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7369 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7370 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7371 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7373 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7374 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7375 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7376 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7377 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7380 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7383 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7384 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7385 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7391 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7399 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7402 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7403 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7408 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7409 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7419 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7433 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7438 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7455 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7456 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7461 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7463 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7523 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7524 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7528 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7529 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7532 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7540 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7555 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7567 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7574 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7654 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7668〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7673 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7678 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7681 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7698 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7702 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7706 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7716 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7731 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7752 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7753 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7754 | 0 |
| `DEM_SRC` 📝 | 定数 | 7757 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7763 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7764 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7767 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7775 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7784 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7808 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7813 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7818 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7820 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7832 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7874 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7877 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7901 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7905 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7928 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7965 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7969 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7989 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8000 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8004 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8020 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8025 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8038 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8058 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8080 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8094 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8098 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8099 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8100 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8103 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8104 | 1：`csCompute` |
| `csPushTime` | 関数 | 8105 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8106 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8109 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8118 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8127 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8129 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8141 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8162 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8176 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8190 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8199 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8205 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8219 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8250 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8251 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8253 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8254 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8255 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8256 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8258 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8259 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8260 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8267 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8273 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8279 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8289 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8303 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8316 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8317 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8318 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8319 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8328 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8342 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8364 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8374 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8378 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8383 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8401 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8402 | 1：`wdPlan` |
| `wd` | 状態 | 8404 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8406 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8416 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8432 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8437 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8439 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8444 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8450 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8472 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8482 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8490 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8500 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8525 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8527 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8531 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8533 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8542 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8564 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8587 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8612 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8623 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8676 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8678 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8693 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8701 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8705 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8708 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8725 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8727 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8732 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8743 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8772 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8774 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8819 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8834 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8867 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8871 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8876 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8901 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8902 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8905 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8906 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8908 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8919 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8944 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8945 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8946 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8947 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8950 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8961 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8968 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8979 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8994 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8999 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9022 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9025 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9039 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9102 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9119〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9136 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9137 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9142 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9146 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9151 | 0 |
| `radarNowWet` | 関数 | 9190 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9198 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9211 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9220 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9252 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9262 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9269 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9298 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9299 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9300 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9301 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9344 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9345 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9356 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9357 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9358 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9359 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9373 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9389〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9404 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9405 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9406 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9407 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9410 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9414 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9415 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9416 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9418 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9424 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9465 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9510〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9525 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9533 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9537 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9539 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9540 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9542 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9543 | 1：`windBand` |
| `windBand` | 関数 | 9544 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9546 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9548 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9549 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9550 | 1：（トップレベル） |
| `windDirName` | 関数 | 9552 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9558 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9568 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9573 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9648 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9667 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9668 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9675 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9682 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9717 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9722 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9730 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9749 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9769 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9786 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9838 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9852 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9853 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9854 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9856 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9857 | 1：`ensureWindField` |
| `windError` | 関数 | 9858 | 1：`ensureWindField` |
| `windClear` | 関数 | 9859 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9863 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9933 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9952 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9967 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9995 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10099 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10103〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10118 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10131 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10135 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10139 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10148 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10162 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10177 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10179 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10195 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10211 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10221〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10235 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10249 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10258 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10265 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10266 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10267 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10269 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10284 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10299 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10314 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10329 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10331 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10347 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10362 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10374〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10387 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10406 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10408 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10419 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10432 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10434 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10449 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10461 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10474 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10480 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10482 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10494 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10498 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10555〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10577 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10596 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10614 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10618 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10629 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10654 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10667 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10673 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10694 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10709 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10712 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10713 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10714 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10719 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10720 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10721 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10722 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10728 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10733 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10737 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10742 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10747 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10753 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10760 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10767 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10776 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10782 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10806 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10816 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10821 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10837 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10890 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10897 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10898 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10902 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10944 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10952 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10954 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10996 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11005 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11078〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11096 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11106 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11119 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11125 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11126 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11128 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11136 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11143 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11151 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11166 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11177 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11252 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11277 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11283〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11307 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11313 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11322 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11338 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11339 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11342 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11365 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11393 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11399 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11444 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11470 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11477 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11576 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11591 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11592 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11791 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11808 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11820 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11828 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11835 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11840 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11841 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11842 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11843 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11844 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11859 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11872 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11901 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11934 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11962 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11980 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11993 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12023 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12033 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12056 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12057 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12089 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12136 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12140 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12158 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12165 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12166 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12191 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12241 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12251 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12252 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12270 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12272 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12285 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12307 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12311 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12320 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12327 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12332 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12333 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12334 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12339 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12354 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12369 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12383 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12387 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12400 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12420 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12430 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12439 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12453 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12480 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12576 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12594 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12634 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12646 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12658 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12660 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12665 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12675 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12703 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12732 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12763 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12772 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12782 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12787 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12795 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12796 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12802 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12809 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12816 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12818 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12843 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12858 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12859 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12860 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12861 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12865 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12874 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12886 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12902 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12978 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12979 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12980 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12981 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12982 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12983 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12985 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12990 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 13005 | 0 |
| `osmAttribution` | 関数 | 13011 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13020 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13026 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13035 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13043 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13102 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13103 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13104 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13105 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` | 関数 | 13110 | 1：`drawOsmPeaks` |
| `osmPeakAreaOf` | 関数 | 13127 | 1：`pickOsmPeak` |
| `osmPeakCard` | 関数 | 13138 | 1：`pickOsmPeak` |
| `pickOsmPeak` | 関数 | 13143 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` | 関数 | 13152 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13193 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13234 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13242 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13260 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13265 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13271 | 1：（HTML） |
| `stepMapTime` | 関数 | 13272 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13273 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13285 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13286 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13287 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13294 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13298 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13303 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13306 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13309 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13315 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13316 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13321 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13384 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13385 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13388 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13401 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13435 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13445 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13457 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13464 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13470 | 1：`blendChips` |
| `blendChips` | 関数 | 13479 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13486 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13487 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13494 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13515 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13520 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13548 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13556 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13564 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13649 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13669 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13687 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13688 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13695 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13714 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13722 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13729 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13743 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13751 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13772 | 1：（HTML） |
| `sectionLayers` | 関数 | 13776 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13777 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13779 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13788 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13797 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13805 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13827 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13839 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13840 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13841 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13842 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13843 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13846 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13849 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13854 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13868 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13891 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13902 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13925 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13931 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13941 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13948 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13963 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13966 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13978 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14010 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14021 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14028 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14035 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14044 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14076 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14146〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14149 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14150 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14153 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14167 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14175 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14181 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14208 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14217 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14221 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14248 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14252 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14273 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14279 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14318 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14322 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14329 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14355 | 5：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14365 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14369 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14394 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14395 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14396 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14400 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14404 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14414 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14421 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14443 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14450 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14457 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14480 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14483 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14500 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14516 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14526 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14531 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14537 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14542 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14550 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14552 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14553 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14555 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14562 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14601 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14639 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14644 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14651 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14669 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14676 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14684 | 1：（HTML） |
| `AREA_LS` | 定数 | 14699 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14700 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14701 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14702 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14704 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14711 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14716 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14726 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14741 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14751 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14756 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14761 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14766 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14767 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14768 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14846 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14859 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14901 | 5：`drawAreas`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14916 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14923 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14931〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14957 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14958 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14964 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14969 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14975 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14982 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15004 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15022 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15024 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15030 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15036 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15054 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15073 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15086 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15104 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15126 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15159 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15191 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15210 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15216 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15233 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15241 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15250 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15261 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15273 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15283 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15319 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15320 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15321 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15324 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15330 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15331 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15337 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15379 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15380 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15381 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15387 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15392 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15466 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15467 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15472 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15484 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15488 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15496 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15513 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15514 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15528 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15546 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15598 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15619 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15623 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15627 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15646 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15649 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15662 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15663 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15689 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15706 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15709 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15715 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15776 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15777 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15794 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15917 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15918 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15919 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15926 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15946〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15954 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15955 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15957 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15964 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15968 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15972 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15982 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15991 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16074〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16082 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16092 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16100 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16101 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16111 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16126 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16141 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16148 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16152 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16158 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16169 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16188 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16216 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16223 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16233 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16238 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16245 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16248 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16256 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16262 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16271 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16286 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16291 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16302 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16308 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16318 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16335 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16371 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16381 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16397 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16398 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16474 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16475 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16484〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16489 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16494 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16499 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16503 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16514 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16515 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16527 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16548 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16551 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16565 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16586 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16622〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16632 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16635 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16638 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16639 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16640 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16641 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16642 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16645 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16671 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16672 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16673 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16674 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16679 | 1：`utmResult` |
| `utmResult` | 関数 | 16684 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16691 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16715 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16727 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16761 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16774 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16782 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16824 | 1：（HTML） |

## FAVORITES

行 16836〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16839 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16843 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16856 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16857 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16858 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16859 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16860 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16862 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16867 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16876 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16879 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16880 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16941 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16973 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16977 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16983 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16987 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17136 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17147〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17153 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17154 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17155 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17158 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17159 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17162 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17171 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17176 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17201 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17244 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17253 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17276 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17314 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17315 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17320 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17330 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17414 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17423 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17458 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17468 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17480 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17484〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17500 | 1：（HTML） |
| `setWindMode` | 関数 | 17509 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17516 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17524 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17532 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17540 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17549 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17582 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17594 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17607 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17615 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17626 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17685 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17692〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17695 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17698 | 1：（トップレベル） |

## LOADING OVERLAY

行 17703〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17706 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17712 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17757〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17768 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17769 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17770 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17771 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17772 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17774 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17779 | 18：`closeMap3d`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo`、`map3dOnHeading` ほか12 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17782 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17784 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17788 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17789 | 4：`closeMap3d`、`map3dShowDemFail`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17792 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17804 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17817 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17828 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17834 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17835 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17837 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17845 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17865 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 17887 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 17889 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 17906 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 17919 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17938 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17947 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17952 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17955 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17974 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17981 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 17998 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 17999 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18045 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18055 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18065 | 1：（HTML） |
| `MAP3D_CAM_MS` | 定数 | 18075 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18076 | 3：`closeMap3d`、`map3dPaintControls`、`map3dSetFollow` |
| `map3dSetFollow` 📝 | 関数 | 18082 | 4：`map3dOnStopTracking`、`openMap3d`、`resetMap3dView`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18090 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18101 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18117 | 3：`map3dOnGeo`、`map3dOnHeading`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18136 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18141 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18142 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18149 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18157〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18173 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18174 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18184 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18189 | 1：（HTML） |
| `closeWxMap` | 関数 | 18193 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18196 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18202 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18210 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18226 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18236 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18245 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18260 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18270 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18299〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18302 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18305 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18326 | 19：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`layerEditRows`、`loadOutlook` ほか13 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18336 | 1：（トップレベル） |

