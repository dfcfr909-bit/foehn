# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,508行／本体の `<script>` は 3377〜22505 行
- トップレベルの宣言 1515（関数 1103・定数と状態 412）／ブロック 46
- `code_map.md` に説明があるもの：871／1515（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3378：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3458：STATE（16）
- 行 3660：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3902：DATA FETCH（31）
- 行 4414：GPS（2）
- 行 4451：RENDER MASTER（43）
- 行 4923：HUD（28）
- 行 5291：ABC JUDGMENT（6）
- 行 5370：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6851：SKY COLOR HELPER（1）
- 行 6875：WEATHER EMOJI（12）
- 行 7050：PARTICLES (雨・雪エフェクト)（5）
- 行 7141：時刻選択（18）
- 行 7504：MAP — レイヤー定義（55）
- 行 7963：MAP — 本体（140）
- 行 9419：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9689：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9810：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10403：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10521：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10674：風の流れ（Particle Engine）（13）
- 行 10855：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11378：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11583：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14571：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（128）
- 行 15990：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17030：検索の履歴（選んだ地点）（8）
- 行 17158：手元の山の検索（#171・第1段階）（33）
- 行 17568：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17706：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17920：FAVORITES（18）
- 行 18231：RANKING（全国山域ランキング）（21）
- 行 18568：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18776：LOCALSTORAGE – 最終地点（2）
- 行 18787：LOADING OVERLAY（2）
- 行 18841：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19154：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19658：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20157：3Dで見る（段1・ADR-0021）（122）
- 行 21310：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21488：太陽と月の位置（#317・v4.233.0）（88）
- 行 22280：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22422：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3378〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3389 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3390 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3391 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3392 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3393 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3397 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3417 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3431 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3436 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3458〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3461 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3479 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3494 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3498 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3514 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3529 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3559 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3561 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3562 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3565 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3575 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3576 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3591 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3632 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3638 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3651 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3660〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3684 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3685 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3686 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3687 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3688 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3692 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3693 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3697 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3700 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3716 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3724 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3730 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3740 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3761 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3764 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3786 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3796 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3821 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3856 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3864 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3877 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3902〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3917 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3923 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3925 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3932 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3944 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3965 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3969 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3977 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3983 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4017 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4022 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4024 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4144 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4149 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4186 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4193 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4202 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4225 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4247 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4251 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4265 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4284 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4301 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4310 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4341 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4355 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4356 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4357 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4358 | 1：`processData` |
| `summitGustRange` | 関数 | 4363 | 1：`processData` |
| `processData` 📝 | 関数 | 4368 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4414〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4417 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4442 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4451〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4458 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4488 | 1：`render` |
| `FAV_STEP` | 定数 | 4495 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4497 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4498 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4511 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4512 | 1：`favCircular` |
| `favCount` | 関数 | 4513 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4514 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4516 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4522 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4532 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4541 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4547 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4554 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4556 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4571 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4575 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4576 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4582 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4594 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4599 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4610 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4615 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4622 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4632 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4644 | 0 |
| `saveHome` | 関数 | 4645 | 0 |
| `goHome` | 関数 | 4646 | 0 |
| `currentFavChip` | 関数 | 4650 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4656 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4661 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4707 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4742 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4777 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4790 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4808 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4820 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4832 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4837 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4838 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4840 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4852 | 1：（トップレベル） |

## HUD

