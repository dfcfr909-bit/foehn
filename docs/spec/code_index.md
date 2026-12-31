# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,620行／本体の `<script>` は 3406〜22617 行
- トップレベルの宣言 1526（関数 1112・定数と状態 414）／ブロック 46
- `code_map.md` に説明があるもの：880／1526（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3407：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3487：STATE（16）
- 行 3689：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3931：DATA FETCH（31）
- 行 4443：GPS（2）
- 行 4480：RENDER MASTER（43）
- 行 4952：HUD（28）
- 行 5320：ABC JUDGMENT（6）
- 行 5399：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6880：SKY COLOR HELPER（1）
- 行 6904：WEATHER EMOJI（12）
- 行 7079：PARTICLES (雨・雪エフェクト)（5）
- 行 7170：時刻選択（18）
- 行 7533：MAP — レイヤー定義（55）
- 行 7992：MAP — 本体（140）
- 行 9448：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9718：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9839：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10432：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10550：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10703：風の流れ（Particle Engine）（13）
- 行 10884：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11407：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11612：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14601：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（133）
- 行 16072：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17112：検索の履歴（選んだ地点）（8）
- 行 17240：手元の山の検索（#171・第1段階）（33）
- 行 17650：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17788：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18002：FAVORITES（18）
- 行 18313：RANKING（全国山域ランキング）（21）
- 行 18650：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18858：LOCALSTORAGE – 最終地点（2）
- 行 18869：LOADING OVERLAY（2）
- 行 18923：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19236：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19740：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20239：3Dで見る（段1・ADR-0021）（128）
- 行 21422：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21600：太陽と月の位置（#317・v4.233.0）（88）
- 行 22392：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22534：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3407〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3418 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3419 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3420 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3421 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3422 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3426 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3446 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3460 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3465 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3487〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3490 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3508 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3523 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3527 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3543 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3558 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3588 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3590 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3591 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3594 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3604 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3605 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3620 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3661 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3667 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3680 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3689〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3713 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3714 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3715 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3716 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3717 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3721 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3722 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3726 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3729 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3745 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3753 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3759 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3769 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3790 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3793 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3815 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3825 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3850 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3885 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3893 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3906 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3931〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3946 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3952 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3954 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3961 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3973 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3994 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3998 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4006 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4012 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4046 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4051 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4053 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4173 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4178 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4215 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4222 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4231 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4254 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4276 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4280 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4294 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4313 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4330 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4339 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4370 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4384 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4385 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4386 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4387 | 1：`processData` |
| `summitGustRange` | 関数 | 4392 | 1：`processData` |
| `processData` 📝 | 関数 | 4397 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4443〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4446 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4471 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4480〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4487 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4517 | 1：`render` |
| `FAV_STEP` | 定数 | 4524 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4526 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4527 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4540 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4541 | 1：`favCircular` |
| `favCount` | 関数 | 4542 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4543 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4545 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4551 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4561 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4570 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4576 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4583 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4585 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4600 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4604 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4605 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4611 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4623 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4628 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4639 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4644 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4651 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4661 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4673 | 0 |
| `saveHome` | 関数 | 4674 | 0 |
| `goHome` | 関数 | 4675 | 0 |
| `currentFavChip` | 関数 | 4679 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4685 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4690 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4736 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4771 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4806 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4819 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4837 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4849 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4861 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4866 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4867 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4869 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4881 | 1：（トップレベル） |

## HUD

行 4952〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4955 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4961 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4967 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4970 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4975 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4980 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4991 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5011 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5016 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5032 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5040 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5058 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5059 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5060 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5070 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5075 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5091 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5092 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5093 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5101 | 1：`peakAt` |
| `peakAt` | 関数 | 5102 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5116 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5144 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5188 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5204 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5283 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5298 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5299 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5320〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5325 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5326 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5328 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5334 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5341 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5385 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5399〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5405 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5406 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5407 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5408 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5409 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5411 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5420 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5421 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5425 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5430 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5439 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5440 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5446 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5447 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5455 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5456 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5457 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5458 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5459 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5461 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5462 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5463 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5466 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5467 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5468 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5476 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5479 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5482 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5484 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5659 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5660 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5661 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5673 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5674 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5675 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5676 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5677 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5680 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5698 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5710 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5722 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5731 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5750 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5765 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5874 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5885 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6010 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6069 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6087 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6091 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6092 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6094 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6097 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6101 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6104 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6117 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6131 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6146 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6189 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6203 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6217 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6220 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6221 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6222 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6223 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6225 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6234 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6275 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6284 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6291 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6456 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6501 | 1：`feelColor` |
| `feelColor` | 関数 | 6511 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6530 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6571 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6579 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6586 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6597 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6614 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6636 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6642 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6651 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6679 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6762 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6810 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6827 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6835 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6858 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6864 | 1：（HTML） |

