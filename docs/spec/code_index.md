# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,918行／本体の `<script>` は 3475〜22915 行
- トップレベルの宣言 1559（関数 1140・定数と状態 419）／ブロック 46
- `code_map.md` に説明があるもの：901／1559（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3476：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3556：STATE（16）
- 行 3758：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 4000：DATA FETCH（31）
- 行 4512：GPS（2）
- 行 4549：RENDER MASTER（43）
- 行 5021：HUD（28）
- 行 5389：ABC JUDGMENT（6）
- 行 5468：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6949：SKY COLOR HELPER（1）
- 行 6973：WEATHER EMOJI（12）
- 行 7148：PARTICLES (雨・雪エフェクト)（5）
- 行 7239：時刻選択（18）
- 行 7602：MAP — レイヤー定義（56）
- 行 8063：MAP — 本体（140）
- 行 9522：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9792：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9913：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10506：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10624：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10777：風の流れ（Particle Engine）（13）
- 行 10958：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11481：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11686：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14684：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（163）
- 行 16355：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17400：検索の履歴（選んだ地点）（8）
- 行 17528：手元の山の検索（#171・第1段階）（33）
- 行 17938：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 18076：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18290：FAVORITES（18）
- 行 18601：RANKING（全国山域ランキング）（21）
- 行 18938：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 19146：LOCALSTORAGE – 最終地点（2）
- 行 19157：LOADING OVERLAY（2）
- 行 19211：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19524：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 20028：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20527：3Dで見る（段1・ADR-0021）（130）
- 行 21720：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21898：太陽と月の位置（#317・v4.233.0）（88）
- 行 22690：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22832：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3476〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3487 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3488 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3489 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3490 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3491 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3495 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3515 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3529 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3534 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3556〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3559 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3577 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3592 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3596 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3612 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3627 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3657 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3659 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3660 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3663 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3673 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3674 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3689 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3730 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3736 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3749 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3758〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3782 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3783 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3784 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3785 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3786 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3790 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3791 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3795 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3798 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3814 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3822 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3828 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3838 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3859 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3862 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3884 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3894 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3919 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3954 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3962 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3975 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 4000〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 4015 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 4021 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 4023 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 4030 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 4042 | 1：（HTML） |
| `closeModelSheet` | 関数 | 4063 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 4067 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4075 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4081 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4115 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4120 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4122 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4242 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4247 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4284 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4291 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4300 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4323 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4345 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4349 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4363 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4382 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4399 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4408 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4439 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4453 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4454 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4455 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4456 | 1：`processData` |
| `summitGustRange` | 関数 | 4461 | 1：`processData` |
| `processData` 📝 | 関数 | 4466 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4512〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4515 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4540 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4549〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4556 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4586 | 1：`render` |
| `FAV_STEP` | 定数 | 4593 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4595 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4596 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4609 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4610 | 1：`favCircular` |
| `favCount` | 関数 | 4611 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4612 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4614 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4620 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4630 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4639 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4645 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4652 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4654 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4669 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4673 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4674 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4680 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4692 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4697 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4708 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4713 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4720 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4730 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4742 | 0 |
| `saveHome` | 関数 | 4743 | 0 |
| `goHome` | 関数 | 4744 | 0 |
| `currentFavChip` | 関数 | 4748 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4754 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4759 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4805 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4840 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4875 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4888 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4906 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4918 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4930 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4935 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4936 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4938 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4950 | 1：（トップレベル） |

## HUD

行 5021〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 5024 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 5030 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 5036 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 5039 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 5044 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 5049 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 5060 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5080 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5085 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5101 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5109 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5127 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5128 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5129 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5139 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5144 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5160 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5161 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5162 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5170 | 1：`peakAt` |
| `peakAt` | 関数 | 5171 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5185 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5213 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5257 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5273 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5352 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5367 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5368 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5389〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5394 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5395 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5397 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5403 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5410 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5454 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5468〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5474 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5475 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5476 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5477 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5478 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5480 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5489 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5490 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5494 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5499 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5508 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5509 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5515 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5516 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5524 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5525 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5526 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5527 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5528 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5530 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5531 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5532 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5535 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5536 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5537 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5545 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5548 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5551 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5553 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5728 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5729 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5730 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5742 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5743 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5744 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5745 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5746 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5749 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5767 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5779 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5791 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5800 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5819 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5834 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5943 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5954 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6079 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6138 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6156 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6160 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6161 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6163 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6166 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6170 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6173 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6186 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6200 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6215 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6258 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6272 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6286 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6289 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6290 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6291 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6292 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6294 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6303 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6344 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6353 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6360 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6525 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6570 | 1：`feelColor` |
| `feelColor` | 関数 | 6580 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6599 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6640 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6648 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6655 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6666 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6683 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6705 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6711 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6720 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6748 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6831 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6879 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6896 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6904 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6927 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6933 | 1：（HTML） |

