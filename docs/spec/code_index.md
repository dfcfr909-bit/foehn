# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,078行／本体の `<script>` は 3334〜22075 行
- トップレベルの宣言 1473（関数 1067・定数と状態 406）／ブロック 45
- `code_map.md` に説明があるもの：847／1473（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3335：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3415：STATE（16）
- 行 3617：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3859：DATA FETCH（31）
- 行 4371：GPS（2）
- 行 4408：RENDER MASTER（43）
- 行 4880：HUD（28）
- 行 5248：ABC JUDGMENT（6）
- 行 5327：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6808：SKY COLOR HELPER（1）
- 行 6832：WEATHER EMOJI（12）
- 行 7007：PARTICLES (雨・雪エフェクト)（5）
- 行 7098：時刻選択（18）
- 行 7461：MAP — レイヤー定義（55）
- 行 7916：MAP — 本体（140）
- 行 9367：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9637：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9758：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10351：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10469：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10622：風の流れ（Particle Engine）（13）
- 行 10803：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11326：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11531：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14517：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（110）
- 行 15797：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16836：検索の履歴（選んだ地点）（8）
- 行 16964：手元の山の検索（#171・第1段階）（33）
- 行 17374：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17512：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17726：FAVORITES（18）
- 行 18037：RANKING（全国山域ランキング）（21）
- 行 18374：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18582：LOCALSTORAGE – 最終地点（2）
- 行 18593：LOADING OVERLAY（2）
- 行 18647：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18960：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19464：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 19963：3Dで見る（段1・ADR-0021）（119）
- 行 21088：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 21852：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 21994：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3335〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3346 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3347 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3348 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3349 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3350 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3354 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3374 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3388 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3393 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3415〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3418 | 86：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか80 |
| `PAST_HOURS` 📝 | 定数 | 3436 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3451 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3455 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3471 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3486 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3516 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3518 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3519 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3522 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3532 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3533 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3548 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3589 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3595 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3608 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3617〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3641 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3642 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3643 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3644 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3645 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3649 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3650 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3654 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3657 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3673 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3681 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3687 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3697 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3718 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3721 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3743 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3753 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3778 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3813 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3821 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3834 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3859〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3874 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3880 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3882 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3889 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3901 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3922 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3926 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3934 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3940 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3974 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3979 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3981 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4101 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4106 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4143 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4150 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4159 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4182 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4204 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4208 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4222 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4241 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4258 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4267 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4298 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4312 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4313 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4314 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4315 | 1：`processData` |
| `summitGustRange` | 関数 | 4320 | 1：`processData` |
| `processData` 📝 | 関数 | 4325 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4371〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4374 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4399 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4408〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4415 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4445 | 1：`render` |
| `FAV_STEP` | 定数 | 4452 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4454 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4455 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4468 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4469 | 1：`favCircular` |
| `favCount` | 関数 | 4470 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4471 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4473 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4479 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4489 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4498 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4504 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4511 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4513 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4528 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4532 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4533 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4539 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4551 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4556 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4567 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4572 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4579 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4589 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4601 | 0 |
| `saveHome` | 関数 | 4602 | 0 |
| `goHome` | 関数 | 4603 | 0 |
| `currentFavChip` | 関数 | 4607 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4613 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4618 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4664 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4699 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4734 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4747 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4765 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4777 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4789 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4794 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4795 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4797 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4809 | 1：（トップレベル） |

## HUD

