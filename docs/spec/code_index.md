# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,234行／本体の `<script>` は 3209〜20231 行
- トップレベルの宣言 1308（関数 940・定数と状態 368）／ブロック 44
- `code_map.md` に説明があるもの：753／1308（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3210：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3290：STATE（16）
- 行 3492：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3734：DATA FETCH（31）
- 行 4246：GPS（2）
- 行 4283：RENDER MASTER（43）
- 行 4755：HUD（28）
- 行 5123：ABC JUDGMENT（6）
- 行 5202：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6683：SKY COLOR HELPER（1）
- 行 6707：WEATHER EMOJI（12）
- 行 6882：PARTICLES (雨・雪エフェクト)（5）
- 行 6973：時刻選択（18）
- 行 7336：MAP — レイヤー定義（55）
- 行 7791：MAP — 本体（140）
- 行 9242：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9512：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9633：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10226：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10344：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10497：風の流れ（Particle Engine）（13）
- 行 10678：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11201：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11406：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14276：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15194：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16209：検索の履歴（選んだ地点）（8）
- 行 16337：手元の山の検索（#171・第1段階）（33）
- 行 16747：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16885：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17099：FAVORITES（18）
- 行 17410：RANKING（全国山域ランキング）（21）
- 行 17747：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17955：LOCALSTORAGE – 最終地点（2）
- 行 17966：LOADING OVERLAY（2）
- 行 18020：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18325：GPX：ルートの保存・表示・案内（#206・v4.207.0）（54）
- 行 18803：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19155：3Dで見る（段1・ADR-0021）（90）
- 行 20008：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20150：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3210〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3221 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3222 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3223 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3224 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3225 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3229 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3249 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3263 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3268 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3290〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3293 | 82：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか76 |
| `PAST_HOURS` 📝 | 定数 | 3311 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3326 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3330 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3346 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3361 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3391 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3393 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3394 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3397 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3407 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3408 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3423 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3464 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3470 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3483 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3492〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3516 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3517 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3518 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3519 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3520 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3524 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3525 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3529 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3532 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3548 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3556 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3562 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3572 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3593 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3596 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3618 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3628 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3653 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3688 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3696 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3709 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3734〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3749 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3755 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3757 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3764 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3776 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3797 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3801 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3809 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3815 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3849 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3854 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3856 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3976 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3981 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4018 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4025 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4034 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4057 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4079 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4083 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4097 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4116 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4133 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4142 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4173 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4187 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4188 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4189 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4190 | 1：`processData` |
| `summitGustRange` | 関数 | 4195 | 1：`processData` |
| `processData` 📝 | 関数 | 4200 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4246〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4249 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4274 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4283〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4290 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4320 | 1：`render` |
| `FAV_STEP` | 定数 | 4327 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4329 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4330 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4343 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4344 | 1：`favCircular` |
| `favCount` | 関数 | 4345 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4346 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4348 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4354 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4364 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4373 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4379 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4386 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4388 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4403 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4407 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4408 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4414 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4426 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4431 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4442 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4447 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4454 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4464 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4476 | 0 |
| `saveHome` | 関数 | 4477 | 0 |
| `goHome` | 関数 | 4478 | 0 |
| `currentFavChip` | 関数 | 4482 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4488 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4493 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4539 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4574 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4609 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4622 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4640 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4652 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4664 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4669 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4670 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4672 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4684 | 1：（トップレベル） |

## HUD

行 4755〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4758 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4764 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4770 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4773 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4778 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4783 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4794 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4814 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4819 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4835 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4843 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4861 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4862 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4863 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4873 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4878 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4894 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4895 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4896 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4904 | 1：`peakAt` |
| `peakAt` | 関数 | 4905 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4919 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4947 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4991 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5007 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5086 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5101 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5102 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5123〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5128 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5129 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5131 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5137 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5144 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5188 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5202〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5208 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5209 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5210 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5211 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5212 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5214 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5223 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5224 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5228 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5233 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5242 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5243 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5249 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5250 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5258 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5259 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5260 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5261 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5262 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5264 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5265 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5266 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5269 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5270 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5271 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5279 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5282 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5285 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5287 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5462 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5463 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5464 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5476 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5477 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5478 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5479 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5480 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5483 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5501 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5513 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5525 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5534 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5553 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5568 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5677 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5688 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5813 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5872 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5890 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5894 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5895 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5897 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5900 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5904 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5907 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5920 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5934 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5949 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5992 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6006 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6020 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6023 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6024 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6025 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6026 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6028 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6037 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6078 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6087 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6094 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6259 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6304 | 1：`feelColor` |
| `feelColor` | 関数 | 6314 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6333 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6374 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6382 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6389 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6400 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6417 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6439 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6445 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6454 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6482 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6565 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6613 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6630 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6638 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6661 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6667 | 1：（HTML） |

