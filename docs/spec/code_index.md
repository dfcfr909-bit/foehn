# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,641行／本体の `<script>` は 3112〜18638 行
- トップレベルの宣言 1180（関数 843・定数と状態 337）／ブロック 41
- `code_map.md` に説明があるもの：685／1180（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3113：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3193：STATE（16）
- 行 3395：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3637：DATA FETCH（31）
- 行 4149：GPS（2）
- 行 4186：RENDER MASTER（43）
- 行 4658：HUD（28）
- 行 5026：ABC JUDGMENT（6）
- 行 5105：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6586：SKY COLOR HELPER（1）
- 行 6610：WEATHER EMOJI（12）
- 行 6785：PARTICLES (雨・雪エフェクト)（5）
- 行 6876：時刻選択（18）
- 行 7239：MAP — レイヤー定義（55）
- 行 7694：MAP — 本体（140）
- 行 9145：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9415：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9536：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10129：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10247：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10400：風の流れ（Particle Engine）（13）
- 行 10581：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11104：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11309：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14174：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（74）
- 行 15076：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16091：検索の履歴（選んだ地点）（8）
- 行 16219：手元の山の検索（#171・第1段階）（33）
- 行 16629：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16767：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16981：FAVORITES（18）
- 行 17292：RANKING（全国山域ランキング）（21）
- 行 17629：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17837：LOCALSTORAGE – 最終地点（2）
- 行 17848：LOADING OVERLAY（2）
- 行 17902：3Dで見る（段1・ADR-0021）（55）
- 行 18415：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18557：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3113〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3124 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3125 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3126 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3127 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3128 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3132 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3152 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3166 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3171 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3193〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3196 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3214 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3229 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3233 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3249 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3264 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3294 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3296 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3297 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3300 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3310 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3311 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3326 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3367 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3373 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3386 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3395〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3419 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3420 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3421 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3422 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3423 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3427 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3428 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3432 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3435 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3451 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3459 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3465 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3475 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3496 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3499 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3521 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3531 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3556 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3591 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3599 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3612 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3637〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3652 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3658 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3660 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3667 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3679 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3700 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3704 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3712 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3718 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3752 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3757 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3759 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3879 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3884 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3921 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3928 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3937 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3960 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3982 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3986 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4000 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4019 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4036 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4045 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4076 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4090 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4091 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4092 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4093 | 1：`processData` |
| `summitGustRange` | 関数 | 4098 | 1：`processData` |
| `processData` 📝 | 関数 | 4103 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4149〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4152 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4177 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4186〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4193 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4223 | 1：`render` |
| `FAV_STEP` | 定数 | 4230 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4232 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4233 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4246 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4247 | 1：`favCircular` |
| `favCount` | 関数 | 4248 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4249 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4251 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4257 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4267 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4276 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4282 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4289 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4291 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4306 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4310 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4311 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4317 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4329 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4334 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4345 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4350 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4357 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4367 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4379 | 0 |
| `saveHome` | 関数 | 4380 | 0 |
| `goHome` | 関数 | 4381 | 0 |
| `currentFavChip` | 関数 | 4385 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4391 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4396 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4442 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4477 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4512 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4525 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4543 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4555 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4567 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4572 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4573 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4575 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4587 | 1：（トップレベル） |

## HUD

行 4658〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4661 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4667 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4673 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4676 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4681 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4686 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4697 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4717 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4722 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4738 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4746 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4764 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4765 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4766 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4776 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4781 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4797 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4798 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4799 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4807 | 1：`peakAt` |
| `peakAt` | 関数 | 4808 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4822 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4850 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4894 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4910 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4989 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5004 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5005 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5026〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5031 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5032 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5034 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5040 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5047 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5091 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5105〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5111 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5112 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5113 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5114 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5115 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5117 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5126 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5127 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5131 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5136 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5145 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5146 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5152 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5153 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5161 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5162 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5163 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5164 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5165 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5167 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5168 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5169 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5172 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5173 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5174 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5182 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5185 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5188 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5190 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5365 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5366 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5367 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5379 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5380 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5381 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5382 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5383 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5386 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5404 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5416 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5428 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5437 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5456 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5471 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5580 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5591 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5716 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5775 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5793 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5797 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5798 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5800 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5803 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5807 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5810 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5823 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5837 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5852 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5895 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5909 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5923 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5926 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5927 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5928 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5929 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5931 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5940 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5981 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5990 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5997 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6162 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6207 | 1：`feelColor` |
| `feelColor` | 関数 | 6217 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6236 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6277 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6285 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6292 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6303 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6320 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6342 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6348 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6357 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6385 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6468 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6516 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6533 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6541 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6564 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6570 | 1：（HTML） |

