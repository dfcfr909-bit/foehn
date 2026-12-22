# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,522行／本体の `<script>` は 3097〜18519 行
- トップレベルの宣言 1170（関数 835・定数と状態 335）／ブロック 41
- `code_map.md` に説明があるもの：677／1170（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3098：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3178：STATE（16）
- 行 3380：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3622：DATA FETCH（31）
- 行 4134：GPS（2）
- 行 4171：RENDER MASTER（43）
- 行 4643：HUD（28）
- 行 5011：ABC JUDGMENT（6）
- 行 5090：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6571：SKY COLOR HELPER（1）
- 行 6595：WEATHER EMOJI（12）
- 行 6770：PARTICLES (雨・雪エフェクト)（5）
- 行 6861：時刻選択（18）
- 行 7224：MAP — レイヤー定義（55）
- 行 7679：MAP — 本体（140）
- 行 9130：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9400：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9521：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10114：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10232：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10385：風の流れ（Particle Engine）（13）
- 行 10566：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11089：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11294：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14159：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（74）
- 行 15061：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16076：検索の履歴（選んだ地点）（8）
- 行 16204：手元の山の検索（#171・第1段階）（33）
- 行 16614：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16752：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16966：FAVORITES（18）
- 行 17277：RANKING（全国山域ランキング）（21）
- 行 17614：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17822：LOCALSTORAGE – 最終地点（2）
- 行 17833：LOADING OVERLAY（2）
- 行 17887：3Dで見る（段1・ADR-0021）（45）
- 行 18296：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18438：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3098〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3109 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3110 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3111 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3112 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3113 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3117 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3137 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3151 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3156 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3178〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3181 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3199 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3214 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3218 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3234 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3249 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3279 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3281 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3282 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3285 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3295 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3296 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3311 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3352 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3358 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3371 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3380〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3404 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3405 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3406 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3407 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3408 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3412 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3413 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3417 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3420 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3436 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3444 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3450 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3460 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3481 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3484 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3506 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3516 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3541 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3576 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3584 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3597 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3622〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3637 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3643 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3645 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3652 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3664 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3685 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3689 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3697 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3703 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3737 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3742 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3744 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3864 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3869 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3906 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3913 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3922 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3945 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3967 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3971 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3985 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4004 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4021 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4030 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4061 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4075 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4076 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4077 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4078 | 1：`processData` |
| `summitGustRange` | 関数 | 4083 | 1：`processData` |
| `processData` 📝 | 関数 | 4088 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4134〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4137 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4162 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4171〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4178 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4208 | 1：`render` |
| `FAV_STEP` | 定数 | 4215 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4217 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4218 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4231 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4232 | 1：`favCircular` |
| `favCount` | 関数 | 4233 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4234 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4236 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4242 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4252 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4261 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4267 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4274 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4276 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4291 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4295 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4296 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4302 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4314 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4319 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4330 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4335 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4342 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4352 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4364 | 0 |
| `saveHome` | 関数 | 4365 | 0 |
| `goHome` | 関数 | 4366 | 0 |
| `currentFavChip` | 関数 | 4370 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4376 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4381 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4427 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4462 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4497 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4510 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4528 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4540 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4552 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4557 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4558 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4560 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4572 | 1：（トップレベル） |

## HUD

行 4643〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4646 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4652 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4658 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4661 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4666 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4671 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4682 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4702 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4707 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4723 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4731 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4749 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4750 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4751 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4761 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4766 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4782 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4783 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4784 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4792 | 1：`peakAt` |
| `peakAt` | 関数 | 4793 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4807 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4835 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4879 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4895 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4974 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4989 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4990 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5011〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5016 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5017 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5019 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5025 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5032 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5076 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5090〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5096 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5097 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5098 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5099 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5100 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5102 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5111 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5112 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5116 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5121 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5130 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5131 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5137 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5138 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5146 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5147 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5148 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5149 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5150 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5152 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5153 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5154 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5157 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5158 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5159 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5167 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5170 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5173 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5175 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5350 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5351 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5352 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5364 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5365 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5366 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5367 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5368 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5371 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5389 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5401 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5413 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5422 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5441 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5456 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5565 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5576 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5701 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5760 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5778 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5782 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5783 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5785 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5788 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5792 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5795 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5808 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5822 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5837 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5880 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5894 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5908 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5911 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5912 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5913 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5914 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5916 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5925 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5966 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5975 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5982 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6147 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6192 | 1：`feelColor` |
| `feelColor` | 関数 | 6202 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6221 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6262 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6270 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6277 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6288 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6305 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6327 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6333 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6342 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6370 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6453 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6501 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6518 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6526 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6549 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6555 | 1：（HTML） |

