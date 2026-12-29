# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,211行／本体の `<script>` は 3330〜22208 行
- トップレベルの宣言 1489（関数 1080・定数と状態 409）／ブロック 45
- `code_map.md` に説明があるもの：852／1489（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3331：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3411：STATE（16）
- 行 3613：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3855：DATA FETCH（31）
- 行 4367：GPS（2）
- 行 4404：RENDER MASTER（43）
- 行 4876：HUD（28）
- 行 5244：ABC JUDGMENT（6）
- 行 5323：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6804：SKY COLOR HELPER（1）
- 行 6828：WEATHER EMOJI（12）
- 行 7003：PARTICLES (雨・雪エフェクト)（5）
- 行 7094：時刻選択（18）
- 行 7457：MAP — レイヤー定義（55）
- 行 7916：MAP — 本体（140）
- 行 9372：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9642：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9763：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10356：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10474：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10627：風の流れ（Particle Engine）（13）
- 行 10808：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11331：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11536：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14524：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（126）
- 行 15931：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16970：検索の履歴（選んだ地点）（8）
- 行 17098：手元の山の検索（#171・第1段階）（33）
- 行 17508：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17646：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17860：FAVORITES（18）
- 行 18171：RANKING（全国山域ランキング）（21）
- 行 18508：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18716：LOCALSTORAGE – 最終地点（2）
- 行 18727：LOADING OVERLAY（2）
- 行 18781：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19094：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19598：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20097：3Dで見る（段1・ADR-0021）（119）
- 行 21221：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 21985：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22127：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3342 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3343 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3344 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3345 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3346 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3350 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3370 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3384 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3389 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3411〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3414 | 86：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか80 |
| `PAST_HOURS` 📝 | 定数 | 3432 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3447 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3451 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3467 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3482 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3512 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3514 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3515 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3518 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3528 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3529 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3544 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3585 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3591 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3604 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3613〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3637 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3638 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3639 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3640 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3641 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3645 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3646 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3650 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3653 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3669 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3677 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3683 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3693 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3714 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3717 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3739 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3749 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3774 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3809 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3817 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3830 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3855〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3870 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3876 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3878 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3885 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3897 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3918 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3922 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3930 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3936 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3970 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3975 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3977 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4097 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4102 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4139 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4146 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4155 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4178 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4200 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4204 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4218 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4237 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4254 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4263 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4294 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4308 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4309 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4310 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4311 | 1：`processData` |
| `summitGustRange` | 関数 | 4316 | 1：`processData` |
| `processData` 📝 | 関数 | 4321 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4367〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4370 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4395 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4404〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4411 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4441 | 1：`render` |
| `FAV_STEP` | 定数 | 4448 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4450 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4451 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4464 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4465 | 1：`favCircular` |
| `favCount` | 関数 | 4466 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4467 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4469 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4475 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4485 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4494 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4500 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4507 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4509 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4524 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4528 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4529 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4535 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4547 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4552 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4563 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4568 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4575 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4585 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4597 | 0 |
| `saveHome` | 関数 | 4598 | 0 |
| `goHome` | 関数 | 4599 | 0 |
| `currentFavChip` | 関数 | 4603 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4609 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4614 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4660 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4695 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4730 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4743 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4761 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4773 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4785 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4790 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4791 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4793 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4805 | 1：（トップレベル） |

## HUD

行 4876〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4879 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4885 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4891 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4894 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4899 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4904 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4915 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4935 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4940 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4956 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4964 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4982 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4983 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4984 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4994 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4999 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5015 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5016 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5017 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5025 | 1：`peakAt` |
| `peakAt` | 関数 | 5026 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5040 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5068 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5112 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5128 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5207 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5222 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5223 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5244〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5249 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5250 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5252 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5258 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5265 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5309 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5323〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5329 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5330 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5331 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5332 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5333 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5335 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5344 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5345 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5349 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5354 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5363 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5364 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5370 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5371 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5379 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5380 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5381 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5382 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5383 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5385 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5386 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5387 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5390 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5391 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5392 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5400 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5403 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5406 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5408 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5583 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5584 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5585 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5597 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5598 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5599 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5600 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5601 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5604 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5622 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5634 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5646 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5655 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5674 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5689 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5798 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5809 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5934 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5993 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6011 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6015 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6016 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6018 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6021 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6025 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6028 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6041 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6055 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6070 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6113 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6127 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6141 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6144 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6145 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6146 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6147 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6149 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6158 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6199 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6208 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6215 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6380 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6425 | 1：`feelColor` |
| `feelColor` | 関数 | 6435 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6454 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6495 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6503 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6510 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6521 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6538 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6560 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6566 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6575 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6603 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6686 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6734 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6751 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6759 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6782 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6788 | 1：（HTML） |

## SKY COLOR HELPER

行 6804〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6807 | 0 |

