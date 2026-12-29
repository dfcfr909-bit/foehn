# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,103行／本体の `<script>` は 3335〜22100 行
- トップレベルの宣言 1478（関数 1072・定数と状態 406）／ブロック 45
- `code_map.md` に説明があるもの：847／1478（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3336：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3416：STATE（16）
- 行 3618：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3860：DATA FETCH（31）
- 行 4372：GPS（2）
- 行 4409：RENDER MASTER（43）
- 行 4881：HUD（28）
- 行 5249：ABC JUDGMENT（6）
- 行 5328：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6809：SKY COLOR HELPER（1）
- 行 6833：WEATHER EMOJI（12）
- 行 7008：PARTICLES (雨・雪エフェクト)（5）
- 行 7099：時刻選択（18）
- 行 7462：MAP — レイヤー定義（55）
- 行 7917：MAP — 本体（140）
- 行 9368：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9638：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9759：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10352：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10470：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10623：風の流れ（Particle Engine）（13）
- 行 10804：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11327：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11532：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14518：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（115）
- 行 15822：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16861：検索の履歴（選んだ地点）（8）
- 行 16989：手元の山の検索（#171・第1段階）（33）
- 行 17399：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17537：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17751：FAVORITES（18）
- 行 18062：RANKING（全国山域ランキング）（21）
- 行 18399：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18607：LOCALSTORAGE – 最終地点（2）
- 行 18618：LOADING OVERLAY（2）
- 行 18672：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18985：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19489：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 19988：3Dで見る（段1・ADR-0021）（119）
- 行 21113：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 21877：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22019：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3336〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3347 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3348 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3349 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3350 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3351 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3355 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3375 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3389 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3394 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3416〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3419 | 86：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか80 |
| `PAST_HOURS` 📝 | 定数 | 3437 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3452 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3456 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3472 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3487 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3517 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3519 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3520 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3523 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3533 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3534 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3549 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3590 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3596 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3609 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3618〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3642 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3643 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3644 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3645 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3646 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3650 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3651 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3655 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3658 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3674 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3682 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3688 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3698 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3719 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3722 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3744 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3754 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3779 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3814 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3822 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3835 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3860〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3875 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3881 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3883 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3890 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3902 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3923 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3927 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3935 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3941 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3975 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3980 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3982 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4102 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4107 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4144 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4151 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4160 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4183 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4205 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4209 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4223 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4242 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4259 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4268 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4299 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4313 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4314 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4315 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4316 | 1：`processData` |
| `summitGustRange` | 関数 | 4321 | 1：`processData` |
| `processData` 📝 | 関数 | 4326 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4375 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4400 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4409〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4416 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4446 | 1：`render` |
| `FAV_STEP` | 定数 | 4453 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4455 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4456 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4469 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4470 | 1：`favCircular` |
| `favCount` | 関数 | 4471 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4472 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4474 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4480 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4490 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4499 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4505 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4512 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4514 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4529 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4533 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4534 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4540 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4552 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4557 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4568 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4573 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4580 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4590 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4602 | 0 |
| `saveHome` | 関数 | 4603 | 0 |
| `goHome` | 関数 | 4604 | 0 |
| `currentFavChip` | 関数 | 4608 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4614 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4619 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4665 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4700 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4735 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4748 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4766 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4778 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4790 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4795 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4796 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4798 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4810 | 1：（トップレベル） |

## HUD