## SKY COLOR HELPER

行 6949〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6952 | 0 |

## WEATHER EMOJI

行 6973〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6982 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6989 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 7008 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 7009 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 7010 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 7019 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 7041 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 7054 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 7067 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7081 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7129 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7143 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7148〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7151 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7154 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7207 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7224 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7232 | 1：`updateParticles` |

## 時刻選択

行 7239〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7254 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7255 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7262 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7270 | 0 |
| `positionScrubLine` 📝 | 関数 | 7276 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7297 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7313 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7335 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7355 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7360 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7366 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7398 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7406 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7416 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7429 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7527 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7559 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7568 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7602〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7607 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7608 | 3：`gbaseOff`、`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7611 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7624 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7628 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7631 | 4：`blendShown`、`findOverlay`、`gbaseRefresh`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7730 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7731 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7733 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7737 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7744 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7745 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7752 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7754 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7755 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7757 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7758 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7759 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7760 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7761 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7762 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7763 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7764 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7766 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7767 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7768 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7769 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7770 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7773 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7776 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7777 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7778 | 11：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`blendShown`、`captureLayerSet`、`gbaseRefresh` ほか5 |
| `blendOf` | 関数 | 7784 | 3：`blendChips`、`blendShown`、`captureLayerSet` |
| `blendShown` 📝 | 関数 | 7786 | 4：`applyBlendHost`、`blendChips`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7794 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7797 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7798 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7803 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7804 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7814 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7828 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7833 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7850 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7851 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7856 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7858 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7918 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7919 | 25：`applyLayerSet`、`applyOverlays`、`blendShown`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive` ほか19 |
| `usableOverlays` 📝 | 関数 | 7923 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7924 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7927 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7935 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7950 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7962 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7969 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 8049 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 8063〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 8068 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8073 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8076 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8093 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8097 | 3：`applyBaseLayer`、`gbasePaint`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8101 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8111 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8128 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8149 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8150 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8151 | 0 |
| `DEM_SRC` 📝 | 定数 | 8154 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8160 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8161 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8164 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8172 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8181 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8205 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8210 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8215 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8217 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8229 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8271 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8274 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8298 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8302 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8325 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8362 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8366 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8386 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8397 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8401 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8417 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8422 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8435 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8455 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8477 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8491 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8495 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8496 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8497 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8500 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8501 | 1：`csCompute` |
| `csPushTime` | 関数 | 8502 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8503 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8506 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8515 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8524 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8526 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8538 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8559 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8573 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8587 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8596 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8602 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8616 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8647 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8648 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8650 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8651 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8652 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8653 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8655 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8656 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8657 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8664 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8670 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8676 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8686 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8700 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8713 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8714 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8715 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8716 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8725 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8739 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8761 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8771 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8775 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8780 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8798 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8799 | 1：`wdPlan` |
| `wd` | 状態 | 8801 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8803 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8813 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8829 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8834 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8836 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8841 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8847 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8869 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8879 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8887 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8897 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8922 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8924 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8928 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8930 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8939 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8961 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8984 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 9009 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 9020 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9079 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9081 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9096 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9104 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9108 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9111 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9128 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9130 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9135 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9146 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9175 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9177 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9222 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9237 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9270 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9274 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9279 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9304 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9305 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9308 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9309 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9311 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9322 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9347 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9348 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9349 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9350 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9353 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9364 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9371 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9382 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9397 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9402 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9425 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9428 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9442 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9505 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9522〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9539 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9540 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9545 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9549 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9554 | 0 |
| `radarNowWet` | 関数 | 9593 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9601 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9614 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9623 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9655 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9665 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9672 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9701 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9702 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9703 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9704 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9747 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9748 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9759 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9760 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9761 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9762 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9776 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9792〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9807 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9808 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9809 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9810 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9813 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9817 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9818 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9819 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9821 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9827 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9868 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9913〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9928 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9936 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9940 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9942 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9943 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9945 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9946 | 1：`windBand` |
| `windBand` | 関数 | 9947 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9949 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9951 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9952 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9953 | 1：（トップレベル） |
| `windDirName` | 関数 | 9955 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9961 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9971 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9976 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 10051 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 10070 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 10071 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10078 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10085 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10120 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10125 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10133 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10152 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10172 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10189 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10241 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10255 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10256 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10257 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10259 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10260 | 1：`ensureWindField` |
| `windError` | 関数 | 10261 | 1：`ensureWindField` |
| `windClear` | 関数 | 10262 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10266 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10336 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10355 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10370 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10398 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10502 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10506〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10521 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10534 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10538 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10542 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10551 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10565 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10580 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10582 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10598 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10614 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10624〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10638 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10652 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10661 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10668 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10669 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10670 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10672 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10687 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10702 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10717 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10732 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10734 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10750 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10765 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10777〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10790 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10809 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10811 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10822 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10835 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10837 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10852 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10864 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10877 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10883 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10885 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10897 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10901 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10958〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10980 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10999 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 11017 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 11021 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 11032 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 11057 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 11070 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11076 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11097 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11112 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11115 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11116 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11117 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11122 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11123 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11124 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11125 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11131 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11136 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11140 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11145 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11150 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11156 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11163 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11170 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11179 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11185 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11209 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11219 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11224 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11240 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11293 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11300 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11301 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11305 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11347 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11355 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11357 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11399 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11408 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11481〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11499 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11509 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11522 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11528 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11529 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11531 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11539 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11546 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11554 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11569 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11580 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11655 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11680 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11686〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11710 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11716 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11725 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11741 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11742 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11745 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11768 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11796 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11802 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11847 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11873 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11880 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11979 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11994 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11995 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12194 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12211 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12223 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12231 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12238 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12243 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12244 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12245 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12246 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12247 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12262 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12275 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12304 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12337 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12365 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12383 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12396 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12426 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12436 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12459 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12460 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12492 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12539 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12543 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12561 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12568 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12569 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12594 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12644 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12654 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12655 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12673 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12675 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12688 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12710 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12714 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12723 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12730 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12735 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12736 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12737 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12742 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12757 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12772 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12786 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12790 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12803 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12823 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12833 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12842 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12856 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12883 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12979 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12997 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 13037 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 13049 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 13061 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 13063 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 13068 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13078 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13106 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13135 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13166 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13175 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13185 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13190 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13198 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13199 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13205 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13212 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13219 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13221 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13246 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13261 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13262 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13263 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13264 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13268 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13277 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13289 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13305 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13381 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13382 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13383 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13384 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13385 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13386 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13388 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13393 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13409 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13418 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13424 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13433 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13441 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13500 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13501 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13502 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13503 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13508 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13525 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13536 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13541 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13550 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13591 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13632 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13640 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13658 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13663 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13669 | 1：（HTML） |
| `stepMapTime` | 関数 | 13670 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13671 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13683 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13684 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13685 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13692 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13696 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13701 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13704 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13707 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13713 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13714 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13719 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13782 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13783 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13786 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13799 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13834 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13845 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13857 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13864 | 4：`addTimedTileLayer`、`applyLayerSet`、`gbaseRefresh`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13870 | 1：`blendChips` |
| `blendChips` | 関数 | 13879 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13886 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13887 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13894 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13915 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13920 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13948 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13956 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13964 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 14064 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 14066 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 14072 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 14073 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14083 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14108 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14126 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14132 | 29：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gbasePaint`、`gpxOnMapReady`、`hideLoading` ほか23 |
| `toggleLayerPanel` 📝 | 関数 | 14139 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14161 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14173 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14174 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14175 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14177 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14182 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14184 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14185 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14187 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14257 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14264 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14278 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14286 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14307 | 1：（HTML） |
| `sectionLayers` | 関数 | 14311 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14312 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14314 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14323 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14332 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14340 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14362 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14374 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14375 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14376 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14377 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14378 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14381 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14384 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14389 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14403 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14426 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14437 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14460 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14466 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14476 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14483 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14498 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14501 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14513 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14546 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14557 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14564 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14571 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14580 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14612 | 24：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`gbaseRefresh`、`gbaseTraffic`、`gbaseType` ほか18 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14684〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14687 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14688 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14691 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14705 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14713 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14719 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14746 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14755 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14759 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14786 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14789 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14795 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14827 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14833 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14872 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14876 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14883 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14909 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14919 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14923 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14948 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14949 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14950 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14954 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14958 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14968 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14975 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14997 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 15004 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 15011 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 15034 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 15037 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 15038 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 15067 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15083 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15093 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15098 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15104 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15109 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15117 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15119 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15120 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15122 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15129 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15168 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15212 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15217 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15224 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15242 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15249 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15264 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15267 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15291 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15296 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15355 | 1：（HTML） |
| `AREA_LS` | 定数 | 15370 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15371 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15372 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15374 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15375 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15378 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15384 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15391 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15396 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15406 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15423 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15434 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15439 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15444 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15449 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15450 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15451 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15528 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15541 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15592 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15593 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15594 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15595 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15596 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15597 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15598 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15599 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15601 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15605 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15610 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15611 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15621 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15627 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15638 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15647 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15665 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15675 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15677 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15692 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15706 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15723 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15731 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15737 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15754 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15770 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15817 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15833 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15838 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15850 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15854 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15868 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15883 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15890 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15896 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15900 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15916 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15925 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15964 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15965 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15966 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15967 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15975 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15996 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 16007 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 16019 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 16025 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 16044 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 16053 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 16061 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 16076 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16084 | 3：`gbasePick`、`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16085 | 4：`gbaseMake`、`map3dShowSpot`、`openGmaps`、（HTML） |
| `openGmaps` 📝 | 関数 | 16088 | 1：（HTML） |
| `GBASE_KEY` | 定数 | 16102 | 5：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `GBASE_ZOOM_MAX` | 定数 | 16103 | 2：`gbaseMake`、`gbaseShow` |
| `GBASE_HIDE` | 定数 | 16104 | 2：`applyOverlays`、`updateMapAttribution` |
| `GBASE_TYPES` | 定数 | 16105 | 1：`gbaseChips` |
| `gbase` | 状態 | 16106 | 35：`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`bindDoubleTapZoom`、`blendShown`、`closeMap` ほか29 |
| `gbaseGet` | 関数 | 16107 | 5：`gbaseCount`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `gbasePut` | 関数 | 16108 | 4：`gbaseKeyForget`、`gbaseKeySave`、`gbaseMake`、（トップレベル） |
| `gbaseDay` | 関数 | 16110 | 2：`gbaseCount`、`gbaseMake` |
| `gbaseCount` | 関数 | 16111 | 3：`gbaseKeyOpen`、`gbaseMake`、`gbaseOn` |
| `gbaseSay` | 関数 | 16112 | 6：`closeMap`、`gbaseOff`、`gbaseOn`、`gbaseShow`、`toggleOrientation`、（トップレベル） |
| `toggleGbase` 📝 | 関数 | 16118 | 1：（HTML） |
| `gbaseOn` 📝 | 関数 | 16119 | 3：`gbaseKeySave`、`gbaseType`、`toggleGbase` |
| `gbaseShow` 📝 | 関数 | 16143 | 3：`gbaseOn`、`gbaseRest`、（トップレベル） |
| `gbaseOff` 📝 | 関数 | 16151 | 4：`applyLayerSet`、`setMapBase`、`toggleGbase`、（トップレベル） |
| `gbaseRefresh` 📝 | 関数 | 16158 | 2：`gbaseOff`、`gbaseShow` |
| `gbasePaint` 📝 | 関数 | 16166 | 3：`applyBaseLayer`、`gbaseRest`、`openMap` |
| `gbaseRest` 📝 | 関数 | 16180 | 2：`closeMap3d`、`openMap3d` |
| `gbaseMake` 📝 | 関数 | 16186 | 1：`gbaseShow` |
| `gbaseSync` 📝 | 関数 | 16208 | 4：`gbaseBind`、`gbaseFollowEnd`、`gbasePaint`、`gbaseZoomAnim` |
| `gbaseZoomAnim` 📝 | 関数 | 16218 | 1：`gbaseBind` |
| `gbaseFollow` 📝 | 関数 | 16235 | 1：`gbaseMake` |
| `gbaseFollowEnd` 📝 | 関数 | 16243 | 1：`gbaseMake` |
| `gbaseBind` 📝 | 関数 | 16244 | 1：`openMap` |
| `gbaseTap` 📝 | 関数 | 16260 | 1：`gbaseBind` |
| `gbaseSend` 📝 | 関数 | 16267 | 1：`gbaseTap` |
| `gbasePick` 📝 | 関数 | 16288 | 5：`closeMap`、`gbaseMake`、`gbaseOff`、`gbasePaint`、`gbaseRest` |
| `gbaseChips` 📝 | 関数 | 16306 | 1：`renderLayerPanel` |
| `gbaseType` 📝 | 関数 | 16312 | 1：`gbaseChips` |
| `gbaseTraffic` 📝 | 関数 | 16317 | 2：`gbaseChips`、`gbaseMake` |
| `gbaseKeyMsg` | 関数 | 16327 | 3：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave` |
| `gbaseKeyOpen` 📝 | 関数 | 16328 | 3：`gbaseChips`、`gbaseOn`、（トップレベル） |
| `gbaseKeyClose` | 関数 | 16333 | 2：`gbaseKeySave`、（HTML） |
| `gbaseKeySave` | 関数 | 16334 | 1：（HTML） |
| `gbaseKeyForget` | 関数 | 16343 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 16347 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16355〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16381 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16382 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16388 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16393 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16399 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16406 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16428 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16446 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16448 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16454 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16460 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16478 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16497 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16510 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16528 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16550 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16585 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16587 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16597 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16604 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16638 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16657 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16663 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16680 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16688 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16697 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16709 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16721 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16732 | 7：`gbaseRest`、`gbaseShow`、`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow` ほか1 |
| `ME_DOT_R` 📝 | 定数 | 16769 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16770 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16771 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16774 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16780 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16781 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16787 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16829 | 3：`bindDoubleTapZoom`、`flashPinHint`、`gbaseTap` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16830 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16831 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16837 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16842 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16917 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16918 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16924 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16936 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16940 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16948 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16965 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16966 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16980 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16999 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 17052 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 17073 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 17077 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 17081 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 17100 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 17103 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 17116 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 17117 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 17143 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 17160 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 17163 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 17169 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 17230 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 17231 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 17248 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17371 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17372 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17373 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17380 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17400〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17408 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17409 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17411 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17418 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17422 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17426 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17436 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17445 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17528〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17536 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17546 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17554 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17555 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17565 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17580 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17595 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17602 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17606 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17612 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17623 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17642 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17670 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17677 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17687 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17692 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17699 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17702 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17710 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17716 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17725 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17740 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17745 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17756 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17762 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17772 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17789 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17825 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17835 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17851 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17852 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17928 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17929 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17938〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17943 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17948 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17953 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17957 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17968 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17969 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17981 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 18002 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 18005 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 18019 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 18040 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 18076〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 18086 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 18089 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 18092 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 18093 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 18094 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 18095 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 18096 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 18099 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 18125 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 18126 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 18127 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 18128 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 18133 | 1：`utmResult` |
| `utmResult` | 関数 | 18138 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 18145 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 18169 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 18181 | 1：`parseCoordInput` |
| `copyText` | 関数 | 18215 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 18228 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 18236 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 18278 | 1：（HTML） |

