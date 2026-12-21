# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,385行／本体の `<script>` は 3093〜18382 行
- トップレベルの宣言 1160（関数 830・定数と状態 330）／ブロック 41
- `code_map.md` に説明があるもの：671／1160（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3094：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3169：STATE（16）
- 行 3371：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3613：DATA FETCH（31）
- 行 4125：GPS（2）
- 行 4162：RENDER MASTER（43）
- 行 4634：HUD（28）
- 行 5002：ABC JUDGMENT（6）
- 行 5081：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6562：SKY COLOR HELPER（1）
- 行 6586：WEATHER EMOJI（12）
- 行 6761：PARTICLES (雨・雪エフェクト)（5）
- 行 6852：時刻選択（18）
- 行 7215：MAP — レイヤー定義（55）
- 行 7666：MAP — 本体（140）
- 行 9117：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9387：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9508：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10101：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10219：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10372：風の流れ（Particle Engine）（13）
- 行 10553：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11076：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11281：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 14041：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（73）
- 行 14924：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15939：検索の履歴（選んだ地点）（8）
- 行 16067：手元の山の検索（#171・第1段階）（33）
- 行 16477：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16615：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16829：FAVORITES（18）
- 行 17140：RANKING（全国山域ランキング）（21）
- 行 17477：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17685：LOCALSTORAGE – 最終地点（2）
- 行 17696：LOADING OVERLAY（2）
- 行 17750：3Dで見る（段1・ADR-0021）（45）
- 行 18159：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18301：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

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
| `bootMark` 📝 | 関数 | 3142 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3147 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3169〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3172 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3190 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3205 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3209 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3225 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3240 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3270 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3272 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3273 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3276 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3286 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3287 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3302 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3343 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3349 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3362 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3371〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3395 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3396 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3397 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3398 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3399 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3403 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3404 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3408 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3411 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3427 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3435 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3441 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3451 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3472 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3475 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3497 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3507 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3532 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3567 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3575 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3588 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3613〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3628 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3634 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3636 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3643 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3655 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3676 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3680 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3688 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3694 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3728 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3733 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3735 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3855 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3860 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3897 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3904 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3913 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3936 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3958 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3962 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3976 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3995 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4012 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4021 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4052 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4066 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4067 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4068 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4069 | 1：`processData` |
| `summitGustRange` | 関数 | 4074 | 1：`processData` |
| `processData` 📝 | 関数 | 4079 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4125〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4128 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4153 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4162〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4169 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4199 | 1：`render` |
| `FAV_STEP` | 定数 | 4206 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4208 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4209 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4222 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4223 | 1：`favCircular` |
| `favCount` | 関数 | 4224 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4225 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4227 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4233 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4243 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4252 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4258 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4265 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4267 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4282 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4286 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4287 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4293 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4305 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4310 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4321 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4326 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4333 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4343 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4355 | 0 |
| `saveHome` | 関数 | 4356 | 0 |
| `goHome` | 関数 | 4357 | 0 |
| `currentFavChip` | 関数 | 4361 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4367 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4372 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4418 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4453 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4488 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4501 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4519 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4531 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4543 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4548 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4549 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4551 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4563 | 1：（トップレベル） |

## HUD

行 4634〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4637 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4643 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4649 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4652 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4657 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4662 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4673 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4693 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4698 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4714 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4722 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4740 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4741 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4742 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4752 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4757 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4773 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4774 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4775 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4783 | 1：`peakAt` |
| `peakAt` | 関数 | 4784 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4798 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4826 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4870 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4886 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4965 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4980 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4981 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5007 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5008 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5010 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5016 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5023 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5067 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5081〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5087 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5088 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5089 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5090 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5091 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5093 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5102 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5103 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5107 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5112 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5121 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5122 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5128 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5129 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5137 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5138 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5139 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5140 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5141 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5143 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5144 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5145 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5148 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5149 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5150 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5158 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5161 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5164 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5166 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5341 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5342 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5343 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5355 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5356 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5357 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5358 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5359 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5362 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5380 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5392 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5404 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5413 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5432 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5447 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5556 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5567 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5692 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5751 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5769 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5773 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5774 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5776 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5779 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5783 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5786 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5799 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5813 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5828 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5871 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5885 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5899 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5902 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5903 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5904 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5905 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5907 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5916 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5957 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5966 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5973 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6138 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6183 | 1：`feelColor` |
| `feelColor` | 関数 | 6193 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6212 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6253 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6261 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6268 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6279 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6296 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6318 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6324 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6333 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6361 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6444 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6492 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6509 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6517 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6540 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6546 | 1：（HTML） |

