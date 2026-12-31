# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,610行／本体の `<script>` は 3404〜22607 行
- トップレベルの宣言 1526（関数 1112・定数と状態 414）／ブロック 46
- `code_map.md` に説明があるもの：880／1526（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3405：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3485：STATE（16）
- 行 3687：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3929：DATA FETCH（31）
- 行 4441：GPS（2）
- 行 4478：RENDER MASTER（43）
- 行 4950：HUD（28）
- 行 5318：ABC JUDGMENT（6）
- 行 5397：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6878：SKY COLOR HELPER（1）
- 行 6902：WEATHER EMOJI（12）
- 行 7077：PARTICLES (雨・雪エフェクト)（5）
- 行 7168：時刻選択（18）
- 行 7531：MAP — レイヤー定義（55）
- 行 7990：MAP — 本体（140）
- 行 9446：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9716：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9837：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10430：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10548：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10701：風の流れ（Particle Engine）（13）
- 行 10882：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11405：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11610：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14599：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（133）
- 行 16062：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17102：検索の履歴（選んだ地点）（8）
- 行 17230：手元の山の検索（#171・第1段階）（33）
- 行 17640：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17778：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17992：FAVORITES（18）
- 行 18303：RANKING（全国山域ランキング）（21）
- 行 18640：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18848：LOCALSTORAGE – 最終地点（2）
- 行 18859：LOADING OVERLAY（2）
- 行 18913：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19226：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19730：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20229：3Dで見る（段1・ADR-0021）（128）
- 行 21412：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21590：太陽と月の位置（#317・v4.233.0）（88）
- 行 22382：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22524：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3405〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3416 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3417 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3418 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3419 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3420 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3424 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3444 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3458 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3463 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3485〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3488 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3506 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3521 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3525 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3541 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3556 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3586 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3588 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3589 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3592 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3602 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3603 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3618 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3659 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3665 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3678 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3687〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3711 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3712 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3713 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3714 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3715 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3719 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3720 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3724 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3727 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3743 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3751 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3757 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3767 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3788 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3791 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3813 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3823 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3848 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3883 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3891 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3904 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3929〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3944 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3950 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3952 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3959 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3971 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3992 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3996 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4004 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4010 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4044 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4049 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4051 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4171 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4176 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4213 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4220 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4229 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4252 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4274 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4278 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4292 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4311 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4328 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4337 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4368 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4382 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4383 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4384 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4385 | 1：`processData` |
| `summitGustRange` | 関数 | 4390 | 1：`processData` |
| `processData` 📝 | 関数 | 4395 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4441〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4444 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4469 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4478〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4485 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4515 | 1：`render` |
| `FAV_STEP` | 定数 | 4522 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4524 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4525 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4538 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4539 | 1：`favCircular` |
| `favCount` | 関数 | 4540 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4541 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4543 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4549 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4559 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4568 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4574 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4581 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4583 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4598 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4602 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4603 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4609 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4621 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4626 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4637 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4642 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4649 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4659 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4671 | 0 |
| `saveHome` | 関数 | 4672 | 0 |
| `goHome` | 関数 | 4673 | 0 |
| `currentFavChip` | 関数 | 4677 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4683 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4688 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4734 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4769 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4804 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4817 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4835 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4847 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4859 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4864 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4865 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4867 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4879 | 1：（トップレベル） |

## HUD

行 4950〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4953 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4959 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4965 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4968 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4973 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4978 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4989 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5009 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5014 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5030 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5038 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5056 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5057 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5058 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5068 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5073 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5089 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5090 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5091 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5099 | 1：`peakAt` |
| `peakAt` | 関数 | 5100 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5114 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5142 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5186 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5202 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5281 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5296 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5297 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5318〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5323 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5324 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5326 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5332 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5339 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5383 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5397〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5403 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5404 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5405 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5406 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5407 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5409 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5418 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5419 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5423 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5428 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5437 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5438 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5444 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5445 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5453 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5454 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5455 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5456 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5457 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5459 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5460 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5461 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5464 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5465 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5466 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5474 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5477 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5480 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5482 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5657 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5658 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5659 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5671 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5672 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5673 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5674 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5675 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5678 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5696 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5708 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5720 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5729 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5748 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5763 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5872 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5883 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6008 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6067 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6085 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6089 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6090 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6092 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6095 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6099 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6102 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6115 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6129 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6144 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6187 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6201 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6215 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6218 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6219 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6220 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6221 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6223 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6232 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6273 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6282 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6289 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6454 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6499 | 1：`feelColor` |
| `feelColor` | 関数 | 6509 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6528 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6569 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6577 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6584 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6595 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6612 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6634 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6640 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6649 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6677 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6760 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6808 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6825 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6833 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6856 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6862 | 1：（HTML） |