## SKY COLOR HELPER

行 6586〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6589 | 0 |

## WEATHER EMOJI

行 6610〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6619 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6626 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6645 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6646 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6647 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6656 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6678 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6691 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6704 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6718 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6766 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6780 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6785〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6788 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6791 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6844 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6861 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6869 | 1：`updateParticles` |

## 時刻選択

行 6876〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6891 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6892 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6899 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6907 | 0 |
| `positionScrubLine` 📝 | 関数 | 6913 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6934 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6950 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6972 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6992 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6997 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7003 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7035 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7043 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7053 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7066 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7164 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7196 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7205 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7239〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7244 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7245 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7248 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7261 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7265 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7268 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7363 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7364 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7366 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7370 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7377 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7378 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7385 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7387 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7388 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7390 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7391 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7392 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7393 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7394 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7395 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7396 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7397 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7399 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7400 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7401 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7402 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7403 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7406 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7409 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7410 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7411 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7417 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7425 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7428 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7429 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7434 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7435 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7445 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7459 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7464 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7481 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7482 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7487 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7489 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7549 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7550 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7554 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7555 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7558 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7566 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7581 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7593 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7600 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7680 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7694〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7699 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7704 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7707 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7724 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7728 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7732 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7742 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7757 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7778 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7779 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7780 | 0 |
| `DEM_SRC` 📝 | 定数 | 7783 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7789 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7790 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7793 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7801 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7810 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7834 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7839 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7844 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7846 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7858 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7900 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7903 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7927 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7931 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7954 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7991 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7995 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8015 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8026 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8030 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8046 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8051 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8064 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8084 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8106 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8120 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8124 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8125 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8126 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8129 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8130 | 1：`csCompute` |
| `csPushTime` | 関数 | 8131 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8132 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8135 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8144 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8153 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8155 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8167 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8188 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8202 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8216 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8225 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8231 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8245 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8276 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8277 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8279 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8280 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8281 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8282 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8284 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8285 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8286 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8293 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8299 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8305 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8315 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8329 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8342 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8343 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8344 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8345 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8354 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8368 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8390 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8400 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8404 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8409 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8427 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8428 | 1：`wdPlan` |
| `wd` | 状態 | 8430 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8432 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8442 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8458 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8463 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8465 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8470 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8476 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8498 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8508 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8516 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8526 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8551 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8553 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8557 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8559 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8568 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8590 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8613 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8638 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8649 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8702 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8704 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8719 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8727 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8731 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8734 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8751 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8753 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8758 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8769 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8798 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8800 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8845 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8860 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8893 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8897 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8902 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8927 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8928 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8931 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8932 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8934 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8945 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8970 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8971 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8972 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8973 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8976 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8987 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8994 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9005 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9020 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9025 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9048 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9051 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9065 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9128 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9145〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9162 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9163 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9168 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9172 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9177 | 0 |
| `radarNowWet` | 関数 | 9216 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9224 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9237 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9246 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9278 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9288 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9295 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9324 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9325 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9326 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9327 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9370 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9371 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9382 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9383 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9384 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9385 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9399 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9415〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9430 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9431 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9432 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9433 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9436 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9440 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9441 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9442 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9444 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9450 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9491 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9536〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9551 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9559 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9563 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9565 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9566 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9568 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9569 | 1：`windBand` |
| `windBand` | 関数 | 9570 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9572 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9574 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9575 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9576 | 1：（トップレベル） |
| `windDirName` | 関数 | 9578 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9584 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9594 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9599 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9674 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9693 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9694 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9701 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9708 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9743 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9748 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9756 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9775 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9795 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9812 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9864 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9878 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9879 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9880 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9882 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9883 | 1：`ensureWindField` |
| `windError` | 関数 | 9884 | 1：`ensureWindField` |
| `windClear` | 関数 | 9885 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9889 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9959 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9978 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9993 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10021 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10125 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10129〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10144 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10157 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10161 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10165 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10174 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10188 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10203 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10205 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10221 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10237 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10247〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10261 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10275 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10284 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10291 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10292 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10293 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10295 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10310 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10325 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10340 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10355 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10357 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10373 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10388 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10400〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10413 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10432 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10434 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10445 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10458 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10460 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10475 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10487 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10500 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10506 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10508 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10520 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10524 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10581〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10603 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10622 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10640 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10644 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10655 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10680 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10693 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10699 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10720 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10735 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10738 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10739 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10740 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10745 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10746 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10747 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10748 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10754 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10759 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10763 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10768 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10773 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10779 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10786 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10793 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10802 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10808 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10832 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10842 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10847 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10863 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10916 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10923 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10924 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10928 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10970 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10978 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10980 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11022 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11031 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11104〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11122 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11132 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11145 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11151 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11152 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11154 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11162 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11169 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11177 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11192 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11203 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11278 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11303 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11309〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11333 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11339 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11348 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11364 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11365 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11368 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11391 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11419 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11425 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11470 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11496 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11503 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11602 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11617 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11618 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11817 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11834 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11846 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11854 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11861 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11866 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11867 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11868 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11869 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11870 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11885 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11898 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11927 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11960 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11988 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12006 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12019 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12049 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12059 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12082 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12083 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12115 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12162 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12166 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12184 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12191 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12192 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12217 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12267 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12277 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12278 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12296 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12298 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12311 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12333 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12337 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12346 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12353 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12358 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12359 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12360 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12365 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12380 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12395 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12409 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12413 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12426 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12446 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12456 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12465 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12479 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12506 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12602 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12620 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12660 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12672 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12684 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12686 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12691 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12701 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12729 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12758 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12789 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12798 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12808 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12813 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12821 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12822 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12828 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12835 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12842 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12844 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12869 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12884 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12885 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12886 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12887 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12891 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12900 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12912 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12928 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13004 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13005 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13006 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13007 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13008 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13009 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13011 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 13016 | 1：`drawPoi` |
| `osmAttribution` 📝 | 関数 | 13032 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13041 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13047 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13056 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13064 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13123 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13124 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13125 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13126 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13131 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13148 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13159 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13164 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13173 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13214 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13255 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13263 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13281 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13286 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13292 | 1：（HTML） |
| `stepMapTime` | 関数 | 13293 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13294 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13306 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13307 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13308 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13315 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13319 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13324 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13327 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13330 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13336 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13337 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13342 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13405 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13406 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13409 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13422 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13456 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13466 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13478 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13485 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13491 | 1：`blendChips` |
| `blendChips` | 関数 | 13500 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13507 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13508 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13515 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13536 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13541 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13569 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13577 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13585 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13672 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13692 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13710 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13716 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13723 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13742 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13750 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13757 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13771 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13779 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13800 | 1：（HTML） |
| `sectionLayers` | 関数 | 13804 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13805 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13807 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13816 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13825 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13833 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13855 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13867 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13868 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13869 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13870 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13871 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13874 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13877 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13882 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13896 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13919 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13930 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13953 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13959 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13969 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13976 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13991 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13994 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14006 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14038 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14049 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14056 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14063 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14072 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14104 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14174〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14177 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14178 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14181 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14195 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14203 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14209 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14236 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14245 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14249 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14276 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14280 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14301 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14307 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14346 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14350 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14357 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14383 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14393 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14397 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14422 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14423 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14424 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14428 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14432 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14442 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14449 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14471 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14478 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14485 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14508 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14511 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14512 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14541 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14557 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14567 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14572 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14578 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14583 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14591 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14593 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14594 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14596 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14603 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14642 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14686 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14691 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14698 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14716 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14723 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14738 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14741 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14765 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14770 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14829 | 1：（HTML） |
| `AREA_LS` | 定数 | 14844 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14845 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14846 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14847 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14849 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14856 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14861 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14871 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14886 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14896 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14901 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14906 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14911 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14912 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14913 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14991 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15004 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15046 | 5：`drawAreas`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15061 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15068 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15076〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15102 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15103 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15109 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15114 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15120 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15127 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15149 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15167 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15169 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15175 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15181 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15199 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15218 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15231 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15249 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15271 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15304 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15336 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15355 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15361 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15378 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15386 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15395 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15406 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15418 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15428 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15464 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15465 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15466 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15469 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15475 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15476 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15482 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15524 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15525 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15526 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15532 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15537 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15611 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15612 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15617 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15629 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15633 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15641 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15658 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15659 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15673 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15691 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15743 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15764 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15768 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15772 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15791 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15794 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15807 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15808 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15834 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15851 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15854 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15860 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15921 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15922 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15939 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16062 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16063 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16064 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16071 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16091〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16099 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16100 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16102 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16109 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16113 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16117 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16127 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16136 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16219〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16227 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16237 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16245 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16246 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16256 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16271 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16286 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16293 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16297 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16303 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16314 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16333 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16361 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16368 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16378 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16383 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16390 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16393 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16401 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16407 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16416 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16431 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16436 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16447 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16453 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16463 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16480 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16516 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16526 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16542 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16543 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16619 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16620 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16629〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16634 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16639 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16644 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16648 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16659 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16660 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16672 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16693 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16696 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16710 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16731 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16767〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16777 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16780 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16783 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16784 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16785 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16786 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16787 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16790 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16816 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16817 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16818 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16819 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16824 | 1：`utmResult` |
| `utmResult` | 関数 | 16829 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16836 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16860 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16872 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16906 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16919 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16927 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16969 | 1：（HTML） |