行 4880〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4883 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4889 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4895 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4898 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4903 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4908 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4919 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4939 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4944 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4960 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4968 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4986 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4987 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4988 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4998 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5003 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5019 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5020 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5021 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5029 | 1：`peakAt` |
| `peakAt` | 関数 | 5030 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5044 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5072 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5116 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5132 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5211 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5226 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5227 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5248〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5253 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5254 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5256 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5262 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5269 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5313 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5327〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5333 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5334 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5335 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5336 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5337 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5339 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5348 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5349 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5353 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5358 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5367 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5368 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5374 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5375 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5383 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5384 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5385 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5386 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5387 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5389 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5390 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5391 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5394 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5395 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5396 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5404 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5407 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5410 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5412 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5587 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5588 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5589 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5601 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5602 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5603 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5604 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5605 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5608 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5626 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5638 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5650 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5659 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5678 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5693 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5802 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5813 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5938 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5997 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6015 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6019 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6020 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6022 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6025 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6029 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6032 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6045 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6059 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6074 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6117 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6131 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6145 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6148 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6149 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6150 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6151 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6153 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6162 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6203 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6212 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6219 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6384 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6429 | 1：`feelColor` |
| `feelColor` | 関数 | 6439 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6458 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6499 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6507 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6514 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6525 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6542 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6564 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6570 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6579 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6607 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6690 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6738 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6755 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6763 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6786 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6792 | 1：（HTML） |

## SKY COLOR HELPER

行 6808〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6811 | 0 |

## WEATHER EMOJI

行 6832〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6841 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6848 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6867 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6868 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6869 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6878 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6900 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6913 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6926 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6940 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6988 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7002 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7007〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7010 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7013 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7066 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7083 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7091 | 1：`updateParticles` |

## 時刻選択