## SKY COLOR HELPER

行 6562〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6565 | 0 |

## WEATHER EMOJI

行 6586〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6595 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6602 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6621 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6622 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6623 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6632 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6654 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6667 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6680 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6694 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6742 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6756 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6761〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6764 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6767 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6820 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6837 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6845 | 1：`updateParticles` |

## 時刻選択

行 6852〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6867 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6868 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6875 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6883 | 0 |
| `positionScrubLine` 📝 | 関数 | 6889 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6910 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6926 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6948 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6968 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6973 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6979 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7011 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7019 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7029 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7042 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7140 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7172 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7181 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7215〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7220 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7221 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7224 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7237 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7241 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7244 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7335 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7336 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7338 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7342 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7349 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7350 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7357 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7359 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7360 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7362 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7363 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7364 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7365 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7366 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7367 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7368 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7369 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7371 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7372 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7373 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7374 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7375 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7378 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7381 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7382 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7383 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7389 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7397 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7400 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7401 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7406 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7407 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7417 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7431 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7436 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7453 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7454 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7459 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7461 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7521 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7522 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7526 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7527 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7530 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7538 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7553 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7565 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7572 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7652 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7666〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7671 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7676 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7679 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7696 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7700 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7704 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7714 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7729 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7750 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7751 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7752 | 0 |
| `DEM_SRC` 📝 | 定数 | 7755 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7761 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7762 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7765 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7773 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7782 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7806 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7811 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7816 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7818 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7830 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7872 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7875 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7899 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7903 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7926 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7963 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7967 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7987 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7998 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8002 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8018 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8023 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8036 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8056 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8078 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8092 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8096 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8097 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8098 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8101 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8102 | 1：`csCompute` |
| `csPushTime` | 関数 | 8103 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8104 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8107 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8116 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8125 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8127 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8139 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8160 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8174 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8188 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8197 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8203 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8217 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8248 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8249 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8251 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8252 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8253 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8254 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8256 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8257 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8258 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8265 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8271 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8277 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8287 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8301 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8314 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8315 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8316 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8317 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8326 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8340 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8362 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8372 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8376 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8381 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8399 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8400 | 1：`wdPlan` |
| `wd` | 状態 | 8402 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8404 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8414 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8430 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8435 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8437 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8442 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8448 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8470 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8480 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8488 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8498 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8523 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8525 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8529 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8531 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8540 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8562 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8585 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8610 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8621 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8674 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8676 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8691 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8699 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8703 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8706 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8723 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8725 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8730 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8741 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8770 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8772 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8817 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8832 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8865 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8869 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8874 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8899 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8900 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8903 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8904 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8906 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8917 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8942 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8943 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8944 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8945 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8948 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8959 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8966 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8977 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8992 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8997 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9020 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9023 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9037 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9100 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9117〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9134 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9135 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9140 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9144 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9149 | 0 |
| `radarNowWet` | 関数 | 9188 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9196 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9209 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9218 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9250 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9260 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9267 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9296 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9297 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9298 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9299 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9342 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9343 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9354 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9355 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9356 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9357 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9371 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9387〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9402 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9403 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9404 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9405 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9408 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9412 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9413 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9414 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9416 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9422 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9463 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9508〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9523 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9531 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9535 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9537 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9538 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9540 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9541 | 1：`windBand` |
| `windBand` | 関数 | 9542 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9544 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9546 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9547 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9548 | 1：（トップレベル） |
| `windDirName` | 関数 | 9550 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9556 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9566 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9571 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9646 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9665 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9666 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9673 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9680 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9715 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9720 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9728 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9747 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9767 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9784 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9836 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9850 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9851 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9852 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9854 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9855 | 1：`ensureWindField` |
| `windError` | 関数 | 9856 | 1：`ensureWindField` |
| `windClear` | 関数 | 9857 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9861 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9931 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9950 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9965 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9993 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10097 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10101〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10116 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10129 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10133 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10137 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10146 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10160 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10175 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10177 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10193 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10209 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10219〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10233 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10247 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10256 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10263 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10264 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10265 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10267 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10282 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10297 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10312 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10327 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10329 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10345 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10360 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10385 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10404 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10406 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10417 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10430 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10432 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10447 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10459 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10472 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10478 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10480 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10492 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10496 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10553〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10575 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10594 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10612 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10616 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10627 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10652 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10665 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10671 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10692 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10707 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10710 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10711 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10712 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10717 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10718 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10719 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10720 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10726 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10731 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10735 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10740 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10745 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10751 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10758 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10765 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10774 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10780 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10804 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10814 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10819 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10835 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10888 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10895 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10896 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10900 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10942 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10950 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10952 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10994 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11003 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11076〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11094 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11104 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11117 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11123 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11124 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11126 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11134 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11141 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11149 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11164 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11175 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11250 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11275 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11281〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11305 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11311 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11320 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11336 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11337 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11340 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11363 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11391 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11397 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11442 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11468 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11475 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11574 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11589 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11590 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11789 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11806 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11818 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11826 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11833 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11838 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11839 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11840 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11841 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11842 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11857 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11870 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11899 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11932 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11960 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11978 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11991 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12021 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12031 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12054 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12055 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12087 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12134 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12138 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12156 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12163 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12164 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12189 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12239 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12249 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12250 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12268 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12270 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12283 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12305 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12309 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12318 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12325 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12330 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12331 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12332 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12337 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12352 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12367 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12381 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12385 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12398 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12418 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12428 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12437 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12451 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12478 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12574 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12592 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12632 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12644 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12656 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12658 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12663 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12673 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12701 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12730 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12761 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12770 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12780 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12785 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12793 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12794 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12800 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12807 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12814 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12816 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12841 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12856 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12857 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12858 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12859 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12863 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12872 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12884 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12900 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12976 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12977 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12978 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12979 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12980 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12981 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12983 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12988 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 13003 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13009 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13015 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13024 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13032 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13083 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13123 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13131 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13149 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13154 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13160 | 1：（HTML） |
| `stepMapTime` | 関数 | 13161 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13162 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13174 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13175 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13176 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13183 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13187 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13192 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13195 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13198 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13204 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13205 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13210 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13273 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13274 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13277 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13290 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13324 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13334 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13346 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13353 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13359 | 1：`blendChips` |
| `blendChips` | 関数 | 13368 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13375 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13376 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13383 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13404 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13409 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13437 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13445 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13453 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13540 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13559 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13577 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13583 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13590 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13609 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13617 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13624 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13638 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13646 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13667 | 1：（HTML） |
| `sectionLayers` | 関数 | 13671 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13672 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13674 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13683 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13692 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13700 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13722 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13734 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13735 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13736 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13737 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13738 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13741 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13744 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13749 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13763 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13786 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13797 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13820 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13826 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13836 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13843 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13858 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13861 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13873 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13905 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13916 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13923 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13930 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13939 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13971 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14041〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14044 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14045 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14048 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14062 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14070 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14076 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14103 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14112 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14116 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14143 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14147 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14168 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14174 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14213 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14217 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14224 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14250 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14260 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14264 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14289 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14290 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14291 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14295 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14299 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14309 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14316 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14338 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14345 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14352 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14375 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14378 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14395 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14411 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14421 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14426 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14432 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14437 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14445 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14447 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14448 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14450 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14457 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14496 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14534 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14539 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14546 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14564 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14571 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14586 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14589 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14613 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14618 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14677 | 1：（HTML） |
| `AREA_LS` | 定数 | 14692 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14693 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14694 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14695 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14697 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14704 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14709 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14719 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14734 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14744 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14749 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14754 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14759 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14760 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14761 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14839 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14852 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14894 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14909 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14916 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14924〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14950 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14951 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14957 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14962 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14968 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14975 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14997 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15015 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15017 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15023 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15029 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15047 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15066 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15079 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15097 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15119 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15152 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15184 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15203 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15209 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15226 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15234 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15243 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15254 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15266 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15276 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15312 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15313 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15314 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15317 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15323 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15324 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15330 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15372 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15373 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15374 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15380 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15385 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15459 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15460 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15465 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15477 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15481 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15489 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15506 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15507 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15521 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15539 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15591 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15612 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15616 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15620 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15639 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15642 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15655 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15656 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15682 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15699 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15702 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15708 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15769 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15770 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15787 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15910 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15911 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15912 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15919 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15939〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15947 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15948 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15950 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15957 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15961 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15965 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15975 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15984 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16067〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16075 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16085 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16093 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16094 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16104 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16119 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16134 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16141 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16145 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16151 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16162 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16181 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16209 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16216 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16226 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16231 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16238 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16241 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16249 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16255 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16264 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16279 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16284 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16295 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16301 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16311 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16328 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16364 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16374 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16390 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16391 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16467 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16468 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16477〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16482 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16487 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16492 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16496 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16507 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16508 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16520 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16541 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16544 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16558 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16579 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16615〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16625 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16628 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16631 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16632 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16633 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16634 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16635 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16638 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16664 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16665 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16666 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16667 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16672 | 1：`utmResult` |
| `utmResult` | 関数 | 16677 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16684 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16708 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16720 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16754 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16767 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16775 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16817 | 1：（HTML） |