## WEATHER EMOJI

行 6828〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6837 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6844 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6863 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6864 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6865 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6874 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6896 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6909 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6922 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6936 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6984 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6998 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7003〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7006 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7009 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7062 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7079 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7087 | 1：`updateParticles` |

## 時刻選択

行 7094〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7109 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7110 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7117 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7125 | 0 |
| `positionScrubLine` 📝 | 関数 | 7131 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7152 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7168 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7190 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7210 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7215 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7221 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7253 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7261 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7271 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7284 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7382 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7414 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7423 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7457〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7462 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7463 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7466 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7479 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7483 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7486 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7585 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7586 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7588 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7592 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7599 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7600 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7607 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7609 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7610 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7612 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7613 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7614 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7615 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7616 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7617 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7618 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7619 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7621 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7622 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7623 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7624 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7625 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7628 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7631 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7632 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7633 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7639 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7647 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7650 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7651 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7656 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7657 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7667 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7681 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7686 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7703 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7704 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7709 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7711 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7771 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7772 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7776 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7777 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7780 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7788 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7803 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7815 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7822 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7902 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7916〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7921 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7926 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 7929 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7946 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7950 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7954 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7964 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7979 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8000 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8001 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8002 | 0 |
| `DEM_SRC` 📝 | 定数 | 8005 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8011 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8012 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8015 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8023 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8032 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8056 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8061 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8066 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8068 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8080 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8122 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8125 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8149 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8153 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8176 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8213 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8217 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8237 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8248 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8252 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8268 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8273 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8286 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8306 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8328 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8342 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8346 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8347 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8348 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8351 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8352 | 1：`csCompute` |
| `csPushTime` | 関数 | 8353 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8354 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8357 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8366 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8375 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8377 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8389 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8410 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8424 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8438 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8447 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8453 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8467 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8498 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8499 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8501 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8502 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8503 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8504 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8506 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8507 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8508 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8515 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8521 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8527 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8537 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8551 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8564 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8565 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8566 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8567 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8576 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8590 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8612 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8622 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8626 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8631 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8649 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8650 | 1：`wdPlan` |
| `wd` | 状態 | 8652 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8654 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8664 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8680 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8685 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8687 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8692 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8698 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8720 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8730 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8738 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8748 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8773 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8775 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8779 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8781 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8790 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8812 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8835 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8860 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8871 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8929 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8931 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8946 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8954 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8958 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8961 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8978 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8980 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8985 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8996 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9025 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9027 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9072 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9087 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9120 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9124 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9129 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9154 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9155 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9158 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9159 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9161 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9172 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9197 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9198 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9199 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9200 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9203 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9214 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9221 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9232 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9247 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9252 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9275 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9278 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9292 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9355 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9389 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9390 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9395 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9399 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9404 | 0 |
| `radarNowWet` | 関数 | 9443 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9451 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9464 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9473 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9505 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9515 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9522 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9551 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9552 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9553 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9554 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9597 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9598 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9609 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9610 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9611 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9612 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9626 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9642〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9657 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9658 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9659 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9660 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9663 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9667 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9668 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9669 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9671 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9677 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9718 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9763〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9778 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9786 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9790 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9792 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9793 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9795 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9796 | 1：`windBand` |
| `windBand` | 関数 | 9797 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9799 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9801 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9802 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9803 | 1：（トップレベル） |
| `windDirName` | 関数 | 9805 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9811 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9821 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9826 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9901 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9920 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9921 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9928 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9935 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9970 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9975 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9983 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10002 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10022 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10039 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10091 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10105 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10106 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10107 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10109 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10110 | 1：`ensureWindField` |
| `windError` | 関数 | 10111 | 1：`ensureWindField` |
| `windClear` | 関数 | 10112 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10116 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10186 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10205 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10220 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10248 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10352 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10356〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10371 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10384 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10388 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10392 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10401 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10415 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10430 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10432 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10448 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10464 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10474〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10488 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10502 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10511 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10518 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10519 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10520 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10522 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10537 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10552 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10567 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10582 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10584 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10600 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10615 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10627〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10640 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10659 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10661 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10672 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10685 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10687 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10702 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10714 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10727 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10733 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10735 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10747 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10751 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10808〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10830 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10849 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10867 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10871 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10882 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10907 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10920 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10926 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10947 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10962 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10965 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10966 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10967 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10972 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10973 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10974 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10975 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10981 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10986 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10990 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10995 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11000 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11006 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11013 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11020 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11029 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11035 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11059 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11069 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11074 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11090 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11143 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11150 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11151 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11155 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11197 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11205 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11207 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11249 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11258 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11349 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11359 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11372 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11378 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11379 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11381 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11389 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11396 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11404 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11419 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11430 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11505 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11530 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11536〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11560 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11566 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11575 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11591 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11592 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11595 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11618 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11646 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11652 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11697 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11723 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11730 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11829 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11844 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11845 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12044 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12061 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12073 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12081 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12088 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12093 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12094 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12095 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12096 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12097 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12112 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12125 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12154 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12187 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12215 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12233 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12246 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12276 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12286 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12309 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12310 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12342 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12389 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12393 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12411 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12418 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12419 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12444 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12494 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12504 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12505 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12523 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12525 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12538 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12560 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12564 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12573 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12580 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12585 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12586 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12587 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12592 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12607 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12622 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12636 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12640 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12653 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12673 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12683 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12692 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12706 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12733 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12829 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12847 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12887 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12899 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12911 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12913 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12918 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12928 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12956 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12985 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13016 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13025 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13035 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13040 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13048 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13049 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13055 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13062 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13069 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13071 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13096 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13111 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13112 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13113 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13114 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13118 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13127 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13139 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13155 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13231 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13232 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13233 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13234 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13235 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13236 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13238 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13243 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13259 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13268 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13274 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13283 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13291 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13350 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13351 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13352 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13353 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13358 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13375 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13386 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13391 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13400 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13441 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13482 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13490 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13508 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13513 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13519 | 1：（HTML） |
| `stepMapTime` | 関数 | 13520 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13521 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13533 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13534 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13535 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13542 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13546 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13551 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13554 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13557 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13563 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13564 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13569 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13632 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13633 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13636 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13649 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13683 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13693 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13705 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13712 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13718 | 1：`blendChips` |
| `blendChips` | 関数 | 13727 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13734 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13735 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13742 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13763 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13768 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13796 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13804 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13812 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13909 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13911 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13917 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13918 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13928 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13951 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13969 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13975 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 13982 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14004 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14016 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14017 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14018 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14020 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14025 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14027 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14028 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14030 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14100 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14107 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14121 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14129 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14150 | 1：（HTML） |
| `sectionLayers` | 関数 | 14154 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14155 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14157 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14166 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14175 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14183 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14205 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14217 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14218 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14219 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14220 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14221 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14224 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14227 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14232 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14246 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14269 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14280 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14303 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14309 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14319 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14326 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14341 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14344 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14356 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14388 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14399 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14406 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14413 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14422 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14454 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14524〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14527 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14528 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14531 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14545 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14553 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14559 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14586 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14595 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14599 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14626 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14629 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14635 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14667 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14673 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14712 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14716 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14723 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14749 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14759 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14763 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14788 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14789 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14790 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14794 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14798 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14808 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14815 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14837 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14844 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14851 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14874 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14877 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14878 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14907 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14923 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14933 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14938 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14944 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14949 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14957 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14959 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14960 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14962 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14969 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15008 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15052 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15057 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15064 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15082 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15089 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15104 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15107 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15131 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15136 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15195 | 1：（HTML） |
| `AREA_LS` | 定数 | 15210 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15211 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15212 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15214 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15215 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15218 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15224 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15231 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15236 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15246 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15263 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15274 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15279 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15284 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15289 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15290 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15291 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15368 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15381 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15432 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15433 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15434 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15435 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15436 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15437 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15438 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15439 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15441 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15445 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15450 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15451 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15461 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15467 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15478 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15487 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15505 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15515 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15517 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15532 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15546 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15563 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15571 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15577 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15594 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15610 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15657 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15673 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15678 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15690 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15694 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15708 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15723 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15730 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15736 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15740 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15756 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15765 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15804 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15805 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15806 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15807 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15815 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15836 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15847 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15859 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15865 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15884 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15893 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15901 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15916 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15923 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15931〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15957 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15958 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15964 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15969 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15975 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15982 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16004 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16022 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16024 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16030 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16036 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16054 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16073 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16086 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16104 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16126 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16161 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16163 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16173 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16180 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16214 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16233 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16239 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16256 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16264 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16273 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16284 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16296 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16306 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16343 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16344 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16345 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16348 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16354 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16355 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16361 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16403 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16404 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16405 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16411 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16416 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16490 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16491 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16496 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16508 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16512 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16520 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16537 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16538 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16552 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16570 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16622 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16643 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16647 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16651 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16670 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16673 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16686 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16687 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16713 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16730 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16733 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16739 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16800 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16801 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16818 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16941 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16942 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16943 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16950 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16970〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16978 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16979 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16981 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16988 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16992 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16996 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17006 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17015 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17098〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17106 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17116 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17124 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17125 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17135 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17150 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17165 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17172 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17176 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17182 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17193 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17212 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17240 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17247 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17257 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17262 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17269 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17272 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17280 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17286 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17295 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17310 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17315 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17326 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17332 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17342 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17359 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17395 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17405 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17421 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17422 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17498 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17499 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17508〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17513 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17518 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17523 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17527 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17538 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17539 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17551 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17572 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17575 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17589 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17610 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17646〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17656 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17659 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17662 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17663 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17664 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17665 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17666 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17669 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17695 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17696 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17697 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17698 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17703 | 1：`utmResult` |
| `utmResult` | 関数 | 17708 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17715 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17739 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17751 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17785 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17798 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17806 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17848 | 1：（HTML） |

