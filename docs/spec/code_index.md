# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,908行／本体の `<script>` は 3262〜20905 行
- トップレベルの宣言 1367（関数 989・定数と状態 378）／ブロック 45
- `code_map.md` に説明があるもの：789／1367（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3263：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3343：STATE（16）
- 行 3545：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3787：DATA FETCH（31）
- 行 4299：GPS（2）
- 行 4336：RENDER MASTER（43）
- 行 4808：HUD（28）
- 行 5176：ABC JUDGMENT（6）
- 行 5255：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6736：SKY COLOR HELPER（1）
- 行 6760：WEATHER EMOJI（12）
- 行 6935：PARTICLES (雨・雪エフェクト)（5）
- 行 7026：時刻選択（18）
- 行 7389：MAP — レイヤー定義（55）
- 行 7844：MAP — 本体（140）
- 行 9295：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9565：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9686：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10279：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10397：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10550：風の流れ（Particle Engine）（13）
- 行 10731：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11254：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11459：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14329：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15247：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16262：検索の履歴（選んだ地点）（8）
- 行 16390：手元の山の検索（#171・第1段階）（33）
- 行 16800：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16938：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17152：FAVORITES（18）
- 行 17463：RANKING（全国山域ランキング）（21）
- 行 17800：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18008：LOCALSTORAGE – 最終地点（2）
- 行 18019：LOADING OVERLAY（2）
- 行 18073：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18386：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18882：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19234：3Dで見る（段1・ADR-0021）（93）
- 行 20116：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（54）
- 行 20682：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20824：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3263〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3274 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3275 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3276 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3277 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3278 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3282 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3302 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3316 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3321 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3343〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3346 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3364 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3379 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3383 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3399 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3414 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3444 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3446 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3447 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3450 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3460 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3461 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3476 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3517 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3523 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3536 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3545〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3569 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3570 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3571 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3572 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3573 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3577 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3578 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3582 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3585 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3601 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3609 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3615 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3625 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3646 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3649 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3671 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3681 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3706 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3741 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3749 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3762 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3787〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3802 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3808 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3810 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3817 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3829 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3850 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3854 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3862 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3868 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3902 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3907 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3909 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4029 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4034 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4071 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4078 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4087 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4110 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4132 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4136 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4150 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4169 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4186 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4195 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4226 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4240 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4241 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4242 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4243 | 1：`processData` |
| `summitGustRange` | 関数 | 4248 | 1：`processData` |
| `processData` 📝 | 関数 | 4253 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4299〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4302 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4327 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4336〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4343 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4373 | 1：`render` |
| `FAV_STEP` | 定数 | 4380 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4382 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4383 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4396 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4397 | 1：`favCircular` |
| `favCount` | 関数 | 4398 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4399 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4401 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4407 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4417 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4426 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4432 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4439 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4441 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4456 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4460 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4461 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4467 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4479 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4484 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4495 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4500 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4507 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4517 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4529 | 0 |
| `saveHome` | 関数 | 4530 | 0 |
| `goHome` | 関数 | 4531 | 0 |
| `currentFavChip` | 関数 | 4535 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4541 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4546 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4592 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4627 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4662 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4675 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4693 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4705 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4717 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4722 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4723 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4725 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4737 | 1：（トップレベル） |

## HUD

行 4808〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4811 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4817 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4823 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4826 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4831 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4836 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4847 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4867 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4872 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4888 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4896 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4914 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4915 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4916 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4926 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4931 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4947 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4948 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4949 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4957 | 1：`peakAt` |
| `peakAt` | 関数 | 4958 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4972 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5000 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5044 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5060 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5139 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5154 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5155 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5176〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5181 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5182 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5184 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5190 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5197 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5241 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5255〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5261 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5262 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5263 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5264 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5265 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5267 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5276 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5277 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5281 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5286 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5295 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5296 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5302 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5303 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5311 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5312 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5313 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5314 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5315 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5317 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5318 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5319 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5322 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5323 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5324 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5332 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5335 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5338 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5340 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5515 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5516 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5517 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5529 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5530 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5531 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5532 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5533 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5536 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5554 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5566 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5578 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5587 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5606 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5621 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5730 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5741 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5866 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5925 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5943 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5947 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5948 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5950 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5953 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5957 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5960 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5973 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5987 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6002 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6045 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6059 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6073 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6076 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6077 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6078 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6079 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6081 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6090 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6131 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6140 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6147 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6312 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6357 | 1：`feelColor` |
| `feelColor` | 関数 | 6367 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6386 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6427 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6435 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6442 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6453 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6470 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6492 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6498 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6507 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6535 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6618 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6666 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6683 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6691 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6714 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6720 | 1：（HTML） |