## FAVORITES

行 16829〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16832 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16836 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16849 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16850 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16851 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16852 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16853 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16855 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16860 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16869 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16872 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16873 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16934 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16966 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16970 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16976 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16980 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17129 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17140〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17146 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17147 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17148 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17151 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17152 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17155 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 17164 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17169 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17194 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17237 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17246 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17269 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17307 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17308 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17313 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17323 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17407 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17416 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17451 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17461 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17473 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17477〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17493 | 1：（HTML） |
| `setWindMode` | 関数 | 17502 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17509 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17517 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17525 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17533 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17542 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17575 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17587 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17600 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17608 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17619 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17678 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17685〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17688 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17691 | 1：（トップレベル） |

## LOADING OVERLAY

行 17696〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17699 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17705 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17750〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17761 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17762 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17763 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17764 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17765 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17767 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17772 | 18：`closeMap3d`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo`、`map3dOnHeading` ほか12 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17775 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17777 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17781 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17782 | 4：`closeMap3d`、`map3dShowDemFail`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17785 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17797 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17810 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17821 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17827 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17828 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17830 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17838 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17858 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 17880 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 17882 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 17899 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 17912 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17931 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17940 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17945 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17948 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17967 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17974 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 17991 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 17992 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18039 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18049 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18059 | 1：（HTML） |
| `MAP3D_CAM_MS` | 定数 | 18069 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18070 | 3：`closeMap3d`、`map3dPaintControls`、`map3dSetFollow` |
| `map3dSetFollow` 📝 | 関数 | 18076 | 4：`map3dOnStopTracking`、`openMap3d`、`resetMap3dView`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18085 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18096 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18112 | 3：`map3dOnGeo`、`map3dOnHeading`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18138 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18143 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18144 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18151 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18159〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18175 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18176 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18186 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18191 | 1：（HTML） |
| `closeWxMap` | 関数 | 18195 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18198 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18204 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18212 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18228 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18238 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18247 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18262 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18272 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18301〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18304 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18307 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18328 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18338 | 1：（トップレベル） |

