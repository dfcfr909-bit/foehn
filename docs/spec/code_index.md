# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,878行／本体の `<script>` は 3261〜20875 行
- トップレベルの宣言 1364（関数 986・定数と状態 378）／ブロック 45
- `code_map.md` に説明があるもの：786／1364（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3262：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3342：STATE（16）
- 行 3544：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3786：DATA FETCH（31）
- 行 4298：GPS（2）
- 行 4335：RENDER MASTER（43）
- 行 4807：HUD（28）
- 行 5175：ABC JUDGMENT（6）
- 行 5254：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6735：SKY COLOR HELPER（1）
- 行 6759：WEATHER EMOJI（12）
- 行 6934：PARTICLES (雨・雪エフェクト)（5）
- 行 7025：時刻選択（18）
- 行 7388：MAP — レイヤー定義（55）
- 行 7843：MAP — 本体（140）
- 行 9294：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9564：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9685：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10278：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10396：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10549：風の流れ（Particle Engine）（13）
- 行 10730：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11253：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11458：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14328：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15246：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16261：検索の履歴（選んだ地点）（8）
- 行 16389：手元の山の検索（#171・第1段階）（33）
- 行 16799：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16937：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17151：FAVORITES（18）
- 行 17462：RANKING（全国山域ランキング）（21）
- 行 17799：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18007：LOCALSTORAGE – 最終地点（2）
- 行 18018：LOADING OVERLAY（2）
- 行 18072：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18385：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18881：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19233：3Dで見る（段1・ADR-0021）（93）
- 行 20115：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（51）
- 行 20652：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20794：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3262〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3273 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3274 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3275 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3276 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3277 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3281 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3301 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3315 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3320 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3342〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3345 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3363 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3378 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3382 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3398 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3413 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3443 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3445 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3446 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3449 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3459 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3460 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3475 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3516 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3522 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3535 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3544〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3568 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3569 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3570 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3571 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3572 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3576 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3577 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3581 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3584 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3600 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3608 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3614 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3624 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3645 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3648 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3670 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3680 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3705 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3740 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3748 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3761 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3786〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3801 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3807 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3809 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3816 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3828 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3849 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3853 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3861 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3867 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3901 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3906 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3908 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4028 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4033 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4070 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4077 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4086 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4109 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4131 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4135 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4149 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4168 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4185 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4194 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4225 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4239 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4240 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4241 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4242 | 1：`processData` |
| `summitGustRange` | 関数 | 4247 | 1：`processData` |
| `processData` 📝 | 関数 | 4252 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4298〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4301 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4326 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4335〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4342 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4372 | 1：`render` |
| `FAV_STEP` | 定数 | 4379 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4381 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4382 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4395 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4396 | 1：`favCircular` |
| `favCount` | 関数 | 4397 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4398 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4400 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4406 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4416 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4425 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4431 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4438 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4440 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4455 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4459 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4460 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4466 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4478 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4483 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4494 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4499 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4506 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4516 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4528 | 0 |
| `saveHome` | 関数 | 4529 | 0 |
| `goHome` | 関数 | 4530 | 0 |
| `currentFavChip` | 関数 | 4534 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4540 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4545 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4591 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4626 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4661 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4674 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4692 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4704 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4716 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4721 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4722 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4724 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4736 | 1：（トップレベル） |

## HUD

行 4807〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4810 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4816 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4822 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4825 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4830 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4835 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4846 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4866 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4871 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4887 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4895 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4913 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4914 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4915 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4925 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4930 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4946 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4947 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4948 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4956 | 1：`peakAt` |
| `peakAt` | 関数 | 4957 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4971 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4999 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5043 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5059 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5138 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5153 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5154 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5175〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5180 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5181 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5183 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5189 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5196 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5240 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5254〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5260 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5261 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5262 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5263 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5264 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5266 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5275 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5276 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5280 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5285 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5294 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5295 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5301 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5302 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5310 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5311 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5312 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5313 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5314 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5316 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5317 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5318 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5321 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5322 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5323 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5331 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5334 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5337 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5339 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5514 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5515 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5516 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5528 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5529 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5530 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5531 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5532 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5535 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5553 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5565 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5577 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5586 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5605 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5620 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5729 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5740 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5865 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5924 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5942 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5946 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5947 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5949 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5952 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5956 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5959 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5972 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5986 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6001 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6044 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6058 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6072 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6075 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6076 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6077 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6078 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6080 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6089 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6130 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6139 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6146 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6311 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6356 | 1：`feelColor` |
| `feelColor` | 関数 | 6366 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6385 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6426 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6434 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6441 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6452 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6469 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6491 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6497 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6506 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6534 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6617 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6665 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6682 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6690 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6713 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6719 | 1：（HTML） |

