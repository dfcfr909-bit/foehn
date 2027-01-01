# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,995行／本体の `<script>` は 3493〜22992 行
- トップレベルの宣言 1565（関数 1144・定数と状態 421）／ブロック 46
- `code_map.md` に説明があるもの：905／1565（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3494：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3574：STATE（16）
- 行 3776：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 4018：DATA FETCH（31）
- 行 4530：GPS（2）
- 行 4567：RENDER MASTER（43）
- 行 5039：HUD（28）
- 行 5407：ABC JUDGMENT（6）
- 行 5486：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6967：SKY COLOR HELPER（1）
- 行 6991：WEATHER EMOJI（12）
- 行 7166：PARTICLES (雨・雪エフェクト)（5）
- 行 7257：時刻選択（18）
- 行 7620：MAP — レイヤー定義（56）
- 行 8081：MAP — 本体（140）
- 行 9540：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9810：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9931：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10524：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10642：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10795：風の流れ（Particle Engine）（13）
- 行 10976：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11499：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11704：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14703：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（168）
- 行 16421：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17466：検索の履歴（選んだ地点）（8）
- 行 17594：手元の山の検索（#171・第1段階）（33）
- 行 18004：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 18142：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18356：FAVORITES（18）
- 行 18667：RANKING（全国山域ランキング）（21）
- 行 19004：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 19212：LOCALSTORAGE – 最終地点（2）
- 行 19223：LOADING OVERLAY（2）
- 行 19277：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19590：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 20094：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20593：3Dで見る（段1・ADR-0021）（131）
- 行 21797：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21975：太陽と月の位置（#317・v4.233.0）（88）
- 行 22767：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22909：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3494〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3505 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3506 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3507 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3508 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3509 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3513 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3533 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3547 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3552 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3574〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3577 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3595 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3610 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3614 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3630 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3645 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3675 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3677 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3678 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3681 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3691 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3692 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3707 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3748 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3754 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3767 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3776〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3800 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3801 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3802 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3803 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3804 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3808 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3809 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3813 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3816 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3832 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3840 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3846 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3856 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3877 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3880 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3902 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3912 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3937 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3972 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3980 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3993 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 4018〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 4033 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 4039 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 4041 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 4048 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 4060 | 1：（HTML） |
| `closeModelSheet` | 関数 | 4081 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 4085 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4093 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4099 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4133 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4138 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4140 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4260 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4265 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4302 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4309 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4318 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4341 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4363 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4367 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4381 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4400 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4417 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4426 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4457 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4471 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4472 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4473 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4474 | 1：`processData` |
| `summitGustRange` | 関数 | 4479 | 1：`processData` |
| `processData` 📝 | 関数 | 4484 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4530〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4533 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4558 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4567〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4574 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4604 | 1：`render` |
| `FAV_STEP` | 定数 | 4611 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4613 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4614 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4627 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4628 | 1：`favCircular` |
| `favCount` | 関数 | 4629 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4630 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4632 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4638 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4648 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4657 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4663 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4670 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4672 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4687 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4691 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4692 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4698 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4710 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4715 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4726 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4731 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4738 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4748 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4760 | 0 |
| `saveHome` | 関数 | 4761 | 0 |
| `goHome` | 関数 | 4762 | 0 |
| `currentFavChip` | 関数 | 4766 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4772 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4777 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4823 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4858 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4893 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4906 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4924 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4936 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4948 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4953 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4954 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4956 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4968 | 1：（トップレベル） |

## HUD

