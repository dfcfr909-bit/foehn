# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：21,001行／本体の `<script>` は 3266〜20998 行
- トップレベルの宣言 1375（関数 994・定数と状態 381）／ブロック 45
- `code_map.md` に説明があるもの：794／1375（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3267：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3347：STATE（16）
- 行 3549：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3791：DATA FETCH（31）
- 行 4303：GPS（2）
- 行 4340：RENDER MASTER（43）
- 行 4812：HUD（28）
- 行 5180：ABC JUDGMENT（6）
- 行 5259：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6740：SKY COLOR HELPER（1）
- 行 6764：WEATHER EMOJI（12）
- 行 6939：PARTICLES (雨・雪エフェクト)（5）
- 行 7030：時刻選択（18）
- 行 7393：MAP — レイヤー定義（55）
- 行 7848：MAP — 本体（140）
- 行 9299：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9569：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9690：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10283：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10401：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10554：風の流れ（Particle Engine）（13）
- 行 10735：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11258：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11463：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（205）
- 行 14422：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15340：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16355：検索の履歴（選んだ地点）（8）
- 行 16483：手元の山の検索（#171・第1段階）（33）
- 行 16893：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17031：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17245：FAVORITES（18）
- 行 17556：RANKING（全国山域ランキング）（21）
- 行 17893：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18101：LOCALSTORAGE – 最終地点（2）
- 行 18112：LOADING OVERLAY（2）
- 行 18166：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18479：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18975：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19327：3Dで見る（段1・ADR-0021）（93）
- 行 20209：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（54）
- 行 20775：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20917：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3267〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3278 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3279 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3280 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3281 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3282 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3286 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3306 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3320 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3325 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3347〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3350 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3368 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3383 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3387 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3403 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3418 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3448 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3450 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3451 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3454 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3464 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3465 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3480 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3521 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3527 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3540 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3549〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3573 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3574 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3575 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3576 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3577 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3581 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3582 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3586 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3589 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3605 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3613 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3619 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3629 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3650 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3653 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3675 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3685 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3710 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3745 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3753 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3766 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3791〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3806 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3812 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3814 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3821 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3833 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3854 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3858 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3866 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3872 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3906 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3911 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3913 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4033 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4038 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4075 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4082 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4091 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4114 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4136 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4140 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4154 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4173 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4190 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4199 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4230 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4244 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4245 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4246 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4247 | 1：`processData` |
| `summitGustRange` | 関数 | 4252 | 1：`processData` |
| `processData` 📝 | 関数 | 4257 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4303〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4306 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4331 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4340〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4347 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4377 | 1：`render` |
| `FAV_STEP` | 定数 | 4384 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4386 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4387 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4400 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4401 | 1：`favCircular` |
| `favCount` | 関数 | 4402 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4403 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4405 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4411 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4421 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4430 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4436 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4443 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4445 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4460 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4464 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4465 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4471 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4483 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4488 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4499 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4504 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4511 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4521 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4533 | 0 |
| `saveHome` | 関数 | 4534 | 0 |
| `goHome` | 関数 | 4535 | 0 |
| `currentFavChip` | 関数 | 4539 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4545 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4550 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4596 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4631 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4666 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4679 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4697 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4709 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4721 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4726 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4727 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4729 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4741 | 1：（トップレベル） |

## HUD

行 4812〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4815 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4821 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4827 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4830 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4835 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4840 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4851 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4871 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4876 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4892 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4900 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4918 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4919 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4920 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4930 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4935 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4951 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4952 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4953 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4961 | 1：`peakAt` |
| `peakAt` | 関数 | 4962 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4976 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5004 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5048 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5064 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5143 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5158 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5159 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5180〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5185 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5186 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5188 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5194 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5201 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5245 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5259〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5265 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5266 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5267 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5268 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5269 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5271 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5280 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5281 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5285 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5290 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5299 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5300 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5306 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5307 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5315 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5316 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5317 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5318 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5319 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5321 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5322 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5323 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5326 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5327 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5328 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5336 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5339 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5342 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5344 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5519 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5520 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5521 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5533 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5534 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5535 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5536 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5537 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5540 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5558 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5570 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5582 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5591 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5610 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5625 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5734 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5745 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5870 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5929 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5947 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5951 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5952 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5954 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5957 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5961 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5964 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5977 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5991 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6006 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6049 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6063 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6077 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6080 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6081 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6082 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6083 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6085 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6094 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6135 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6144 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6151 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6316 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6361 | 1：`feelColor` |
| `feelColor` | 関数 | 6371 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6390 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6431 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6439 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6446 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6457 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6474 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6496 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6502 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6511 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6539 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6622 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6670 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6687 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6695 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6718 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6724 | 1：（HTML） |