## SKY COLOR HELPER

行 6735〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6738 | 0 |

## WEATHER EMOJI

行 6759〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6768 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6775 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6794 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6795 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6796 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6805 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6827 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6840 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6853 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6867 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6915 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6929 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6934〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6937 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6940 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6993 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7010 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7018 | 1：`updateParticles` |

## 時刻選択

行 7025〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7040 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7041 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7048 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7056 | 0 |
| `positionScrubLine` 📝 | 関数 | 7062 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7083 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7099 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7121 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7141 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7146 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7152 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7184 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7192 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7202 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7215 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7313 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7345 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7354 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7388〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7393 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7394 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7397 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7410 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7414 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7417 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7512 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7513 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7515 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7519 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7526 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7527 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7534 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7536 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7537 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7539 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7540 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7541 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7542 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7543 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7544 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7545 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7546 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7548 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7549 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7550 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7551 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7552 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7555 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7558 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7559 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7560 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7566 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7574 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7577 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7578 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7583 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7584 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7594 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7608 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7613 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7630 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7631 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7636 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7638 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7698 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7699 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7703 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7704 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7707 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7715 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7730 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7742 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7749 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7829 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7843〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7848 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7853 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7856 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7873 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7877 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7881 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7891 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7906 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7927 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7928 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7929 | 0 |
| `DEM_SRC` 📝 | 定数 | 7932 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7938 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7939 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7942 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7950 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7959 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7983 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7988 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7993 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7995 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8007 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8049 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8052 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8076 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8080 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8103 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8140 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8144 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8164 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8175 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8179 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8195 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8200 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8213 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8233 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8255 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8269 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8273 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8274 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8275 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8278 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8279 | 1：`csCompute` |
| `csPushTime` | 関数 | 8280 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8281 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8284 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8293 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8302 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8304 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8316 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8337 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8351 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8365 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8374 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8380 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8394 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8425 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8426 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8428 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8429 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8430 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8431 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8433 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8434 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8435 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8442 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8448 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8454 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8464 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8478 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8491 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8492 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8493 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8494 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8503 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8517 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8539 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8549 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8553 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8558 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8576 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8577 | 1：`wdPlan` |
| `wd` | 状態 | 8579 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8581 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8591 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8607 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8612 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8614 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8619 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8625 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8647 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8657 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8665 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8675 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8700 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8702 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8706 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8708 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8717 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8739 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8762 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8787 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8798 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8851 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8853 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8868 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8876 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8880 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8883 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8900 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8902 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8907 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8918 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8947 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8949 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8994 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9009 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9042 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9046 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9051 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9076 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9077 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9080 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9081 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9083 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9094 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9119 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9120 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9121 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9122 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9125 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9136 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9143 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9154 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9169 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9174 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9197 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9200 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9214 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9277 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9294〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9311 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9312 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9317 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9321 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9326 | 0 |
| `radarNowWet` | 関数 | 9365 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9373 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9386 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9395 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9427 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9437 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9444 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9473 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9474 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9475 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9476 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9519 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9520 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9531 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9532 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9533 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9534 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9548 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9564〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9579 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9580 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9581 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9582 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9585 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9589 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9590 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9591 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9593 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9599 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9640 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9685〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9700 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9708 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9712 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9714 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9715 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9717 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9718 | 1：`windBand` |
| `windBand` | 関数 | 9719 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9721 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9723 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9724 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9725 | 1：（トップレベル） |
| `windDirName` | 関数 | 9727 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9733 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9743 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9748 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9823 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9842 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9843 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9850 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9857 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9892 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9897 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9905 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9924 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9944 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9961 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10013 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10027 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10028 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10029 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10031 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10032 | 1：`ensureWindField` |
| `windError` | 関数 | 10033 | 1：`ensureWindField` |
| `windClear` | 関数 | 10034 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10038 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10108 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10127 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10142 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10170 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10274 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10278〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10293 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10306 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10310 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10314 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10323 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10337 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10352 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10354 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10370 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10386 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10396〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10410 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10424 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10433 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10440 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10441 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10442 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10444 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10459 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10474 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10489 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10504 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10506 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10522 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10537 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10549〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10562 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10581 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10583 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10594 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10607 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10609 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10624 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10636 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10649 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10655 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10657 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10669 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10673 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10730〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10752 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10771 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10789 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10793 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10804 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10829 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10842 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10848 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10869 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10884 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10887 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10888 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10889 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10894 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10895 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10896 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10897 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10903 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10908 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10912 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10917 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10922 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10928 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10935 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10942 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10951 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10957 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10981 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10991 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10996 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11012 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11065 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11072 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11073 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11077 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11119 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11127 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11129 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11171 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11180 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11253〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11271 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11281 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11294 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11300 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11301 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11303 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11311 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11318 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11326 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11341 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11352 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11427 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11452 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11458〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11482 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11488 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11497 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11513 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11514 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11517 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11540 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11568 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11574 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11619 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11645 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11652 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11751 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11766 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11767 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11966 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11983 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11995 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12003 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12010 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12015 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12016 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12017 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12018 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12019 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12034 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12047 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12076 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12109 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12137 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12155 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12168 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12198 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12208 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12231 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12232 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12264 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12311 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12315 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12333 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12340 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12341 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12366 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12416 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12426 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12427 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12445 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12447 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12460 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12482 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12486 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12495 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12502 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12507 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12508 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12509 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12514 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12529 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12544 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12558 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12562 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12575 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12595 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12605 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12614 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12628 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12655 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12751 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12769 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12809 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12821 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12833 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12835 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12840 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12850 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12878 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12907 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12938 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12947 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12957 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12962 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12970 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12971 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12977 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12984 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12991 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12993 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13018 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13033 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13034 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13035 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13036 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13040 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13049 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13061 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13077 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13153 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13154 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13155 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13156 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13157 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13158 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13160 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13165 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13181 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13190 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13196 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13205 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13213 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13272 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13273 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13274 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13275 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13280 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13297 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13308 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13313 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13322 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13363 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13404 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13412 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13430 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13435 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13441 | 1：（HTML） |
| `stepMapTime` | 関数 | 13442 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13443 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13455 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13456 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13457 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13464 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13468 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13473 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13476 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13479 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13485 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13486 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13491 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13554 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13555 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13558 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13571 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13605 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13615 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13627 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13634 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13640 | 1：`blendChips` |
| `blendChips` | 関数 | 13649 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13656 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13657 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13664 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13685 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13690 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13718 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13726 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13734 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13823 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13845 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13863 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13869 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13876 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13896 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13904 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13911 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13925 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13933 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13954 | 1：（HTML） |
| `sectionLayers` | 関数 | 13958 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13959 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13961 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13970 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13979 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13987 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14009 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14021 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14022 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14023 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14024 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14025 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14028 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14031 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14036 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14050 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14073 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14084 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14107 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14113 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14123 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14130 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14145 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14148 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14160 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14192 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14203 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14210 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14217 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14226 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14258 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14328〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14331 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14332 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14335 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14349 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14357 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14363 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14390 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14399 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14403 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14430 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14433 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14439 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14471 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14477 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14516 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14520 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14527 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14553 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14563 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14567 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14592 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14593 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14594 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14598 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14602 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14612 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14619 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14641 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14648 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14655 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14678 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14681 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14682 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14711 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14727 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14737 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14742 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14748 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14753 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14761 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14763 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14764 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14766 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14773 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14812 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14856 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14861 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14868 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14886 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14893 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14908 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14911 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14935 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14940 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14999 | 1：（HTML） |
| `AREA_LS` | 定数 | 15014 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15015 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15016 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15017 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15019 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15026 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15031 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15041 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15056 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15066 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15071 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15076 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15081 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15082 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15083 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15161 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15174 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15216 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15231 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15238 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15246〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15272 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15273 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15279 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15284 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15290 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15297 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15319 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15337 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15339 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15345 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15351 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15369 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15388 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15401 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15419 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15441 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15474 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15506 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15525 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15531 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15548 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15556 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15565 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15576 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15588 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15598 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15634 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15635 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15636 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15639 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15645 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15646 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15652 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15694 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15695 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15696 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15702 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15707 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15781 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15782 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15787 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15799 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15803 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15811 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15828 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15829 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15843 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15861 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15913 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15934 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15938 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15942 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15961 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15964 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15977 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15978 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16004 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16021 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16024 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16030 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16091 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16092 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16109 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16232 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16233 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16234 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16241 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16261〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16269 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16270 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16272 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16279 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16283 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16287 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16297 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16306 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16389〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16397 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16407 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16415 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16416 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16426 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16441 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16456 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16463 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16467 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16473 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16484 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16503 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16531 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16538 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16548 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16553 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16560 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16563 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16571 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16577 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16586 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16601 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16606 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16617 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16623 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16633 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16650 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16686 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16696 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16712 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16713 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16789 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16790 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16799〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16804 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16809 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16814 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16818 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16829 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16830 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16842 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16863 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16866 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16880 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16901 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16937〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16947 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16950 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16953 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16954 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16955 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16956 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16957 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16960 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16986 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16987 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16988 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16989 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16994 | 1：`utmResult` |
| `utmResult` | 関数 | 16999 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17006 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17030 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17042 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17076 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17089 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17097 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17139 | 1：（HTML） |

