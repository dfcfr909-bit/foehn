# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,817行／本体の `<script>` は 3257〜20814 行
- トップレベルの宣言 1353（関数 975・定数と状態 378）／ブロック 45
- `code_map.md` に説明があるもの：777／1353（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3258：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3338：STATE（16）
- 行 3540：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3782：DATA FETCH（31）
- 行 4294：GPS（2）
- 行 4331：RENDER MASTER（43）
- 行 4803：HUD（28）
- 行 5171：ABC JUDGMENT（6）
- 行 5250：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6731：SKY COLOR HELPER（1）
- 行 6755：WEATHER EMOJI（12）
- 行 6930：PARTICLES (雨・雪エフェクト)（5）
- 行 7021：時刻選択（18）
- 行 7384：MAP — レイヤー定義（55）
- 行 7839：MAP — 本体（140）
- 行 9290：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9560：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9681：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10274：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10392：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10545：風の流れ（Particle Engine）（13）
- 行 10726：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11249：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11454：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14324：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15242：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16257：検索の履歴（選んだ地点）（8）
- 行 16385：手元の山の検索（#171・第1段階）（33）
- 行 16795：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16933：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17147：FAVORITES（18）
- 行 17458：RANKING（全国山域ランキング）（21）
- 行 17795：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18003：LOCALSTORAGE – 最終地点（2）
- 行 18014：LOADING OVERLAY（2）
- 行 18068：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18381：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18877：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19229：3Dで見る（段1・ADR-0021）（93）
- 行 20111：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（40）
- 行 20591：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20733：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3258〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3269 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3270 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3271 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3272 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3273 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3277 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3297 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3311 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3316 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3338〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3341 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3359 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3374 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3378 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3394 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3409 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3439 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3441 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3442 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3445 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3455 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3456 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3471 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3512 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3518 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3531 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3540〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3564 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3565 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3566 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3567 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3568 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3572 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3573 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3577 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3580 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3596 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3604 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3610 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3620 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3641 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3644 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3666 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3676 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3701 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3736 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3744 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3757 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3782〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3797 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3803 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3805 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3812 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3824 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3845 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3849 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3857 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3863 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3897 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3902 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3904 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4024 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4029 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4066 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4073 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4082 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4105 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4127 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4131 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4145 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4164 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4181 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4190 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4221 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4235 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4236 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4237 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4238 | 1：`processData` |
| `summitGustRange` | 関数 | 4243 | 1：`processData` |
| `processData` 📝 | 関数 | 4248 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4294〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4297 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4322 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4338 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4368 | 1：`render` |
| `FAV_STEP` | 定数 | 4375 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4377 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4378 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4391 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4392 | 1：`favCircular` |
| `favCount` | 関数 | 4393 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4394 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4396 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4402 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4412 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4421 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4427 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4434 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4436 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4451 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4455 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4456 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4462 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4474 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4479 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4490 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4495 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4502 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4512 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4524 | 0 |
| `saveHome` | 関数 | 4525 | 0 |
| `goHome` | 関数 | 4526 | 0 |
| `currentFavChip` | 関数 | 4530 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4536 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4541 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4587 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4622 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4657 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4670 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4688 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4700 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4712 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4717 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4718 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4720 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4732 | 1：（トップレベル） |

## HUD

行 4803〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4806 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4812 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4818 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4821 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4826 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4831 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4842 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4862 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4867 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4883 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4891 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4909 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4910 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4911 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4921 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4926 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4942 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4943 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4944 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4952 | 1：`peakAt` |
| `peakAt` | 関数 | 4953 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4967 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4995 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5039 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5055 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5134 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5149 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5150 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5171〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5176 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5177 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5179 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5185 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5192 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5236 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5250〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5256 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5257 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5258 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5259 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5260 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5262 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5271 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5272 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5276 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5281 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5290 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5291 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5297 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5298 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5306 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5307 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5308 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5309 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5310 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5312 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5313 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5314 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5317 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5318 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5319 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5327 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5330 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5333 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5335 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5510 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5511 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5512 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5524 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5525 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5526 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5527 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5528 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5531 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5549 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5561 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5573 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5582 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5601 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5616 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5725 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5736 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5861 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5920 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5938 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5942 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5943 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5945 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5948 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5952 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5955 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5968 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5982 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5997 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6040 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6054 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6068 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6071 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6072 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6073 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6074 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6076 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6085 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6126 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6135 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6142 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6307 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6352 | 1：`feelColor` |
| `feelColor` | 関数 | 6362 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6381 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6422 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6430 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6437 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6448 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6465 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6487 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6493 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6502 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6530 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6613 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6661 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6678 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6686 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6709 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6715 | 1：（HTML） |