行 4881〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4884 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4890 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4896 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4899 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4904 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4909 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4920 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4940 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4945 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4961 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4969 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4987 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4988 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4989 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4999 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5004 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5020 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5021 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5022 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5030 | 1：`peakAt` |
| `peakAt` | 関数 | 5031 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5045 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5073 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5117 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5133 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5212 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5227 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5228 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5249〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5254 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5255 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5257 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5263 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5270 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5314 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5328〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5334 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5335 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5336 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5337 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5338 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5340 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5349 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5350 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5354 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5359 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5368 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5369 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5375 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5376 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5384 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5385 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5386 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5387 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5388 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5390 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5391 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5392 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5395 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5396 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5397 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5405 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5408 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5411 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5413 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5588 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5589 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5590 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5602 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5603 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5604 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5605 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5606 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5609 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5627 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5639 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5651 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5660 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5679 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5694 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5803 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5814 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5939 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5998 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6016 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6020 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6021 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6023 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6026 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6030 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6033 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6046 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6060 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6075 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6118 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6132 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6146 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6149 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6150 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6151 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6152 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6154 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6163 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6204 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6213 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6220 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6385 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6430 | 1：`feelColor` |
| `feelColor` | 関数 | 6440 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6459 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6500 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6508 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6515 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6526 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6543 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6565 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6571 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6580 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6608 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6691 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6739 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6756 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6764 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6787 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6793 | 1：（HTML） |

## SKY COLOR HELPER

行 6809〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6812 | 0 |

## WEATHER EMOJI

行 6833〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6842 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6849 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6868 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6869 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6870 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6879 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6901 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6914 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6927 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6941 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6989 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7003 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7008〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7011 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7014 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7067 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7084 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7092 | 1：`updateParticles` |

## 時刻選択

