# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,919行／本体の `<script>` は 3476〜22916 行
- トップレベルの宣言 1559（関数 1140・定数と状態 419）／ブロック 46
- `code_map.md` に説明があるもの：901／1559（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3477：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3557：STATE（16）
- 行 3759：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 4001：DATA FETCH（31）
- 行 4513：GPS（2）
- 行 4550：RENDER MASTER（43）
- 行 5022：HUD（28）
- 行 5390：ABC JUDGMENT（6）
- 行 5469：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6950：SKY COLOR HELPER（1）
- 行 6974：WEATHER EMOJI（12）
- 行 7149：PARTICLES (雨・雪エフェクト)（5）
- 行 7240：時刻選択（18）
- 行 7603：MAP — レイヤー定義（56）
- 行 8064：MAP — 本体（140）
- 行 9523：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9793：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9914：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10507：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10625：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10778：風の流れ（Particle Engine）（13）
- 行 10959：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11482：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11687：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14685：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（163）
- 行 16356：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17401：検索の履歴（選んだ地点）（8）
- 行 17529：手元の山の検索（#171・第1段階）（33）
- 行 17939：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 18077：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18291：FAVORITES（18）
- 行 18602：RANKING（全国山域ランキング）（21）
- 行 18939：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 19147：LOCALSTORAGE – 最終地点（2）
- 行 19158：LOADING OVERLAY（2）
- 行 19212：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19525：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 20029：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20528：3Dで見る（段1・ADR-0021）（130）
- 行 21721：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21899：太陽と月の位置（#317・v4.233.0）（88）
- 行 22691：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22833：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3477〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3488 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3489 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3490 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3491 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3492 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3496 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3516 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3530 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3535 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3557〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3560 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3578 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3593 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3597 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3613 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3628 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3658 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3660 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3661 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3664 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3674 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3675 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3690 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3731 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3737 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3750 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3759〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3783 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3784 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3785 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3786 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3787 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3791 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3792 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3796 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3799 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3815 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3823 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3829 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3839 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3860 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3863 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3885 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3895 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3920 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3955 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3963 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3976 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 4001〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 4016 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 4022 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 4024 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 4031 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 4043 | 1：（HTML） |
| `closeModelSheet` | 関数 | 4064 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 4068 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4076 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4082 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4116 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4121 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4123 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4243 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4248 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4285 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4292 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4301 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4324 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4346 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4350 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4364 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4383 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4400 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4409 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4440 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4454 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4455 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4456 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4457 | 1：`processData` |
| `summitGustRange` | 関数 | 4462 | 1：`processData` |
| `processData` 📝 | 関数 | 4467 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4513〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4516 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4541 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4550〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4557 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4587 | 1：`render` |
| `FAV_STEP` | 定数 | 4594 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4596 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4597 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4610 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4611 | 1：`favCircular` |
| `favCount` | 関数 | 4612 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4613 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4615 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4621 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4631 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4640 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4646 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4653 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4655 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4670 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4674 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4675 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4681 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4693 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4698 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4709 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4714 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4721 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4731 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4743 | 0 |
| `saveHome` | 関数 | 4744 | 0 |
| `goHome` | 関数 | 4745 | 0 |
| `currentFavChip` | 関数 | 4749 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4755 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4760 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4806 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4841 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4876 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4889 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4907 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4919 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4931 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4936 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4937 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4939 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4951 | 1：（トップレベル） |

## HUD

行 5022〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 5025 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 5031 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 5037 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 5040 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 5045 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 5050 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 5061 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5081 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5086 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5102 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5110 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5128 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5129 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5130 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5140 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5145 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5161 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5162 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5163 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5171 | 1：`peakAt` |
| `peakAt` | 関数 | 5172 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5186 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5214 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5258 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5274 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5353 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5368 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5369 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5390〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5395 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5396 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5398 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5404 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5411 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5455 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5469〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5475 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5476 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5477 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5478 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5479 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5481 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5490 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5491 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5495 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5500 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5509 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5510 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5516 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5517 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5525 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5526 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5527 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5528 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5529 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5531 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5532 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5533 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5536 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5537 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5538 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5546 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5549 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5552 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5554 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5729 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5730 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5731 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5743 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5744 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5745 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5746 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5747 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5750 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5768 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5780 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5792 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5801 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5820 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5835 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5944 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5955 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6080 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6139 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6157 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6161 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6162 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6164 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6167 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6171 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6174 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6187 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6201 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6216 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6259 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6273 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6287 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6290 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6291 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6292 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6293 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6295 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6304 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6345 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6354 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6361 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6526 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6571 | 1：`feelColor` |
| `feelColor` | 関数 | 6581 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6600 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6641 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6649 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6656 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6667 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6684 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6706 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6712 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6721 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6749 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6832 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6880 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6897 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6905 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6928 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6934 | 1：（HTML） |