行 5039〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 5042 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 5048 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 5054 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 5057 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 5062 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 5067 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 5078 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5098 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5103 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5119 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5127 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5145 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5146 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5147 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5157 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5162 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5178 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5179 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5180 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5188 | 1：`peakAt` |
| `peakAt` | 関数 | 5189 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5203 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5231 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5275 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5291 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5370 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5385 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5386 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5407〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5412 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5413 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5415 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5421 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5428 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5472 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5486〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5492 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5493 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5494 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5495 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5496 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5498 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5507 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5508 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5512 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5517 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5526 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5527 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5533 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5534 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5542 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5543 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5544 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5545 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5546 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5548 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5549 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5550 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5553 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5554 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5555 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5563 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5566 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5569 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5571 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5746 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5747 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5748 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5760 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5761 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5762 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5763 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5764 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5767 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5785 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5797 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5809 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5818 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5837 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5852 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5961 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5972 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6097 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6156 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6174 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6178 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6179 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6181 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6184 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6188 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6191 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6204 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6218 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6233 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6276 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6290 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6304 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6307 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6308 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6309 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6310 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6312 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6321 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6362 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6371 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6378 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6543 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6588 | 1：`feelColor` |
| `feelColor` | 関数 | 6598 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6617 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6658 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6666 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6673 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6684 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6701 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6723 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6729 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6738 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6766 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6849 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6897 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6914 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6922 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6945 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6951 | 1：（HTML） |

## SKY COLOR HELPER

行 6967〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6970 | 0 |

## WEATHER EMOJI

行 6991〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 7000 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 7007 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 7026 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 7027 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 7028 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 7037 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 7059 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 7072 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 7085 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7099 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7147 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7161 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7166〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7169 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7172 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7225 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7242 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7250 | 1：`updateParticles` |

## 時刻選択

