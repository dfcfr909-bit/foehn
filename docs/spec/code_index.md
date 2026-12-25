# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,940行／本体の `<script>` は 3117〜18937 行
- トップレベルの宣言 1210（関数 859・定数と状態 351）／ブロック 41
- `code_map.md` に説明があるもの：705／1210（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3118：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3198：STATE（16）
- 行 3400：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3642：DATA FETCH（31）
- 行 4154：GPS（2）
- 行 4191：RENDER MASTER（43）
- 行 4663：HUD（28）
- 行 5031：ABC JUDGMENT（6）
- 行 5110：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6591：SKY COLOR HELPER（1）
- 行 6615：WEATHER EMOJI（12）
- 行 6790：PARTICLES (雨・雪エフェクト)（5）
- 行 6881：時刻選択（18）
- 行 7244：MAP — レイヤー定義（55）
- 行 7699：MAP — 本体（140）
- 行 9150：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9420：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9541：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10134：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10252：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10405：風の流れ（Particle Engine）（13）
- 行 10586：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11109：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11314：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14179：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（74）
- 行 15081：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16096：検索の履歴（選んだ地点）（8）
- 行 16224：手元の山の検索（#171・第1段階）（33）
- 行 16634：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16772：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16986：FAVORITES（18）
- 行 17297：RANKING（全国山域ランキング）（21）
- 行 17634：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17842：LOCALSTORAGE – 最終地点（2）
- 行 17853：LOADING OVERLAY（2）
- 行 17907：3Dで見る（段1・ADR-0021）（85）
- 行 18714：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18856：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3118〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3129 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3130 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3131 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3132 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3133 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3137 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3157 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3171 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3176 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3198〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3201 | 81：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか75 |
| `PAST_HOURS` 📝 | 定数 | 3219 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3234 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3238 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3254 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3269 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3299 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3301 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3302 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3305 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3315 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3316 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3331 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3372 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3378 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3391 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3400〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3424 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3425 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3426 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3427 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3428 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3432 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3433 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3437 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3440 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3456 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3464 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3470 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3480 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3501 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3504 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3526 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3536 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3561 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3596 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3604 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3617 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3642〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3657 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3663 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3665 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3672 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3684 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3705 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3709 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3717 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3723 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3757 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3762 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3764 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3884 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3889 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3926 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3933 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3942 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3965 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3987 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3991 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4005 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4024 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4041 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4050 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4081 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4095 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4096 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4097 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4098 | 1：`processData` |
| `summitGustRange` | 関数 | 4103 | 1：`processData` |
| `processData` 📝 | 関数 | 4108 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4154〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4157 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4182 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4191〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4198 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4228 | 1：`render` |
| `FAV_STEP` | 定数 | 4235 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4237 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4238 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4251 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4252 | 1：`favCircular` |
| `favCount` | 関数 | 4253 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4254 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4256 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4262 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4272 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4281 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4287 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4294 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4296 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4311 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4315 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4316 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4322 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4334 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4339 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4350 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4355 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4362 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4372 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4384 | 0 |
| `saveHome` | 関数 | 4385 | 0 |
| `goHome` | 関数 | 4386 | 0 |
| `currentFavChip` | 関数 | 4390 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4396 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4401 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4447 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4482 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4517 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4530 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4548 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4560 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4572 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4577 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4578 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4580 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4592 | 1：（トップレベル） |

## HUD

行 4663〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4666 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4672 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4678 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4681 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4686 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4691 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4702 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4722 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4727 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4743 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4751 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4769 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4770 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4771 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4781 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4786 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4802 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4803 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4804 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4812 | 1：`peakAt` |
| `peakAt` | 関数 | 4813 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4827 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4855 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4899 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4915 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4994 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5009 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5010 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5031〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5036 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5037 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5039 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5045 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5052 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5096 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5110〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5116 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5117 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5118 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5119 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5120 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5122 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5131 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5132 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5136 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5141 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5150 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5151 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5157 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5158 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5166 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5167 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5168 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5169 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5170 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5172 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5173 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5174 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5177 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5178 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5179 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5187 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5190 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5193 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5195 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5370 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5371 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5372 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5384 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5385 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5386 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5387 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5388 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5391 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5409 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5421 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5433 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5442 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5461 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5476 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5585 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5596 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5721 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5780 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5798 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5802 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5803 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5805 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5808 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5812 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5815 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5828 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5842 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5857 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5900 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5914 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5928 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5931 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5932 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5933 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5934 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5936 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5945 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5986 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5995 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6002 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6167 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6212 | 1：`feelColor` |
| `feelColor` | 関数 | 6222 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6241 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6282 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6290 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6297 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6308 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6325 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6347 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6353 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6362 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6390 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6473 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6521 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6538 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6546 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6569 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6575 | 1：（HTML） |

