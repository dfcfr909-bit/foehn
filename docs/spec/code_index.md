# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：17,764行／本体の `<script>` は 2989〜17761 行
- トップレベルの宣言 1111（関数 792・定数と状態 319）／ブロック 40
- `code_map.md` に説明があるもの：640／1111（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 2990：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3065：STATE（16）
- 行 3267：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3509：DATA FETCH（31）
- 行 4021：GPS（2）
- 行 4058：RENDER MASTER（43）
- 行 4530：HUD（28）
- 行 4898：ABC JUDGMENT（6）
- 行 4977：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6458：SKY COLOR HELPER（1）
- 行 6482：WEATHER EMOJI（12）
- 行 6657：PARTICLES (雨・雪エフェクト)（5）
- 行 6748：時刻選択（18）
- 行 7111：MAP — レイヤー定義（55）
- 行 7562：MAP — 本体（140）
- 行 9013：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9283：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9404：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 9997：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10115：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10268：風の流れ（Particle Engine）（13）
- 行 10449：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 10972：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11177：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 13930：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（69）
- 行 14715：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15727：検索の履歴（選んだ地点）（8）
- 行 15855：手元の山の検索（#171・第1段階）（33）
- 行 16265：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16403：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16617：FAVORITES（18）
- 行 16928：RANKING（全国山域ランキング）（21）
- 行 17265：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17473：LOCALSTORAGE – 最終地点（2）
- 行 17484：LOADING OVERLAY（2）
- 行 17538：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 17680：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 2990〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3001 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3002 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3003 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3004 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3005 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3009 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3029 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3038 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3043 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3065〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3068 | 79：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか73 |
| `PAST_HOURS` 📝 | 定数 | 3086 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3101 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3105 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3121 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3136 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3166 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3168 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3169 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3172 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3182 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3183 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3198 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3239 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3245 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3258 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3267〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3291 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3292 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3293 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3294 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3295 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3299 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3300 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3304 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3307 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3323 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3331 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3337 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3347 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3368 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3371 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3393 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3403 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3428 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3463 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3471 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3484 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3509〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3524 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3530 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3532 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3539 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3551 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3572 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3576 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3584 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3590 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3624 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3629 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3631 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3751 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3756 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3793 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3800 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3809 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3832 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3854 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3858 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3872 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3891 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 3908 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 3917 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 3948 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 3962 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 3963 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 3964 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 3965 | 1：`processData` |
| `summitGustRange` | 関数 | 3970 | 1：`processData` |
| `processData` 📝 | 関数 | 3975 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4021〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4024 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4049 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4058〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4065 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4095 | 1：`render` |
| `FAV_STEP` | 定数 | 4102 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4104 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4105 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4118 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4119 | 1：`favCircular` |
| `favCount` | 関数 | 4120 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4121 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4123 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4129 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4139 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4148 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4154 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4161 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4163 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4178 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4182 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4183 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4189 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4201 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4206 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4217 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4222 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4229 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4239 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4251 | 0 |
| `saveHome` | 関数 | 4252 | 0 |
| `goHome` | 関数 | 4253 | 0 |
| `currentFavChip` | 関数 | 4257 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4263 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4268 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4314 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4349 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4384 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4397 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4415 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4427 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4439 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4444 | 2：`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4445 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4447 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4459 | 1：（トップレベル） |

## HUD

行 4530〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4533 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4539 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4545 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4548 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4553 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4558 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4569 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4589 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4594 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4610 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4618 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4636 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4637 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4638 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4648 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4653 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4669 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4670 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4671 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4679 | 1：`peakAt` |
| `peakAt` | 関数 | 4680 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4694 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4722 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4766 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4782 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4861 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4876 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4877 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 4898〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 4903 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 4904 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 4906 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 4912 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 4919 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 4963 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 4977〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 4983 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 4984 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 4985 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 4986 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 4987 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 4989 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 4998 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 4999 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5003 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5008 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5017 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5018 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5024 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5025 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5033 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5034 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5035 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5036 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5037 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5039 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5040 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5041 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5044 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5045 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5046 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5054 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5057 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5060 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5062 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5237 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5238 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5239 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5251 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5252 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5253 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5254 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5255 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5258 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5276 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5288 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5300 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5309 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5328 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5343 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5452 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5463 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5588 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5647 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5665 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5669 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5670 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5672 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5675 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5679 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5682 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5695 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5709 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5724 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5767 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5781 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5795 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5798 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5799 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5800 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5801 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5803 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5812 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5853 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5862 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5869 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6034 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6079 | 1：`feelColor` |
| `feelColor` | 関数 | 6089 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6108 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6149 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6157 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6164 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6175 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6192 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6214 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6220 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6229 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6257 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6340 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6388 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6405 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6413 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6436 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6442 | 1：（HTML） |

## SKY COLOR HELPER

行 6458〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6461 | 0 |

## WEATHER EMOJI

行 6482〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6491 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6498 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6517 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6518 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6519 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6528 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6550 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6563 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6576 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6590 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6638 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6652 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6657〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6660 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6663 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6716 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6733 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6741 | 1：`updateParticles` |

## 時刻選択

行 6748〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6763 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6764 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6771 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6779 | 0 |
| `positionScrubLine` 📝 | 関数 | 6785 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6806 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6822 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6844 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6864 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6869 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6875 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 6907 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 6915 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 6925 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 6938 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7036 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7068 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7077 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7111〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7116 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7117 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7120 | 2：`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7133 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7137 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7140 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7231 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7232 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7234 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7238 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7245 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7246 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7253 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7255 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7256 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7258 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7259 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7260 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7261 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7262 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7263 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7264 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7265 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7267 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7268 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7269 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7270 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7271 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7274 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7277 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7278 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7279 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7285 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7293 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7296 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7297 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7302 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7303 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7313 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7327 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7332 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7349 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7350 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7355 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7357 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7417 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7418 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7422 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7423 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7426 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7434 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7449 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7461 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7468 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7548 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7562〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7567 | 37：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか31 |
| `overlayTileLayers` | 状態 | 7572 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7575 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7592 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7596 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7600 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7610 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7625 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7646 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7647 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7648 | 0 |
| `DEM_SRC` 📝 | 定数 | 7651 | 4：`areaTile`、`csRenderTile`、`demFetchBlob`、`sxRenderTile` |
| `CI_BLOB_MAX` | 定数 | 7657 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7658 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7661 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7669 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `ciGaussBlur` 📝 | 関数 | 7678 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7702 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7707 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7712 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7714 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7726 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7768 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7771 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7795 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7799 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7822 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7859 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7863 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7883 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7894 | 5：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob` |
| `demFetchBlob` 📝 | 関数 | 7898 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 7914 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 7919 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 7932 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 7952 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 7974 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 7988 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 7992 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 7993 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 7994 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 7997 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 7998 | 1：`csCompute` |
| `csPushTime` | 関数 | 7999 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8000 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8003 | 4：`csRender1m`、`csRenderTile`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8012 | 3：`csRender1m`、`csRenderTile`、`sxRenderTile` |
| `csNetError` | 関数 | 8021 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8023 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8035 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8056 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8070 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8084 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8093 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8099 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8113 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8144 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8145 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8147 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8148 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8149 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8150 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8152 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8153 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8154 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8161 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8167 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8173 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8183 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8197 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8210 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8211 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8212 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8213 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8222 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8236 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8258 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8268 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8272 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8277 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8295 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8296 | 1：`wdPlan` |
| `wd` | 状態 | 8298 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8300 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8310 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8326 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8331 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8333 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8338 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8344 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8366 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8376 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8384 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8394 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8419 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8421 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8425 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8427 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8436 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8458 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8481 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8506 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8517 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8570 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8572 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8587 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8595 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8599 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8602 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8619 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8621 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8626 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8637 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8666 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8668 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8713 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8728 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8761 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8765 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8770 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8795 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8796 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8799 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8800 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8802 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8813 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8838 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8839 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8840 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8841 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8844 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8855 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8862 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8873 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8888 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8893 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 8916 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 8919 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 8933 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 8996 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9013〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9030 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9031 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9036 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9040 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9045 | 0 |
| `radarNowWet` | 関数 | 9084 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9092 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9105 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9114 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9146 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9156 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9163 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9192 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9193 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9194 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9195 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9238 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9239 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9250 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9251 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9252 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9253 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9267 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9283〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9298 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9299 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9300 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9301 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9304 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9308 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9309 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9310 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9312 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9318 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9359 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9404〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9419 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9427 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9431 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9433 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9434 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9436 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9437 | 1：`windBand` |
| `windBand` | 関数 | 9438 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9440 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9442 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9443 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9444 | 1：（トップレベル） |
| `windDirName` | 関数 | 9446 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9452 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9462 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9467 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9542 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9561 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9562 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9569 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9576 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9611 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9616 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9624 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9643 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9663 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9680 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9732 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9746 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9747 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9748 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9750 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9751 | 1：`ensureWindField` |
| `windError` | 関数 | 9752 | 1：`ensureWindField` |
| `windClear` | 関数 | 9753 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9757 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9827 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9846 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9861 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9889 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 9993 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 9997〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10012 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10025 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10029 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10033 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10042 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10056 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10071 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10073 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10089 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10105 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10115〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10129 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10143 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10152 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10159 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10160 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10161 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10163 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10178 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10193 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10208 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10223 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10225 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10241 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10256 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10268〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10281 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10300 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10302 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10313 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10326 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10328 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10343 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10355 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10368 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10374 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10376 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10388 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10392 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10449〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10471 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10490 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10508 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10512 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10523 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10548 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10561 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10567 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10588 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10603 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10606 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10607 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10608 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10613 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10614 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10615 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10616 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10622 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10627 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10631 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10636 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10641 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10647 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10654 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10661 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10670 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10676 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10700 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10710 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10715 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10731 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10784 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10791 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10792 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10796 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10838 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10846 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10848 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10890 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 10899 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 10972〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 10990 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11000 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11013 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11019 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11020 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11022 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11030 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11037 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11045 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11060 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11071 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11146 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11171 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11177〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11201 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11207 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11216 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11232 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11233 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11236 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11259 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11287 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11293 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11338 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11364 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11371 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11470 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11485 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11486 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11685 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11702 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11714 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11722 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11729 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11734 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11735 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11736 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11737 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11738 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11753 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11766 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11795 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11828 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11856 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11874 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11887 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 11917 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 11927 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 11950 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 11951 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 11983 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12030 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12034 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12052 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12059 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12060 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12085 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12135 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12145 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12146 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12164 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12166 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12179 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12201 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12205 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12214 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12221 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12226 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12227 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12228 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12233 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12248 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12263 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12277 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12281 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12294 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12314 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12324 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12333 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12347 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12374 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12470 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12488 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12528 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12540 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12552 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12554 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12559 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12569 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12597 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12626 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12657 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12666 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12676 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12681 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12689 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12690 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12696 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12703 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12710 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12712 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12737 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12752 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12753 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12754 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12755 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12759 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12768 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12780 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12796 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12872 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12873 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12874 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12875 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12876 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12877 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12879 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12884 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 12899 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 12905 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 12911 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 12920 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 12928 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 12979 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13019 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13027 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13045 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13050 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13056 | 1：（HTML） |
| `stepMapTime` | 関数 | 13057 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13058 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13070 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13071 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13072 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13079 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13083 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13088 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13091 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13094 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13100 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13101 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13106 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13169 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13170 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13173 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13186 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13220 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13230 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13242 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13249 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13255 | 1：`blendChips` |
| `blendChips` | 関数 | 13264 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13271 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13272 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13279 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13300 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13305 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13333 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13341 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13349 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13434 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13453 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13471 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13472 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13479 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13498 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13506 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13513 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13527 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13535 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13556 | 1：（HTML） |
| `sectionLayers` | 関数 | 13560 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13561 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13563 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13572 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13581 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13589 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13611 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13623 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13624 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13625 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13626 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13627 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13630 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13633 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13638 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13652 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13675 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13686 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13709 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13715 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13725 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13732 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13747 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13750 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13762 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13794 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13805 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13812 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13819 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13828 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13860 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 13930〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 13933 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 13934 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 13937 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 13951 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 13959 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 13965 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 13992 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14001 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14005 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14032 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14036 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14057 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14063 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14102 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14106 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14113 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14139 | 5：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14149 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14153 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14178 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14179 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14180 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14184 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14188 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14198 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14205 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14227 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14234 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14241 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14264 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14267 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14284 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14300 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14310 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14315 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14321 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14326 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14334 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14336 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14337 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14339 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14346 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14385 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14423 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14428 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14435 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14453 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14460 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14468 | 1：（HTML） |
| `AREA_LS` | 定数 | 14483 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14484 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14485 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14486 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14488 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14495 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14500 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14510 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14525 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14535 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14540 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14545 | 3：`csRender1m`、`csRenderTile`、`sxRenderTile` |
| `areaJob` | 状態 | 14550 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14551 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14552 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14630 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14643 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14685 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14700 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14707 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14715〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14741 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14742 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14748 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14753 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14759 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14766 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14788 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 14806 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 14808 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 14814 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 14820 | 2：`cycleLocate`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 14838 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 14857 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 14870 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 14887 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 14908 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 14941 | 1：`toggleOrientation` |
| `screenAngle` | 関数 | 14973 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 14992 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 14998 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15015 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15023 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15031 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15042 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15054 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15064 | 3：`releaseFollow`、`stopTracking`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15100 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15101 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15102 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15105 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15111 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15112 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15118 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15160 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15161 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15162 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15168 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15173 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15247 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15248 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15253 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15265 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15269 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15277 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15294 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15295 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15309 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15327 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15379 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15400 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15404 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15408 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15427 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15430 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15443 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15444 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15470 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15487 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15490 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15496 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15557 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15558 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15575 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15698 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15699 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15700 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15707 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15727〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15735 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15736 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15738 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15745 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15749 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15753 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15763 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15772 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 15855〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 15863 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 15873 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 15881 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 15882 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 15892 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 15907 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 15922 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 15929 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 15933 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 15939 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 15950 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 15969 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 15997 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16004 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16014 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16019 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16026 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16029 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16037 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16043 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16052 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16067 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16072 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16083 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16089 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16099 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16116 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16152 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16162 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16178 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16179 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16255 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16256 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16265〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16270 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16275 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16280 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16284 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16295 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16296 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16308 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16329 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16332 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16346 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16367 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16403〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16413 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16416 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16419 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16420 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16421 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16422 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16423 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16426 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16452 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16453 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16454 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16455 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16460 | 1：`utmResult` |
| `utmResult` | 関数 | 16465 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16472 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16496 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16508 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16542 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16555 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16563 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16605 | 1：（HTML） |

## FAVORITES

行 16617〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16620 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16624 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16637 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16638 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16639 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16640 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16641 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16643 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16648 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16657 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16660 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16661 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16722 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16754 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16758 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16764 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16768 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 16917 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 16928〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 16934 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 16935 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 16936 | 1：`openRank` |
| `rankFetchCache` | 状態 | 16939 | 1：`fetchRankData` |
| `rankDates` | 状態 | 16940 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 16943 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 16952 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 16957 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 16982 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17025 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17034 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17057 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17095 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17096 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17101 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17111 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17195 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17204 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17239 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17249 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17261 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17265〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17281 | 1：（HTML） |
| `setWindMode` | 関数 | 17290 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17297 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17305 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17313 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17321 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17330 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17363 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17375 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17388 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17396 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17407 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17466 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17473〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17476 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17479 | 1：（トップレベル） |

## LOADING OVERLAY

行 17484〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17487 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17493 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 天気図（気象庁の速報天気図・予想天気図）

行 17538〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 17554 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 17555 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 17565 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 17570 | 1：（HTML） |
| `closeWxMap` | 関数 | 17574 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 17577 | 1：（HTML） |
| `setWxMapArea` | 関数 | 17583 | 1：（HTML） |
| `loadWxMapList` | 関数 | 17591 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 17607 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 17617 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 17626 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 17641 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 17651 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 17680〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 17683 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 17686 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 17707 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 17717 | 1：（トップレベル） |