行 7257〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7272 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7273 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7280 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7288 | 0 |
| `positionScrubLine` 📝 | 関数 | 7294 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7315 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7331 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7353 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7373 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7378 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7384 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7416 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7424 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7434 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7447 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7545 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7577 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7586 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7620〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7625 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7626 | 3：`gbaseOff`、`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7629 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7642 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7646 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7649 | 4：`blendShown`、`findOverlay`、`gbaseRefresh`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7748 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7749 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7751 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7755 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7762 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7763 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7770 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7772 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7773 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7775 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7776 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7777 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7778 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7779 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7780 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7781 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7782 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7784 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7785 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7786 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7787 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7788 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7791 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7794 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7795 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7796 | 11：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`blendShown`、`captureLayerSet`、`gbaseRefresh` ほか5 |
| `blendOf` | 関数 | 7802 | 3：`blendChips`、`blendShown`、`captureLayerSet` |
| `blendShown` 📝 | 関数 | 7804 | 4：`applyBlendHost`、`blendChips`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7812 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7815 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7816 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7821 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7822 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7832 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7846 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7851 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7868 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7869 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7874 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7876 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7936 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7937 | 25：`applyLayerSet`、`applyOverlays`、`blendShown`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive` ほか19 |
| `usableOverlays` 📝 | 関数 | 7941 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7942 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7945 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7953 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7968 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7980 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7987 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 8067 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 8081〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 8086 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8091 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8094 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8111 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8115 | 3：`applyBaseLayer`、`gbasePaint`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8119 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8129 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8146 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8167 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8168 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8169 | 0 |
| `DEM_SRC` 📝 | 定数 | 8172 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8178 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8179 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8182 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8190 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8199 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8223 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8228 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8233 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8235 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8247 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8289 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8292 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8316 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8320 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8343 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8380 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8384 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8404 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8415 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8419 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8435 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8440 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8453 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8473 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8495 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8509 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8513 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8514 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8515 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8518 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8519 | 1：`csCompute` |
| `csPushTime` | 関数 | 8520 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8521 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8524 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8533 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8542 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8544 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8556 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8577 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8591 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8605 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8614 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8620 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8634 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8665 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8666 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8668 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8669 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8670 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8671 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8673 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8674 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8675 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8682 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8688 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8694 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8704 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8718 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8731 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8732 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8733 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8734 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8743 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8757 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8779 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8789 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8793 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8798 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8816 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8817 | 1：`wdPlan` |
| `wd` | 状態 | 8819 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8821 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8831 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8847 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8852 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8854 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8859 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8865 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8887 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8897 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8905 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8915 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8940 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8942 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8946 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8948 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8957 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8979 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 9002 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 9027 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 9038 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9097 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9099 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9114 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9122 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9126 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9129 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9146 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9148 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9153 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9164 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9193 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9195 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9240 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9255 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9288 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9292 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9297 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9322 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9323 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9326 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9327 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9329 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9340 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9365 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9366 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9367 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9368 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9371 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9382 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9389 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9400 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9415 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9420 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9443 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9446 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9460 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9523 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9540〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9557 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9558 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9563 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9567 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9572 | 0 |
| `radarNowWet` | 関数 | 9611 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9619 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9632 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9641 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9673 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9683 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9690 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9719 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9720 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9721 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9722 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9765 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9766 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9777 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9778 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9779 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9780 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9794 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9810〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9825 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9826 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9827 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9828 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9831 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9835 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9836 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9837 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9839 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9845 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9886 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9931〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9946 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9954 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9958 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9960 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9961 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9963 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9964 | 1：`windBand` |
| `windBand` | 関数 | 9965 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9967 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9969 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9970 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9971 | 1：（トップレベル） |
| `windDirName` | 関数 | 9973 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9979 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9989 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9994 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 10069 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 10088 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 10089 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10096 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10103 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10138 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10143 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10151 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10170 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10190 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10207 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10259 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10273 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10274 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10275 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10277 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10278 | 1：`ensureWindField` |
| `windError` | 関数 | 10279 | 1：`ensureWindField` |
| `windClear` | 関数 | 10280 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10284 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10354 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10373 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10388 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10416 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10520 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10524〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10539 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10552 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10556 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10560 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10569 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10583 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10598 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10600 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10616 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10632 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10642〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10656 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10670 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10679 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10686 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10687 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10688 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10690 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10705 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10720 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10735 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10750 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10752 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10768 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10783 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10795〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10808 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10827 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10829 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10840 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10853 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10855 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10870 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10882 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10895 | 6：`closeMap`、`gbase3dOpen`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10901 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10903 | 3：`gbase3dClose`、`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10915 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10919 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10976〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10998 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 11017 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 11035 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 11039 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 11050 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 11075 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 11088 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11094 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11115 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11130 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11133 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11134 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11135 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11140 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11141 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11142 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11143 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11149 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11154 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11158 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11163 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11168 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11174 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11181 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11188 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11197 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11203 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11227 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11237 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11242 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11258 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11311 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11318 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11319 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11323 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11365 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11373 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11375 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11417 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11426 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11499〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11517 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11527 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11540 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11546 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11547 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11549 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11557 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11564 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11572 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11587 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11598 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11673 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11698 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11704〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11728 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11734 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11743 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11759 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11760 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11763 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11786 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11814 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11820 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11865 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11891 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11898 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11997 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 12012 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 12013 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12212 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12229 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12241 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12249 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12256 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12261 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12262 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12263 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12264 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12265 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12280 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12293 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12322 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12355 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12383 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12401 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12414 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12444 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12454 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12477 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12478 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12510 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12557 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12561 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12579 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12586 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12587 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12612 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12662 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12672 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12673 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12691 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12693 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12706 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12728 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12732 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12741 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12748 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12753 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12754 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12755 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12760 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12775 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12790 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12804 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12808 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12821 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12841 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12851 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12860 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12874 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12901 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12997 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 13015 | 6：`gbase3dClose`、`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 13055 | 6：`closeMap`、`gbase3dOpen`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 13067 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 13079 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 13081 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 13086 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13096 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13124 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13153 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13184 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13193 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13203 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13208 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13216 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13217 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13223 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13230 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13237 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13239 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13264 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13279 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13280 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13281 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13282 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13286 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13295 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13307 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13323 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13399 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13400 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13401 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13402 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13403 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13404 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13406 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13411 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13427 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13436 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13442 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13451 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13459 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13518 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13519 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13520 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13521 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13526 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13543 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13554 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13559 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13568 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13609 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13650 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13658 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13676 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13681 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13687 | 1：（HTML） |
| `stepMapTime` | 関数 | 13688 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13689 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13701 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13702 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13703 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13710 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13714 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13719 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13722 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13725 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13731 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13732 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13737 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13800 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13801 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13804 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13817 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13852 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13863 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13875 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13882 | 4：`addTimedTileLayer`、`applyLayerSet`、`gbaseRefresh`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13888 | 1：`blendChips` |
| `blendChips` | 関数 | 13897 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13904 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13905 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13912 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13933 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13938 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13966 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13974 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13982 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 14082 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 14084 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 14090 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 14091 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14101 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14127 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14145 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14151 | 29：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gbasePaint`、`gpxOnMapReady`、`hideLoading` ほか23 |
| `toggleLayerPanel` 📝 | 関数 | 14158 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14180 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14192 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14193 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14194 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14196 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14201 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14203 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14204 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14206 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14276 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14283 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14297 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14305 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14326 | 1：（HTML） |
| `sectionLayers` | 関数 | 14330 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14331 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14333 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14342 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14351 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14359 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14381 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14393 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14394 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14395 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14396 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14397 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14400 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14403 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14408 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14422 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14445 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14456 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14479 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14485 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14495 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14502 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14517 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14520 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14532 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14565 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14576 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14583 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14590 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14599 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14631 | 24：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`gbaseRefresh`、`gbaseTraffic`、`gbaseType` ほか18 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14703〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14706 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14707 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14710 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14724 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14732 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14738 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14765 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14774 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14778 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14805 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14808 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14814 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14846 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14852 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14891 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14895 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14902 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14928 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14938 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14942 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14967 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14968 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14969 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14973 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14977 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14987 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14994 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 15016 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 15023 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 15030 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 15053 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 15056 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 15057 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 15086 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15102 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15112 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15117 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15123 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15128 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15136 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15138 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15139 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15141 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15148 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15187 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15231 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15236 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15243 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15261 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15268 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15283 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15286 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15310 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15315 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15374 | 1：（HTML） |
| `AREA_LS` | 定数 | 15389 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15390 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15391 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15393 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15394 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15397 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15403 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15410 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15415 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15425 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15442 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15453 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15458 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15463 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15468 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15469 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15470 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15547 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15560 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15611 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15612 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15613 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15614 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15615 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15616 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15617 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15618 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15620 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15624 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15629 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15630 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15640 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15646 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15657 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15666 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15684 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15694 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15696 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15711 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15725 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15742 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15750 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15756 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15773 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15789 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15836 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15852 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15857 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15869 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15873 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15887 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15902 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15909 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15915 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15919 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15935 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15944 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15983 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15984 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15985 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15986 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15994 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 16015 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 16026 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 16038 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 16044 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 16063 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 16072 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 16080 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 16095 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16103 | 3：`gbasePick`、`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16104 | 5：`gbaseMake`、`map3dShowSpot`、`openGmaps`、（HTML）、（トップレベル） |
| `openGmaps` 📝 | 関数 | 16107 | 1：（HTML） |
| `GBASE_KEY` | 定数 | 16121 | 5：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `GBASE_ZOOM_MAX` | 定数 | 16122 | 2：`gbaseMake`、`gbaseShow` |
| `GBASE_HIDE` | 定数 | 16123 | 2：`applyOverlays`、`updateMapAttribution` |
| `GBASE_TYPES` | 定数 | 16124 | 1：`gbaseChips` |
| `gbase` | 状態 | 16125 | 36：`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`bindDoubleTapZoom`、`blendShown`、`closeMap` ほか30 |
| `gbaseGet` | 関数 | 16126 | 5：`gbaseCount`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `gbasePut` | 関数 | 16127 | 4：`gbaseKeyForget`、`gbaseKeySave`、`gbaseMake`、（トップレベル） |
| `gbaseDay` | 関数 | 16129 | 2：`gbaseCount`、`gbaseMake` |
| `gbaseCount` | 関数 | 16130 | 3：`gbaseKeyOpen`、`gbaseMake`、`gbaseOn` |
| `gbaseSay` | 関数 | 16131 | 6：`closeMap`、`gbaseOff`、`gbaseOn`、`gbaseShow`、`toggleOrientation`、（トップレベル） |
| `toggleGbase` 📝 | 関数 | 16137 | 1：（HTML） |
| `gbaseOn` 📝 | 関数 | 16138 | 3：`gbaseKeySave`、`gbaseType`、`toggleGbase` |
| `gbaseShow` 📝 | 関数 | 16162 | 3：`gbaseOn`、`gbaseRest`、（トップレベル） |
| `gbaseOff` 📝 | 関数 | 16170 | 4：`applyLayerSet`、`setMapBase`、`toggleGbase`、（トップレベル） |
| `gbaseRefresh` 📝 | 関数 | 16177 | 2：`gbaseOff`、`gbaseShow` |
| `gbasePaint` 📝 | 関数 | 16185 | 3：`applyBaseLayer`、`gbaseRest`、`openMap` |
| `gbaseRest` 📝 | 関数 | 16200 | 4：`closeMap3d`、`gbase3dClose`、`gbase3dOpen`、`openMap3d` |
| `gbaseMake` 📝 | 関数 | 16206 | 1：`gbaseShow` |
| `gbaseSync` 📝 | 関数 | 16228 | 4：`gbaseBind`、`gbaseFollowEnd`、`gbasePaint`、`gbaseZoomAnim` |
| `gbaseZoomAnim` 📝 | 関数 | 16238 | 1：`gbaseBind` |
| `gbaseFollow` 📝 | 関数 | 16255 | 1：`gbaseMake` |
| `gbaseFollowEnd` 📝 | 関数 | 16263 | 1：`gbaseMake` |
| `gbaseBind` 📝 | 関数 | 16264 | 1：`openMap` |
| `gbaseTap` 📝 | 関数 | 16280 | 1：`gbaseBind` |
| `gbaseSend` 📝 | 関数 | 16287 | 1：`gbaseTap` |
| `gbasePick` 📝 | 関数 | 16308 | 5：`closeMap`、`gbaseMake`、`gbaseOff`、`gbasePaint`、`gbaseRest` |
| `gbaseChips` 📝 | 関数 | 16326 | 1：`renderLayerPanel` |
| `gbaseType` 📝 | 関数 | 16332 | 1：`gbaseChips` |
| `gbaseTraffic` 📝 | 関数 | 16337 | 2：`gbaseChips`、`gbaseMake` |
| `G3D_PAGE` | 定数 | 16349 | 1：`gbase3dOpen` |
| `g3d` | 状態 | 16350 | 6：`gbase3dClose`、`gbase3dOpen`、`updateWindFlow`、`updateWindFlowGL`、（HTML）、（トップレベル） |
| `open3d` 📝 | 関数 | 16351 | 1：（HTML） |
| `gbase3dOpen` 📝 | 関数 | 16352 | 1：`open3d` |
| `gbase3dClose` 📝 | 関数 | 16371 | 3：`closeMap`、（HTML）、（トップレベル） |
| `gbaseKeyMsg` | 関数 | 16393 | 3：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave` |
| `gbaseKeyOpen` 📝 | 関数 | 16394 | 3：`gbaseChips`、`gbaseOn`、（トップレベル） |
| `gbaseKeyClose` | 関数 | 16399 | 2：`gbaseKeySave`、（HTML） |
| `gbaseKeySave` | 関数 | 16400 | 1：（HTML） |
| `gbaseKeyForget` | 関数 | 16409 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 16413 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16421〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16447 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16448 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16454 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16459 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16465 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16472 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16494 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16512 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16514 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16520 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16526 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16544 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16563 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16576 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16594 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16616 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16651 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16653 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16663 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16670 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16704 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16723 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16729 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16746 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16754 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16763 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16775 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16787 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16798 | 7：`gbaseRest`、`gbaseShow`、`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow` ほか1 |
| `ME_DOT_R` 📝 | 定数 | 16835 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16836 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16837 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16840 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16846 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16847 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16853 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16895 | 3：`bindDoubleTapZoom`、`flashPinHint`、`gbaseTap` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16896 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16897 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16903 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16908 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16983 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16984 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16990 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 17002 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 17006 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 17014 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 17031 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 17032 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 17046 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 17065 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 17118 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 17139 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 17143 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 17147 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 17166 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 17169 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 17182 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 17183 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 17209 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 17226 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 17229 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 17235 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 17296 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 17297 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 17314 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17437 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17438 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17439 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17446 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17466〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17474 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17475 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17477 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17484 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17488 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17492 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17502 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17511 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17594〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17602 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17612 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17620 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17621 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17631 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17646 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17661 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17668 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17672 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17678 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17689 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17708 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17736 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17743 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17753 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17758 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17765 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17768 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17776 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17782 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17791 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17806 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17811 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17822 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17828 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17838 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17855 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17891 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17901 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17917 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17918 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17994 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17995 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 18004〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 18009 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 18014 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 18019 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 18023 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 18034 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 18035 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 18047 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 18068 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 18071 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 18085 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 18106 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 18142〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 18152 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 18155 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 18158 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 18159 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 18160 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 18161 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 18162 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 18165 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 18191 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 18192 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 18193 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 18194 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 18199 | 1：`utmResult` |
| `utmResult` | 関数 | 18204 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 18211 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 18235 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 18247 | 1：`parseCoordInput` |
| `copyText` | 関数 | 18281 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 18294 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 18302 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 18344 | 1：（HTML） |

