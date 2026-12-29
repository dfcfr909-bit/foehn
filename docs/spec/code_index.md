# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,245行／本体の `<script>` は 3354〜22242 行
- トップレベルの宣言 1490（関数 1081・定数と状態 409）／ブロック 45
- `code_map.md` に説明があるもの：853／1490（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3355：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3435：STATE（16）
- 行 3637：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3879：DATA FETCH（31）
- 行 4391：GPS（2）
- 行 4428：RENDER MASTER（43）
- 行 4900：HUD（28）
- 行 5268：ABC JUDGMENT（6）
- 行 5347：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6828：SKY COLOR HELPER（1）
- 行 6852：WEATHER EMOJI（12）
- 行 7027：PARTICLES (雨・雪エフェクト)（5）
- 行 7118：時刻選択（18）
- 行 7481：MAP — レイヤー定義（55）
- 行 7940：MAP — 本体（140）
- 行 9396：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9666：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9787：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10380：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10498：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10651：風の流れ（Particle Engine）（13）
- 行 10832：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11355：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11560：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14548：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（126）
- 行 15955：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16994：検索の履歴（選んだ地点）（8）
- 行 17122：手元の山の検索（#171・第1段階）（33）
- 行 17532：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17670：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17884：FAVORITES（18）
- 行 18195：RANKING（全国山域ランキング）（21）
- 行 18532：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18740：LOCALSTORAGE – 最終地点（2）
- 行 18751：LOADING OVERLAY（2）
- 行 18805：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19118：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19622：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20121：3Dで見る（段1・ADR-0021）（120）
- 行 21255：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 22019：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22161：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3355〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3366 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3367 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3368 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3369 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3370 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3374 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3394 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3408 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3413 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3435〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3438 | 86：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか80 |
| `PAST_HOURS` 📝 | 定数 | 3456 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3471 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3475 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3491 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3506 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3536 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3538 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3539 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3542 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3552 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3553 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3568 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3609 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3615 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3628 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3637〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3661 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3662 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3663 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3664 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3665 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3669 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3670 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3674 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3677 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3693 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3701 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3707 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3717 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3738 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3741 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3763 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3773 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3798 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3833 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3841 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3854 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3879〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3894 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3900 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3902 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3909 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3921 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3942 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3946 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3954 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3960 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3994 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3999 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4001 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4121 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4126 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4163 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4170 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4179 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4202 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4224 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4228 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4242 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4261 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4278 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4287 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4318 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4332 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4333 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4334 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4335 | 1：`processData` |
| `summitGustRange` | 関数 | 4340 | 1：`processData` |
| `processData` 📝 | 関数 | 4345 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4391〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4394 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4419 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4428〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4435 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4465 | 1：`render` |
| `FAV_STEP` | 定数 | 4472 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4474 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4475 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4488 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4489 | 1：`favCircular` |
| `favCount` | 関数 | 4490 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4491 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4493 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4499 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4509 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4518 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4524 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4531 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4533 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4548 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4552 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4553 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4559 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4571 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4576 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4587 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4592 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4599 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4609 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4621 | 0 |
| `saveHome` | 関数 | 4622 | 0 |
| `goHome` | 関数 | 4623 | 0 |
| `currentFavChip` | 関数 | 4627 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4633 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4638 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4684 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4719 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4754 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4767 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4785 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4797 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4809 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4814 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4815 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4817 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4829 | 1：（トップレベル） |

## HUD