## SKY COLOR HELPER

行 6878〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6881 | 0 |

## WEATHER EMOJI

行 6902〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6911 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6918 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6937 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6938 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6939 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6948 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6970 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6983 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6996 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7010 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7058 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7072 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7077〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7080 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7083 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7136 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7153 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7161 | 1：`updateParticles` |

## 時刻選択

行 7168〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7183 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7184 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7191 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7199 | 0 |
| `positionScrubLine` 📝 | 関数 | 7205 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7226 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7242 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7264 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7284 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7289 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7295 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7327 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7335 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7345 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7358 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7456 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7488 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7497 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7531〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7536 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7537 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7540 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7553 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7557 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7560 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7659 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7660 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7662 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7666 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7673 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7674 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7681 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7683 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7684 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7686 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7687 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7688 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7689 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7690 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7691 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7692 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7693 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7695 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7696 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7697 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7698 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7699 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7702 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7705 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7706 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7707 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7713 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7721 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7724 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7725 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7730 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7731 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7741 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7755 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7760 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7777 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7778 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7783 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7785 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7845 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7846 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7850 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7851 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7854 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7862 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7877 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7889 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7896 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7976 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7990〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7995 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8000 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8003 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8020 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8024 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8028 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8038 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8053 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8074 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8075 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8076 | 0 |
| `DEM_SRC` 📝 | 定数 | 8079 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8085 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8086 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8089 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8097 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8106 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8130 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8135 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8140 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8142 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8154 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8196 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8199 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8223 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8227 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8250 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8287 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8291 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8311 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8322 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8326 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8342 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8347 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8360 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8380 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8402 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8416 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8420 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8421 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8422 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8425 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8426 | 1：`csCompute` |
| `csPushTime` | 関数 | 8427 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8428 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8431 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8440 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8449 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8451 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8463 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8484 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8498 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8512 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8521 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8527 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8541 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8572 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8573 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8575 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8576 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8577 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8578 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8580 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8581 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8582 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8589 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8595 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8601 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8611 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8625 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8638 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8639 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8640 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8641 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8650 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8664 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8686 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8696 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8700 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8705 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8723 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8724 | 1：`wdPlan` |
| `wd` | 状態 | 8726 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8728 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8738 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8754 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8759 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8761 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8766 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8772 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8794 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8804 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8812 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8822 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8847 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8849 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8853 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8855 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8864 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8886 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8909 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8934 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8945 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9003 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9005 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9020 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9028 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9032 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9035 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9052 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9054 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9059 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9070 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9099 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9101 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9146 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9161 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9194 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9198 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9203 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9228 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9229 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9232 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9233 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9235 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9246 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9271 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9272 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9273 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9274 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9277 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9288 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9295 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9306 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9321 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9326 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9349 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9352 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9366 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9429 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9446〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9463 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9464 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9469 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9473 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9478 | 0 |
| `radarNowWet` | 関数 | 9517 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9525 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9538 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9547 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9579 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9589 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9596 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9625 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9626 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9627 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9628 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9671 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9672 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9683 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9684 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9685 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9686 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9700 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9716〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9731 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9732 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9733 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9734 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9737 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9741 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9742 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9743 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9745 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9751 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9792 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9837〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9852 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9860 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9864 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9866 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9867 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9869 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9870 | 1：`windBand` |
| `windBand` | 関数 | 9871 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9873 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9875 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9876 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9877 | 1：（トップレベル） |
| `windDirName` | 関数 | 9879 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9885 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9895 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9900 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9975 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9994 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9995 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10002 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10009 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10044 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10049 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10057 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10076 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10096 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10113 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10165 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10179 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10180 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10181 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10183 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10184 | 1：`ensureWindField` |
| `windError` | 関数 | 10185 | 1：`ensureWindField` |
| `windClear` | 関数 | 10186 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10190 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10260 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10279 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10294 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10322 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10426 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10430〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10445 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10458 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10462 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10466 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10475 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10489 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10504 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10506 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10522 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10538 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10562 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10576 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10585 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10592 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10593 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10594 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10596 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10611 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10626 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10641 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10656 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10658 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10674 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10689 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10701〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10714 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10733 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10735 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10746 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10759 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10761 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10776 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10788 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10801 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10807 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10809 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10821 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10825 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10882〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10904 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10923 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10941 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10945 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10956 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10981 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10994 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11000 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11021 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11036 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11039 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11040 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11041 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11046 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11047 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11048 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11049 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11055 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11060 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11064 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11069 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11074 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11080 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11087 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11094 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11103 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11109 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11133 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11143 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11148 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11164 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11217 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11224 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11225 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11229 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11271 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11279 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11281 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11323 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11332 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11405〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11423 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11433 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11446 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11452 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11453 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11455 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11463 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11470 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11478 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11493 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11504 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11579 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11604 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11610〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11634 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11640 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11649 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11665 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11666 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11669 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11692 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11720 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11726 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11771 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11797 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11804 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11903 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11918 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11919 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12118 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12135 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12147 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12155 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12162 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12167 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12168 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12169 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12170 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12171 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12186 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12199 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12228 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12261 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12289 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12307 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12320 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12350 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12360 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12383 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12384 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12416 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12463 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12467 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12485 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12492 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12493 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12518 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12568 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12578 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12579 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12597 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12599 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12612 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12634 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12638 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12647 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12654 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12659 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12660 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12661 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12666 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12681 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12696 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12710 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12714 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12727 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12747 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12757 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12766 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12780 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12807 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12903 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12921 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12961 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12973 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12985 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12987 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12992 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13002 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13030 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13059 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13090 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13099 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13109 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13114 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13122 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13123 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13129 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13136 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13143 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13145 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13170 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13185 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13186 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13187 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13188 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13192 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13201 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13213 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13229 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13305 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13306 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13307 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13308 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13309 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13310 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13312 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13317 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13333 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13342 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13348 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13357 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13365 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13424 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13425 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13426 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13427 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13432 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13449 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13460 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13465 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13474 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13515 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13556 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13564 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13582 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13587 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13593 | 1：（HTML） |
| `stepMapTime` | 関数 | 13594 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13595 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13607 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13608 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13609 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13616 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13620 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13625 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13628 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13631 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13637 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13638 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13643 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13706 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13707 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13710 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13723 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13757 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13767 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13779 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13786 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13792 | 1：`blendChips` |
| `blendChips` | 関数 | 13801 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13808 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13809 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13816 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13837 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13842 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13870 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13878 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13886 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13983 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13985 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13991 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13992 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14002 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14026 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14044 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14050 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14057 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14079 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14091 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14092 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14093 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14095 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14100 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14102 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14103 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14105 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14175 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14182 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14196 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14204 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14225 | 1：（HTML） |
| `sectionLayers` | 関数 | 14229 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14230 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14232 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14241 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14250 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14258 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14280 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14292 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14293 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14294 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14295 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14296 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14299 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14302 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14307 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14321 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14344 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14355 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14378 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14384 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14394 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14401 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14416 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14419 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14431 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14463 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14474 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14481 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14488 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14497 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14529 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14599〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14602 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14603 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14606 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14620 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14628 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14634 | 4：`doMapSearch`、`fetchPointElevation`、`prefetchFavs`、（トップレベル） |
| `fetchPointElevation` 📝 | 関数 | 14661 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14670 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14674 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14701 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14704 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14710 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14742 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14748 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14787 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14791 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14798 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14824 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14834 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14838 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14863 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14864 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14865 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14869 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14873 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14883 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14890 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14912 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14919 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14926 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14949 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14952 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14953 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14982 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14998 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15008 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15013 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15019 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15024 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15032 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15034 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15035 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15037 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15044 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15083 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15127 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15132 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15139 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15157 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15164 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15179 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15182 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15206 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15211 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15270 | 1：（HTML） |
| `AREA_LS` | 定数 | 15285 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15286 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15287 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15289 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15290 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15293 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15299 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15306 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15311 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15321 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15338 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15349 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15354 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15359 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15364 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15365 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15366 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15443 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15456 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15507 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15508 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15509 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15510 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15511 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15512 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15513 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15514 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15516 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15520 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15525 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15526 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15536 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15542 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15553 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15562 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15580 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15590 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15592 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15607 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15621 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15638 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15646 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15652 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15669 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15685 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15732 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15748 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15753 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15765 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15769 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15783 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15798 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15805 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15811 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15815 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15831 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15840 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15879 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15880 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15881 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15882 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15890 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15911 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15922 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15934 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15940 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15959 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15968 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15976 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15991 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 15999 | 2：`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16000 | 3：`map3dShowSpot`、`openGmaps`、（トップレベル） |
| `openGmaps` 📝 | 関数 | 16003 | 1：（HTML） |
| `gmapViewMsg` | 関数 | 16028 | 1：`openGmapView` |
| `dropGmapView` 📝 | 関数 | 16029 | 3：`closeMap`、`openGmapView`、`openMap3d` |
| `openGmapView` 📝 | 関数 | 16030 | 1：（HTML） |
| `closeGmapView` 📝 | 関数 | 16046 | 2：`closeMap`、（HTML） |
| `mapFlyTo` 📝 | 関数 | 16054 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16062〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16088 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16089 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16095 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16100 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16106 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16113 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16135 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16153 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16155 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16161 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16167 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16185 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16204 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16217 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16235 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16257 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16292 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16294 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16304 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16311 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16345 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16364 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16370 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16387 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16395 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16404 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16415 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16427 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16437 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16474 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16475 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16476 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16479 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16485 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16486 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16492 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16534 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16535 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16536 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16542 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16547 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16621 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16622 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16627 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16639 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16643 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16651 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16668 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16669 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16683 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16702 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16754 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16775 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16779 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16783 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16802 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16805 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16818 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16819 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16845 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16862 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16865 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16871 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16932 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16933 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16950 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17073 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17074 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17075 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17082 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17102〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17110 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17111 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17113 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17120 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17124 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17128 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17138 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17147 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17230〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17238 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17248 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17256 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17257 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17267 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17282 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17297 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17304 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17308 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17314 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17325 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17344 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17372 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17379 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17389 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17394 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17401 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17404 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17412 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17418 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17427 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17442 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17447 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17458 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17464 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17474 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17491 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17527 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17537 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17553 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17554 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17630 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17631 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17640〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17645 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17650 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17655 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17659 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17670 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17671 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17683 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17704 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17707 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17721 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17742 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17778〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17788 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17791 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17794 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17795 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17796 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17797 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17798 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17801 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17827 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17828 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17829 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17830 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17835 | 1：`utmResult` |
| `utmResult` | 関数 | 17840 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17847 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17871 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17883 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17917 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17930 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17938 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17980 | 1：（HTML） |

## FAVORITES

行 17992〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17995 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17999 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18012 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18013 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18014 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18015 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18016 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18018 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18023 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18032 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18035 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18036 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18097 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18129 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18133 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18139 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18143 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18292 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18303〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18309 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18310 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18311 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18314 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18315 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18318 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18327 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18332 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18357 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18400 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18409 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18432 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18470 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18471 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18476 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18486 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18570 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18579 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18614 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18624 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18636 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18640〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18656 | 1：（HTML） |
| `setWindMode` | 関数 | 18665 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18672 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18680 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18688 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18696 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18705 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18738 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18750 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18763 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18771 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18782 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18841 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18848〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18851 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18854 | 1：（トップレベル） |

## LOADING OVERLAY

行 18859〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18862 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18868 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18913〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18920 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19226〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19232 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19233 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19235 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19236 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19237 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19238 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19239 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19240 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19241 | 11：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか5 |
| `gpxNav` 📝 | 状態 | 19242 | 29：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか23 |
| `gpxDbReset` 📝 | 関数 | 19245 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19250 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19273 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19281 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19286 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19290 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19300 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19301 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19307 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19314 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19340 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19348 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19349 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19356 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19363 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19374 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19381 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19389 | 3：`drawGpxRoutes`、`map3dRouteGeojson`、（トップレベル） |
| `gpxDot` | 関数 | 19398 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19399 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19434 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19469 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19490 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19496 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19511 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19514 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19515 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19521 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19524 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19531 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19536 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19555 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19564 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19573 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19575 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19583 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19597 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19602 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19608 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19615 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19618 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19633 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19674 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19686 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19692 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19721 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19730〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19736 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19737 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19738 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19739 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19740 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19741 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19742 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19743 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19744 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19745 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 19747 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19748 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19749 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19757 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19768 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19793 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19800 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19803 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19807 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19817 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19820 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19833 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19839 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19846 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19848 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19868 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19898 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19916 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19933 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19938 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19983 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19993 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19998 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20006 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20018 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20019 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20023 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20061 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20062 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20072 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20078 | 1：`renderRecBar` |
| `recEle` | 状態 | 20093 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20094 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20101 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20137 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20149 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20157 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20164 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20179 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20187 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20188 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20203 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20211 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20229〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20241 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20242 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20243 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20244 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20245 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20247 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20253 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20257 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20259 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20263 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20264 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20267 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20279 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20292 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20303 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20309 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20310 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20312 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20320 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20331 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20338 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20352 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20353 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20376 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20398 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20400 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20422 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20435 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20454 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20468 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20469 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20471 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20472 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20473 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20474 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20475 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20499 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20505 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20510 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20545 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20572 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20573 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20580 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20581 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20606 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20612 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20618 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20624 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20637 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20651 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20655 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20656 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20664 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20677 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20697 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20699 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20707 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20728 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20729 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20739 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20740 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20741 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20744 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20787 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20799 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20803 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20804 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20806 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20807 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20808 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20809 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20810 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20859 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20872 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20877 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20883 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20884 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20888 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20904 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20925 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20941 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20942 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20963 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20965 | 3：`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20971 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20975 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 20986 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 20995 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21002 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 21064 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21076 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21089 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21103 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21115 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21116 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21122 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21130 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21153 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21168 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21169 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21170 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21180 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21183 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21187 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21197 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21203 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21212 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21213 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21229 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21230 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21236 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21242 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21243 | 1：`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21244 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21255 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21269 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21283 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21299 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21320 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21321 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21331 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21334 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21338 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21358 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21388 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21394 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21395 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21404 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21412〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21420 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21590〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21597 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21660 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21661 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21662 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21664 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21665 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21666 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21668 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21679 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21680 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21681 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21692 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21701 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21717 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21757 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21761 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21762 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21770 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21785 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21788 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 21789 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21851 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21852 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21853 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21854 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21857 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21886 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21892 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21901 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21940 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21945 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21953 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21966 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21984 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21995 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21996 | 1：（HTML） |
| `panoName` | 関数 | 21997 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21999 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22003 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22005 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22013 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22039 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22040 | 1：`panoLight` |
| `panoTime` | 関数 | 22045 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22046 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22048 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22057 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22064 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22090 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22096 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22098 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22113 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22128 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22132 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22133 | 1：（HTML） |
| `panoSetDate` | 関数 | 22134 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22136 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22142 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22156 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22157 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22158 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22163 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22164 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22181 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22182 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22187 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22206 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22220 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22224 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22238 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22243 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22247 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22262 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22282 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22290 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22291 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22294 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22295 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22302 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22306 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22307 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22308 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22316 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22322 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22328 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22346 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22352 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22353 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22382〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22398 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22399 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22409 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22414 | 1：（HTML） |
| `closeWxMap` | 関数 | 22418 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22421 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22427 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22435 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22451 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22461 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22470 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22485 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22495 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22524〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22527 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22530 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22551 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22561 | 1：（トップレベル） |