行 7099〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7114 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7115 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7122 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7130 | 0 |
| `positionScrubLine` 📝 | 関数 | 7136 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7157 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7173 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7195 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7215 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7220 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7226 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7258 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7266 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7276 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7289 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7387 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7419 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7428 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7462〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7467 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7468 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7471 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7484 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7488 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7491 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7586 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7587 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7589 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7593 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7600 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7601 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7608 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7610 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7611 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7613 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7614 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7615 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7616 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7617 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7618 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7619 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7620 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7622 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7623 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7624 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7625 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7626 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7629 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7632 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7633 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7634 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7640 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7648 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7651 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7652 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7657 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7658 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7668 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7682 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7687 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7704 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7705 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7710 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7712 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7772 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7773 | 23：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか17 |
| `usableOverlays` 📝 | 関数 | 7777 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7778 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7781 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7789 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7804 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7816 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7823 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7903 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7917〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7922 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7927 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7930 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7947 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7951 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7955 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7965 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7980 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8001 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8002 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8003 | 0 |
| `DEM_SRC` 📝 | 定数 | 8006 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8012 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8013 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8016 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8024 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8033 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8057 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8062 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8067 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8069 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8081 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8123 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8126 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8150 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8154 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8177 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8214 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8218 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8238 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8249 | 8：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか2 |
| `demFetchBlob` 📝 | 関数 | 8253 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8269 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8274 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8287 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8307 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8329 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8343 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8347 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8348 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8349 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8352 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8353 | 1：`csCompute` |
| `csPushTime` | 関数 | 8354 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8355 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8358 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8367 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8376 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8378 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8390 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8411 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8425 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8439 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8448 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8454 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8468 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8499 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8500 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8502 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8503 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8504 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8505 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8507 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8508 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8509 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8516 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8522 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8528 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8538 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8552 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8565 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8566 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8567 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8568 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8577 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8591 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8613 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8623 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8627 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8632 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8650 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8651 | 1：`wdPlan` |
| `wd` | 状態 | 8653 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8655 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8665 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8681 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8686 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8688 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8693 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8699 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8721 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8731 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8739 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8749 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8774 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8776 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8780 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8782 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8791 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8813 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8836 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8861 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8872 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8925 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8927 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8942 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8950 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8954 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8957 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8974 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8976 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8981 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8992 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9021 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9023 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9068 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9083 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9116 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9120 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9125 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9150 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9151 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9154 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9155 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9157 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9168 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9193 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9194 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9195 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9196 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9199 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9210 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9217 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9228 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9243 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9248 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9271 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9274 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9288 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9351 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9368〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9385 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9386 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9391 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9395 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9400 | 0 |
| `radarNowWet` | 関数 | 9439 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9447 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9460 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9469 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9501 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9511 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9518 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9547 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9548 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9549 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9550 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9593 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9594 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9605 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9606 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9607 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9608 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9622 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9638〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9653 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9654 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9655 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9656 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9659 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9663 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9664 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9665 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9667 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9673 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9714 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9759〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9774 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9782 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9786 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9788 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9789 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9791 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9792 | 1：`windBand` |
| `windBand` | 関数 | 9793 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9795 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9797 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9798 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9799 | 1：（トップレベル） |
| `windDirName` | 関数 | 9801 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9807 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9817 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9822 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9897 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9916 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9917 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9924 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9931 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9966 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9971 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9979 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9998 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10018 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10035 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10087 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10101 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10102 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10103 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10105 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10106 | 1：`ensureWindField` |
| `windError` | 関数 | 10107 | 1：`ensureWindField` |
| `windClear` | 関数 | 10108 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10112 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10182 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10201 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10216 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10244 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10348 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10352〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10367 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10380 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10384 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10388 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10397 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10411 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10426 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10428 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10444 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10460 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10470〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10484 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10498 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10507 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10514 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10515 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10516 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10518 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10533 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10548 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10563 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10578 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10580 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10596 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10611 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10623〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10636 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10655 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10657 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10668 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10681 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10683 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10698 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10710 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10723 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10729 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10731 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10743 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10747 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10804〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10826 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10845 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10863 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10867 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10878 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10903 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10916 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10922 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10943 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10958 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10961 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10962 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10963 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10968 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10969 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10970 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10971 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10977 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10982 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10986 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10991 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10996 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11002 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11009 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11016 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11025 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11031 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11055 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11065 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11070 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11086 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11139 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11146 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11147 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11151 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11193 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11201 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11203 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11245 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11254 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11327〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11345 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11355 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11368 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11374 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11375 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11377 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11385 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11392 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11400 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11415 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11426 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11501 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11526 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11532〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11556 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11562 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11571 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11587 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11588 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11591 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11614 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11642 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11648 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11693 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11719 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11726 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11825 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11840 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11841 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12040 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12057 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12069 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12077 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12084 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12089 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12090 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12091 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12092 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12093 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12108 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12121 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12150 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12183 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12211 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12229 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12242 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12272 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12282 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12305 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12306 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12338 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12385 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12389 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12407 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12414 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12415 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12440 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12490 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12500 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12501 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12519 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12521 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12534 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12556 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12560 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12569 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12576 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12581 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12582 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12583 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12588 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12603 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12618 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12632 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12636 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12649 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12669 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12679 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12688 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12702 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12729 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12825 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12843 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12883 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12895 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12907 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12909 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12914 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12924 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12952 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12981 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13012 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13021 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13031 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13036 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13044 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13045 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13051 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13058 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13065 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13067 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13092 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13107 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13108 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13109 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13110 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13114 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13123 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13135 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13151 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13227 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13228 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13229 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13230 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13231 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13232 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13234 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13239 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13255 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13264 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13270 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13279 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13287 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13346 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13347 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13348 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13349 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13354 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13371 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13382 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13387 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13396 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13437 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13478 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13486 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13504 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13509 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13515 | 1：（HTML） |
| `stepMapTime` | 関数 | 13516 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13517 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13529 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13530 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13531 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13538 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13542 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13547 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13550 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13553 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13559 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13560 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13565 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13628 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13629 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13632 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13645 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13679 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13689 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13701 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13708 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13714 | 1：`blendChips` |
| `blendChips` | 関数 | 13723 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13730 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13731 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13738 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13759 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13764 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13792 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13800 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13808 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13903 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13905 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13911 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13912 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13922 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13945 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13963 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13969 | 26：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか20 |
| `toggleLayerPanel` 📝 | 関数 | 13976 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13998 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14010 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14011 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14012 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14014 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14019 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14021 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14022 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14024 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14094 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14101 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14115 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14123 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14144 | 1：（HTML） |
| `sectionLayers` | 関数 | 14148 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14149 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14151 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14160 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14169 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14177 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14199 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14211 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14212 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14213 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14214 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14215 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14218 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14221 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14226 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14240 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14263 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14274 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14297 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14303 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14313 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14320 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14335 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14338 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14350 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14382 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14393 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14400 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14407 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14416 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14448 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14518〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14521 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14522 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14525 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14539 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14547 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14553 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14580 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14589 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14593 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14620 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14623 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14629 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14661 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14667 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14706 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14710 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14717 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14743 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14753 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14757 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14782 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14783 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14784 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14788 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14792 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14802 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14809 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14831 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14838 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14845 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14868 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14871 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14872 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14901 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14917 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14927 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14932 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14938 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14943 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14951 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14953 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14954 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14956 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14963 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15002 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15046 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15051 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15058 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15076 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15083 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15098 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15101 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15125 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15130 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15189 | 1：（HTML） |
| `AREA_LS` | 定数 | 15204 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15205 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15206 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15208 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15209 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15212 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15218 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15225 | 3：`areaTiles10b`、`areaTilesIn`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15230 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15240 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15257 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15268 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15273 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15278 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15283 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15284 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15285 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15362 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15375 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15426 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15427 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15428 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15429 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15430 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15431 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15432 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15433 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15435 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15439 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15443 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15444 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15454 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15460 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15471 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15480 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15498 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15508 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15510 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15525 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15539 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15556 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15564 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15570 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15587 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15603 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15650 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15666 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15671 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15683 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15687 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15701 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15716 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15723 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15728 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15732 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15748 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15757 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `pickMapPoint` 📝 | 関数 | 15792 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15807 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15814 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15822〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15848 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15849 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15855 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15860 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15866 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15873 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15895 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15913 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15915 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15921 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15927 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15945 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15964 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15977 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15995 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16017 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16052 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16054 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16064 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16071 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16105 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16124 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16130 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16147 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16155 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16164 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16175 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16187 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16197 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16234 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16235 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16236 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16239 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16245 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16246 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16252 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16294 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16295 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16296 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16302 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16307 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16381 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16382 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16387 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16399 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16403 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16411 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16428 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16429 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16443 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16461 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16513 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16534 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16538 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16542 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16561 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16564 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16577 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16578 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16604 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16621 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16624 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16630 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16691 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16692 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16709 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16832 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16833 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16834 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16841 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16861〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16869 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16870 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16872 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16879 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16883 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16887 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16897 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16906 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16989〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16997 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17007 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17015 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17016 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17026 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17041 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17056 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17063 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17067 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17073 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17084 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17103 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17131 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17138 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17148 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17153 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17160 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17163 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17171 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17177 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17186 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17201 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17206 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17217 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17223 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17233 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17250 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17286 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17296 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17312 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17313 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17389 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17390 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17399〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17404 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17409 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17414 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17418 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17429 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17430 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17442 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17463 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17466 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17480 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17501 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17537〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17547 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17550 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17553 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17554 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17555 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17556 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17557 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17560 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17586 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17587 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17588 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17589 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17594 | 1：`utmResult` |
| `utmResult` | 関数 | 17599 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17606 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17630 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17642 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17676 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17689 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17697 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17739 | 1：（HTML） |