行 4900〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4903 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4909 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4915 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4918 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4923 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4928 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4939 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4959 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4964 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4980 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4988 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5006 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5007 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5008 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5018 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5023 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5039 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5040 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5041 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5049 | 1：`peakAt` |
| `peakAt` | 関数 | 5050 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5064 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5092 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5136 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5152 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5231 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5246 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5247 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5268〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5273 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5274 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5276 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5282 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5289 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5333 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5347〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5353 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5354 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5355 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5356 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5357 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5359 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5368 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5369 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5373 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5378 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5387 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5388 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5394 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5395 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5403 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5404 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5405 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5406 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5407 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5409 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5410 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5411 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5414 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5415 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5416 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5424 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5427 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5430 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5432 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5607 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5608 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5609 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5621 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5622 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5623 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5624 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5625 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5628 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5646 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5658 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5670 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5679 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5698 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5713 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5822 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5833 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5958 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6017 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6035 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6039 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6040 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6042 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6045 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6049 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6052 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6065 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6079 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6094 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6137 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6151 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6165 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6168 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6169 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6170 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6171 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6173 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6182 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6223 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6232 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6239 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6404 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6449 | 1：`feelColor` |
| `feelColor` | 関数 | 6459 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6478 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6519 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6527 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6534 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6545 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6562 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6584 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6590 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6599 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6627 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6710 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6758 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6775 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6783 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6806 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6812 | 1：（HTML） |

## SKY COLOR HELPER

行 6828〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6831 | 0 |

## WEATHER EMOJI

行 6852〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6861 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6868 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6887 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6888 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6889 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6898 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6920 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6933 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6946 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6960 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7008 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7022 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7027〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7030 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7033 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7086 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7103 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7111 | 1：`updateParticles` |

## 時刻選択