## SKY COLOR HELPER

行 6591〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6594 | 0 |

## WEATHER EMOJI

行 6615〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6624 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6631 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6650 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6651 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6652 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6661 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6683 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6696 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6709 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6723 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6771 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6785 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6790〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6793 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6796 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6849 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6866 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6874 | 1：`updateParticles` |

## 時刻選択

行 6881〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6896 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6897 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6904 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6912 | 0 |
| `positionScrubLine` 📝 | 関数 | 6918 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6939 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6955 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6977 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6997 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7002 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7008 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7040 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7048 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7058 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7071 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7169 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7201 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7210 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7244〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7249 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7250 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7253 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7266 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7270 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7273 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7368 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7369 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7371 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7375 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7382 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7383 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7390 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7392 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7393 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7395 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7396 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7397 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7398 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7399 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7400 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7401 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7402 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7404 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7405 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7406 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7407 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7408 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7411 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7414 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7415 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7416 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7422 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7430 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7433 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7434 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7439 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7440 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7450 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7464 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7469 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7486 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7487 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7492 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7494 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7554 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7555 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7559 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7560 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7563 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7571 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7586 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7598 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7605 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7685 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7699〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7704 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7709 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7712 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7729 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7733 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7737 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7747 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7762 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7783 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7784 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7785 | 0 |
| `DEM_SRC` 📝 | 定数 | 7788 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7794 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7795 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7798 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7806 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7815 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7839 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7844 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7849 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7851 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7863 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7905 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7908 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7932 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7936 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7959 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7996 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8000 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8020 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8031 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8035 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8051 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8056 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8069 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8089 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8111 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8125 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8129 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8130 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8131 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8134 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8135 | 1：`csCompute` |
| `csPushTime` | 関数 | 8136 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8137 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8140 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8149 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8158 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8160 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8172 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8193 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8207 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8221 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8230 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8236 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8250 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8281 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8282 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8284 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8285 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8286 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8287 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8289 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8290 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8291 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8298 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8304 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8310 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8320 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8334 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8347 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8348 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8349 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8350 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8359 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8373 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8395 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8405 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8409 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8414 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8432 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8433 | 1：`wdPlan` |
| `wd` | 状態 | 8435 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8437 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8447 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8463 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8468 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8470 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8475 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8481 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8503 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8513 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8521 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8531 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8556 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8558 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8562 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8564 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8573 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8595 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8618 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8643 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8654 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8707 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8709 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8724 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8732 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8736 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8739 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8756 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8758 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8763 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8774 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8803 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8805 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8850 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8865 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8898 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8902 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8907 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8932 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8933 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8936 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8937 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8939 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8950 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8975 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8976 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8977 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8978 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8981 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8992 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8999 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9010 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9025 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9030 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9053 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9056 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9070 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9133 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9150〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9167 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9168 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9173 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9177 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9182 | 0 |
| `radarNowWet` | 関数 | 9221 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9229 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9242 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9251 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9283 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9293 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9300 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9329 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9330 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9331 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9332 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9375 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9376 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9387 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9388 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9389 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9390 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9404 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9420〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9435 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9436 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9437 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9438 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9441 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9445 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9446 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9447 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9449 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9455 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9496 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9541〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9556 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9564 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9568 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9570 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9571 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9573 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9574 | 1：`windBand` |
| `windBand` | 関数 | 9575 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9577 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9579 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9580 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9581 | 1：（トップレベル） |
| `windDirName` | 関数 | 9583 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9589 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9599 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9604 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9679 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9698 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9699 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9706 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9713 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9748 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9753 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9761 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9780 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9800 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9817 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9869 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9883 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9884 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9885 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9887 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9888 | 1：`ensureWindField` |
| `windError` | 関数 | 9889 | 1：`ensureWindField` |
| `windClear` | 関数 | 9890 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9894 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9964 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9983 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9998 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10026 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10130 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10134〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10149 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10162 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10166 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10170 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10179 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10193 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10208 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10210 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10226 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10242 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10252〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10266 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10280 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10289 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10296 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10297 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10298 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10300 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10315 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10330 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10345 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10360 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10362 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10378 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10393 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10405〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10418 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10437 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10439 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10450 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10463 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10465 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10480 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10492 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10505 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10511 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10513 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10525 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10529 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10586〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10608 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10627 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10645 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10649 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10660 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10685 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10698 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10704 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10725 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10740 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10743 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10744 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10745 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10750 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10751 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10752 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10753 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10759 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10764 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10768 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10773 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10778 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10784 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10791 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10798 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10807 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10813 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10837 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10847 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10852 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10868 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10921 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10928 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10929 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10933 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10975 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10983 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10985 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11027 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11036 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11109〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11127 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11137 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11150 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11156 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11157 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11159 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11167 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11174 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11182 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11197 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11208 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11283 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11308 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11314〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11338 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11344 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11353 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11369 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11370 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11373 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11396 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11424 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11430 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11475 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11501 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11508 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11607 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11622 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11623 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11822 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11839 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11851 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11859 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11866 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11871 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11872 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11873 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11874 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11875 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11890 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11903 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11932 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11965 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11993 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12011 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12024 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12054 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12064 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12087 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12088 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12120 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12167 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12171 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12189 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12196 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12197 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12222 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12272 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12282 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12283 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12301 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12303 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12316 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12338 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12342 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12351 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12358 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12363 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12364 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12365 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12370 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12385 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12400 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12414 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12418 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12431 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12451 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12461 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12470 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12484 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12511 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12607 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12625 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12665 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12677 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12689 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12691 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12696 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12706 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12734 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12763 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12794 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12803 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12813 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12818 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12826 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12827 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12833 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12840 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12847 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12849 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12874 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12889 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12890 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12891 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12892 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12896 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12905 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12917 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12933 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13009 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13010 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13011 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13012 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13013 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13014 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13016 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13021 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13037 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13046 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13052 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13061 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13069 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13128 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13129 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13130 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13131 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13136 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13153 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13164 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13169 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13178 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13219 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13260 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13268 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13286 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13291 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13297 | 1：（HTML） |
| `stepMapTime` | 関数 | 13298 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13299 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13311 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13312 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13313 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13320 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13324 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13329 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13332 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13335 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13341 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13342 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13347 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13410 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13411 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13414 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13427 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13461 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13471 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13483 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13490 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13496 | 1：`blendChips` |
| `blendChips` | 関数 | 13505 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13512 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13513 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13520 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13541 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13546 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13574 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13582 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13590 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13677 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13697 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13715 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13721 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13728 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13747 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13755 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13762 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13776 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13784 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13805 | 1：（HTML） |
| `sectionLayers` | 関数 | 13809 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13810 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13812 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13821 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13830 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13838 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13860 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13872 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13873 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13874 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13875 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13876 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13879 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13882 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13887 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13901 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13924 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13935 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13958 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13964 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13974 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13981 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13996 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13999 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14011 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14043 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14054 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14061 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14068 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14077 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14109 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14179〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14182 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14183 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14186 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14200 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14208 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14214 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14241 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14250 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14254 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14281 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14285 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14306 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14312 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14351 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14355 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14362 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14388 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14398 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14402 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14427 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14428 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14429 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14433 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14437 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14447 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14454 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14476 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14483 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14490 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14513 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14516 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14517 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14546 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14562 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14572 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14577 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14583 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14588 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14596 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14598 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14599 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14601 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14608 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14647 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14691 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14696 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14703 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14721 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14728 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14743 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14746 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14770 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14775 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14834 | 1：（HTML） |
| `AREA_LS` | 定数 | 14849 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14850 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14851 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14852 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14854 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14861 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14866 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14876 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14891 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14901 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14906 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14911 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14916 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14917 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14918 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14996 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15009 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15051 | 5：`drawAreas`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15066 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15073 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15081〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15107 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15108 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15114 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15119 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15125 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15132 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15154 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15172 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15174 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15180 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15186 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15204 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15223 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15236 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15254 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15276 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15309 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15341 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15360 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15366 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15383 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15391 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15400 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15411 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15423 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15433 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15469 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15470 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15471 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15474 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15480 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15481 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15487 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15529 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15530 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15531 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15537 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15542 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15616 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15617 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15622 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15634 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15638 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15646 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15663 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15664 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15678 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15696 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15748 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15769 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15773 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15777 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15796 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15799 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15812 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15813 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15839 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15856 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15859 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15865 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15926 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15927 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15944 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16067 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16068 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16069 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16076 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16096〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16104 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16105 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16107 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16114 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16118 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16122 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16132 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16141 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16224〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16232 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16242 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16250 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16251 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16261 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16276 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16291 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16298 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16302 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16308 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16319 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16338 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16366 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16373 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16383 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16388 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16395 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16398 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16406 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16412 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16421 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16436 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16441 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16452 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16458 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16468 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16485 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16521 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16531 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16547 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16548 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16624 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16625 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16634〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16639 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16644 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16649 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16653 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16664 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16665 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16677 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16698 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16701 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16715 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16736 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16772〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16782 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16785 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16788 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16789 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16790 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16791 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16792 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16795 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16821 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16822 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16823 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16824 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16829 | 1：`utmResult` |
| `utmResult` | 関数 | 16834 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16841 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16865 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16877 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16911 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16924 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16932 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16974 | 1：（HTML） |