## FAVORITES

行 17751〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17754 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17758 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17771 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17772 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17773 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17774 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17775 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17777 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17782 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17791 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17794 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17795 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17856 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17888 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17892 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17898 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17902 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18051 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18062〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18068 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18069 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18070 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18073 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18074 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18077 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18086 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18091 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18116 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18159 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18168 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18191 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18229 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18230 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18235 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18245 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18329 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18338 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18373 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18383 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18395 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18399〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18415 | 1：（HTML） |
| `setWindMode` | 関数 | 18424 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18431 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18439 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18447 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18455 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18464 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18497 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18509 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18522 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18530 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18541 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18600 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18607〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18610 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18613 | 1：（トップレベル） |

## LOADING OVERLAY

行 18618〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18621 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18627 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18672〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18679 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18985〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18991 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18992 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18994 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18995 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18996 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18997 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18998 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18999 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19000 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19001 | 27：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか21 |
| `gpxDbReset` 📝 | 関数 | 19004 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19009 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19032 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19040 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19045 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19049 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19059 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19060 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19066 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19073 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19099 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19107 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19108 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19115 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19122 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19133 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19140 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19148 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19157 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19158 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19193 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19228 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19249 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19255 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19270 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19273 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19274 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19280 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19283 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19290 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19295 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19314 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19323 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19332 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19334 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19342 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19356 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19361 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19367 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19374 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19377 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19392 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19433 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19445 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19451 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19480 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19489〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19495 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19496 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19497 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19498 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19499 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19500 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19501 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19502 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19503 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19504 | 35：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか29 |
| `recActiveId` | 関数 | 19506 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19507 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19508 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19516 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19527 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19552 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19559 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19562 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19566 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19576 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19579 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19592 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19598 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19605 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19607 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19627 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19657 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19675 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19692 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19697 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19742 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19752 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19757 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19765 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19777 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19778 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19782 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19820 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19821 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19831 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19837 | 1：`renderRecBar` |
| `recEle` | 状態 | 19852 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19853 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19860 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 19896 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 19908 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 19916 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19923 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19938 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19946 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19947 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19962 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19970 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19988〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20000 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20001 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20002 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20003 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20004 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20006 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20012 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20016 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20018 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20022 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20023 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20026 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20038 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20051 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20062 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20068 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20069 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20071 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20079 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20090 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20097 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20111 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20112 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20135 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20157 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20159 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20181 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20194 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20213 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20227 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20228 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20230 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20231 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20232 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20233 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20234 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20258 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20264 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20269 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20304 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20331 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20332 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20339 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20340 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20365 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20371 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20377 | 2：`closeMap3d`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20383 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20396 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20410 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20414 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20415 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20423 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20436 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20456 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20458 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20466 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20487 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20488 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20498 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20499 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20500 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20503 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20546 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20558 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20562 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20563 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20565 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20566 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20567 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20568 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20569 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20618 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20631 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20636 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20642 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20643 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20647 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20663 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20684 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20700 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20701 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20722 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20724 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20730 | 2：`map3dPaintControls`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 20734 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20790 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20805 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20818 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20832 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20844 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20845 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20851 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 20859 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20882 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20897 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20898 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20899 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20909 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20912 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20916 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20926 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20932 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20941 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20942 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20956 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20969 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20983 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20999 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21020 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21021 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21032 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21035 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21039 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21059 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 21089 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21095 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21096 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21105 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21113〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21121 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21291 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21292 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21293 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 21295 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21296 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 21297 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21299 | 1：（HTML） |
| `closePano` 📝 | 関数 | 21308 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21317 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21333 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21373 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21377 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21378 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21386 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21401 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21404 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21405 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21462 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21463 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21464 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21465 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21468 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21497 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21503 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21512 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21551 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21556 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21564 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21577 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21595 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21606 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21607 | 1：（HTML） |
| `panoName` | 関数 | 21608 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21610 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21614 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21616 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21624 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21655 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21656 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21657 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21662 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21663 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21680 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21681 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21686 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21704 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21718 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21722 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21736 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21741 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21745 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21758 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21777 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21785 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21786 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21789 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21790 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21797 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21801 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21802 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21803 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21811 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21817 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21823 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21841 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21847 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21848 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 21877〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 21893 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 21894 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 21904 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 21909 | 1：（HTML） |
| `closeWxMap` | 関数 | 21913 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 21916 | 1：（HTML） |
| `setWxMapArea` | 関数 | 21922 | 1：（HTML） |
| `loadWxMapList` | 関数 | 21930 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 21946 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 21956 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 21965 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 21980 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 21990 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22019〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22022 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22025 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22046 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22056 | 1：（トップレベル） |