## SKY COLOR HELPER

行 6731〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6734 | 0 |

## WEATHER EMOJI

行 6755〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6764 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6771 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6790 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6791 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6792 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6801 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6823 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6836 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6849 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6863 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6911 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6925 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6930〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6933 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6936 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6989 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7006 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7014 | 1：`updateParticles` |

## 時刻選択

行 7021〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7036 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7037 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7044 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7052 | 0 |
| `positionScrubLine` 📝 | 関数 | 7058 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7079 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7095 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7117 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7137 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7142 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7148 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7180 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7188 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7198 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7211 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7309 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7341 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7350 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7384〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7389 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7390 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7393 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7406 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7410 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7413 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7508 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7509 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7511 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7515 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7522 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7523 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7530 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7532 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7533 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7535 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7536 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7537 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7538 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7539 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7540 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7541 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7542 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7544 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7545 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7546 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7547 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7548 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7551 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7554 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7555 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7556 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7562 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7570 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7573 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7574 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7579 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7580 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7590 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7604 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7609 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7626 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7627 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7632 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7634 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7694 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7695 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7699 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7700 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7703 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7711 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7726 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7738 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7745 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7825 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7839〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7844 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7849 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7852 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7869 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7873 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7877 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7887 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7902 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7923 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7924 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7925 | 0 |
| `DEM_SRC` 📝 | 定数 | 7928 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7934 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7935 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7938 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7946 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7955 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7979 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7984 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7989 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7991 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8003 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8045 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8048 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8072 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8076 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8099 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8136 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8140 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8160 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8171 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8175 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8191 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8196 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8209 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8229 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8251 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8265 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8269 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8270 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8271 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8274 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8275 | 1：`csCompute` |
| `csPushTime` | 関数 | 8276 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8277 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8280 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8289 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8298 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8300 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8312 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8333 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8347 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8361 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8370 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8376 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8390 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8421 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8422 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8424 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8425 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8426 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8427 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8429 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8430 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8431 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8438 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8444 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8450 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8460 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8474 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8487 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8488 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8489 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8490 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8499 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8513 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8535 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8545 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8549 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8554 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8572 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8573 | 1：`wdPlan` |
| `wd` | 状態 | 8575 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8577 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8587 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8603 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8608 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8610 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8615 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8621 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8643 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8653 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8661 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8671 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8696 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8698 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8702 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8704 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8713 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8735 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8758 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8783 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8794 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8847 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8849 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8864 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8872 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8876 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8879 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8896 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8898 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8903 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8914 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8943 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8945 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8990 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9005 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9038 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9042 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9047 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9072 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9073 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9076 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9077 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9079 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9090 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9115 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9116 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9117 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9118 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9121 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9132 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9139 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9150 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9165 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9170 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9193 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9196 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9210 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9273 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9290〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9307 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9308 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9313 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9317 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9322 | 0 |
| `radarNowWet` | 関数 | 9361 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9369 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9382 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9391 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9423 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9433 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9440 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9469 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9470 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9471 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9472 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9515 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9516 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9527 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9528 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9529 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9530 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9544 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9560〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9575 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9576 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9577 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9578 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9581 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9585 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9586 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9587 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9589 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9595 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9636 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9681〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9696 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9704 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9708 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9710 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9711 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9713 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9714 | 1：`windBand` |
| `windBand` | 関数 | 9715 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9717 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9719 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9720 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9721 | 1：（トップレベル） |
| `windDirName` | 関数 | 9723 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9729 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9739 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9744 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9819 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9838 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9839 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9846 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9853 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9888 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9893 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9901 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9920 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9940 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9957 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10009 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10023 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10024 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10025 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10027 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10028 | 1：`ensureWindField` |
| `windError` | 関数 | 10029 | 1：`ensureWindField` |
| `windClear` | 関数 | 10030 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10034 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10104 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10123 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10138 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10166 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10270 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10274〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10289 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10302 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10306 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10310 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10319 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10333 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10348 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10350 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10366 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10382 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10392〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10406 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10420 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10429 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10436 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10437 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10438 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10440 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10455 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10470 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10485 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10500 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10502 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10518 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10533 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10545〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10558 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10577 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10579 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10590 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10603 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10605 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10620 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10632 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10645 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10651 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10653 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10665 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10669 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10726〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10748 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10767 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10785 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10789 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10800 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10825 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10838 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10844 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10865 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10880 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10883 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10884 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10885 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10890 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10891 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10892 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10893 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10899 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10904 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10908 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10913 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10918 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10924 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10931 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10938 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10947 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10953 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10977 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10987 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10992 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11008 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11061 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11068 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11069 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11073 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11115 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11123 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11125 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11167 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11176 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11249〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11267 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11277 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11290 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11296 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11297 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11299 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11307 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11314 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11322 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11337 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11348 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11423 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11448 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11454〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11478 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11484 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11493 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11509 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11510 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11513 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11536 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11564 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11570 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11615 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11641 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11648 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11747 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11762 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11763 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11962 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11979 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11991 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11999 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12006 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12011 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12012 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12013 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12014 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12015 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12030 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12043 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12072 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12105 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12133 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12151 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12164 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12194 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12204 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12227 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12228 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12260 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12307 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12311 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12329 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12336 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12337 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12362 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12412 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12422 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12423 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12441 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12443 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12456 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12478 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12482 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12491 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12498 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12503 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12504 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12505 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12510 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12525 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12540 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12554 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12558 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12571 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12591 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12601 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12610 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12624 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12651 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12747 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12765 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12805 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12817 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12829 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12831 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12836 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12846 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12874 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12903 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12934 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12943 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12953 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12958 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12966 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12967 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12973 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12980 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12987 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12989 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13014 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13029 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13030 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13031 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13032 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13036 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13045 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13057 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13073 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13149 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13150 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13151 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13152 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13153 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13154 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13156 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13161 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13177 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13186 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13192 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13201 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13209 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13268 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13269 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13270 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13271 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13276 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13293 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13304 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13309 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13318 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13359 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13400 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13408 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13426 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13431 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13437 | 1：（HTML） |
| `stepMapTime` | 関数 | 13438 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13439 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13451 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13452 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13453 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13460 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13464 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13469 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13472 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13475 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13481 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13482 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13487 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13550 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13551 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13554 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13567 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13601 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13611 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13623 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13630 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13636 | 1：`blendChips` |
| `blendChips` | 関数 | 13645 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13652 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13653 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13660 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13681 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13686 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13714 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13722 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13730 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13819 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13841 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13859 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13865 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13872 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13892 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13900 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13907 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13921 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13929 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13950 | 1：（HTML） |
| `sectionLayers` | 関数 | 13954 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13955 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13957 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13966 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13975 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13983 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14005 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14017 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14018 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14019 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14020 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14021 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14024 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14027 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14032 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14046 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14069 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14080 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14103 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14109 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14119 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14126 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14141 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14144 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14156 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14188 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14199 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14206 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14213 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14222 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14254 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14324〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14327 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14328 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14331 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14345 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14353 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14359 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14386 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14395 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14399 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14426 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14429 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14435 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14467 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14473 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14512 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14516 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14523 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14549 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14559 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14563 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14588 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14589 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14590 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14594 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14598 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14608 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14615 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14637 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14644 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14651 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14674 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14677 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14678 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14707 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14723 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14733 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14738 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14744 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14749 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14757 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14759 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14760 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14762 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14769 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14808 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14852 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14857 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14864 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14882 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14889 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14904 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14907 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14931 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14936 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14995 | 1：（HTML） |
| `AREA_LS` | 定数 | 15010 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15011 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15012 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15013 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15015 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15022 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15027 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15037 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15052 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15062 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15067 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15072 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15077 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15078 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15079 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15157 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15170 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15212 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15227 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15234 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15242〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15268 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15269 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15275 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15280 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15286 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15293 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15315 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15333 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15335 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15341 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15347 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15365 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15384 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15397 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15415 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15437 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15470 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15502 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15521 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15527 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15544 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15552 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15561 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15572 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15584 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15594 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15630 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15631 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15632 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15635 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15641 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15642 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15648 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15690 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15691 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15692 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15698 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15703 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15777 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15778 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15783 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15795 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15799 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15807 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15824 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15825 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15839 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15857 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15909 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15930 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15934 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15938 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15957 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15960 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15973 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15974 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16000 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16017 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16020 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16026 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16087 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16088 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16105 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16228 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16229 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16230 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16237 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16257〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16265 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16266 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16268 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16275 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16279 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16283 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16293 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16302 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16385〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16393 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16403 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16411 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16412 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16422 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16437 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16452 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16459 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16463 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16469 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16480 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16499 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16527 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16534 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16544 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16549 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16556 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16559 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16567 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16573 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16582 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16597 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16602 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16613 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16619 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16629 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16646 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16682 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16692 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16708 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16709 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16785 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16786 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16795〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16800 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16805 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16810 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16814 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16825 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16826 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16838 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16859 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16862 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16876 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16897 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16933〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16943 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16946 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16949 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16950 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16951 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16952 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16953 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16956 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16982 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16983 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16984 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16985 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16990 | 1：`utmResult` |
| `utmResult` | 関数 | 16995 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17002 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17026 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17038 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17072 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17085 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17093 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17135 | 1：（HTML） |