## FAVORITES

行 16986〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16989 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16993 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17006 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17007 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17008 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17009 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17010 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17012 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17017 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17026 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17029 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17030 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17091 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17123 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17127 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17133 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17137 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17286 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17297〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17303 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17304 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17305 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17308 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17309 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17312 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17321 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17326 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17351 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17394 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17403 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17426 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17464 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17465 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17470 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17480 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17564 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17573 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17608 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17618 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17630 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17634〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17650 | 1：（HTML） |
| `setWindMode` | 関数 | 17659 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17666 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17674 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17682 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17690 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17699 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17732 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17744 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17757 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17765 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17776 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17835 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17842〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17845 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17848 | 1：（トップレベル） |

## LOADING OVERLAY

行 17853〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17856 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17862 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17907〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17918 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17919 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17920 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17921 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17922 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17924 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 17930 | 30：`closeMap3d`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe` ほか24 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17934 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17936 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17940 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 17941 | 7：`closeMap3d`、`map3dOnOsmFail`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d`、`setMap3dBase` ほか1 |
| `gsiToTerrarium` 📝 | 関数 | 17944 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17956 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17969 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 17980 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17986 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 17987 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17989 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17997 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 18017 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18039 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18041 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18058 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18071 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18090 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 18105 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 18109 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 18110 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 18118 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 18131 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 18151 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 18153 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 18161 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 18181 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 18182 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 18192 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 18193 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 18194 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 18197 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 18240 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 18252 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 18256 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 18257 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 18259 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 18260 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 18261 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 18262 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 18263 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 18312 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 18324 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 18329 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 18332 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 18352 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 18365 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 18366 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 18387 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 18388 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18442 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18455 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 18468 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 18482 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 18494 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 18495 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 18501 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 18509 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 18530 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 18545 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 18546 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18547 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 18557 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 18560 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 18564 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 18574 | 1：（HTML） |
| `map3dSetFollow` 📝 | 関数 | 18579 | 3：`map3dOnStopTracking`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18592 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18608 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dTurnMe` 📝 | 関数 | 18627 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 18635 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 18638 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 18642 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 18662 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18692 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18697 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18698 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18706 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18714〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18730 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18731 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18741 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18746 | 1：（HTML） |
| `closeWxMap` | 関数 | 18750 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18753 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18759 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18767 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18783 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18793 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18802 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18817 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18827 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18856〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18859 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18862 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18883 | 19：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`layerEditRows`、`loadOutlook` ほか13 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18893 | 1：（トップレベル） |