行 7118〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7133 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7134 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7141 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7149 | 0 |
| `positionScrubLine` 📝 | 関数 | 7155 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7176 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7192 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7214 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7234 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7239 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7245 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7277 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7285 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7295 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7308 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7406 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7438 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7447 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7481〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7486 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7487 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7490 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7503 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7507 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7510 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7609 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7610 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7612 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7616 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7623 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7624 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7631 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7633 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7634 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7636 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7637 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7638 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7639 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7640 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7641 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7642 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7643 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7645 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7646 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7647 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7648 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7649 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7652 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7655 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7656 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7657 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7663 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7671 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7674 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7675 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7680 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7681 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7691 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7705 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7710 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7727 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7728 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7733 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7735 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7795 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7796 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7800 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7801 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7804 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7812 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7827 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7839 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7846 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7926 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7940〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7945 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7950 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 7953 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7970 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7974 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7978 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7988 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8003 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8024 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8025 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8026 | 0 |
| `DEM_SRC` 📝 | 定数 | 8029 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8035 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8036 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8039 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8047 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8056 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8080 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8085 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8090 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8092 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8104 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8146 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8149 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8173 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8177 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8200 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8237 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8241 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8261 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8272 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8276 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8292 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8297 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8310 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8330 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8352 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8366 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8370 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8371 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8372 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8375 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8376 | 1：`csCompute` |
| `csPushTime` | 関数 | 8377 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8378 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8381 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8390 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8399 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8401 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8413 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8434 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8448 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8462 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8471 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8477 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8491 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8522 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8523 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8525 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8526 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8527 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8528 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8530 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8531 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8532 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8539 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8545 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8551 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8561 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8575 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8588 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8589 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8590 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8591 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8600 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8614 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8636 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8646 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8650 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8655 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8673 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8674 | 1：`wdPlan` |
| `wd` | 状態 | 8676 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8678 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8688 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8704 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8709 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8711 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8716 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8722 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8744 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8754 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8762 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8772 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8797 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8799 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8803 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8805 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8814 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8836 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8859 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8884 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8895 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8953 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8955 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8970 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8978 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8982 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8985 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9002 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9004 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9009 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9020 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9049 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9051 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9096 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9111 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9144 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9148 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9153 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9178 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9179 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9182 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9183 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9185 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9196 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9221 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9222 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9223 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9224 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9227 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9238 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9245 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9256 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9271 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9276 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9299 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9302 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9316 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9379 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9396〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9413 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9414 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9419 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9423 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9428 | 0 |
| `radarNowWet` | 関数 | 9467 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9475 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9488 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9497 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9529 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9539 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9546 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9575 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9576 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9577 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9578 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9621 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9622 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9633 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9634 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9635 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9636 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9650 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9666〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9681 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9682 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9683 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9684 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9687 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9691 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9692 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9693 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9695 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9701 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9742 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9787〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9802 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9810 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9814 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9816 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9817 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9819 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9820 | 1：`windBand` |
| `windBand` | 関数 | 9821 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9823 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9825 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9826 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9827 | 1：（トップレベル） |
| `windDirName` | 関数 | 9829 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9835 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9845 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9850 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9925 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9944 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9945 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9952 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9959 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9994 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9999 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10007 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10026 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10046 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10063 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10115 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10129 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10130 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10131 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10133 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10134 | 1：`ensureWindField` |
| `windError` | 関数 | 10135 | 1：`ensureWindField` |
| `windClear` | 関数 | 10136 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10140 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10210 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10229 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10244 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10272 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10376 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10380〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10395 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10408 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10412 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10416 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10425 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10439 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10454 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10456 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10472 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10488 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10498〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10512 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10526 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10535 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10542 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10543 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10544 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10546 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10561 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10576 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10591 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10606 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10608 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10624 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10639 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10651〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10664 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10683 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10685 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10696 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10709 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10711 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10726 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10738 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10751 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10757 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10759 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10771 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10775 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10832〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10854 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10873 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10891 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10895 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10906 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10931 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10944 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10950 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10971 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10986 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10989 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10990 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10991 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10996 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10997 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10998 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10999 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11005 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11010 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11014 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11019 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11024 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11030 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11037 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11044 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11053 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11059 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11083 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11093 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11098 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11114 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11167 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11174 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11175 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11179 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11221 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11229 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11231 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11273 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11282 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11355〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11373 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11383 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11396 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11402 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11403 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11405 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11413 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11420 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11428 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11443 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11454 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11529 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11554 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11560〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11584 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11590 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11599 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11615 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11616 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11619 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11642 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11670 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11676 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11721 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11747 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11754 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11853 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11868 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11869 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12068 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12085 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12097 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12105 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12112 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12117 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12118 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12119 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12120 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12121 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12136 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12149 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12178 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12211 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12239 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12257 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12270 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12300 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12310 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12333 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12334 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12366 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12413 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12417 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12435 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12442 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12443 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12468 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12518 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12528 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12529 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12547 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12549 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12562 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12584 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12588 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12597 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12604 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12609 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12610 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12611 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12616 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12631 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12646 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12660 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12664 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12677 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12697 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12707 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12716 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12730 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12757 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12853 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12871 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12911 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12923 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12935 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12937 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12942 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12952 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12980 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13009 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13040 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13049 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13059 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13064 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13072 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13073 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13079 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13086 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13093 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13095 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13120 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13135 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13136 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13137 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13138 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13142 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13151 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13163 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13179 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13255 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13256 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13257 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13258 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13259 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13260 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13262 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13267 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13283 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13292 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13298 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13307 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13315 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13374 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13375 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13376 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13377 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13382 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13399 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13410 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13415 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13424 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13465 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13506 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13514 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13532 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13537 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13543 | 1：（HTML） |
| `stepMapTime` | 関数 | 13544 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13545 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13557 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13558 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13559 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13566 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13570 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13575 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13578 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13581 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13587 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13588 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13593 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13656 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13657 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13660 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13673 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13707 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13717 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13729 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13736 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13742 | 1：`blendChips` |
| `blendChips` | 関数 | 13751 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13758 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13759 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13766 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13787 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13792 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13820 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13828 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13836 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13933 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13935 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13941 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13942 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13952 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13975 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13993 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13999 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14006 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14028 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14040 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14041 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14042 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14044 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14049 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14051 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14052 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14054 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14124 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14131 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14145 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14153 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14174 | 1：（HTML） |
| `sectionLayers` | 関数 | 14178 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14179 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14181 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14190 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14199 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14207 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14229 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14241 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14242 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14243 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14244 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14245 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14248 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14251 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14256 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14270 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14293 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14304 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14327 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14333 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14343 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14350 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14365 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14368 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14380 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14412 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14423 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14430 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14437 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14446 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14478 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14551 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14552 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14555 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14569 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14577 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14583 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14610 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14619 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14623 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14650 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14653 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14659 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14691 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14697 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14736 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14740 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14747 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14773 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14783 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14787 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14812 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14813 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14814 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14818 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14822 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14832 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14839 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14861 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14868 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14875 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14898 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14901 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14902 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14931 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14947 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14957 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14962 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14968 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14973 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14981 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14983 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14984 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14986 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14993 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15032 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15076 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15081 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15088 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15106 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15113 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15128 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15131 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15155 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15160 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15219 | 1：（HTML） |
| `AREA_LS` | 定数 | 15234 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15235 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15236 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15238 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15239 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15242 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15248 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15255 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15260 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15270 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15287 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15298 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15303 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15308 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15313 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15314 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15315 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15392 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15405 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15456 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15457 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15458 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15459 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15460 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15461 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15462 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15463 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15465 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15469 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15474 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15475 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15485 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15491 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15502 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15511 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15529 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15539 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15541 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15556 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15570 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15587 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15595 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15601 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15618 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15634 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15681 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15697 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15702 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15714 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15718 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15732 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15747 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15754 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15760 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15764 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15780 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15789 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15828 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15829 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15830 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15831 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15839 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15860 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15871 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15883 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15889 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15908 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15917 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15925 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15940 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15947 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15955〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15981 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15982 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15988 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15993 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15999 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16006 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16028 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16046 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16048 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16054 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16060 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16078 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16097 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16110 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16128 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16150 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16185 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16187 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16197 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16204 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16238 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16257 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16263 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16280 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16288 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16297 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16308 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16320 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16330 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16367 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16368 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16369 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16372 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16378 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16379 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16385 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16427 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16428 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16429 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16435 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16440 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16514 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16515 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16520 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16532 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16536 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16544 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16561 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16562 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16576 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16594 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16646 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16667 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16671 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16675 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16694 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16697 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16710 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16711 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16737 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16754 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16757 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16763 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16824 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16825 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16842 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16965 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16966 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16967 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16974 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16994〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17002 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17003 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17005 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17012 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17016 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17020 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17030 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17039 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17122〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17130 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17140 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17148 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17149 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17159 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17174 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17189 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17196 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17200 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17206 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17217 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17236 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17264 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17271 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17281 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17286 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17293 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17296 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17304 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17310 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17319 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17334 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17339 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17350 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17356 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17366 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17383 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17419 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17429 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17445 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17446 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17522 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17523 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17532〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17537 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17542 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17547 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17551 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17562 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17563 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17575 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17596 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17599 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17613 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17634 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17670〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17680 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17683 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17686 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17687 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17688 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17689 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17690 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17693 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17719 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17720 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17721 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17722 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17727 | 1：`utmResult` |
| `utmResult` | 関数 | 17732 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17739 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17763 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17775 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17809 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17822 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17830 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17872 | 1：（HTML） |