行 4923〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4926 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4932 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4938 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4941 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4946 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4951 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4962 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4982 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4987 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5003 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5011 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5029 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5030 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5031 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5041 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5046 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5062 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5063 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5064 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5072 | 1：`peakAt` |
| `peakAt` | 関数 | 5073 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5087 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5115 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5159 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5175 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5254 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5269 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5270 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5291〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5296 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5297 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5299 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5305 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5312 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5356 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5370〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5376 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5377 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5378 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5379 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5380 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5382 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5391 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5392 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5396 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5401 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5410 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5411 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5417 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5418 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5426 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5427 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5428 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5429 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5430 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5432 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5433 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5434 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5437 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5438 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5439 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5447 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5450 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5453 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5455 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5630 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5631 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5632 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5644 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5645 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5646 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5647 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5648 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5651 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5669 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5681 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5693 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5702 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5721 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5736 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5845 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5856 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5981 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6040 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6058 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6062 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6063 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6065 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6068 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6072 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6075 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6088 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6102 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6117 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6160 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6174 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6188 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6191 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6192 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6193 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6194 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6196 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6205 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6246 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6255 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6262 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6427 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6472 | 1：`feelColor` |
| `feelColor` | 関数 | 6482 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6501 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6542 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6550 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6557 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6568 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6585 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6607 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6613 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6622 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6650 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6733 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6781 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6798 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6806 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6829 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6835 | 1：（HTML） |

## SKY COLOR HELPER

行 6851〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6854 | 0 |

## WEATHER EMOJI

行 6875〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6884 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6891 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6910 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6911 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6912 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6921 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6943 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6956 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6969 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6983 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7031 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7045 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7050〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7053 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7056 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7109 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7126 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7134 | 1：`updateParticles` |

## 時刻選択