## SKY COLOR HELPER

行 6740〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6743 | 0 |

## WEATHER EMOJI

行 6764〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6773 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6780 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6799 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6800 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6801 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6810 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6832 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6845 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6858 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6872 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6920 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6934 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6939〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6942 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6945 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6998 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7015 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7023 | 1：`updateParticles` |

## 時刻選択

行 7030〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7045 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7046 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7053 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7061 | 0 |
| `positionScrubLine` 📝 | 関数 | 7067 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7088 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7104 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7126 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7146 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7151 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7157 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7189 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7197 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7207 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7220 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7318 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7350 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7359 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7393〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7398 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7399 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7402 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7415 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7419 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7422 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7517 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7518 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7520 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7524 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7531 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7532 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7539 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7541 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7542 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7544 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7545 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7546 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7547 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7548 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7549 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7550 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7551 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7553 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7554 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7555 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7556 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7557 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7560 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7563 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7564 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7565 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7571 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7579 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7582 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7583 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7588 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7589 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7599 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7613 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7618 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7635 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7636 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7641 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7643 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7703 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7704 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7708 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7709 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7712 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7720 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7735 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7747 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7754 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7834 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7848〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7853 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7858 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7861 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7878 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7882 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7886 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7896 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7911 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7932 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7933 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7934 | 0 |
| `DEM_SRC` 📝 | 定数 | 7937 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7943 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7944 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7947 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7955 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7964 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7988 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7993 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7998 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8000 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8012 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8054 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8057 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8081 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8085 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8108 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8145 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8149 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8169 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8180 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8184 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8200 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8205 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8218 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8238 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8260 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8274 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8278 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8279 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8280 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8283 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8284 | 1：`csCompute` |
| `csPushTime` | 関数 | 8285 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8286 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8289 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8298 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8307 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8309 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8321 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8342 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8356 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8370 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8379 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8385 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8399 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8430 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8431 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8433 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8434 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8435 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8436 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8438 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8439 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8440 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8447 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8453 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8459 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8469 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8483 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8496 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8497 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8498 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8499 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8508 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8522 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8544 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8554 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8558 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8563 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8581 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8582 | 1：`wdPlan` |
| `wd` | 状態 | 8584 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8586 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8596 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8612 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8617 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8619 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8624 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8630 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8652 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8662 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8670 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8680 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8705 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8707 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8711 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8713 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8722 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8744 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8767 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8792 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8803 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8856 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8858 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8873 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8881 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8885 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8888 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8905 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8907 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8912 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8923 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8952 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8954 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8999 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9014 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9047 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9051 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9056 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9081 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9082 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9085 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9086 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9088 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9099 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9124 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9125 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9126 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9127 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9130 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9141 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9148 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9159 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9174 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9179 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9202 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9205 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9219 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9282 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9299〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9316 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9317 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9322 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9326 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9331 | 0 |
| `radarNowWet` | 関数 | 9370 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9378 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9391 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9400 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9432 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9442 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9449 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9478 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9479 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9480 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9481 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9524 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9525 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9536 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9537 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9538 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9539 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9553 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9569〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9584 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9585 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9586 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9587 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9590 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9594 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9595 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9596 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9598 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9604 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9645 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9690〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9705 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9713 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9717 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9719 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9720 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9722 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9723 | 1：`windBand` |
| `windBand` | 関数 | 9724 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9726 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9728 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9729 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9730 | 1：（トップレベル） |
| `windDirName` | 関数 | 9732 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9738 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9748 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9753 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9828 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9847 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9848 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9855 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9862 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9897 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9902 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9910 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9929 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9949 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9966 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10018 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10032 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10033 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10034 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10036 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10037 | 1：`ensureWindField` |
| `windError` | 関数 | 10038 | 1：`ensureWindField` |
| `windClear` | 関数 | 10039 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10043 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10113 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10132 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10147 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10175 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10279 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10283〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10298 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10311 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10315 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10319 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10328 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10342 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10357 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10359 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10375 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10391 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10401〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10415 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10429 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10438 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10445 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10446 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10447 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10449 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10464 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10479 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10494 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10509 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10511 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10527 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10542 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10554〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10567 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10586 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10588 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10599 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10612 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10614 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10629 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10641 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10654 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10660 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10662 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10674 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10678 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10735〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10757 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10776 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10794 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10798 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10809 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10834 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10847 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10853 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10874 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10889 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10892 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10893 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10894 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10899 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10900 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10901 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10902 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10908 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10913 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10917 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10922 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10927 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10933 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10940 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10947 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10956 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10962 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10986 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10996 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11001 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11017 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11070 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11077 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11078 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11082 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11124 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11132 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11134 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11176 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11185 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11258〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11276 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11286 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11299 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11305 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11306 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11308 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11316 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11323 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11331 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11346 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11357 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11432 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11457 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11463〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11487 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11493 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11502 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11518 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11519 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11522 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11545 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11573 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11579 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11624 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11650 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11657 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11756 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11771 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11772 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11971 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11988 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12000 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12008 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12015 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12020 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12021 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12022 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12023 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12024 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12039 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12052 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12081 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12114 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12142 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12160 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12173 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12203 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12213 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12236 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12237 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12269 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12316 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12320 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12338 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12345 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12346 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12371 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12421 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12431 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12432 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12450 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12452 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12465 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12487 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12491 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12500 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12507 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12512 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12513 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12514 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12519 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12534 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12549 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12563 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12567 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12580 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12600 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12610 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12619 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12633 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12660 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12756 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12774 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12814 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12826 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12838 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12840 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12845 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12855 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12883 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12912 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12943 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12952 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12962 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12967 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12975 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12976 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12982 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12989 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12996 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12998 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13023 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13038 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13039 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13040 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13041 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13045 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13054 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13066 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13082 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13158 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13159 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13160 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13161 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13162 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13163 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13165 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13170 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13186 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13195 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13201 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13210 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13218 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13277 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13278 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13279 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13280 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13285 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13302 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13313 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13318 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13327 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13368 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13409 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13417 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13435 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13440 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13446 | 1：（HTML） |
| `stepMapTime` | 関数 | 13447 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13448 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13460 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13461 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13462 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13469 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13473 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13478 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13481 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13484 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13490 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13491 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13496 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13559 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13560 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13563 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13576 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13610 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13620 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13632 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13639 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13645 | 1：`blendChips` |
| `blendChips` | 関数 | 13654 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13661 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13662 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13669 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13690 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13695 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13723 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13731 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13739 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13828 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13850 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13868 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13874 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13881 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13902 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 13914 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 13915 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 13916 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 13918 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 13923 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 13925 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 13926 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 13928 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 13998 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14005 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14019 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14027 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14048 | 1：（HTML） |
| `sectionLayers` | 関数 | 14052 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14053 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14055 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14064 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14073 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14081 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14103 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14115 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14116 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14117 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14118 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14119 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14122 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14125 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14130 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14144 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14167 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14178 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14201 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14207 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14217 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14224 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14239 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14242 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14254 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14286 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14297 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14304 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14311 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14320 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14352 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14422〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14425 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14426 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14429 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14443 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14451 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14457 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14484 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14493 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14497 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14524 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14527 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14533 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14565 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14571 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14610 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14614 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14621 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14647 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14657 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14661 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14686 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14687 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14688 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14692 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14696 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14706 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14713 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14735 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14742 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14749 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14772 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14775 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14776 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14805 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14821 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14831 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14836 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14842 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14847 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14855 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14857 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14858 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14860 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14867 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14906 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14950 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14955 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14962 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14980 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14987 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15002 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15005 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15029 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15034 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15093 | 1：（HTML） |
| `AREA_LS` | 定数 | 15108 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15109 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15110 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15111 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15113 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15120 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15125 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15135 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15150 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15160 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15165 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15170 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15175 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15176 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15177 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15255 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15268 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15310 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15325 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15332 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15340〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15366 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15367 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15373 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15378 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15384 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15391 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15413 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15431 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15433 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15439 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15445 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15463 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15482 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15495 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15513 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15535 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15568 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15600 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15619 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15625 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15642 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15650 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15659 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15670 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15682 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15692 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15728 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15729 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15730 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15733 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15739 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15740 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15746 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15788 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15789 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15790 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15796 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15801 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15875 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15876 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15881 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15893 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15897 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15905 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15922 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15923 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15937 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15955 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16007 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16028 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16032 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16036 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16055 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16058 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16071 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16072 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16098 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16115 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16118 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16124 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16185 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16186 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16203 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16326 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16327 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16328 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16335 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16355〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16363 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16364 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16366 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16373 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16377 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16381 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16391 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16400 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16483〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16491 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16501 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16509 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16510 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16520 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16535 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16550 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16557 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16561 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16567 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16578 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16597 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16625 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16632 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16642 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16647 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16654 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16657 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16665 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16671 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16680 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16695 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16700 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16711 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16717 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16727 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16744 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16780 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16790 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16806 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16807 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16883 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16884 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16893〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16898 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16903 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16908 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16912 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16923 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16924 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16936 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16957 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16960 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16974 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16995 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17031〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17041 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17044 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17047 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17048 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17049 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17050 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17051 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17054 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17080 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17081 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17082 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17083 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17088 | 1：`utmResult` |
| `utmResult` | 関数 | 17093 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17100 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17124 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17136 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17170 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17183 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17191 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17233 | 1：（HTML） |