## FAVORITES

行 17147〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17150 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17154 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17167 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17168 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17169 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17170 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17171 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17173 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17178 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17187 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17190 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17191 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17252 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17284 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17288 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17294 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17298 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17447 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17458〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17464 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17465 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17466 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17469 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17470 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17473 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17482 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17487 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17512 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17555 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17564 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17587 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17625 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17626 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17631 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17641 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17725 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17734 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17769 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17779 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17791 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17795〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17811 | 1：（HTML） |
| `setWindMode` | 関数 | 17820 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17827 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17835 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17843 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17851 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17860 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17893 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17905 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17918 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17926 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17937 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17996 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18003〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18006 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18009 | 1：（トップレベル） |

## LOADING OVERLAY

行 18014〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18017 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18023 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18068〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18075 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18381〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18387 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18388 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18390 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18391 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18392 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18393 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18394 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18395 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18396 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18397 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18400 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18405 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18428 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18436 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18441 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18445 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18455 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18456 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18462 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18469 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18495 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18503 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18504 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18511 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18518 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18529 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18536 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18544 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18553 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18554 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18588 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18623 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18642 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18648 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18663 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18666 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18667 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18673 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18676 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18683 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18688 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18704 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18713 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18722 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18724 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18731 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18745 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18750 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18756 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18763 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18766 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18781 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18822 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18833 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18839 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18868 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18877〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18883 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18884 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18885 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18886 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18887 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18888 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18890 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18891 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18892 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18900 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18911 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18936 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18943 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18946 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18950 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18960 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18963 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18976 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18982 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18989 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18991 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19011 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19040 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19091 | 1：`recLayer` |
| `recLayer` | 関数 | 19101 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19106 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19113 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19123 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19124 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19128 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19158 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19164 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19179 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19187 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19188 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19203 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19211 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19229〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19240 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19241 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19242 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19243 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19244 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19246 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19252 | 37：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか31 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19256 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19258 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19262 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19263 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19266 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19278 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19291 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19302 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19308 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19309 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19311 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19319 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19339 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19361 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19363 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19380 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19393 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19412 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19427 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19431 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19432 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19440 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19453 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19473 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19475 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19483 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19503 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19504 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19514 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19515 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19516 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19519 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19562 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19574 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19578 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19579 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19581 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19582 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19583 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19584 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19585 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19634 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19646 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19651 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19657 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19658 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19662 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19678 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19698 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19711 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19712 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19733 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19734 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19789 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19803 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19816 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19830 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19842 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19843 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19849 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19857 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19880 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19895 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19896 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19897 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19907 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19910 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19914 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19924 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19930 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19939 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19940 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19954 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19967 | 5：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19981 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19997 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20018 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20019 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20030 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20033 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20037 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20057 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20087 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20093 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20094 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20103 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20111〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20119 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20233 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20234 | 1：`panoDrawNow` |
| `panoState` | 状態 | 20235 | 22：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoCamStart`、`panoCamStop` ほか16 |
| `isPanoOpen` | 関数 | 20237 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20238 | 8：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか2 |
| `panoHere` | 関数 | 20239 | 1：`panoCompute` |
| `openPano` 📝 | 関数 | 20241 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20249 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20257 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20273 | 4：`openPano`、`panoEye`、`panoOnGeo`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20310 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20311 | 1：`panoCompute` |
| `panoRank` | 関数 | 20321 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20324 | 11：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか5 |
| `panoDrawNow` 📝 | 関数 | 20325 | 1：`panoDraw` |
| `panoRidges` 📝 | 関数 | 20373 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoLabel` 📝 | 関数 | 20391 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20417 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20418 | 15：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか9 |
| `panoCamPose` 📝 | 関数 | 20419 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20424 | 3：`panoCamOrient`、`panoDrawCam`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20425 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20442 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20443 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20448 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20466 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20480 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20484 | 3：`closePano`、`panoCamToggle`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20498 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20503 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20507 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20518 | 10：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか4 |
| `panoZoom` | 関数 | 20531 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20539 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20540 | 1：（HTML） |
| `panoToggleFollow` 📝 | 関数 | 20541 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20558 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20564 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20565 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20591〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20607 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20608 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20618 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20623 | 1：（HTML） |
| `closeWxMap` | 関数 | 20627 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20630 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20636 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20644 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20660 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20670 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20679 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20694 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20704 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20733〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20736 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20739 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20760 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20770 | 1：（トップレベル） |