行 7141〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7156 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7157 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7164 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7172 | 0 |
| `positionScrubLine` 📝 | 関数 | 7178 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7199 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7215 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7237 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7257 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7262 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7268 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7300 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7308 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7318 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7331 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7429 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7461 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7470 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7504〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7509 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7510 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7513 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7526 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7530 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7533 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7632 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7633 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7635 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7639 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7646 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7647 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7654 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7656 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7657 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7659 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7660 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7661 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7662 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7663 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7664 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7665 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7666 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7668 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7669 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7670 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7671 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7672 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7675 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7678 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7679 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7680 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7686 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7694 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7697 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7698 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7703 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7704 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7714 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7728 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7733 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7750 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7751 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7756 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7758 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7818 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7819 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7823 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7824 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7827 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7835 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7850 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7862 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7869 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7949 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7963〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7968 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7973 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 7976 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7993 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7997 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8001 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8011 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8026 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8047 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8048 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8049 | 0 |
| `DEM_SRC` 📝 | 定数 | 8052 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8058 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8059 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8062 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8070 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8079 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8103 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8108 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8113 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8115 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8127 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8169 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8172 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8196 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8200 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8223 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8260 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8264 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8284 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8295 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8299 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8315 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8320 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8333 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8353 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8375 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8389 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8393 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8394 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8395 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8398 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8399 | 1：`csCompute` |
| `csPushTime` | 関数 | 8400 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8401 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8404 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8413 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8422 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8424 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8436 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8457 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8471 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8485 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8494 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8500 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8514 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8545 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8546 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8548 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8549 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8550 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8551 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8553 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8554 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8555 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8562 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8568 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8574 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8584 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8598 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8611 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8612 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8613 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8614 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8623 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8637 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8659 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8669 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8673 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8678 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8696 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8697 | 1：`wdPlan` |
| `wd` | 状態 | 8699 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8701 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8711 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8727 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8732 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8734 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8739 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8745 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8767 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8777 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8785 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8795 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8820 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8822 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8826 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8828 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8837 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8859 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8882 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8907 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8918 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8976 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8978 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8993 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9001 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9005 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9008 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9025 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9027 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9032 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9043 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9072 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9074 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9119 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9134 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9167 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9171 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9176 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9201 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9202 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9205 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9206 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9208 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9219 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9244 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9245 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9246 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9247 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9250 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9261 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9268 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9279 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9294 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9299 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9322 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9325 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9339 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9402 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9419〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9436 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9437 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9442 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9446 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9451 | 0 |
| `radarNowWet` | 関数 | 9490 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9498 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9511 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9520 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9552 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9562 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9569 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9598 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9599 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9600 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9601 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9644 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9645 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9656 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9657 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9658 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9659 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9673 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9689〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9704 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9705 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9706 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9707 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9710 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9714 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9715 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9716 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9718 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9724 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9765 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9810〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9825 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9833 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9837 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9839 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9840 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9842 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9843 | 1：`windBand` |
| `windBand` | 関数 | 9844 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9846 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9848 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9849 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9850 | 1：（トップレベル） |
| `windDirName` | 関数 | 9852 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9858 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9868 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9873 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9948 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9967 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9968 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9975 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9982 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10017 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10022 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10030 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10049 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10069 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10086 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10138 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10152 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10153 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10154 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10156 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10157 | 1：`ensureWindField` |
| `windError` | 関数 | 10158 | 1：`ensureWindField` |
| `windClear` | 関数 | 10159 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10163 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10233 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10252 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10267 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10295 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10399 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10403〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10418 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10431 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10435 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10439 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10448 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10462 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10477 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10479 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10495 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10511 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10521〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10535 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10549 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10558 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10565 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10566 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10567 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10569 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10584 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10599 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10614 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10629 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10631 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10647 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10662 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10674〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10687 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10706 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10708 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10719 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10732 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10734 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10749 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10761 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10774 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10780 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10782 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10794 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10798 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10855〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10877 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10896 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10914 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10918 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10929 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10954 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10967 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10973 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10994 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11009 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11012 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11013 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11014 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11019 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11020 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11021 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11022 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11028 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11033 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11037 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11042 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11047 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11053 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11060 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11067 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11076 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11082 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11106 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11116 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11121 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11137 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11190 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11197 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11198 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11202 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11244 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11252 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11254 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11296 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11305 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11378〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11396 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11406 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11419 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11425 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11426 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11428 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11436 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11443 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11451 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11466 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11477 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11552 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11577 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11583〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11607 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11613 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11622 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11638 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11639 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11642 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11665 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11693 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11699 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11744 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11770 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11777 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11876 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11891 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11892 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12091 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12108 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12120 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12128 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12135 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12140 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12141 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12142 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12143 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12144 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12159 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12172 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12201 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12234 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12262 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12280 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12293 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12323 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12333 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12356 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12357 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12389 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12436 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12440 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12458 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12465 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12466 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12491 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12541 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12551 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12552 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12570 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12572 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12585 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12607 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12611 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12620 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12627 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12632 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12633 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12634 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12639 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12654 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12669 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12683 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12687 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12700 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12720 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12730 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12739 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12753 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12780 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12876 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12894 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12934 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12946 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12958 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12960 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12965 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12975 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13003 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13032 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13063 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13072 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13082 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13087 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13095 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13096 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13102 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13109 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13116 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13118 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13143 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13158 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13159 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13160 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13161 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13165 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13174 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13186 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13202 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13278 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13279 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13280 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13281 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13282 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13283 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13285 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13290 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13306 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13315 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13321 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13330 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13338 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13397 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13398 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13399 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13400 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13405 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13422 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13433 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13438 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13447 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13488 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13529 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13537 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13555 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13560 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13566 | 1：（HTML） |
| `stepMapTime` | 関数 | 13567 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13568 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13580 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13581 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13582 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13589 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13593 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13598 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13601 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13604 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13610 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13611 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13616 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13679 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13680 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13683 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13696 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13730 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13740 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13752 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13759 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13765 | 1：`blendChips` |
| `blendChips` | 関数 | 13774 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13781 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13782 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13789 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13810 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13815 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13843 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13851 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13859 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13956 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13958 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13964 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13965 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13975 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13998 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14016 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14022 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14029 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14051 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14063 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14064 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14065 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14067 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14072 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14074 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14075 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14077 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14147 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14154 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14168 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14176 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14197 | 1：（HTML） |
| `sectionLayers` | 関数 | 14201 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14202 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14204 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14213 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14222 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14230 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14252 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14264 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14265 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14266 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14267 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14268 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14271 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14274 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14279 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14293 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14316 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14327 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14350 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14356 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14366 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14373 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14388 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14391 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14403 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14435 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14446 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14453 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14460 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14469 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14501 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14571〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14574 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14575 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14578 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14592 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14600 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14606 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14633 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14642 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14646 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14673 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14676 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14682 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14714 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14720 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14759 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14763 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14770 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14796 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14806 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14810 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14835 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14836 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14837 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14841 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14845 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14855 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14862 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14884 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14891 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14898 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14921 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14924 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14925 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14954 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14970 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14980 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14985 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14991 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14996 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15004 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15006 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15007 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15009 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15016 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15055 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15099 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15104 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15111 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15129 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15136 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15151 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15154 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15178 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15183 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15242 | 1：（HTML） |
| `AREA_LS` | 定数 | 15257 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15258 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15259 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15261 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15262 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15265 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15271 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15278 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15283 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15293 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15310 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15321 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15326 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15331 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15336 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15337 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15338 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15415 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15428 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15479 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15480 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15481 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15482 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15483 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15484 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15485 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15486 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15488 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15492 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15497 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15498 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15508 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15514 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15525 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15534 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15552 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15562 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15564 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15579 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15593 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15610 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15618 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15624 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15641 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15657 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15704 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15720 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15725 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15737 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15741 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15755 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15770 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15777 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15783 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15787 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15803 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15812 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15851 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15852 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15853 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15854 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15862 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15883 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15894 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15906 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15912 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15931 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15940 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15948 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15963 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 15971 | 1：`openGmaps` |
| `openGmaps` 📝 | 関数 | 15972 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 15982 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15990〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16016 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16017 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16023 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16028 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16034 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16041 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16063 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16081 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16083 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16089 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16095 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16113 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16132 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16145 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16163 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16185 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16220 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16222 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16232 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16239 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16273 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16292 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16298 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16315 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16323 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16332 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16343 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16355 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16365 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16402 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16403 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16404 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16407 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16413 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16414 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16420 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16462 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16463 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16464 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16470 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16475 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16549 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16550 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16555 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16567 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16571 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16579 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16596 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16597 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16611 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16630 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16682 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16703 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16707 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16711 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16730 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16733 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16746 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16747 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16773 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16790 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16793 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16799 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16860 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16861 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16878 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17001 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17002 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17003 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17010 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17030〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17038 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17039 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17041 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17048 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17052 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17056 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17066 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17075 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17158〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17166 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17176 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17184 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17185 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17195 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17210 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17225 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17232 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17236 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17242 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17253 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17272 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17300 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17307 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17317 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17322 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17329 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17332 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17340 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17346 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17355 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17370 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17375 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17386 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17392 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17402 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17419 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17455 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17465 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17481 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17482 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17558 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17559 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17568〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17573 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17578 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17583 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17587 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17598 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17599 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17611 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17632 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17635 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17649 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17670 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17706〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17716 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17719 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17722 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17723 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17724 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17725 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17726 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17729 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17755 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17756 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17757 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17758 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17763 | 1：`utmResult` |
| `utmResult` | 関数 | 17768 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17775 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17799 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17811 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17845 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17858 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17866 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17908 | 1：（HTML） |