## SKY COLOR HELPER

行 6880〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6883 | 0 |

## WEATHER EMOJI

行 6904〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6913 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6920 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6939 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6940 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6941 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6950 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6972 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6985 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6998 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7012 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7060 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7074 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7079〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7082 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7085 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7138 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7155 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7163 | 1：`updateParticles` |

## 時刻選択

行 7170〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7185 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7186 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7193 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7201 | 0 |
| `positionScrubLine` 📝 | 関数 | 7207 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7228 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7244 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7266 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7286 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7291 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7297 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7329 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7337 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7347 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7360 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7458 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7490 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7499 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7533〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7538 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7539 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7542 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7555 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7559 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7562 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7661 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7662 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7664 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7668 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7675 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7676 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7683 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7685 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7686 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7688 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7689 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7690 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7691 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7692 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7693 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7694 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7695 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7697 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7698 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7699 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7700 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7701 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7704 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7707 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7708 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7709 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7715 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7723 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7726 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7727 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7732 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7733 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7743 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7757 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7762 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7779 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7780 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7785 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7787 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7847 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7848 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7852 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7853 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7856 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7864 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7879 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7891 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7898 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7978 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7992〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7997 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8002 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8005 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8022 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8026 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8030 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8040 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8055 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8076 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8077 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8078 | 0 |
| `DEM_SRC` 📝 | 定数 | 8081 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8087 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8088 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8091 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8099 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8108 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8132 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8137 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8142 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8144 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8156 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8198 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8201 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8225 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8229 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8252 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8289 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8293 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8313 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8324 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8328 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8344 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8349 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8362 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8382 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8404 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8418 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8422 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8423 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8424 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8427 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8428 | 1：`csCompute` |
| `csPushTime` | 関数 | 8429 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8430 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8433 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8442 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8451 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8453 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8465 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8486 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8500 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8514 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8523 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8529 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8543 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8574 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8575 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8577 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8578 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8579 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8580 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8582 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8583 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8584 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8591 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8597 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8603 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8613 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8627 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8640 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8641 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8642 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8643 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8652 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8666 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8688 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8698 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8702 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8707 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8725 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8726 | 1：`wdPlan` |
| `wd` | 状態 | 8728 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8730 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8740 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8756 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8761 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8763 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8768 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8774 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8796 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8806 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8814 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8824 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8849 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8851 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8855 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8857 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8866 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8888 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8911 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8936 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8947 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9005 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9007 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9022 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9030 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9034 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9037 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9054 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9056 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9061 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9072 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9101 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9103 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9148 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9163 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9196 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9200 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9205 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9230 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9231 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9234 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9235 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9237 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9248 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9273 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9274 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9275 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9276 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9279 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9290 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9297 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9308 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9323 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9328 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9351 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9354 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9368 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9431 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9448〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9465 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9466 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9471 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9475 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9480 | 0 |
| `radarNowWet` | 関数 | 9519 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9527 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9540 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9549 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9581 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9591 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9598 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9627 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9628 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9629 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9630 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9673 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9674 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9685 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9686 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9687 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9688 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9702 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9718〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9733 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9734 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9735 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9736 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9739 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9743 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9744 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9745 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9747 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9753 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9794 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9839〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9854 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9862 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9866 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9868 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9869 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9871 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9872 | 1：`windBand` |
| `windBand` | 関数 | 9873 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9875 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9877 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9878 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9879 | 1：（トップレベル） |
| `windDirName` | 関数 | 9881 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9887 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9897 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9902 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9977 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9996 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9997 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10004 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10011 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10046 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10051 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10059 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10078 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10098 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10115 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10167 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10181 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10182 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10183 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10185 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10186 | 1：`ensureWindField` |
| `windError` | 関数 | 10187 | 1：`ensureWindField` |
| `windClear` | 関数 | 10188 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10192 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10262 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10281 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10296 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10324 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10428 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10432〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10447 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10460 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10464 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10468 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10477 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10491 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10506 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10508 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10524 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10540 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10550〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10564 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10578 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10587 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10594 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10595 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10596 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10598 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10613 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10628 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10643 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10658 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10660 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10676 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10691 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10703〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10716 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10735 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10737 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10748 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10761 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10763 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10778 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10790 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10803 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10809 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10811 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10823 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10827 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10884〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10906 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10925 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10943 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10947 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10958 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10983 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10996 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11002 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11023 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11038 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11041 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11042 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11043 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11048 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11049 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11050 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11051 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11057 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11062 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11066 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11071 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11076 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11082 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11089 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11096 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11105 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11111 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11135 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11145 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11150 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11166 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11219 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11226 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11227 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11231 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11273 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11281 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11283 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11325 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11334 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11407〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11425 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11435 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11448 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11454 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11455 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11457 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11465 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11472 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11480 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11495 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11506 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11581 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11606 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11612〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11636 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11642 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11651 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11667 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11668 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11671 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11694 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11722 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11728 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11773 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11799 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11806 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11905 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11920 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11921 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12120 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12137 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12149 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12157 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12164 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12169 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12170 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12171 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12172 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12173 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12188 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12201 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12230 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12263 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12291 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12309 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12322 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12352 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12362 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12385 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12386 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12418 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12465 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12469 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12487 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12494 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12495 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12520 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12570 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12580 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12581 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12599 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12601 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12614 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12636 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12640 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12649 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12656 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12661 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12662 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12663 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12668 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12683 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12698 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12712 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12716 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12729 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12749 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12759 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12768 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12782 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12809 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12905 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12923 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12963 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12975 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12987 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12989 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12994 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13004 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13032 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13061 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13092 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13101 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13111 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13116 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13124 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13125 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13131 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13138 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13145 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13147 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13172 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13187 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13188 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13189 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13190 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13194 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13203 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13215 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13231 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13307 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13308 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13309 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13310 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13311 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13312 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13314 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13319 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13335 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13344 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13350 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13359 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13367 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13426 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13427 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13428 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13429 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13434 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13451 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13462 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13467 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13476 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13517 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13558 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13566 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13584 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13589 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13595 | 1：（HTML） |
| `stepMapTime` | 関数 | 13596 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13597 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13609 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13610 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13611 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13618 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13622 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13627 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13630 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13633 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13639 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13640 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13645 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13708 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13709 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13712 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13725 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13759 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13769 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13781 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13788 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13794 | 1：`blendChips` |
| `blendChips` | 関数 | 13803 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13810 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13811 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13818 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13839 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13844 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13872 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13880 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13888 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13985 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13987 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13993 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13994 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14004 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14028 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14046 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14052 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14059 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14081 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14093 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14094 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14095 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14097 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14102 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14104 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14105 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14107 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14177 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14184 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14198 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14206 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14227 | 1：（HTML） |
| `sectionLayers` | 関数 | 14231 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14232 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14234 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14243 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14252 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14260 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14282 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14294 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14295 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14296 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14297 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14298 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14301 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14304 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14309 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14323 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14346 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14357 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14380 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14386 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14396 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14403 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14418 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14421 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14433 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14465 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14476 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14483 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14490 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14499 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14531 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14601〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14604 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14605 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14608 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14622 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14630 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14636 | 4：`doMapSearch`、`fetchPointElevation`、`prefetchFavs`、（トップレベル） |
| `fetchPointElevation` 📝 | 関数 | 14663 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14672 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14676 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14703 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14706 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14712 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14744 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14750 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14789 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14793 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14800 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14826 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14836 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14840 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14865 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14866 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14867 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14871 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14875 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14885 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14892 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14914 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14921 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14928 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14951 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14954 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14955 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14984 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15000 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15010 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15015 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15021 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15026 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15034 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15036 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15037 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15039 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15046 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15085 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15129 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15134 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15141 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15159 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15166 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15181 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15184 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15208 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15213 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15272 | 1：（HTML） |
| `AREA_LS` | 定数 | 15287 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15288 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15289 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15291 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15292 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15295 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15301 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15308 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15313 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15323 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15340 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15351 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15356 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15361 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15366 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15367 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15368 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15445 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15458 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15509 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15510 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15511 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15512 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15513 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15514 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15515 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15516 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15518 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15522 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15527 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15528 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15538 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15544 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15555 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15564 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15582 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15592 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15594 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15609 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15623 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15640 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15648 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15654 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15671 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15687 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15734 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15750 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15755 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15767 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15771 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15785 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15800 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15807 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15813 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15817 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15833 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15842 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15881 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15882 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15883 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15884 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15892 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15913 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15924 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15936 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15942 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15961 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15970 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15978 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15993 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16001 | 2：`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16002 | 3：`map3dShowSpot`、`openGmaps`、（トップレベル） |
| `openGmaps` 📝 | 関数 | 16005 | 1：（HTML） |
| `gmapViewMsg` | 関数 | 16038 | 1：`openGmapView` |
| `dropGmapView` 📝 | 関数 | 16039 | 3：`closeMap`、`openGmapView`、`openMap3d` |
| `openGmapView` 📝 | 関数 | 16040 | 1：（HTML） |
| `closeGmapView` 📝 | 関数 | 16056 | 3：`closeMap`、（HTML）、（トップレベル） |
| `mapFlyTo` 📝 | 関数 | 16064 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16072〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16098 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16099 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16105 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16110 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16116 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16123 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16145 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16163 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16165 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16171 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16177 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16195 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16214 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16227 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16245 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16267 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16302 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16304 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16314 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16321 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16355 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16374 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16380 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16397 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16405 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16414 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16425 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16437 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16447 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16484 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16485 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16486 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16489 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16495 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16496 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16502 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16544 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16545 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16546 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16552 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16557 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16631 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16632 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16637 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16649 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16653 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16661 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16678 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16679 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16693 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16712 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16764 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16785 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16789 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16793 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16812 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16815 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16828 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16829 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16855 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16872 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16875 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16881 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16942 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16943 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16960 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17083 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17084 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17085 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17092 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17112〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17120 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17121 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17123 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17130 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17134 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17138 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17148 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17157 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17240〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17248 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17258 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17266 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17267 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17277 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17292 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17307 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17314 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17318 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17324 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17335 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17354 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17382 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17389 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17399 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17404 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17411 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17414 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17422 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17428 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17437 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17452 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17457 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17468 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17474 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17484 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17501 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17537 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17547 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17563 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17564 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17640 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17641 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17650〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17655 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17660 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17665 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17669 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17680 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17681 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17693 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17714 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17717 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17731 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17752 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17788〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17798 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17801 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17804 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17805 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17806 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17807 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17808 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17811 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17837 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17838 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17839 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17840 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17845 | 1：`utmResult` |
| `utmResult` | 関数 | 17850 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17857 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17881 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17893 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17927 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17940 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17948 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17990 | 1：（HTML） |

## FAVORITES

行 18002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18005 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18009 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18022 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18023 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18024 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18025 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18026 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18028 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18033 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18042 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18045 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18046 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18107 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18139 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18143 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18149 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18153 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18302 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18313〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18319 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18320 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18321 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18324 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18325 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18328 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18337 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18342 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18367 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18410 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18419 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18442 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18480 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18481 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18486 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18496 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18580 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18589 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18624 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18634 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18646 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18650〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18666 | 1：（HTML） |
| `setWindMode` | 関数 | 18675 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18682 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18690 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18698 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18706 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18715 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18748 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18760 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18773 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18781 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18792 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18851 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18858〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18861 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18864 | 1：（トップレベル） |

## LOADING OVERLAY

行 18869〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18872 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18878 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18923〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18930 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19236〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19242 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19243 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19245 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19246 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19247 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19248 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19249 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19250 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19251 | 11：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか5 |
| `gpxNav` 📝 | 状態 | 19252 | 29：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか23 |
| `gpxDbReset` 📝 | 関数 | 19255 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19260 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19283 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19291 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19296 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19300 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19310 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19311 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19317 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19324 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19350 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19358 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19359 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19366 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19373 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19384 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19391 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19399 | 3：`drawGpxRoutes`、`map3dRouteGeojson`、（トップレベル） |
| `gpxDot` | 関数 | 19408 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19409 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19444 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19479 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19500 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19506 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19521 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19524 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19525 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19531 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19534 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19541 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19546 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19565 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19574 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19583 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19585 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19593 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19607 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19612 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19618 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19625 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19628 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19643 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19684 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19696 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19702 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19731 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19740〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19746 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19747 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19748 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19749 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19750 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19751 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19752 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19753 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19754 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19755 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 19757 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19758 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19759 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19767 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19778 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19803 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19810 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19813 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19817 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19827 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19830 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19843 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19849 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19856 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19858 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19878 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19908 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19926 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19943 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19948 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19993 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20003 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20008 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20016 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20028 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20029 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20033 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20071 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20072 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20082 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20088 | 1：`renderRecBar` |
| `recEle` | 状態 | 20103 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20104 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20111 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20147 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20159 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20167 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20174 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20189 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20197 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20198 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20213 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20221 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20239〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20251 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20252 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20253 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20254 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20255 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20257 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20263 | 53：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか47 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20267 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20269 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20273 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20274 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20277 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20289 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20302 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20313 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20319 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20320 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20322 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20330 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20341 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20348 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20362 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20363 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20386 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20408 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20410 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20432 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20445 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20464 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20478 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20479 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20481 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20482 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20483 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20484 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20485 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20509 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20515 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20520 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20555 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20582 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20583 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20590 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20591 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20616 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20622 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20628 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20634 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20647 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20661 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20665 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20666 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20674 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20687 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20707 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20709 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20717 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20738 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20739 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20749 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20750 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20751 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20754 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20797 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20809 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20813 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20814 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20816 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20817 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20818 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20819 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20820 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20869 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20882 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20887 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20893 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20894 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20898 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20914 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20935 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20951 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20952 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20973 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20975 | 4：`openGmapView`、`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20981 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20985 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 20996 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21005 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21012 | 3：`closePano`、（HTML）、（トップレベル） |
| `closeMap3d` 📝 | 関数 | 21074 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21086 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21099 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21113 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21125 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21126 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21132 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21140 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21163 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21178 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21179 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21180 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21190 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21193 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21197 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21207 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21213 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21222 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21223 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21239 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21240 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21246 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21252 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21253 | 1：`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21254 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21265 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21279 | 7：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` ほか1 |
| `toggleMap3dFollow` 📝 | 関数 | 21293 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21309 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21330 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21331 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21341 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21344 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21348 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21368 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21398 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21404 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21405 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21414 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21422〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21430 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21600〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21607 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21670 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21671 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21672 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21674 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21675 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21676 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21678 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21689 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21690 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21691 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21702 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21711 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21727 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21767 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21771 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21772 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21780 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21795 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21798 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 21799 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21861 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21862 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21863 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21864 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21867 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21896 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21902 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21911 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21950 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21955 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21963 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21976 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21994 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22005 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22006 | 1：（HTML） |
| `panoName` | 関数 | 22007 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22009 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22013 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22015 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22023 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22049 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22050 | 1：`panoLight` |
| `panoTime` | 関数 | 22055 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22056 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22058 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22067 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22074 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22100 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22106 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22108 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22123 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22138 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22142 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22143 | 1：（HTML） |
| `panoSetDate` | 関数 | 22144 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22146 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22152 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22166 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22167 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22168 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22173 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22174 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22191 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22192 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22197 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22216 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22230 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22234 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22248 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22253 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22257 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22272 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22292 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22300 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22301 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22304 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22305 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22312 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22316 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22317 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22318 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22326 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22332 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22338 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22356 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22362 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22363 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22392〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22408 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22409 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22419 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22424 | 1：（HTML） |
| `closeWxMap` | 関数 | 22428 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22431 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22437 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22445 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22461 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22471 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22480 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22495 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22505 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22534〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22537 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22540 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22561 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22571 | 1：（トップレベル） |