## SKY COLOR HELPER

行 6950〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6953 | 0 |

## WEATHER EMOJI

行 6974〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6983 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6990 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 7009 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 7010 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 7011 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 7020 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 7042 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 7055 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 7068 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7082 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7130 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7144 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7149〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7152 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7155 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7208 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7225 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7233 | 1：`updateParticles` |

## 時刻選択

行 7240〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7255 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7256 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7263 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7271 | 0 |
| `positionScrubLine` 📝 | 関数 | 7277 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7298 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7314 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7336 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7356 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7361 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7367 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7399 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7407 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7417 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7430 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7528 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7560 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7569 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7603〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7608 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7609 | 3：`gbaseOff`、`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7612 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7625 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7629 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7632 | 4：`blendShown`、`findOverlay`、`gbaseRefresh`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7731 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7732 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7734 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7738 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7745 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7746 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7753 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7755 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7756 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7758 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7759 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7760 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7761 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7762 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7763 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7764 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7765 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7767 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7768 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7769 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7770 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7771 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7774 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7777 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7778 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7779 | 11：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`blendShown`、`captureLayerSet`、`gbaseRefresh` ほか5 |
| `blendOf` | 関数 | 7785 | 3：`blendChips`、`blendShown`、`captureLayerSet` |
| `blendShown` 📝 | 関数 | 7787 | 4：`applyBlendHost`、`blendChips`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7795 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7798 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7799 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7804 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7805 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7815 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7829 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7834 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7851 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7852 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7857 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7859 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7919 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7920 | 25：`applyLayerSet`、`applyOverlays`、`blendShown`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive` ほか19 |
| `usableOverlays` 📝 | 関数 | 7924 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7925 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7928 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7936 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7951 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7963 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7970 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 8050 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 8064〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 8069 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8074 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8077 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8094 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8098 | 3：`applyBaseLayer`、`gbasePaint`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8102 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8112 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8129 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8150 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8151 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8152 | 0 |
| `DEM_SRC` 📝 | 定数 | 8155 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8161 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8162 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8165 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8173 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8182 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8206 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8211 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8216 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8218 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8230 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8272 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8275 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8299 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8303 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8326 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8363 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8367 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8387 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8398 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8402 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8418 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8423 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8436 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8456 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8478 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8492 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8496 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8497 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8498 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8501 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8502 | 1：`csCompute` |
| `csPushTime` | 関数 | 8503 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8504 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8507 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8516 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8525 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8527 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8539 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8560 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8574 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8588 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8597 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8603 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8617 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8648 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8649 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8651 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8652 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8653 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8654 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8656 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8657 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8658 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8665 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8671 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8677 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8687 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8701 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8714 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8715 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8716 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8717 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8726 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8740 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8762 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8772 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8776 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8781 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8799 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8800 | 1：`wdPlan` |
| `wd` | 状態 | 8802 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8804 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8814 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8830 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8835 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8837 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8842 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8848 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8870 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8880 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8888 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8898 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8923 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8925 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8929 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8931 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8940 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8962 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8985 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 9010 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 9021 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9080 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9082 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9097 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9105 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9109 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9112 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9129 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9131 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9136 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9147 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9176 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9178 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9223 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9238 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9271 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9275 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9280 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9305 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9306 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9309 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9310 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9312 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9323 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9348 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9349 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9350 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9351 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9354 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9365 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9372 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9383 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9398 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9403 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9426 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9429 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9443 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9506 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9523〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9540 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9541 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9546 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9550 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9555 | 0 |
| `radarNowWet` | 関数 | 9594 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9602 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9615 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9624 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9656 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9666 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9673 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9702 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9703 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9704 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9705 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9748 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9749 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9760 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9761 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9762 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9763 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9777 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9793〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9808 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9809 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9810 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9811 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9814 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9818 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9819 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9820 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9822 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9828 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9869 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9914〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9929 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9937 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9941 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9943 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9944 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9946 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9947 | 1：`windBand` |
| `windBand` | 関数 | 9948 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9950 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9952 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9953 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9954 | 1：（トップレベル） |
| `windDirName` | 関数 | 9956 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9962 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9972 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9977 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 10052 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 10071 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 10072 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10079 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10086 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10121 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10126 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10134 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10153 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10173 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10190 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10242 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10256 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10257 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10258 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10260 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10261 | 1：`ensureWindField` |
| `windError` | 関数 | 10262 | 1：`ensureWindField` |
| `windClear` | 関数 | 10263 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10267 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10337 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10356 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10371 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10399 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10503 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10507〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10522 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10535 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10539 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10543 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10552 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10566 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10581 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10583 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10599 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10615 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10625〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10639 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10653 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10662 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10669 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10670 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10671 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10673 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10688 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10703 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10718 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10733 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10735 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10751 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10766 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10778〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10791 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10810 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10812 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10823 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10836 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10838 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10853 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10865 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10878 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10884 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10886 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10898 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10902 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10959〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10981 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 11000 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 11018 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 11022 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 11033 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 11058 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 11071 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11077 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11098 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11113 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11116 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11117 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11118 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11123 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11124 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11125 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11126 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11132 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11137 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11141 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11146 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11151 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11157 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11164 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11171 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11180 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11186 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11210 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11220 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11225 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11241 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11294 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11301 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11302 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11306 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11348 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11356 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11358 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11400 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11409 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11482〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11500 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11510 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11523 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11529 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11530 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11532 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11540 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11547 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11555 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11570 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11581 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11656 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11681 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11687〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11711 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11717 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11726 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11742 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11743 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11746 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11769 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11797 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11803 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11848 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11874 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11881 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11980 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11995 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11996 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12195 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12212 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12224 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12232 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12239 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12244 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12245 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12246 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12247 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12248 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12263 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12276 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12305 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12338 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12366 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12384 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12397 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12427 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12437 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12460 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12461 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12493 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12540 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12544 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12562 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12569 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12570 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12595 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12645 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12655 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12656 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12674 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12676 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12689 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12711 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12715 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12724 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12731 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12736 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12737 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12738 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12743 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12758 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12773 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12787 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12791 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12804 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12824 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12834 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12843 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12857 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12884 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12980 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12998 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 13038 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 13050 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 13062 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 13064 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 13069 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13079 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13107 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13136 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13167 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13176 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13186 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13191 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13199 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13200 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13206 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13213 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13220 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13222 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13247 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13262 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13263 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13264 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13265 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13269 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13278 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13290 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13306 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13382 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13383 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13384 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13385 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13386 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13387 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13389 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13394 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13410 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13419 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13425 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13434 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13442 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13501 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13502 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13503 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13504 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13509 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13526 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13537 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13542 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13551 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13592 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13633 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13641 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13659 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13664 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13670 | 1：（HTML） |
| `stepMapTime` | 関数 | 13671 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13672 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13684 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13685 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13686 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13693 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13697 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13702 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13705 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13708 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13714 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13715 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13720 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13783 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13784 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13787 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13800 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13835 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13846 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13858 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13865 | 4：`addTimedTileLayer`、`applyLayerSet`、`gbaseRefresh`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13871 | 1：`blendChips` |
| `blendChips` | 関数 | 13880 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13887 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13888 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13895 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13916 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13921 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13949 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13957 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13965 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 14065 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 14067 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 14073 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 14074 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14084 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14109 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14127 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14133 | 29：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gbasePaint`、`gpxOnMapReady`、`hideLoading` ほか23 |
| `toggleLayerPanel` 📝 | 関数 | 14140 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14162 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14174 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14175 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14176 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14178 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14183 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14185 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14186 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14188 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14258 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14265 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14279 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14287 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14308 | 1：（HTML） |
| `sectionLayers` | 関数 | 14312 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14313 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14315 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14324 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14333 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14341 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14363 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14375 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14376 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14377 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14378 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14379 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14382 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14385 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14390 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14404 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14427 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14438 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14461 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14467 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14477 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14484 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14499 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14502 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14514 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14547 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14558 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14565 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14572 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14581 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14613 | 24：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`gbaseRefresh`、`gbaseTraffic`、`gbaseType` ほか18 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14685〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14688 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14689 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14692 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14706 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14714 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14720 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14747 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14756 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14760 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14787 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14790 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14796 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14828 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14834 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14873 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14877 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14884 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14910 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14920 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14924 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14949 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14950 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14951 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14955 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14959 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14969 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14976 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14998 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 15005 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 15012 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 15035 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 15038 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 15039 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 15068 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15084 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15094 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15099 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15105 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15110 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15118 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15120 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15121 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15123 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15130 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15169 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15213 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15218 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15225 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15243 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15250 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15265 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15268 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15292 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15297 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15356 | 1：（HTML） |
| `AREA_LS` | 定数 | 15371 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15372 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15373 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15375 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15376 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15379 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15385 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15392 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15397 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15407 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15424 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15435 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15440 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15445 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15450 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15451 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15452 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15529 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15542 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15593 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15594 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15595 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15596 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15597 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15598 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15599 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15600 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15602 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15606 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15611 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15612 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15622 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15628 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15639 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15648 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15666 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15676 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15678 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15693 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15707 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15724 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15732 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15738 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15755 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15771 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15818 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15834 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15839 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15851 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15855 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15869 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15884 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15891 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15897 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15901 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15917 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15926 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15965 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15966 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15967 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15968 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15976 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15997 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 16008 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 16020 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 16026 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 16045 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 16054 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 16062 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 16077 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16085 | 3：`gbasePick`、`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16086 | 4：`gbaseMake`、`map3dShowSpot`、`openGmaps`、（HTML） |
| `openGmaps` 📝 | 関数 | 16089 | 1：（HTML） |
| `GBASE_KEY` | 定数 | 16103 | 5：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `GBASE_ZOOM_MAX` | 定数 | 16104 | 2：`gbaseMake`、`gbaseShow` |
| `GBASE_HIDE` | 定数 | 16105 | 2：`applyOverlays`、`updateMapAttribution` |
| `GBASE_TYPES` | 定数 | 16106 | 1：`gbaseChips` |
| `gbase` | 状態 | 16107 | 35：`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`bindDoubleTapZoom`、`blendShown`、`closeMap` ほか29 |
| `gbaseGet` | 関数 | 16108 | 5：`gbaseCount`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `gbasePut` | 関数 | 16109 | 4：`gbaseKeyForget`、`gbaseKeySave`、`gbaseMake`、（トップレベル） |
| `gbaseDay` | 関数 | 16111 | 2：`gbaseCount`、`gbaseMake` |
| `gbaseCount` | 関数 | 16112 | 3：`gbaseKeyOpen`、`gbaseMake`、`gbaseOn` |
| `gbaseSay` | 関数 | 16113 | 6：`closeMap`、`gbaseOff`、`gbaseOn`、`gbaseShow`、`toggleOrientation`、（トップレベル） |
| `toggleGbase` 📝 | 関数 | 16119 | 1：（HTML） |
| `gbaseOn` 📝 | 関数 | 16120 | 3：`gbaseKeySave`、`gbaseType`、`toggleGbase` |
| `gbaseShow` 📝 | 関数 | 16144 | 3：`gbaseOn`、`gbaseRest`、（トップレベル） |
| `gbaseOff` 📝 | 関数 | 16152 | 4：`applyLayerSet`、`setMapBase`、`toggleGbase`、（トップレベル） |
| `gbaseRefresh` 📝 | 関数 | 16159 | 2：`gbaseOff`、`gbaseShow` |
| `gbasePaint` 📝 | 関数 | 16167 | 3：`applyBaseLayer`、`gbaseRest`、`openMap` |
| `gbaseRest` 📝 | 関数 | 16181 | 2：`closeMap3d`、`openMap3d` |
| `gbaseMake` 📝 | 関数 | 16187 | 1：`gbaseShow` |
| `gbaseSync` 📝 | 関数 | 16209 | 4：`gbaseBind`、`gbaseFollowEnd`、`gbasePaint`、`gbaseZoomAnim` |
| `gbaseZoomAnim` 📝 | 関数 | 16219 | 1：`gbaseBind` |
| `gbaseFollow` 📝 | 関数 | 16236 | 1：`gbaseMake` |
| `gbaseFollowEnd` 📝 | 関数 | 16244 | 1：`gbaseMake` |
| `gbaseBind` 📝 | 関数 | 16245 | 1：`openMap` |
| `gbaseTap` 📝 | 関数 | 16261 | 1：`gbaseBind` |
| `gbaseSend` 📝 | 関数 | 16268 | 1：`gbaseTap` |
| `gbasePick` 📝 | 関数 | 16289 | 5：`closeMap`、`gbaseMake`、`gbaseOff`、`gbasePaint`、`gbaseRest` |
| `gbaseChips` 📝 | 関数 | 16307 | 1：`renderLayerPanel` |
| `gbaseType` 📝 | 関数 | 16313 | 1：`gbaseChips` |
| `gbaseTraffic` 📝 | 関数 | 16318 | 2：`gbaseChips`、`gbaseMake` |
| `gbaseKeyMsg` | 関数 | 16328 | 3：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave` |
| `gbaseKeyOpen` 📝 | 関数 | 16329 | 3：`gbaseChips`、`gbaseOn`、（トップレベル） |
| `gbaseKeyClose` | 関数 | 16334 | 2：`gbaseKeySave`、（HTML） |
| `gbaseKeySave` | 関数 | 16335 | 1：（HTML） |
| `gbaseKeyForget` | 関数 | 16344 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 16348 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16356〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16382 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16383 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16389 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16394 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16400 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16407 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16429 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16447 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16449 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16455 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16461 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16479 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16498 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16511 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16529 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16551 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16586 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16588 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16598 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16605 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16639 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16658 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16664 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16681 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16689 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16698 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16710 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16722 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16733 | 7：`gbaseRest`、`gbaseShow`、`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow` ほか1 |
| `ME_DOT_R` 📝 | 定数 | 16770 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16771 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16772 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16775 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16781 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16782 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16788 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16830 | 3：`bindDoubleTapZoom`、`flashPinHint`、`gbaseTap` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16831 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16832 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16838 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16843 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16918 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16919 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16925 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16937 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16941 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16949 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16966 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16967 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16981 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 17000 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 17053 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 17074 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 17078 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 17082 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 17101 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 17104 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 17117 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 17118 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 17144 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 17161 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 17164 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 17170 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 17231 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 17232 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 17249 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17372 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17373 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17374 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17381 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17401〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17409 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17410 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17412 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17419 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17423 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17427 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17437 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17446 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17529〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17537 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17547 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17555 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17556 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17566 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17581 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17596 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17603 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17607 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17613 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17624 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17643 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17671 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17678 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17688 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17693 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17700 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17703 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17711 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17717 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17726 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17741 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17746 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17757 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17763 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17773 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17790 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17826 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17836 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17852 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17853 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17929 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17930 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17939〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17944 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17949 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17954 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17958 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17969 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17970 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17982 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 18003 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 18006 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 18020 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 18041 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 18077〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 18087 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 18090 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 18093 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 18094 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 18095 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 18096 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 18097 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 18100 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 18126 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 18127 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 18128 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 18129 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 18134 | 1：`utmResult` |
| `utmResult` | 関数 | 18139 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 18146 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 18170 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 18182 | 1：`parseCoordInput` |
| `copyText` | 関数 | 18216 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 18229 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 18237 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 18279 | 1：（HTML） |