## SKY COLOR HELPER

行 6683〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6686 | 0 |

## WEATHER EMOJI

行 6707〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6716 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6723 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6742 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6743 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6744 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6753 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6775 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6788 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6801 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6815 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6863 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6877 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6882〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6885 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6888 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6941 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6958 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6966 | 1：`updateParticles` |

## 時刻選択

行 6973〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6988 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6989 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6996 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7004 | 0 |
| `positionScrubLine` 📝 | 関数 | 7010 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7031 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7047 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7069 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7089 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7094 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7100 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7132 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7140 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7150 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7163 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7261 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7293 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7302 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7336〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7341 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7342 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7345 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7358 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7362 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7365 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7460 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7461 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7463 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7467 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7474 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7475 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7482 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7484 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7485 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7487 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7488 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7489 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7490 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7491 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7492 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7493 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7494 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7496 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7497 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7498 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7499 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7500 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7503 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7506 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7507 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7508 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7514 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7522 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7525 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7526 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7531 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7532 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7542 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7556 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7561 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7578 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7579 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7584 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7586 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7646 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7647 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7651 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7652 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7655 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7663 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7678 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7690 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7697 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7777 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7791〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7796 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7801 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7804 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7821 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7825 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7829 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7839 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7854 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7875 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7876 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7877 | 0 |
| `DEM_SRC` 📝 | 定数 | 7880 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7886 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7887 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7890 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7898 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7907 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7931 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7936 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7941 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7943 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7955 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7997 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8000 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8024 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8028 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8051 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8088 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8092 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8112 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8123 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8127 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8143 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8148 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8161 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8181 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8203 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8217 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8221 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8222 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8223 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8226 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8227 | 1：`csCompute` |
| `csPushTime` | 関数 | 8228 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8229 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8232 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8241 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8250 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8252 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8264 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8285 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8299 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8313 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8322 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8328 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8342 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8373 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8374 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8376 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8377 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8378 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8379 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8381 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8382 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8383 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8390 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8396 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8402 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8412 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8426 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8439 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8440 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8441 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8442 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8451 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8465 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8487 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8497 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8501 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8506 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8524 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8525 | 1：`wdPlan` |
| `wd` | 状態 | 8527 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8529 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8539 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8555 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8560 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8562 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8567 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8573 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8595 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8605 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8613 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8623 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8648 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8650 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8654 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8656 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8665 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8687 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8710 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8735 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8746 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8799 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8801 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8816 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8824 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8828 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8831 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8848 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8850 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8855 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8866 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8895 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8897 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8942 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8957 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8990 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8994 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8999 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9024 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9025 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9028 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9029 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9031 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9042 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9067 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9068 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9069 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9070 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9073 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9084 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9091 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9102 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9117 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9122 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9145 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9148 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9162 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9225 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9242〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9259 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9260 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9265 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9269 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9274 | 0 |
| `radarNowWet` | 関数 | 9313 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9321 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9334 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9343 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9375 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9385 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9392 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9421 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9422 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9423 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9424 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9467 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9468 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9479 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9480 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9481 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9482 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9496 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9512〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9527 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9528 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9529 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9530 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9533 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9537 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9538 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9539 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9541 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9547 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9588 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9633〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9648 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9656 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9660 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9662 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9663 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9665 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9666 | 1：`windBand` |
| `windBand` | 関数 | 9667 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9669 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9671 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9672 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9673 | 1：（トップレベル） |
| `windDirName` | 関数 | 9675 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9681 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9691 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9696 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9771 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9790 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9791 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9798 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9805 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9840 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9845 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9853 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9872 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9892 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9909 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9961 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9975 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9976 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9977 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9979 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9980 | 1：`ensureWindField` |
| `windError` | 関数 | 9981 | 1：`ensureWindField` |
| `windClear` | 関数 | 9982 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9986 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10056 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10075 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10090 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10118 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10222 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10226〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10241 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10254 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10258 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10262 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10271 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10285 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10300 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10302 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10318 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10334 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10344〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10358 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10372 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10381 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10388 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10389 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10390 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10392 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10407 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10422 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10437 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10452 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10454 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10470 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10485 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10497〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10510 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10529 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10531 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10542 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10555 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10557 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10572 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10584 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10597 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10603 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10605 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10617 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10621 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10678〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10700 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10719 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10737 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10741 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10752 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10777 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10790 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10796 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10817 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10832 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10835 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10836 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10837 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10842 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10843 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10844 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10845 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10851 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10856 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10860 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10865 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10870 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10876 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10883 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10890 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10899 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10905 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10929 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10939 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10944 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10960 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11013 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11020 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11021 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11025 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11067 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11075 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11077 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11119 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11128 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11201〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11219 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11229 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11242 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11248 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11249 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11251 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11259 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11266 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11274 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11289 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11300 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11375 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11400 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11406〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11430 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11436 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11445 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11461 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11462 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11465 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11488 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11516 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11522 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11567 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11593 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11600 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11699 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11714 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11715 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11914 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11931 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11943 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11951 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11958 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11963 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11964 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11965 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11966 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11967 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11982 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11995 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12024 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12057 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12085 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12103 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12116 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12146 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12156 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12179 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12180 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12212 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12259 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12263 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12281 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12288 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12289 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12314 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12364 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12374 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12375 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12393 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12395 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12408 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12430 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12434 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12443 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12450 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12455 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12456 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12457 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12462 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12477 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12492 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12506 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12510 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12523 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12543 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12553 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12562 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12576 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12603 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12699 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12717 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12757 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12769 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12781 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12783 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12788 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12798 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12826 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12855 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12886 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12895 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12905 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12910 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12918 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12919 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12925 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12932 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12939 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12941 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12966 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12981 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12982 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12983 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12984 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12988 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12997 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13009 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13025 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13101 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13102 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13103 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13104 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13105 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13106 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13108 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13113 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13129 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13138 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13144 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13153 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13161 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13220 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13221 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13222 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13223 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13228 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13245 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13256 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13261 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13270 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13311 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13352 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13360 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13378 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13383 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13389 | 1：（HTML） |
| `stepMapTime` | 関数 | 13390 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13391 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13403 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13404 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13405 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13412 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13416 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13421 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13424 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13427 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13433 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13434 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13439 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13502 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13503 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13506 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13519 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13553 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13563 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13575 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13582 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13588 | 1：`blendChips` |
| `blendChips` | 関数 | 13597 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13604 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13605 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13612 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13633 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13638 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13666 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13674 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13682 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13771 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13793 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13811 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13817 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13824 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13844 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13852 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13859 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13873 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13881 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13902 | 1：（HTML） |
| `sectionLayers` | 関数 | 13906 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13907 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13909 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13918 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13927 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13935 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13957 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13969 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13970 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13971 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13972 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13973 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13976 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13979 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13984 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13998 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14021 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14032 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14055 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14061 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14071 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14078 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14093 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14096 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14108 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14140 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14151 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14158 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14165 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14174 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14206 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14276〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14279 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14280 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14283 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14297 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14305 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14311 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14338 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14347 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14351 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14378 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14381 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14387 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14419 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14425 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14464 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14468 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14475 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14501 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14511 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14515 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14540 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14541 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14542 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14546 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14550 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14560 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14567 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14589 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14596 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14603 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14626 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14629 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14630 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14659 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14675 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14685 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14690 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14696 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14701 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14709 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14711 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14712 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14714 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14721 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14760 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14804 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14809 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14816 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14834 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14841 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14856 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14859 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14883 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14888 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14947 | 1：（HTML） |
| `AREA_LS` | 定数 | 14962 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14963 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14964 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14965 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14967 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14974 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14979 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14989 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15004 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15014 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15019 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15024 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15029 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15030 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15031 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15109 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15122 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15164 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15179 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15186 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15194〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15220 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15221 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15227 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15232 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15238 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15245 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15267 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15285 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15287 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15293 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15299 | 6：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`recStart`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15317 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15336 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15349 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15367 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15389 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15422 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15454 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15473 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15479 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15496 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15504 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15513 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15524 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15536 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15546 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15582 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15583 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15584 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15587 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15593 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15594 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15600 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15642 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15643 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15644 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15650 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15655 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15729 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15730 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15735 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15747 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15751 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15759 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15776 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15777 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15791 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15809 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15861 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15882 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15886 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15890 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15909 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15912 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15925 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15926 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15952 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15969 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15972 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15978 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16039 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16040 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16057 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16180 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16181 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16182 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16189 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16209〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16217 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16218 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16220 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16227 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16231 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16235 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16245 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16254 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16337〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16345 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16355 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16363 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16364 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16374 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16389 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16404 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16411 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16415 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16421 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16432 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16451 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16479 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16486 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16496 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16501 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16508 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16511 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16519 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16525 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16534 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16549 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16554 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16565 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16571 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16581 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16598 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16634 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16644 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16660 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16661 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16737 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16738 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16747〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16752 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16757 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16762 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16766 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16777 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16778 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16790 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16811 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16814 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16828 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16849 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16885〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16895 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16898 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16901 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16902 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16903 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16904 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16905 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16908 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16934 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16935 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16936 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16937 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16942 | 1：`utmResult` |
| `utmResult` | 関数 | 16947 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16954 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16978 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16990 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17024 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17037 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17045 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17087 | 1：（HTML） |