## FAVORITES

行 16981〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16984 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16988 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17001 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17002 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17003 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17004 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17005 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17007 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17012 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17021 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17024 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17025 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17086 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17118 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17122 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17128 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17132 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17281 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17292〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17298 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17299 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17300 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17303 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17304 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17307 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17316 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17321 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17346 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17389 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17398 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17421 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17459 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17460 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17465 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17475 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17559 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17568 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17603 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17613 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17625 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17629〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17645 | 1：（HTML） |
| `setWindMode` | 関数 | 17654 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17661 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17669 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17677 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17685 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17694 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17727 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17739 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17752 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17760 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17771 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17830 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17837〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17840 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17843 | 1：（トップレベル） |

## LOADING OVERLAY

行 17848〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17851 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17857 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17902〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17913 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17914 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17915 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17916 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17917 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17919 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17924 | 23：`closeMap3d`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo` ほか17 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17928 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17930 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17934 | 2：`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 17935 | 5：`closeMap3d`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17938 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17950 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17963 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17974 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17980 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17981 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17983 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17991 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 18011 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18033 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18035 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18052 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18065 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18084 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 18093 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 18098 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 18101 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 18120 | 4：`openMap3d`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dStyle` | 関数 | 18130 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 18147 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 18148 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18198 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18209 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18219 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 18231 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 18232 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 18238 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 18246 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 18267 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 18282 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 18283 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18284 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 18294 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 18297 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 18301 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 18311 | 1：（HTML） |
| `map3dSetFollow` 📝 | 関数 | 18316 | 3：`map3dOnStopTracking`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18329 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18345 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18363 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18393 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18398 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18399 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18407 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18415〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18431 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18432 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18442 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18447 | 1：（HTML） |
| `closeWxMap` | 関数 | 18451 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18454 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18460 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18468 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18484 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18494 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18503 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18518 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18528 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18557〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18560 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18563 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18584 | 19：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`layerEditRows`、`loadOutlook` ほか13 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18594 | 1：（トップレベル） |