行 7098〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7113 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7114 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7121 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7129 | 0 |
| `positionScrubLine` 📝 | 関数 | 7135 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7156 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7172 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7194 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7214 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7219 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7225 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7257 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7265 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7275 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7288 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7386 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7418 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7427 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7461〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7466 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7467 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7470 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7483 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7487 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7490 | 2：`findOverlay`、`usableOverlays` |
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
| `findOverlay` 📝 | 関数 | 7772 | 23：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか17 |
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
| `overlayTileLayers` | 状態 | 7926 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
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
| `ciTileKey` 📝 | 関数 | 8248 | 8：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか2 |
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
| `csMissLoad` | 関数 | 8354 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8357 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripRun` |
| `csMissAny` | 関数 | 8366 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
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
| `wxTimesPromises` | 状態 | 8924 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8926 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8941 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8949 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8953 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8956 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8973 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8975 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8980 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8991 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9020 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9022 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9067 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9082 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9115 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9119 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9124 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9149 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9150 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9153 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9154 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9156 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9167 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9192 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9193 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9194 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9195 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9198 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9209 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9216 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9227 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9242 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9247 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9270 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9273 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9287 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9350 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9367〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9384 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9385 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9390 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9394 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9399 | 0 |
| `radarNowWet` | 関数 | 9438 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9446 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9459 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9468 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9500 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9510 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9517 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9546 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9547 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9548 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9549 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9592 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9593 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9604 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9605 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9606 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9607 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9621 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9637〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9652 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9653 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9654 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9655 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9658 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9662 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9663 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9664 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9666 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9672 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9713 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9758〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9773 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9781 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9785 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9787 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9788 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9790 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9791 | 1：`windBand` |
| `windBand` | 関数 | 9792 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9794 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9796 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9797 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9798 | 1：（トップレベル） |
| `windDirName` | 関数 | 9800 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9806 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9816 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9821 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9896 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9915 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9916 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9923 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9930 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9965 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9970 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9978 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9997 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10017 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10034 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10086 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10100 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10101 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10102 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10104 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10105 | 1：`ensureWindField` |
| `windError` | 関数 | 10106 | 1：`ensureWindField` |
| `windClear` | 関数 | 10107 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10111 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10181 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10200 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10215 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10243 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10347 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10351〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10366 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10379 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10383 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10387 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10396 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10410 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10425 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10427 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10443 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10459 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10469〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10483 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10497 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10506 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10513 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10514 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10515 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10517 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10532 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10547 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10562 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10577 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10579 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10595 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10610 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10622〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10635 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10654 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10656 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10667 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10680 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10682 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10697 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10709 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10722 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10728 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10730 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10742 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10746 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10803〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10825 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10844 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10862 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10866 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10877 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10902 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10915 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10921 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10942 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10957 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10960 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10961 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10962 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10967 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10968 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10969 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10970 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10976 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10981 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10985 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10990 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10995 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11001 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11008 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11015 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11024 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11030 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11054 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11064 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11069 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11085 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11138 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11145 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11146 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11150 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11192 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11200 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11202 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11244 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11253 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11326〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11344 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11354 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11367 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11373 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11374 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11376 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11384 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11391 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11399 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11414 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11425 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11500 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11525 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11531〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11555 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11561 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11570 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11586 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11587 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11590 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11613 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11641 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11647 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11692 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11718 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11725 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11824 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11839 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11840 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12039 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12056 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12068 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12076 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12083 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12088 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12089 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12090 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12091 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12092 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12107 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12120 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12149 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12182 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12210 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12228 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12241 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12271 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12281 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12304 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12305 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12337 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12384 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12388 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12406 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12413 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12414 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12439 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12489 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12499 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12500 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12518 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12520 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12533 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12555 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12559 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12568 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12575 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12580 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12581 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12582 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12587 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12602 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12617 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12631 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12635 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12648 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12668 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12678 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12687 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12701 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12728 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12824 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12842 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12882 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12894 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12906 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12908 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12913 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12923 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12951 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12980 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13011 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13020 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13030 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13035 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13043 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13044 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13050 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13057 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13064 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13066 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13091 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13106 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13107 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13108 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13109 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13113 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13122 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13134 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13150 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13226 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13227 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13228 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13229 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13230 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13231 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13233 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13238 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13254 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13263 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13269 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13278 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13286 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13345 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13346 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13347 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13348 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13353 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13370 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13381 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13386 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13395 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13436 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13477 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13485 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13503 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13508 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13514 | 1：（HTML） |
| `stepMapTime` | 関数 | 13515 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13516 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13528 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13529 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13530 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13537 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13541 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13546 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13549 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13552 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13558 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13559 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13564 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13627 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13628 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13631 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13644 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13678 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13688 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13700 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13707 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13713 | 1：`blendChips` |
| `blendChips` | 関数 | 13722 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13729 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13730 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13737 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13758 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13763 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13791 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13799 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13807 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13902 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13904 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13910 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13911 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13921 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13944 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13962 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13968 | 26：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか20 |
| `toggleLayerPanel` 📝 | 関数 | 13975 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13997 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14009 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14010 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14011 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14013 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14018 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14020 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14021 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14023 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14093 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14100 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14114 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14122 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14143 | 1：（HTML） |
| `sectionLayers` | 関数 | 14147 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14148 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14150 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14159 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14168 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14176 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14198 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14210 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14211 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14212 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14213 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14214 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14217 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14220 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14225 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14239 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14262 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14273 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14296 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14302 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14312 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14319 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14334 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14337 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14349 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14381 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14392 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14399 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14406 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14415 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14447 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14517〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14520 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14521 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14524 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14538 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14546 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14552 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14579 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14588 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14592 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14619 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14622 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14628 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14660 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14666 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14705 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14709 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14716 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14742 | 8：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか2 |
| `formatBytes` 📝 | 関数 | 14752 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14756 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14781 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14782 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14783 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14787 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14791 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14801 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14808 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14830 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14837 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14844 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14867 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14870 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14871 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14900 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14916 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14926 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14931 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14937 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14942 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14950 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14952 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14953 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14955 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14962 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15001 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15045 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15050 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15057 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15075 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15082 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15097 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15100 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15124 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15129 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15188 | 1：（HTML） |
| `AREA_LS` | 定数 | 15203 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15204 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15205 | 4：`deleteArea`、`saveArea`、`tripDrop`、`tripRun` |
| `AREA_PNG_URL` | 定数 | 15207 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15208 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15211 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15217 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15224 | 3：`areaTiles10b`、`areaTilesIn`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15229 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15239 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15256 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15267 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15272 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15277 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15282 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15283 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15284 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15361 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15374 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15425 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15426 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15427 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15428 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15429 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15430 | 1：`tripRun` |
| `TRIP_KB` | 定数 | 15431 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15432 | 16：`renderTripPanel`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop`、`tripLoad` ほか10 |
| `loadTrips` | 関数 | 15434 | 10：`areaMissHas`、`renderTripPanel`、`tripBtnText`、`tripCheckBox`、`tripDrop`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15438 | 5：`tripDrop`、`tripLoad`、`tripStart`、`tripSum`、`tripWant` |
| `tripAutoOn` | 関数 | 15442 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15443 | 1：`renderTripPanel` |
| `tripDb` | 関数 | 15451 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15462 | 4：`tripCheckBox`、`tripDrop`、`tripRun`、`tripWant` |
| `tripLoad` 📝 | 関数 | 15471 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15489 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15497 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15499 | 4：`tripCheckBox`、`tripLoad`、`tripRun`、`tripWant` |
| `tripPath` 📝 | 関数 | 15514 | 2：`tripOnFix`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15528 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15545 | 1：`tripOnFix` |
| `tripWant` 📝 | 関数 | 15553 | 2：`tripOnFix`、`tripStart` |
| `tripRun` 📝 | 関数 | 15574 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15634 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15650 | 2：`renderTripPanel`、`tripRoom` |
| `tripLiveNow` | 関数 | 15664 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15668 | 1：`gpxOnPosition` |
| `tripBtnText` 📝 | 関数 | 15691 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15698 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15703 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15707 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15723 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15732 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `pickMapPoint` 📝 | 関数 | 15767 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15782 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15789 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15797〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15823 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15824 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15830 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15835 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15841 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15848 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15870 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15888 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15890 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15896 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15902 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15920 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15939 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15952 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15970 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15992 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16027 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16029 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16039 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16046 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16080 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16099 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16105 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16122 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16130 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16139 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16150 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16162 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16172 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16209 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16210 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16211 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16214 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16220 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16221 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16227 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16269 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16270 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16271 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16277 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16282 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16356 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16357 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16362 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16374 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16378 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16386 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16403 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16404 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16418 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16436 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16488 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16509 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16513 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16517 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16536 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16539 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16552 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16553 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16579 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16596 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16599 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16605 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16666 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16667 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16684 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16807 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16808 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16809 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16816 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16836〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16844 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16845 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16847 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16854 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16858 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16862 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16872 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16881 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16964〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16972 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16982 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16990 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16991 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17001 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17016 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17031 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17038 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17042 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17048 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17059 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17078 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17106 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17113 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17123 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17128 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17135 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17138 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17146 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17152 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17161 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17176 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17181 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17192 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17198 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17208 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17225 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17261 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17271 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17287 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17288 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17364 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17365 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17374〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17379 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17384 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17389 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17393 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17404 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17405 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17417 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17438 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17441 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17455 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17476 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17512〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17522 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17525 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17528 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17529 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17530 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17531 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17532 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17535 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17561 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17562 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17563 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17564 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17569 | 1：`utmResult` |
| `utmResult` | 関数 | 17574 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17581 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17605 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17617 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17651 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17664 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17672 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17714 | 1：（HTML） |