## FAVORITES

行 17920〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17923 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17927 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17940 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17941 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17942 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17943 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17944 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17946 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17951 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17960 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17963 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17964 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18025 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18057 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18061 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18067 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18071 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18220 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18231〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18237 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18238 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18239 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18242 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18243 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18246 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18255 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18260 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18285 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18328 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18337 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18360 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18398 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18399 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18404 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18414 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18498 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18507 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18542 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18552 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18564 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18568〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18584 | 1：（HTML） |
| `setWindMode` | 関数 | 18593 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18600 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18608 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18616 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18624 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18633 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18666 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18678 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18691 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18699 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18710 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18769 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18776〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18779 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18782 | 1：（トップレベル） |

## LOADING OVERLAY

行 18787〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18790 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18796 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18841〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18848 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19154〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19160 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19161 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19163 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19164 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19165 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19166 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19167 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19168 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19169 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19170 | 28：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19173 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19178 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19201 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19209 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19214 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19218 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19228 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19229 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19235 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19242 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19268 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19276 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19277 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19284 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19291 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19302 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19309 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19317 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19326 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19327 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19362 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19397 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19418 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19424 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19439 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19442 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19443 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19449 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19452 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19459 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19464 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19483 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19492 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19501 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19503 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19511 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19525 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19530 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19536 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19543 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19546 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19561 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19602 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19614 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19620 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19649 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19658〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19664 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19665 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19666 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19667 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19668 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19669 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19670 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19671 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19672 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19673 | 36：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか30 |
| `recActiveId` | 関数 | 19675 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19676 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19677 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19685 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19696 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19721 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19728 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19731 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19735 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19745 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19748 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19761 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19767 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19774 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19776 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19796 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19826 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19844 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19861 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19866 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19911 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19921 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19926 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19934 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19946 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19947 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19951 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19989 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19990 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20000 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20006 | 1：`renderRecBar` |
| `recEle` | 状態 | 20021 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20022 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20029 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20065 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20077 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20085 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20092 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20107 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20115 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20116 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20131 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20139 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20157〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20169 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20170 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20171 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20172 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20173 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20175 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20181 | 51：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか45 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20185 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20187 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20191 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20192 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20195 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20207 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20220 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20231 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20237 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20238 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20240 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20248 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20259 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20266 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20280 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20281 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20304 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20326 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20328 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20350 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20363 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20382 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20396 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20397 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20399 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20400 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20401 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20402 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20403 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20427 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20433 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20438 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20473 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20500 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20501 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20508 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20509 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20534 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20540 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20546 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20552 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20565 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20579 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20583 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20584 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20592 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20605 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20625 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20627 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20635 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20656 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20657 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20667 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20668 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20669 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20672 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20715 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20727 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20731 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20732 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20734 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20735 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20736 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20737 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20738 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20787 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20800 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20805 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20811 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20812 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20816 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20832 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20853 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20869 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20870 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20891 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20893 | 3：`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20899 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20903 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 20914 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 20923 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 20930 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 20991 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21003 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21016 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21030 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21042 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21043 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21049 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21057 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21080 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21095 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21096 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21097 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21107 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21110 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21114 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21124 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21130 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21139 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 21140 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21154 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21167 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21181 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21197 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21218 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21219 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21229 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21232 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21236 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21256 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21286 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21292 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21293 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21302 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21310〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21318 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21488〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21495 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21558 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21559 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21560 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21562 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21563 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21564 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21566 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21577 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21578 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21579 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21590 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21599 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21615 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21655 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21659 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21660 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21668 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21683 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21686 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 21687 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21749 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21750 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21751 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21752 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21755 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21784 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21790 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21799 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21838 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21843 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21851 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21864 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21882 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21893 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21894 | 1：（HTML） |
| `panoName` | 関数 | 21895 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21897 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21901 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21903 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21911 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 21937 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 21938 | 1：`panoLight` |
| `panoTime` | 関数 | 21943 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 21944 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 21946 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 21955 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 21962 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 21988 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 21994 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 21996 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22011 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22026 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22030 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22031 | 1：（HTML） |
| `panoSetDate` | 関数 | 22032 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22034 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22040 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22054 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22055 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22056 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22061 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22062 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22079 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22080 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22085 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22104 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22118 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22122 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22136 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22141 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22145 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22160 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22180 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22188 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22189 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22192 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22193 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22200 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22204 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22205 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22206 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22214 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22220 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22226 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22244 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22250 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22251 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22280〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22296 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22297 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22307 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22312 | 1：（HTML） |
| `closeWxMap` | 関数 | 22316 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22319 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22325 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22333 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22349 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22359 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22368 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22383 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22393 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22422〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22425 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22428 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22449 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22459 | 1：（トップレベル） |