## FAVORITES

行 17151〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17154 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17158 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17171 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17172 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17173 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17174 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17175 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17177 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17182 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17191 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17194 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17195 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17256 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17288 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17292 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17298 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17302 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17451 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17462〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17468 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17469 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17470 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17473 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17474 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17477 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17486 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17491 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17516 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17559 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17568 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17591 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17629 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17630 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17635 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17645 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17729 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17738 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17773 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17783 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17795 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17799〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17815 | 1：（HTML） |
| `setWindMode` | 関数 | 17824 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17831 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17839 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17847 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17855 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17864 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17897 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17909 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17922 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17930 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17941 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18000 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18007〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18010 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18013 | 1：（トップレベル） |

## LOADING OVERLAY

行 18018〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18021 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18027 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18072〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18079 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18385〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18391 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18392 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18394 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18395 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18396 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18397 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18398 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18399 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18400 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18401 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18404 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18409 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18432 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18440 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18445 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18449 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18459 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18460 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18466 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18473 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18499 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18507 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18508 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18515 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18522 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18533 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18540 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18548 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18557 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18558 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18592 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18627 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18646 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18652 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18667 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18670 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18671 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18677 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18680 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18687 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18692 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18708 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18717 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18726 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18728 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18735 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18749 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18754 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18760 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18767 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18770 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18785 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18826 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18837 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18843 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18872 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18881〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18887 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18888 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18889 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18890 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18891 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18892 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18894 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18895 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18896 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18904 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18915 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18940 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18947 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18950 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18954 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18964 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18967 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18980 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18986 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18993 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18995 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19015 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19044 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19095 | 1：`recLayer` |
| `recLayer` | 関数 | 19105 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19110 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19117 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19127 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19128 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19132 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19162 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19168 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19183 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19191 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19192 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19207 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19215 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19233〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19244 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19245 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19246 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19247 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19248 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19250 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19256 | 38：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか32 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19260 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19262 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19266 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19267 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19270 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19282 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19295 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19306 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19312 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19313 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19315 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19323 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19343 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19365 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19367 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19384 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19397 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19416 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19431 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19435 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19436 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19444 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19457 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19477 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19479 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19487 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19507 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19508 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19518 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19519 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19520 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19523 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19566 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19578 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19582 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19583 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19585 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19586 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19587 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19588 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19589 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19638 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19650 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19655 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19661 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19662 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19666 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19682 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19702 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19715 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19716 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19737 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19738 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19793 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19807 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19820 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19834 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19846 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19847 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19853 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19861 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19884 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19899 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19900 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19901 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19911 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19914 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19918 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19928 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19934 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19943 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19944 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19958 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19971 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19985 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20001 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20022 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20023 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20034 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20037 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20041 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20061 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20091 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20097 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20098 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20107 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20115〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20123 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20237 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20238 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20239 | 31：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか25 |
| `isPanoOpen` | 関数 | 20241 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20242 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20243 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20245 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20254 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20262 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20278 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20317 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20318 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 20329 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20332 | 13：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか7 |
| `panoDrawNow` 📝 | 関数 | 20333 | 1：`panoDraw` |
| `panoRidges` 📝 | 関数 | 20382 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoName` | 関数 | 20399 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 20401 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 20405 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 20407 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20435 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20436 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 20437 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20442 | 3：`panoCamOrient`、`panoDrawCam`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20443 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20460 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20461 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20466 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20484 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20498 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20502 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20516 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20521 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20525 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20536 | 12：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか6 |
| `panoZoom` | 関数 | 20552 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20560 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20561 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 20564 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 20565 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 20572 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 20576 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 20577 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 20578 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 20586 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 20592 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 20598 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20616 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20622 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20623 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20652〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20668 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20669 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20679 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20684 | 1：（HTML） |
| `closeWxMap` | 関数 | 20688 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20691 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20697 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20705 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20721 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20731 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20740 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20755 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20765 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20794〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20797 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20800 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20821 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20831 | 1：（トップレベル） |