## FAVORITES

行 17099〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17102 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17106 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17119 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17120 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17121 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17122 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17123 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17125 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17130 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17139 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17142 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17143 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17204 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17236 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17240 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17246 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17250 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17399 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17410〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17416 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17417 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17418 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17421 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17422 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17425 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17434 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17439 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17464 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17507 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17516 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17539 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17577 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17578 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17583 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17593 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17677 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17686 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17721 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17731 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17743 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17747〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17763 | 1：（HTML） |
| `setWindMode` | 関数 | 17772 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17779 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17787 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17795 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17803 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17812 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17845 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17857 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17870 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17878 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17889 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17948 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17955〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17958 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17961 | 1：（トップレベル） |

## LOADING OVERLAY

行 17966〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17969 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17975 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18020〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18027 | 9：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxStartNav` ほか3 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18325〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18331 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18332 | 1：`gpxImportFiles` |
| `GPX_COLORS` | 定数 | 18333 | 1：`gpxImportFiles` |
| `GPX_OFF_LIMITS` | 定数 | 18334 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18335 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18336 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18337 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18338 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18339 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18342 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18347 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18370 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18378 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18383 | 1：`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18387 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18397 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18398 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18404 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18411 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18437 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18445 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18446 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18453 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18460 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18471 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18478 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18486 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18495 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18496 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18530 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18565 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18584 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18590 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18605 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18608 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18609 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18615 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18618 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18625 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18630 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18646 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18655 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18664 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18666 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18673 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18687 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18692 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18698 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18705 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `renderGpxBar` 📝 | 関数 | 18708 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18748 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18759 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18765 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18794 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18803〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18809 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18810 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18811 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18812 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18813 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18814 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18816 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18817 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18818 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18826 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18837 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18862 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18869 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18872 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18876 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18886 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18889 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18902 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18908 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18915 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18917 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 18937 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 18966 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19017 | 1：`recLayer` |
| `recLayer` | 関数 | 19027 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19032 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19039 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19049 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19050 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19054 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19084 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19090 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19105 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19113 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19114 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19129 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19137 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19155〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19166 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 19167 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19168 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19169 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19170 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19172 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19178 | 33：`closeMap3d`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe` ほか27 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19182 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19184 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19188 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19189 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19192 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19204 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19217 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19228 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19234 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19235 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19237 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 19245 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19265 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19287 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19289 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19306 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19319 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19338 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19353 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19357 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19358 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19366 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19379 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19399 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19401 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19409 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19429 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19430 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19440 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19441 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19442 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19445 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19488 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19500 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19504 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19505 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19507 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19508 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19509 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19510 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19511 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19560 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19572 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19577 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 19580 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19600 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19613 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19614 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19635 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19636 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19691 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19704 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19717 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19731 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19743 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19744 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19750 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19758 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19779 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19794 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19795 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19796 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19806 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19809 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19813 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19823 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19829 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19838 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19839 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19853 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19866 | 4：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19880 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19896 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 19917 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 19918 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 19929 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 19932 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 19936 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 19956 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 19986 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 19991 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 19992 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20000 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 20008〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20024 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20025 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20035 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20040 | 1：（HTML） |
| `closeWxMap` | 関数 | 20044 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20047 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20053 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20061 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20077 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20087 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20096 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20111 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20121 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20150〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20153 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20156 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20177 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20187 | 1：（トップレベル） |