## FAVORITES

行 18290〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18293 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18297 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18310 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18311 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18312 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18313 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18314 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18316 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18321 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18330 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18333 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18334 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18395 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18427 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18431 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18437 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18441 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18590 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18601〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18607 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18608 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18609 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18612 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18613 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18616 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18625 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18630 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18655 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18698 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18707 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18730 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18768 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18769 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18774 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18784 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18868 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18877 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18912 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18922 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18934 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18938〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18954 | 1：（HTML） |
| `setWindMode` | 関数 | 18963 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18970 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18978 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18986 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18994 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 19003 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 19036 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 19048 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 19061 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 19069 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 19080 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 19139 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 19146〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 19149 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 19152 | 1：（トップレベル） |

## LOADING OVERLAY

行 19157〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 19160 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 19166 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 19211〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 19218 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19524〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19530 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19531 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19533 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19534 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19535 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19536 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19537 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19538 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19539 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19540 | 28：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19543 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19548 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19571 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19579 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19584 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19588 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19598 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19599 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19605 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19612 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19638 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19646 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19647 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19654 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19661 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19672 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19679 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19687 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19696 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19697 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19732 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19767 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19788 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19794 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19809 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19812 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19813 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19819 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19822 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19829 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19834 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19853 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19862 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19871 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19873 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19881 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19895 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19900 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19906 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19913 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19916 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19931 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19972 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19984 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19990 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 20019 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 20028〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 20034 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 20035 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 20036 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 20037 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 20038 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 20039 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 20040 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 20041 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 20042 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 20043 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 20045 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 20046 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 20047 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 20055 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 20066 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 20091 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 20098 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 20101 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 20105 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 20115 | 1：`recStart` |
| `recStart` 📝 | 関数 | 20118 | 1：`recPanelHtml` |
| `recRun` | 関数 | 20131 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 20137 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 20144 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 20146 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 20166 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 20196 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 20214 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 20231 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 20236 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 20281 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20291 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20296 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20304 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20316 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20317 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20321 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20359 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20360 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20370 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20376 | 1：`renderRecBar` |
| `recEle` | 状態 | 20391 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20392 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20399 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20435 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20447 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20455 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20462 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20477 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20485 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20486 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20501 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20509 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20527〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20539 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20540 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20541 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20542 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20543 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20545 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20551 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20555 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20557 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20561 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20562 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20565 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20577 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20590 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20601 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20607 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20608 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20610 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20618 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20629 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20636 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20650 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20651 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20674 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20696 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20698 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20720 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20733 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20752 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20766 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20767 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20769 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20770 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20771 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20772 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20773 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20797 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20803 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20808 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20843 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20870 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20871 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20878 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20879 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20904 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20910 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20916 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20922 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20935 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20949 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20953 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20954 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20962 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20975 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20995 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20997 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 21005 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 21026 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 21027 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 21037 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 21038 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 21039 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 21042 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 21085 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 21097 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 21101 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 21102 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 21104 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 21105 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 21106 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 21107 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 21108 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 21157 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 21170 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 21175 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 21181 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 21182 | 1：`map3dImport` |
| `map3dImport` | 関数 | 21186 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 21202 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 21223 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 21239 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 21240 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 21261 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `mapTyping` 📝 | 関数 | 21265 | 2：`map3dFitScreen`、`mapUnscroll` |
| `map3dFitScreen` 📝 | 関数 | 21266 | 4：`openMap`、`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 21274 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 21278 | 2：`closeMap3d`、（HTML） |
| `mapUnscroll` 📝 | 関数 | 21289 | 1：（トップレベル） |
| `map3dDropMap` 📝 | 関数 | 21293 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21302 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21309 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 21371 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21384 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21397 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21411 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21423 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21424 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21430 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21438 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21461 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21476 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21477 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21478 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21488 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21491 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21495 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21505 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21511 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21520 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21521 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21537 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21538 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21544 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21550 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21551 | 2：`gbasePick`、`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21552 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21563 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21577 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21591 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21607 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21628 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21629 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21639 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21642 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21646 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21666 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21696 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21702 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21703 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21712 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21720〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21728 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21898〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21905 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21968 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21969 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21970 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21972 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21973 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21974 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21976 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21987 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21988 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21989 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 22000 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 22009 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 22025 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 22065 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 22069 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 22070 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 22078 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 22093 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 22096 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 22097 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 22159 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 22160 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 22161 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 22162 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 22165 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 22194 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 22200 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 22209 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 22248 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 22253 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 22261 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 22274 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 22292 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22303 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22304 | 1：（HTML） |
| `panoName` | 関数 | 22305 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22307 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22311 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22313 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22321 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22347 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22348 | 1：`panoLight` |
| `panoTime` | 関数 | 22353 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22354 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22356 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22365 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22372 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22398 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22404 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22406 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22421 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22436 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22440 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22441 | 1：（HTML） |
| `panoSetDate` | 関数 | 22442 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22444 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22450 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22464 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22465 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22466 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22471 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22472 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22489 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22490 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22495 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22514 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22528 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22532 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22546 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22551 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22555 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22570 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22590 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22598 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22599 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22602 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22603 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22610 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22614 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22615 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22616 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22624 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22630 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22636 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22654 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22660 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22661 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22690〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22706 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22707 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22717 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22722 | 1：（HTML） |
| `closeWxMap` | 関数 | 22726 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22729 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22735 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22743 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22759 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22769 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22778 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22793 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22803 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22832〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22835 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22838 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22859 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22869 | 1：（トップレベル） |