## FAVORITES

行 18291〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18294 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18298 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18311 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18312 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18313 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18314 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18315 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18317 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18322 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18331 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18334 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18335 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18396 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18428 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18432 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18438 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18442 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18591 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18602〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18608 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18609 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18610 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18613 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18614 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18617 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18626 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18631 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18656 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18699 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18708 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18731 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18769 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18770 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18775 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18785 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18869 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18878 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18913 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18923 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18935 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18939〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18955 | 1：（HTML） |
| `setWindMode` | 関数 | 18964 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18971 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18979 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18987 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18995 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 19004 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 19037 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 19049 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 19062 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 19070 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 19081 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 19140 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 19147〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 19150 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 19153 | 1：（トップレベル） |

## LOADING OVERLAY

行 19158〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 19161 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 19167 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 19212〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 19219 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19525〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19531 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19532 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19534 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19535 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19536 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19537 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19538 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19539 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19540 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19541 | 28：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19544 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19549 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19572 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19580 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19585 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19589 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19599 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19600 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19606 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19613 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19639 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19647 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19648 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19655 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19662 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19673 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19680 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19688 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19697 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19698 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19733 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19768 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19789 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19795 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19810 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19813 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19814 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19820 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19823 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19830 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19835 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19854 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19863 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19872 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19874 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19882 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19896 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19901 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19907 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19914 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19917 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19932 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19973 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19985 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19991 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 20020 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 20029〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 20035 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 20036 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 20037 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 20038 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 20039 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 20040 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 20041 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 20042 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 20043 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 20044 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 20046 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 20047 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 20048 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 20056 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 20067 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 20092 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 20099 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 20102 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 20106 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 20116 | 1：`recStart` |
| `recStart` 📝 | 関数 | 20119 | 1：`recPanelHtml` |
| `recRun` | 関数 | 20132 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 20138 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 20145 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 20147 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 20167 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 20197 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 20215 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 20232 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 20237 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 20282 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20292 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20297 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20305 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20317 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20318 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20322 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20360 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20361 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20371 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20377 | 1：`renderRecBar` |
| `recEle` | 状態 | 20392 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20393 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20400 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20436 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20448 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20456 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20463 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20478 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20486 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20487 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20502 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20510 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20528〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20540 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20541 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20542 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20543 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20544 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20546 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20552 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20556 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20558 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20562 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20563 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20566 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20578 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20591 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20602 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20608 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20609 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20611 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20619 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20630 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20637 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20651 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20652 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20675 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20697 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20699 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20721 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20734 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20753 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20767 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20768 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20770 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20771 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20772 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20773 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20774 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20798 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20804 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20809 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20844 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20871 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20872 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20879 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20880 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20905 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20911 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20917 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20923 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20936 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20950 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20954 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20955 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20963 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20976 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20996 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20998 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 21006 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 21027 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 21028 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 21038 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 21039 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 21040 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 21043 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 21086 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 21098 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 21102 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 21103 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 21105 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 21106 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 21107 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 21108 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 21109 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 21158 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 21171 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 21176 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 21182 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 21183 | 1：`map3dImport` |
| `map3dImport` | 関数 | 21187 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 21203 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 21224 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 21240 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 21241 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 21262 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `mapTyping` 📝 | 関数 | 21266 | 2：`map3dFitScreen`、`mapUnscroll` |
| `map3dFitScreen` 📝 | 関数 | 21267 | 4：`openMap`、`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 21275 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 21279 | 2：`closeMap3d`、（HTML） |
| `mapUnscroll` 📝 | 関数 | 21290 | 1：（トップレベル） |
| `map3dDropMap` 📝 | 関数 | 21294 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21303 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21310 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 21372 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21385 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21398 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21412 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21424 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21425 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21431 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21439 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21462 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21477 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21478 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21479 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21489 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21492 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21496 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21506 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21512 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21521 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21522 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21538 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21539 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21545 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21551 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21552 | 2：`gbasePick`、`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21553 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21564 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21578 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21592 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21608 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21629 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21630 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21640 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21643 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21647 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21667 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21697 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21703 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21704 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21713 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21721〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21729 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21899〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21906 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21969 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21970 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21971 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21973 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21974 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21975 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21977 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21988 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21989 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21990 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 22001 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 22010 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 22026 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 22066 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 22070 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 22071 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 22079 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 22094 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 22097 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 22098 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 22160 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 22161 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 22162 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 22163 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 22166 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 22195 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 22201 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 22210 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 22249 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 22254 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 22262 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 22275 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 22293 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22304 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22305 | 1：（HTML） |
| `panoName` | 関数 | 22306 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22308 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22312 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22314 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22322 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22348 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22349 | 1：`panoLight` |
| `panoTime` | 関数 | 22354 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22355 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22357 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22366 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22373 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22399 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22405 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22407 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22422 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22437 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22441 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22442 | 1：（HTML） |
| `panoSetDate` | 関数 | 22443 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22445 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22451 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22465 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22466 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22467 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22472 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22473 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22490 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22491 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22496 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22515 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22529 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22533 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22547 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22552 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22556 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22571 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22591 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22599 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22600 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22603 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22604 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22611 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22615 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22616 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22617 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22625 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22631 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22637 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22655 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22661 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22662 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22691〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22707 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22708 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22718 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22723 | 1：（HTML） |
| `closeWxMap` | 関数 | 22727 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22730 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22736 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22744 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22760 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22770 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22779 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22794 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22804 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22833〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22836 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22839 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22860 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22870 | 1：（トップレベル） |