## SKY COLOR HELPER

行 6736〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6739 | 0 |

## WEATHER EMOJI

行 6760〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6769 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6776 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6795 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6796 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6797 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6806 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6828 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6841 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6854 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6868 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6916 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6930 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6935〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6938 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6941 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6994 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7011 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7019 | 1：`updateParticles` |

## 時刻選択

行 7026〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7041 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7042 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7049 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7057 | 0 |
| `positionScrubLine` 📝 | 関数 | 7063 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7084 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7100 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7122 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7142 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7147 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7153 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7185 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7193 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7203 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7216 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7314 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7346 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7355 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7389〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7394 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7395 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7398 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7411 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7415 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7418 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7513 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7514 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7516 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7520 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7527 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7528 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7535 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7537 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7538 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7540 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7541 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7542 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7543 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7544 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7545 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7546 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7547 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7549 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7550 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7551 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7552 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7553 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7556 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7559 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7560 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7561 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7567 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7575 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7578 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7579 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7584 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7585 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7595 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7609 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7614 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7631 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7632 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7637 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7639 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7699 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7700 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7704 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7705 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7708 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7716 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7731 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7743 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7750 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7830 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7844〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7849 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7854 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7857 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7874 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7878 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7882 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7892 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7907 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7928 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7929 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7930 | 0 |
| `DEM_SRC` 📝 | 定数 | 7933 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7939 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7940 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7943 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7951 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7960 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7984 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7989 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7994 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7996 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8008 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8050 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8053 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8077 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8081 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8104 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8141 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8145 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8165 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8176 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8180 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8196 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8201 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8214 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8234 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8256 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8270 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8274 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8275 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8276 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8279 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8280 | 1：`csCompute` |
| `csPushTime` | 関数 | 8281 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8282 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8285 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8294 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8303 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8305 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8317 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8338 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8352 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8366 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8375 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8381 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8395 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8426 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8427 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8429 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8430 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8431 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8432 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8434 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8435 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8436 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8443 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8449 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8455 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8465 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8479 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8492 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8493 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8494 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8495 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8504 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8518 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8540 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8550 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8554 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8559 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8577 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8578 | 1：`wdPlan` |
| `wd` | 状態 | 8580 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8582 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8592 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8608 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8613 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8615 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8620 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8626 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8648 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8658 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8666 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8676 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8701 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8703 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8707 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8709 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8718 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8740 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8763 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8788 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8799 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8852 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8854 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8869 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8877 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8881 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8884 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8901 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8903 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8908 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8919 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8948 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8950 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8995 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9010 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9043 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9047 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9052 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9077 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9078 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9081 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9082 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9084 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9095 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9120 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9121 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9122 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9123 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9126 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9137 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9144 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9155 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9170 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9175 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9198 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9201 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9215 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9278 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9295〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9312 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9313 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9318 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9322 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9327 | 0 |
| `radarNowWet` | 関数 | 9366 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9374 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9387 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9396 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9428 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9438 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9445 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9474 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9475 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9476 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9477 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9520 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9521 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9532 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9533 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9534 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9535 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9549 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9565〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9580 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9581 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9582 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9583 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9586 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9590 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9591 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9592 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9594 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9600 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9641 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9686〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9701 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9709 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9713 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9715 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9716 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9718 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9719 | 1：`windBand` |
| `windBand` | 関数 | 9720 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9722 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9724 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9725 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9726 | 1：（トップレベル） |
| `windDirName` | 関数 | 9728 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9734 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9744 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9749 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9824 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9843 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9844 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9851 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9858 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9893 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9898 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9906 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9925 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9945 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9962 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10014 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10028 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10029 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10030 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10032 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10033 | 1：`ensureWindField` |
| `windError` | 関数 | 10034 | 1：`ensureWindField` |
| `windClear` | 関数 | 10035 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10039 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10109 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10128 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10143 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10171 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10275 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10279〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10294 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10307 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10311 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10315 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10324 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10338 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10353 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10355 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10371 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10387 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10397〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10411 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10425 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10434 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10441 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10442 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10443 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10445 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10460 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10475 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10490 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10505 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10507 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10523 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10538 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10550〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10563 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10582 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10584 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10595 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10608 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10610 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10625 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10637 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10650 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10656 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10658 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10670 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10674 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10731〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10753 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10772 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10790 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10794 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10805 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10830 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10843 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10849 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10870 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10885 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10888 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10889 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10890 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10895 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10896 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10897 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10898 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10904 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10909 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10913 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10918 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10923 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10929 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10936 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10943 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10952 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10958 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10982 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10992 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10997 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11013 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11066 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11073 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11074 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11078 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11120 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11128 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11130 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11172 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11181 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11254〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11272 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11282 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11295 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11301 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11302 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11304 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11312 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11319 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11327 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11342 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11353 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11428 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11453 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11459〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11483 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11489 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11498 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11514 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11515 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11518 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11541 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11569 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11575 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11620 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11646 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11653 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11752 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11767 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11768 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11967 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11984 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11996 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12004 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12011 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12016 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12017 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12018 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12019 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12020 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12035 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12048 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12077 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12110 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12138 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12156 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12169 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12199 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12209 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12232 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12233 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12265 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12312 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12316 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12334 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12341 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12342 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12367 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12417 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12427 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12428 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12446 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12448 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12461 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12483 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12487 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12496 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12503 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12508 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12509 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12510 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12515 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12530 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12545 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12559 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12563 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12576 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12596 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12606 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12615 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12629 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12656 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12752 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12770 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12810 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12822 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12834 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12836 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12841 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12851 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12879 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12908 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12939 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12948 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12958 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12963 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12971 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12972 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12978 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12985 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12992 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12994 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13019 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13034 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13035 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13036 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13037 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13041 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13050 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13062 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13078 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13154 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13155 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13156 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13157 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13158 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13159 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13161 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13166 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13182 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13191 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13197 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13206 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13214 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13273 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13274 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13275 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13276 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13281 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13298 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13309 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13314 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13323 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13364 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13405 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13413 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13431 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13436 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13442 | 1：（HTML） |
| `stepMapTime` | 関数 | 13443 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13444 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13456 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13457 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13458 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13465 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13469 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13474 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13477 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13480 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13486 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13487 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13492 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13555 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13556 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13559 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13572 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13606 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13616 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13628 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13635 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13641 | 1：`blendChips` |
| `blendChips` | 関数 | 13650 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13657 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13658 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13665 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13686 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13691 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13719 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13727 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13735 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13824 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13846 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13864 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13870 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13877 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13897 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13905 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13912 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13926 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13934 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13955 | 1：（HTML） |
| `sectionLayers` | 関数 | 13959 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13960 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13962 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13971 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13980 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13988 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14010 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14022 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14023 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14024 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14025 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14026 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14029 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14032 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14037 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14051 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14074 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14085 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14108 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14114 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14124 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14131 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14146 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14149 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14161 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14193 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14204 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14211 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14218 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14227 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14259 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14329〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14332 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14333 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14336 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14350 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14358 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14364 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14391 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14400 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14404 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14431 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14434 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14440 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14472 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14478 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14517 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14521 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14528 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14554 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14564 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14568 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14593 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14594 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14595 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14599 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14603 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14613 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14620 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14642 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14649 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14656 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14679 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14682 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14683 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14712 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14728 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14738 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14743 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14749 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14754 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14762 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14764 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14765 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14767 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14774 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14813 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14857 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14862 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14869 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14887 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14894 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14909 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14912 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14936 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14941 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15000 | 1：（HTML） |
| `AREA_LS` | 定数 | 15015 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15016 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15017 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15018 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15020 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15027 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15032 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15042 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15057 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15067 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15072 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15077 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15082 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15083 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15084 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15162 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15175 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15217 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15232 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15239 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15247〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15273 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15274 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15280 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15285 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15291 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15298 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15320 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15338 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15340 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15346 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15352 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15370 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15389 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15402 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15420 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15442 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15475 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15507 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15526 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15532 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15549 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15557 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15566 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15577 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15589 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15599 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15635 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15636 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15637 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15640 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15646 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15647 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15653 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15695 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15696 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15697 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15703 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15708 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15782 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15783 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15788 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15800 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15804 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15812 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15829 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15830 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15844 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15862 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15914 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15935 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15939 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15943 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15962 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15965 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15978 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15979 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16005 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16022 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16025 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16031 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16092 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16093 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16110 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16233 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16234 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16235 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16242 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16262〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16270 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16271 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16273 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16280 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16284 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16288 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16298 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16307 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16390〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16398 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16408 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16416 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16417 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16427 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16442 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16457 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16464 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16468 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16474 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16485 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16504 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16532 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16539 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16549 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16554 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16561 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16564 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16572 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16578 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16587 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16602 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16607 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16618 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16624 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16634 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16651 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16687 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16697 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16713 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16714 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16790 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16791 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16800〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16805 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16810 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16815 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16819 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16830 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16831 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16843 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16864 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16867 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16881 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16902 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16938〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16948 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16951 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16954 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16955 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16956 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16957 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16958 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16961 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16987 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16988 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16989 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16990 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16995 | 1：`utmResult` |
| `utmResult` | 関数 | 17000 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17007 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17031 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17043 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17077 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17090 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17098 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17140 | 1：（HTML） |