## FAVORITES

行 17726〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17729 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17733 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17746 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17747 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17748 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17749 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17750 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17752 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17757 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17766 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17769 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17770 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17831 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17863 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17867 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17873 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17877 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18026 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18037〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18043 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18044 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18045 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18048 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18049 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18052 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18061 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18066 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18091 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18134 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18143 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18166 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18204 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18205 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18210 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18220 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18304 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18313 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18348 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18358 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18370 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18374〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18390 | 1：（HTML） |
| `setWindMode` | 関数 | 18399 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18406 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18414 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18422 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18430 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18439 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18472 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18484 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18497 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18505 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18516 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18575 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18582〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18585 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18588 | 1：（トップレベル） |

## LOADING OVERLAY

行 18593〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18596 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18602 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18647〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18654 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18960〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18966 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18967 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18969 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18970 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18971 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18972 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18973 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18974 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18975 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 18976 | 26：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか20 |
| `gpxDbReset` 📝 | 関数 | 18979 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18984 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19007 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19015 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19020 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19024 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19034 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19035 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19041 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19048 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19074 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19082 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19083 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19090 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19097 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19108 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19115 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19123 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19132 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19133 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19168 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19203 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19224 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19230 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19245 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19248 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19249 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19255 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19258 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19265 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19270 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19289 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19298 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19307 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19309 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19317 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19331 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19336 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19342 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19349 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19352 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19367 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19408 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19420 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19426 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19455 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19464〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19470 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19471 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19472 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19473 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19474 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19475 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19476 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19477 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19478 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19479 | 35：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか29 |
| `recActiveId` | 関数 | 19481 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19482 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19483 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19491 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19502 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19527 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19534 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19537 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19541 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19551 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19554 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19567 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19573 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19580 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19582 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19602 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19632 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19650 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19667 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19672 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19717 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19727 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19732 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19740 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19752 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19753 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19757 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19795 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19796 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19806 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19812 | 1：`renderRecBar` |
| `recEle` | 状態 | 19827 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19828 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19835 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 19871 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 19883 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 19891 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19898 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19913 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19921 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19922 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19937 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19945 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19963〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19975 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19976 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19977 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19978 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19979 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19981 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 19987 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19991 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19993 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19997 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19998 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20001 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20013 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20026 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20037 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20043 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20044 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20046 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20054 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20065 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20072 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20086 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20087 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20110 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20132 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20134 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20156 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20169 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20188 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20202 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20203 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20205 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20206 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20207 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20208 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20209 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20233 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20239 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20244 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20279 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20306 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20307 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20314 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20315 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20340 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20346 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20352 | 2：`closeMap3d`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20358 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20371 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20385 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20389 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20390 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20398 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20411 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20431 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20433 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20441 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20462 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20463 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20473 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20474 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20475 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20478 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20521 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20533 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20537 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20538 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20540 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20541 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20542 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20543 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20544 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20593 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20606 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20611 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20617 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20618 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20622 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20638 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20659 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20675 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20676 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20697 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20699 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20705 | 2：`map3dPaintControls`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 20709 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20765 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20780 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20793 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20807 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20819 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20820 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20826 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 20834 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20857 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20872 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20873 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20874 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20884 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20887 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20891 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20901 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20907 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20916 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20917 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20931 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20944 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20958 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20974 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20995 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20996 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21007 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21010 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21014 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21034 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 21064 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21070 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21071 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21080 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21088〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21096 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21266 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21267 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21268 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 21270 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21271 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 21272 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21274 | 1：（HTML） |
| `closePano` 📝 | 関数 | 21283 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21292 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21308 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21348 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21352 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21353 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21361 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21376 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21379 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21380 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21437 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21438 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21439 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21440 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21443 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21472 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21478 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21487 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21526 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21531 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21539 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21552 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21570 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21581 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21582 | 1：（HTML） |
| `panoName` | 関数 | 21583 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21585 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21589 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21591 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21599 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21630 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21631 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21632 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21637 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21638 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21655 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21656 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21661 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21679 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21693 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21697 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21711 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21716 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21720 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21733 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21752 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21760 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21761 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21764 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21765 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21772 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21776 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21777 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21778 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21786 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21792 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21798 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21816 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21822 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21823 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 21852〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 21868 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 21869 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 21879 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 21884 | 1：（HTML） |
| `closeWxMap` | 関数 | 21888 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 21891 | 1：（HTML） |
| `setWxMapArea` | 関数 | 21897 | 1：（HTML） |
| `loadWxMapList` | 関数 | 21905 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 21921 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 21931 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 21940 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 21955 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 21965 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 21994〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 21997 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22000 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22021 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22031 | 1：（トップレベル） |