## FAVORITES

行 18356〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18359 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18363 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18376 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18377 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18378 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18379 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18380 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18382 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18387 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18396 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18399 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18400 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18461 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18493 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18497 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18503 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18507 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18656 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18667〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18673 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18674 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18675 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18678 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18679 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18682 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18691 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18696 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18721 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18764 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18773 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18796 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18834 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18835 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18840 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18850 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18934 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18943 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18978 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18988 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 19000 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 19004〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 19020 | 1：（HTML） |
| `setWindMode` | 関数 | 19029 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 19036 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 19044 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 19052 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 19060 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 19069 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 19102 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 19114 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 19127 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 19135 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 19146 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 19205 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 19212〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 19215 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 19218 | 1：（トップレベル） |

## LOADING OVERLAY

行 19223〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 19226 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 19232 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 19277〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 19284 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19590〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19596 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19597 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19599 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19600 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19601 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19602 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19603 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19604 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19605 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19606 | 28：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19609 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19614 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19637 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19645 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19650 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19654 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19664 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19665 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19671 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19678 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19704 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19712 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19713 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19720 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19727 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19738 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19745 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19753 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19762 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19763 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19798 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19833 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19854 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19860 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19875 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19878 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19879 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19885 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19888 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19895 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19900 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19919 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19928 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19937 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19939 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19947 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19961 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19966 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19972 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19979 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19982 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19997 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 20038 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 20050 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 20056 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 20085 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 20094〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 20100 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 20101 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 20102 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 20103 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 20104 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 20105 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 20106 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 20107 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 20108 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 20109 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 20111 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 20112 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 20113 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 20121 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 20132 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 20157 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 20164 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 20167 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 20171 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 20181 | 1：`recStart` |
| `recStart` 📝 | 関数 | 20184 | 1：`recPanelHtml` |
| `recRun` | 関数 | 20197 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 20203 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 20210 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 20212 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 20232 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 20262 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 20280 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 20297 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 20302 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 20347 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20357 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20362 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20370 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20382 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20383 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20387 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20425 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20426 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20436 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20442 | 1：`renderRecBar` |
| `recEle` | 状態 | 20457 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20458 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20465 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20501 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20513 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20521 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20528 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20543 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20551 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20552 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20567 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20575 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20593〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20605 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20606 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20607 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20608 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20609 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20611 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20617 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20621 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20623 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20627 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20628 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20631 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20643 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20656 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20667 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20673 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20674 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20676 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20684 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20695 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20702 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20716 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20717 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20740 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20762 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20764 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20786 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20799 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20818 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20832 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20833 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20835 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20836 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20837 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20838 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20839 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20863 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20869 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20874 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20909 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20936 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20937 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20944 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20945 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20970 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20976 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20982 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20988 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 21001 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 21015 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 21019 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 21020 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 21028 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 21041 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 21061 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 21063 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 21071 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 21092 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 21093 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 21103 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 21104 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 21105 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 21108 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 21151 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 21163 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 21167 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 21168 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 21170 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 21171 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 21172 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 21173 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 21174 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 21223 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 21236 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 21241 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 21247 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 21248 | 1：`map3dImport` |
| `map3dImport` | 関数 | 21252 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 21268 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 21289 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 21305 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 21306 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 21327 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `mapTyping` 📝 | 関数 | 21331 | 2：`map3dFitScreen`、`mapUnscroll` |
| `map3dFitScreen` 📝 | 関数 | 21332 | 5：`gbase3dOpen`、`openMap`、`openMap3d`、`panoResume`、（トップレベル） |
| `paintMapFit` 📝 | 関数 | 21345 | 1：`toggleLayerPanel` |
| `map3dFitFoot` | 関数 | 21351 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 21355 | 2：`closeMap3d`、（HTML） |
| `mapUnscroll` 📝 | 関数 | 21366 | 1：（トップレベル） |
| `map3dDropMap` 📝 | 関数 | 21370 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21379 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21386 | 2：`closePano`、`open3d` |
| `closeMap3d` 📝 | 関数 | 21448 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21461 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21474 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21488 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21500 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21501 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21507 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21515 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21538 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21553 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21554 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21555 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21565 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21568 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21572 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21582 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21588 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21597 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21598 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21614 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21615 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21621 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21627 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21628 | 2：`gbasePick`、`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21629 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21640 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21654 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21668 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21684 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21705 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21706 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21716 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21719 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21723 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21743 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21773 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21779 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21780 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21789 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21797〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21805 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21975〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21982 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 22045 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 22046 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 22047 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 22049 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 22050 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 22051 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 22053 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 22064 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 22065 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 22066 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 22077 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 22086 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 22102 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 22142 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 22146 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 22147 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 22155 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 22170 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 22173 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 22174 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 22236 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 22237 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 22238 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 22239 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 22242 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 22271 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 22277 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 22286 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 22325 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 22330 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 22338 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 22351 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 22369 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22380 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22381 | 1：（HTML） |
| `panoName` | 関数 | 22382 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22384 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22388 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22390 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22398 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22424 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22425 | 1：`panoLight` |
| `panoTime` | 関数 | 22430 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22431 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22433 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22442 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22449 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22475 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22481 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22483 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22498 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22513 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22517 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22518 | 1：（HTML） |
| `panoSetDate` | 関数 | 22519 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22521 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22527 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22541 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22542 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22543 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22548 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22549 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22566 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22567 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22572 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22591 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22605 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22609 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22623 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22628 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22632 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22647 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22667 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22675 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22676 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22679 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22680 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22687 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22691 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22692 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22693 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22701 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22707 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22713 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22731 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22737 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22738 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22767〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22783 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22784 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22794 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22799 | 1：（HTML） |
| `closeWxMap` | 関数 | 22803 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22806 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22812 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22820 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22836 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22846 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22855 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22870 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22880 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22909〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22912 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22915 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22936 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22946 | 1：（トップレベル） |