## FAVORITES

行 17152〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17155 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17159 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17172 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17173 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17174 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17175 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17176 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17178 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17183 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17192 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17195 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17196 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17257 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17289 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17293 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17299 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17303 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17452 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17463〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17469 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17470 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17471 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17474 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17475 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17478 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17487 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17492 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17517 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17560 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17569 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17592 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17630 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17631 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17636 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17646 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17730 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17739 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17774 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17784 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17796 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17800〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17816 | 1：（HTML） |
| `setWindMode` | 関数 | 17825 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17832 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17840 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17848 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17856 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17865 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17898 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17910 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17923 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17931 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17942 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18001 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18008〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18011 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18014 | 1：（トップレベル） |

## LOADING OVERLAY

行 18019〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18022 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18028 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18073〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18080 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18386〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18392 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18393 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18395 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18396 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18397 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18398 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18399 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18400 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18401 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18402 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18405 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18410 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18433 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18441 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18446 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18450 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18460 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18461 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18467 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18474 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18500 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18508 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18509 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18516 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18523 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18534 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18541 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18549 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18558 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18559 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18593 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18628 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18647 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18653 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18668 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18671 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18672 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18678 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18681 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18688 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18693 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18709 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18718 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18727 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18729 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18736 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18750 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18755 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18761 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18768 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18771 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18786 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18827 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18838 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18844 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18873 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18882〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18888 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18889 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18890 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18891 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18892 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18893 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18895 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18896 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18897 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18905 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18916 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18941 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18948 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18951 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18955 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18965 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18968 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18981 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18987 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18994 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18996 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19016 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19045 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19096 | 1：`recLayer` |
| `recLayer` | 関数 | 19106 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19111 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19118 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19128 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19129 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19133 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19163 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19169 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19184 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19192 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19193 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19208 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19216 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19234〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19245 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19246 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19247 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19248 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19249 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19251 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19257 | 38：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか32 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19261 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19263 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19267 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19268 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19271 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19283 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19296 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19307 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19313 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19314 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19316 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19324 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19344 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19366 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19368 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19385 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19398 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19417 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19432 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19436 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19437 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19445 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19458 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19478 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19480 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19488 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19508 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19509 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19519 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19520 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19521 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19524 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19567 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19579 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19583 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19584 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19586 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19587 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19588 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19589 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19590 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19639 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19651 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19656 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19662 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19663 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19667 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19683 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19703 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19716 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19717 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19738 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19739 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19794 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19808 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19821 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19835 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19847 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19848 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19854 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19862 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19885 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19900 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19901 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19902 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19912 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19915 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19919 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19929 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19935 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19944 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19945 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19959 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19972 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19986 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20002 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20023 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20024 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20035 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20038 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20042 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20062 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20092 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20098 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20099 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20108 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20116〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20124 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20245 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20246 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20247 | 33：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか27 |
| `isPanoOpen` | 関数 | 20249 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20250 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20251 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20253 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20262 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20270 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20286 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20325 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20326 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 20338 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20341 | 14：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか8 |
| `panoDrawNow` 📝 | 関数 | 20342 | 1：`panoDraw` |
| `panoRidges` 📝 | 関数 | 20393 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 20411 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 20422 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 20423 | 1：（HTML） |
| `panoName` | 関数 | 20424 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 20426 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 20430 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 20432 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20462 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20463 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 20464 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20469 | 3：`panoCamOrient`、`panoDrawCam`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20470 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20487 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20488 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20493 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20511 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20525 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20529 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20543 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20548 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20552 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20564 | 13：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか7 |
| `panoZoom` | 関数 | 20582 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20590 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20591 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 20594 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 20595 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 20602 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 20606 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 20607 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 20608 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 20616 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 20622 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 20628 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20646 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20652 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20653 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20682〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20698 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20699 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20709 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20714 | 1：（HTML） |
| `closeWxMap` | 関数 | 20718 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20721 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20727 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20735 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20751 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20761 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20770 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20785 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20795 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20824〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20827 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20830 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20851 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20861 | 1：（トップレベル） |