## FAVORITES

行 17884〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17887 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17891 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17904 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17905 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17906 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17907 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17908 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17910 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17915 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17924 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17927 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17928 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17989 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18021 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18025 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18031 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18035 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18184 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18195〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18201 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18202 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18203 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18206 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18207 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18210 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18219 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18224 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18249 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18292 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18301 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18324 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18362 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18363 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18368 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18378 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18462 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18471 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18506 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18516 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18528 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18532〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18548 | 1：（HTML） |
| `setWindMode` | 関数 | 18557 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18564 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18572 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18580 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18588 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18597 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18630 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18642 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18655 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18663 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18674 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18733 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18740〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18743 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18746 | 1：（トップレベル） |

## LOADING OVERLAY

行 18751〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18754 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18760 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18805〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18812 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19118〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19124 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19125 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19127 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19128 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19129 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19130 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19131 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19132 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19133 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19134 | 27：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか21 |
| `gpxDbReset` 📝 | 関数 | 19137 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19142 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19165 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19173 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19178 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19182 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19192 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19193 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19199 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19206 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19232 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19240 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19241 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19248 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19255 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19266 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19273 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19281 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19290 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19291 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19326 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19361 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19382 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19388 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19403 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19406 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19407 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19413 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19416 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19423 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19428 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19447 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19456 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19465 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19467 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19475 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19489 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19494 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19500 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19507 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19510 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19525 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19566 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19578 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19584 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19613 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19622〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19628 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19629 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19630 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19631 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19632 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19633 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19634 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19635 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19636 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19637 | 35：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか29 |
| `recActiveId` | 関数 | 19639 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19640 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19641 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19649 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19660 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19685 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19692 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19695 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19699 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19709 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19712 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19725 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19731 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19738 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19740 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19760 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19790 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19808 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19825 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19830 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19875 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19885 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19890 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19898 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19910 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19911 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19915 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19953 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19954 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19964 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19970 | 1：`renderRecBar` |
| `recEle` | 状態 | 19985 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19986 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19993 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20029 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20041 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20049 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20056 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20071 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20079 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20080 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20095 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20103 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20121〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20133 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20134 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20135 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20136 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20137 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20139 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20145 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20149 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20151 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20155 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20156 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20159 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20171 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20184 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20195 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20201 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20202 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20204 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20212 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20223 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20230 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20244 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20245 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20268 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20290 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20292 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20314 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20327 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20346 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20360 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20361 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20363 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20364 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20365 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20366 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20367 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20391 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20397 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20402 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20437 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20464 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20465 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20472 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20473 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20498 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20504 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20510 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20516 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20529 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20543 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20547 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20548 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20556 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20569 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20589 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20591 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20599 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20620 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20621 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20631 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20632 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20633 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20636 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20679 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20691 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20695 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20696 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20698 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20699 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20700 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20701 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20702 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20751 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20764 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20769 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20775 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20776 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20780 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20796 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20817 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20833 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20834 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20855 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20857 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20863 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20867 | 2：`closeMap3d`、（HTML） |
| `openMap3d` 📝 | 関数 | 20877 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20933 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20948 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20961 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20975 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20987 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20988 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20994 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21002 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21025 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21040 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21041 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21042 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21052 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21055 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21059 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21069 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21075 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21084 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 21085 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21099 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21112 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21126 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21142 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21163 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21164 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21174 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21177 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21181 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21201 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 21231 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21237 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21238 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21247 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21255〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21263 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21433 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21434 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21435 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 21437 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21438 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 21439 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21441 | 1：（HTML） |
| `closePano` 📝 | 関数 | 21450 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21459 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21475 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21515 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21519 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21520 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21528 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21543 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21546 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21547 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21604 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21605 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21606 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21607 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21610 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21639 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21645 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21654 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21693 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21698 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21706 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21719 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21737 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21748 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21749 | 1：（HTML） |
| `panoName` | 関数 | 21750 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21752 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21756 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21758 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21766 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21797 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21798 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21799 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21804 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21805 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21822 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21823 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21828 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21846 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21860 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21864 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21878 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21883 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21887 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21900 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21919 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21927 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21928 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21931 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21932 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21939 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21943 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21944 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21945 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21953 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21959 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21965 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21983 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21989 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21990 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22019〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22035 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22036 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22046 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22051 | 1：（HTML） |
| `closeWxMap` | 関数 | 22055 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22058 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22064 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22072 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22088 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22098 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22107 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22122 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22132 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22161〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22164 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22167 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22188 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22198 | 1：（トップレベル） |