## FAVORITES

行 17245〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17248 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17252 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17265 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17266 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17267 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17268 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17269 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17271 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17276 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17285 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17288 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17289 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17350 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17382 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17386 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17392 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17396 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17545 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17556〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17562 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17563 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17564 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17567 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17568 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17571 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17580 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17585 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17610 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17653 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17662 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17685 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17723 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17724 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17729 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17739 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17823 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17832 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17867 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17877 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17889 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17893〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17909 | 1：（HTML） |
| `setWindMode` | 関数 | 17918 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17925 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17933 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17941 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17949 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17958 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17991 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18003 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18016 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18024 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18035 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18094 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18101〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18104 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18107 | 1：（トップレベル） |

## LOADING OVERLAY

行 18112〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18115 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18121 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18166〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18173 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18479〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18485 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18486 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18488 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18489 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18490 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18491 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18492 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18493 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18494 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18495 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18498 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18503 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18526 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18534 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18539 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18543 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18553 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18554 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18560 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18567 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18593 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18601 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18602 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18609 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18616 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18627 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18634 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18642 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18651 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18652 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18686 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18721 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18740 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18746 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18761 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18764 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18765 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18771 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18774 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18781 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18786 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18802 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18811 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18820 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18822 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18829 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18843 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18848 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18854 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18861 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18864 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18879 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18920 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18931 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18937 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18966 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18975〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18981 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18982 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18983 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18984 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18985 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18986 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18988 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18989 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18990 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18998 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19009 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19034 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19041 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19044 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19048 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19058 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19061 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19074 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19080 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 19087 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19089 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19109 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19138 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19189 | 1：`recLayer` |
| `recLayer` | 関数 | 19199 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19204 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19211 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19221 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19222 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19226 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19256 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19262 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19277 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19285 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19286 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19301 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19309 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19327〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19338 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19339 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19340 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19341 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19342 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19344 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19350 | 38：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか32 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19354 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19356 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19360 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19361 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19364 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19376 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19389 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19400 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19406 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19407 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19409 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19417 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19437 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19459 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19461 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19478 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19491 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19510 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19525 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19529 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19530 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19538 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19551 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19571 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19573 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19581 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19601 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19602 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19612 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19613 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19614 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19617 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19660 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19672 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19676 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19677 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19679 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19680 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19681 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19682 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19683 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19732 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19744 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19749 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19755 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19756 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19760 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19776 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19796 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19809 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19810 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19831 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19832 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19887 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19901 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19914 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19928 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19940 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19941 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19947 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19955 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19978 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19993 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19994 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19995 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20005 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20008 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20012 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20022 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20028 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20037 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20038 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20052 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20065 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20079 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20095 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20116 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20117 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20128 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20131 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20135 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20155 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20185 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20191 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20192 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20201 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20209〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20217 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20338 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20339 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20340 | 33：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか27 |
| `isPanoOpen` | 関数 | 20342 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20343 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20344 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20346 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20355 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20363 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20379 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20418 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20419 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 20431 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20434 | 14：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか8 |
| `panoDrawNow` 📝 | 関数 | 20435 | 1：`panoDraw` |
| `panoRidges` 📝 | 関数 | 20486 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 20504 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 20515 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 20516 | 1：（HTML） |
| `panoName` | 関数 | 20517 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 20519 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 20523 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 20525 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20555 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20556 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 20557 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20562 | 3：`panoCamOrient`、`panoDrawCam`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20563 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20580 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20581 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20586 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20604 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20618 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20622 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20636 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20641 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20645 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20657 | 13：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか7 |
| `panoZoom` | 関数 | 20675 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20683 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20684 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 20687 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 20688 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 20695 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 20699 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 20700 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 20701 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 20709 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 20715 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 20721 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20739 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20745 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20746 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20775〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20791 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20792 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20802 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20807 | 1：（HTML） |
| `closeWxMap` | 関数 | 20811 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20814 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20820 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20828 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20844 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20854 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20863 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20878 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20888 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20917〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20920 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20923 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20944 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20954 | 1：（トップレベル） |