## FAVORITES

行 17860〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17863 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17867 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17880 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17881 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17882 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17883 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17884 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17886 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17891 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17900 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17903 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17904 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17965 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17997 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18001 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18007 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18011 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18160 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18171〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18177 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18178 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18179 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18182 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18183 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18186 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18195 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18200 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18225 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18268 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18277 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18300 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18338 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18339 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18344 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18354 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18438 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18447 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18482 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18492 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18504 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18508〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18524 | 1：（HTML） |
| `setWindMode` | 関数 | 18533 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18540 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18548 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18556 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18564 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18573 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18606 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18618 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18631 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18639 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18650 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18709 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18716〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18719 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18722 | 1：（トップレベル） |

## LOADING OVERLAY

行 18727〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18730 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18736 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18781〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18788 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19094〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19100 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19101 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19103 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19104 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19105 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19106 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19107 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19108 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19109 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19110 | 27：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか21 |
| `gpxDbReset` 📝 | 関数 | 19113 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19118 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19141 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19149 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19154 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19158 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19168 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19169 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19175 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19182 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19208 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19216 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19217 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19224 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19231 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19242 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19249 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19257 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19266 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19267 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19302 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19337 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19358 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19364 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19379 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19382 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19383 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19389 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19392 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19399 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19404 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19423 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19432 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19441 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19443 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19451 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19465 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19470 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19476 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19483 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19486 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19501 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19542 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19554 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19560 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19589 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19598〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19604 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19605 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19606 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19607 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19608 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19609 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19610 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19611 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19612 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19613 | 35：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか29 |
| `recActiveId` | 関数 | 19615 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19616 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19617 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19625 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19636 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19661 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19668 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19671 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19675 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19685 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19688 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19701 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19707 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19714 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19716 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19736 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19766 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19784 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19801 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19806 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19851 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19861 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19866 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19874 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19886 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19887 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19891 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19929 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19930 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19940 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19946 | 1：`renderRecBar` |
| `recEle` | 状態 | 19961 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19962 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19969 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20005 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20017 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20025 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20032 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20047 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20055 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20056 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20071 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20079 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20097〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20109 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20110 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20111 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20112 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20113 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20115 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20121 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20125 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20127 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20131 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20132 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20135 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20147 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20160 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20171 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20177 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20178 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20180 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20188 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20199 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20206 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20220 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20221 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20244 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20266 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20268 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20290 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20303 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20322 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20336 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20337 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20339 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20340 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20341 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20342 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20343 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20367 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20373 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20378 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20413 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20440 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20441 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20448 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20449 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20474 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20480 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20486 | 2：`closeMap3d`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20492 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20505 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20519 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20523 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20524 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20532 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20545 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20565 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20567 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20575 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20596 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20597 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20607 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20608 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20609 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20612 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20655 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20667 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20671 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20672 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20674 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20675 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20676 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20677 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20678 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20727 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20740 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20745 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20751 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20752 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20756 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20772 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20793 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20809 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20810 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20831 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20833 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20839 | 2：`map3dPaintControls`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 20843 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20899 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20914 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20927 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20941 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20953 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20954 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20960 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 20968 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20991 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21006 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21007 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21008 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21018 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21021 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21025 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21035 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21041 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21050 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 21051 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21065 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21078 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21092 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21108 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21129 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21130 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21140 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21143 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21147 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21167 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 21197 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21203 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21204 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21213 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21221〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21229 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21399 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21400 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21401 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 21403 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21404 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 21405 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21407 | 1：（HTML） |
| `closePano` 📝 | 関数 | 21416 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21425 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21441 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21481 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21485 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21486 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21494 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21509 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21512 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21513 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21570 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21571 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21572 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21573 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21576 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21605 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21611 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21620 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21659 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21664 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21672 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21685 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21703 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21714 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21715 | 1：（HTML） |
| `panoName` | 関数 | 21716 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21718 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21722 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21724 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21732 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21763 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21764 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21765 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21770 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21771 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21788 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21789 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21794 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21812 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21826 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21830 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21844 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21849 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21853 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21866 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21885 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21893 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21894 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21897 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21898 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21905 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21909 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21910 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21911 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21919 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21925 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21931 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21949 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21955 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21956 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 21985〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22001 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22002 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22012 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22017 | 1：（HTML） |
| `closeWxMap` | 関数 | 22021 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22024 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22030 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22038 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22054 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22064 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22073 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22088 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22098 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22127〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22130 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22133 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22154 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22164 | 1：（トップレベル） |