## SKY COLOR HELPER

行 6571〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6574 | 0 |

## WEATHER EMOJI

行 6595〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6604 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6611 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6630 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6631 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6632 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6641 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6663 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6676 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6689 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6703 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6751 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6765 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6770〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6773 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6776 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6829 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6846 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6854 | 1：`updateParticles` |

## 時刻選択

行 6861〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6876 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6877 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6884 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6892 | 0 |
| `positionScrubLine` 📝 | 関数 | 6898 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6919 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6935 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6957 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6977 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6982 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6988 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7020 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7028 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7038 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7051 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7149 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7181 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7190 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7224〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7229 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7230 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7233 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7246 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7250 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7253 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7348 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7349 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7351 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7355 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7362 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7363 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7370 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7372 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7373 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7375 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7376 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7377 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7378 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7379 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7380 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7381 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7382 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7384 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7385 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7386 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7387 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7388 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7391 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7394 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7395 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7396 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7402 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7410 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7413 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7414 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7419 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7420 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7430 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7444 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7449 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7466 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7467 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7472 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7474 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7534 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7535 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7539 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7540 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7543 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7551 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7566 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7578 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7585 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7665 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7679〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7684 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7689 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7692 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7709 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7713 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7717 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7727 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7742 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7763 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7764 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7765 | 0 |
| `DEM_SRC` 📝 | 定数 | 7768 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7774 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7775 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7778 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7786 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7795 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7819 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7824 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7829 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7831 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7843 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7885 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7888 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7912 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7916 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7939 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7976 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7980 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8000 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8011 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8015 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8031 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8036 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8049 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8069 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8091 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8105 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8109 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8110 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8111 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8114 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8115 | 1：`csCompute` |
| `csPushTime` | 関数 | 8116 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8117 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8120 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8129 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8138 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8140 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8152 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8173 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8187 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8201 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8210 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8216 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8230 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8261 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8262 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8264 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8265 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8266 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8267 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8269 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8270 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8271 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8278 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8284 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8290 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8300 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8314 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8327 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8328 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8329 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8330 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8339 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8353 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8375 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8385 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8389 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8394 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8412 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8413 | 1：`wdPlan` |
| `wd` | 状態 | 8415 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8417 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8427 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8443 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8448 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8450 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8455 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8461 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8483 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8493 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8501 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8511 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8536 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8538 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8542 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8544 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8553 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8575 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8598 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8623 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8634 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8687 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8689 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8704 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8712 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8716 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8719 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8736 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8738 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8743 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8754 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8783 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8785 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8830 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8845 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8878 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8882 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8887 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8912 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8913 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8916 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8917 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8919 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8930 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8955 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8956 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8957 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8958 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8961 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8972 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8979 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8990 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9005 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9010 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9033 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9036 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9050 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9113 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9130〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9147 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9148 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9153 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9157 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9162 | 0 |
| `radarNowWet` | 関数 | 9201 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9209 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9222 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9231 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9263 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9273 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9280 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9309 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9310 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9311 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9312 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9355 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9356 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9367 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9368 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9369 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9370 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9384 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9400〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9415 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9416 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9417 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9418 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9421 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9425 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9426 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9427 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9429 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9435 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9476 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9521〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9536 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9544 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9548 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9550 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9551 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9553 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9554 | 1：`windBand` |
| `windBand` | 関数 | 9555 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9557 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9559 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9560 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9561 | 1：（トップレベル） |
| `windDirName` | 関数 | 9563 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9569 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9579 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9584 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9659 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9678 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9679 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9686 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9693 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9728 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9733 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9741 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9760 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9780 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9797 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9849 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9863 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9864 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9865 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9867 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9868 | 1：`ensureWindField` |
| `windError` | 関数 | 9869 | 1：`ensureWindField` |
| `windClear` | 関数 | 9870 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9874 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9944 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9963 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9978 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10006 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10110 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10114〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10129 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10142 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10146 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10150 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10159 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10173 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10188 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10190 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10206 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10222 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10232〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10246 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10260 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10269 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10276 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10277 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10278 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10280 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10295 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10310 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10325 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10340 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10342 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10358 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10373 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10385〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10398 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10417 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10419 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10430 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10443 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10445 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10460 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10472 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10485 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10491 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10493 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10505 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10509 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10566〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10588 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10607 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10625 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10629 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10640 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10665 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10678 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10684 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10705 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10720 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10723 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10724 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10725 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10730 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10731 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10732 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10733 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10739 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10744 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10748 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10753 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10758 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10764 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10771 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10778 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10787 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10793 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10817 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10827 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10832 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10848 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10901 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10908 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10909 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10913 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10955 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10963 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10965 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11007 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11016 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11089〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11107 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11117 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11130 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11136 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11137 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11139 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11147 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11154 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11162 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11177 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11188 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11263 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11288 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11294〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11318 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11324 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11333 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11349 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11350 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11353 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11376 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11404 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11410 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11455 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11481 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11488 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11587 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11602 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11603 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11802 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11819 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11831 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11839 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11846 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11851 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11852 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11853 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11854 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11855 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11870 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11883 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11912 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11945 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11973 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11991 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12004 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12034 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12044 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12067 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12068 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12100 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12147 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12151 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12169 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12176 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12177 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12202 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12252 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12262 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12263 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12281 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12283 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12296 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12318 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12322 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12331 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12338 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12343 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12344 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12345 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12350 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12365 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12380 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12394 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12398 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12411 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12431 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12441 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12450 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12464 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12491 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12587 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12605 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12645 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12657 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12669 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12671 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12676 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12686 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12714 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12743 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12774 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12783 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12793 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12798 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12806 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12807 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12813 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12820 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12827 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12829 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12854 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12869 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12870 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12871 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12872 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12876 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12885 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12897 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12913 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12989 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12990 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12991 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12992 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12993 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12994 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12996 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 13001 | 1：`drawPoi` |
| `osmAttribution` 📝 | 関数 | 13017 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13026 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13032 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13041 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13049 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13108 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13109 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13110 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13111 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13116 | 1：`drawOsmPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13133 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13144 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13149 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13158 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13199 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13240 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13248 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13266 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13271 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13277 | 1：（HTML） |
| `stepMapTime` | 関数 | 13278 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13279 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13291 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13292 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13293 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13300 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13304 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13309 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13312 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13315 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13321 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13322 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13327 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13390 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13391 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13394 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13407 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13441 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13451 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13463 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13470 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13476 | 1：`blendChips` |
| `blendChips` | 関数 | 13485 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13492 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13493 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13500 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13521 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13526 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13554 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13562 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13570 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13657 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13677 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13695 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13701 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13708 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13727 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13735 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13742 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13756 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13764 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13785 | 1：（HTML） |
| `sectionLayers` | 関数 | 13789 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13790 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13792 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13801 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13810 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13818 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13840 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13852 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13853 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13854 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13855 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13856 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13859 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13862 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13867 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13881 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13904 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13915 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13938 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13944 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13954 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13961 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13976 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13979 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13991 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14023 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14034 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14041 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14048 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14057 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14089 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14159〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14162 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14163 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14166 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14180 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14188 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14194 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14221 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14230 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14234 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14261 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14265 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14286 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14292 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14331 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14335 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14342 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14368 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14378 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14382 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14407 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14408 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14409 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14413 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14417 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14427 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14434 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14456 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14463 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14470 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14493 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14496 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14497 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14526 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14542 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14552 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14557 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14563 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14568 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14576 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14578 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14579 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14581 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14588 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14627 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14671 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14676 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14683 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14701 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14708 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14723 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14726 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14750 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14755 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14814 | 1：（HTML） |
| `AREA_LS` | 定数 | 14829 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14830 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14831 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14832 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14834 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14841 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14846 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14856 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14871 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14881 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14886 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14891 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14896 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14897 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14898 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14976 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14989 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15031 | 5：`drawAreas`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15046 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15053 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15061〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15087 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15088 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15094 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15099 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15105 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15112 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15134 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15152 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15154 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15160 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15166 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15184 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15203 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15216 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15234 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15256 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15289 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15321 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15340 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15346 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15363 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15371 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15380 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15391 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15403 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15413 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15449 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15450 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15451 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15454 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15460 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15461 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15467 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15509 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15510 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15511 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15517 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15522 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15596 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15597 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15602 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15614 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15618 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15626 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15643 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15644 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15658 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15676 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15728 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15749 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15753 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15757 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15776 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15779 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15792 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15793 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15819 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15836 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15839 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15845 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15906 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15907 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15924 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16047 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16048 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16049 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16056 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16076〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16084 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16085 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16087 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16094 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16098 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16102 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16112 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16121 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16204〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16212 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16222 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16230 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16231 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16241 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16256 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16271 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16278 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16282 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16288 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16299 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16318 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16346 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16353 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16363 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16368 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16375 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16378 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16386 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16392 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16401 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16416 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16421 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16432 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16438 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16448 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16465 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16501 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16511 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16527 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16528 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16604 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16605 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16614〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16619 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16624 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16629 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16633 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16644 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16645 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16657 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16678 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16681 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16695 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16716 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16752〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16762 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16765 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16768 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16769 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16770 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16771 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16772 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16775 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16801 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16802 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16803 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16804 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16809 | 1：`utmResult` |
| `utmResult` | 関数 | 16814 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16821 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16845 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16857 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16891 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16904 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16912 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16954 | 1：（HTML） |

## FAVORITES

行 16966〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16969 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16973 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16986 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16987 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16988 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16989 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16990 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16992 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16997 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17006 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17009 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17010 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17071 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17103 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17107 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17113 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17117 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17266 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17277〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17283 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17284 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17285 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17288 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17289 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17292 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17301 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17306 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17331 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17374 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17383 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17406 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17444 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17445 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17450 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17460 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17544 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17553 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17588 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17598 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17610 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17614〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17630 | 1：（HTML） |
| `setWindMode` | 関数 | 17639 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17646 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17654 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17662 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17670 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17679 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17712 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17724 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17737 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17745 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17756 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17815 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17822〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17825 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17828 | 1：（トップレベル） |

## LOADING OVERLAY

行 17833〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17836 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17842 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17887〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17898 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17899 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17900 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17901 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17902 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17904 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17909 | 18：`closeMap3d`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib`、`map3dOnGeo`、`map3dOnHeading` ほか12 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17912 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17914 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17918 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17919 | 4：`closeMap3d`、`map3dShowDemFail`、`openMap3d`、`toggleMap3dFollow` |
| `gsiToTerrarium` 📝 | 関数 | 17922 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17934 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17947 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17958 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17964 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17965 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17967 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17975 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 17995 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18017 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18019 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18036 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18049 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18068 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 18077 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 18082 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 18085 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 18104 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 18111 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 18128 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 18129 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18176 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18186 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18196 | 1：（HTML） |
| `MAP3D_CAM_MS` | 定数 | 18206 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18207 | 3：`closeMap3d`、`map3dPaintControls`、`map3dSetFollow` |
| `map3dSetFollow` 📝 | 関数 | 18213 | 4：`map3dOnStopTracking`、`openMap3d`、`resetMap3dView`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18222 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18233 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18249 | 3：`map3dOnGeo`、`map3dOnHeading`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18275 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18280 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18281 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18288 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18296〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18312 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18313 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18323 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18328 | 1：（HTML） |
| `closeWxMap` | 関数 | 18332 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18335 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18341 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18349 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18365 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18375 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18384 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18399 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18409 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18438〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18441 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18444 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18465 | 19：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`layerEditRows`、`loadOutlook` ほか13 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18475 | 1：（トップレベル） |

