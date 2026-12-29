# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,097行／本体の `<script>` は 3330〜22094 行
- トップレベルの宣言 1478（関数 1072・定数と状態 406）／ブロック 45
- `code_map.md` に説明があるもの：847／1478（📝 印）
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
- 行 7912：MAP — 本体（140）
- 行 9363：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9633：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9754：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10347：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10465：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10618：風の流れ（Particle Engine）（13）
- 行 10799：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11322：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11527：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14513：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（115）
- 行 15817：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16856：検索の履歴（選んだ地点）（8）
- 行 16984：手元の山の検索（#171・第1段階）（33）
- 行 17394：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17532：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17746：FAVORITES（18）
- 行 18057：RANKING（全国山域ランキング）（21）
- 行 18394：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18602：LOCALSTORAGE – 最終地点（2）
- 行 18613：LOADING OVERLAY（2）
- 行 18667：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18980：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19484：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 19983：3Dで見る（段1・ADR-0021）（119）
- 行 21107：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 21871：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22013：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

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
| `RRIM_SHADE` 📝 | 定数 | 7581 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7582 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7584 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7588 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7595 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7596 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7603 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7605 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7606 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7608 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7609 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7610 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7611 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7612 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7613 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7614 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7615 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7617 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7618 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7619 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7620 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7621 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7624 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7627 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7628 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7629 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7635 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7643 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7646 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7647 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7652 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7653 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7663 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7677 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7682 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7699 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7700 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7705 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7707 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7767 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7768 | 23：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか17 |
| `usableOverlays` 📝 | 関数 | 7772 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7773 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7776 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7784 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7799 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7811 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7818 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7898 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7912〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7917 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7922 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7925 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7942 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7946 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7950 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7960 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7975 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7996 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7997 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7998 | 0 |
| `DEM_SRC` 📝 | 定数 | 8001 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8007 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8008 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8011 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8019 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8028 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8052 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8057 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8062 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8064 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8076 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8118 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8121 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8145 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8149 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8172 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8209 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8213 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8233 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8244 | 8：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか2 |
| `demFetchBlob` 📝 | 関数 | 8248 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8264 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8269 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8282 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8302 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8324 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8338 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8342 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8343 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8344 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8347 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8348 | 1：`csCompute` |
| `csPushTime` | 関数 | 8349 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8350 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8353 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8362 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8371 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8373 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8385 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8406 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8420 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8434 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8443 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8449 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8463 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8494 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8495 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8497 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8498 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8499 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8500 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8502 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8503 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8504 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8511 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8517 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8523 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8533 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8547 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8560 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8561 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8562 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8563 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8572 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8586 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8608 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8618 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8622 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8627 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8645 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8646 | 1：`wdPlan` |
| `wd` | 状態 | 8648 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8650 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8660 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8676 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8681 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8683 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8688 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8694 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8716 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8726 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8734 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8744 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8769 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8771 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8775 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8777 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8786 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8808 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8831 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8856 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8867 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8920 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8922 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8937 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8945 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8949 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8952 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8969 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8971 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8976 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8987 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9016 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9018 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9063 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9078 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9111 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9115 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9120 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9145 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9146 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9149 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9150 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9152 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9163 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9188 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9189 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9190 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9191 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9194 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9205 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9212 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9223 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9238 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9243 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9266 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9269 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9283 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9346 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9363〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9380 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9381 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9386 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9390 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9395 | 0 |
| `radarNowWet` | 関数 | 9434 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9442 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9455 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9464 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9496 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9506 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9513 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9542 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9543 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9544 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9545 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9588 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9589 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9600 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9601 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9602 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9603 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9617 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9633〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9648 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9649 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9650 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9651 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9654 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9658 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9659 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9660 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9662 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9668 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9709 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9754〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9769 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9777 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9781 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9783 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9784 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9786 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9787 | 1：`windBand` |
| `windBand` | 関数 | 9788 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9790 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9792 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9793 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9794 | 1：（トップレベル） |
| `windDirName` | 関数 | 9796 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9802 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9812 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9817 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9892 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9911 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9912 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9919 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9926 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9961 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9966 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9974 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9993 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10013 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10030 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10082 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10096 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10097 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10098 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10100 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10101 | 1：`ensureWindField` |
| `windError` | 関数 | 10102 | 1：`ensureWindField` |
| `windClear` | 関数 | 10103 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10107 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10177 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10196 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10211 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10239 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10343 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10347〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10362 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10375 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10379 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10383 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10392 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10406 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10421 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10423 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10439 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10455 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10465〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10479 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10493 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10502 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10509 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10510 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10511 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10513 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10528 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10543 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10558 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10573 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10575 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10591 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10606 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10618〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10631 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10650 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10652 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10663 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10676 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10678 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10693 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10705 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10718 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10724 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10726 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10738 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10742 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10799〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10821 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10840 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10858 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10862 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10873 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10898 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10911 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10917 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10938 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10953 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10956 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10957 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10958 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10963 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10964 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10965 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10966 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10972 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10977 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10981 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10986 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10991 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10997 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11004 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11011 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11020 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11026 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11050 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11060 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11065 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11081 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11134 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11141 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11142 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11146 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11188 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11196 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11198 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11240 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11249 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11322〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11340 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11350 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11363 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11369 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11370 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11372 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11380 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11387 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11395 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11410 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11421 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11496 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11521 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11527〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11551 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11557 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11566 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11582 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11583 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11586 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11609 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11637 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11643 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11688 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11714 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11721 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11820 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11835 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11836 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12035 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12052 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12064 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12072 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12079 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12084 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12085 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12086 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12087 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12088 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12103 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12116 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12145 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12178 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12206 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12224 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12237 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12267 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12277 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12300 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12301 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12333 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12380 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12384 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12402 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12409 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12410 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12435 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12485 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12495 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12496 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12514 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12516 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12529 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12551 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12555 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12564 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12571 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12576 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12577 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12578 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12583 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12598 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12613 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12627 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12631 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12644 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12664 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12674 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12683 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12697 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12724 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12820 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12838 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12878 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12890 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12902 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12904 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12909 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12919 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12947 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12976 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13007 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13016 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13026 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13031 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13039 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13040 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13046 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13053 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13060 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13062 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13087 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13102 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13103 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13104 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13105 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13109 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13118 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13130 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13146 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13222 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13223 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13224 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13225 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13226 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13227 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13229 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13234 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13250 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13259 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13265 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13274 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13282 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13341 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13342 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13343 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13344 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13349 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13366 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13377 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13382 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13391 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13432 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13473 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13481 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13499 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13504 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13510 | 1：（HTML） |
| `stepMapTime` | 関数 | 13511 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13512 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13524 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13525 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13526 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13533 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13537 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13542 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13545 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13548 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13554 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13555 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13560 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13623 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13624 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13627 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13640 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13674 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13684 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13696 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13703 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13709 | 1：`blendChips` |
| `blendChips` | 関数 | 13718 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13725 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13726 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13733 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13754 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13759 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13787 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13795 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13803 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13898 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13900 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13906 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13907 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13917 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13940 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13958 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13964 | 26：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか20 |
| `toggleLayerPanel` 📝 | 関数 | 13971 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13993 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14005 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14006 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14007 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14009 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14014 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14016 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14017 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14019 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14089 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14096 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14110 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14118 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14139 | 1：（HTML） |
| `sectionLayers` | 関数 | 14143 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14144 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14146 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14155 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14164 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14172 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14194 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14206 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14207 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14208 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14209 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14210 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14213 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14216 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14221 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14235 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14258 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14269 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14292 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14298 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14308 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14315 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14330 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14333 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14345 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14377 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14388 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14395 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14402 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14411 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14443 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14513〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14516 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14517 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14520 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14534 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14542 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14548 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14575 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14584 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14588 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14615 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14618 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14624 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14656 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14662 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14701 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14705 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14712 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14738 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14748 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14752 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14777 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14778 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14779 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14783 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14787 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14797 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14804 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14826 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14833 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14840 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14863 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14866 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14867 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14896 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14912 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14922 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14927 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14933 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14938 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14946 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14948 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14949 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14951 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14958 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14997 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15041 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15046 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15053 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15071 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15078 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15093 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15096 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15120 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15125 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15184 | 1：（HTML） |
| `AREA_LS` | 定数 | 15199 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15200 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15201 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15203 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15204 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15207 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15213 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15220 | 3：`areaTiles10b`、`areaTilesIn`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15225 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15235 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15252 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15263 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15268 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15273 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15278 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15279 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15280 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15357 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15370 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15421 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15422 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15423 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15424 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15425 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15426 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15427 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15428 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15430 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15434 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15438 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15439 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15449 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15455 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15466 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15475 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15493 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15503 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15505 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15520 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15534 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15551 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15559 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15565 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15582 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15598 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15645 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15661 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15666 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15678 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15682 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15696 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15711 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15718 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15723 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15727 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15743 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15752 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `pickMapPoint` 📝 | 関数 | 15787 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15802 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15809 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15817〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15843 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15844 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15850 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15855 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15861 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15868 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15890 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15908 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15910 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15916 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15922 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15940 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15959 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15972 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15990 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16012 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16047 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16049 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16059 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16066 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16100 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16119 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16125 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16142 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16150 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16159 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16170 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16182 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16192 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16229 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16230 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16231 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16234 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16240 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16241 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16247 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16289 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16290 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16291 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16297 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16302 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16376 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16377 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16382 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16394 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16398 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16406 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16423 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16424 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16438 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16456 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16508 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16529 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16533 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16537 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16556 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16559 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16572 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16573 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16599 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16616 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16619 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16625 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16686 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16687 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16704 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16827 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16828 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16829 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16836 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16856〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16864 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16865 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16867 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16874 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16878 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16882 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16892 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16901 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16984〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16992 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17002 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17010 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17011 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17021 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17036 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17051 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17058 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17062 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17068 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17079 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17098 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17126 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17133 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17143 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17148 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17155 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17158 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17166 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17172 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17181 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17196 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17201 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17212 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17218 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17228 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17245 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17281 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17291 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17307 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17308 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17384 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17385 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17394〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17399 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17404 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17409 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17413 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17424 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17425 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17437 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17458 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17461 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17475 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17496 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17532〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17542 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17545 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17548 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17549 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17550 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17551 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17552 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17555 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17581 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17582 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17583 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17584 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17589 | 1：`utmResult` |
| `utmResult` | 関数 | 17594 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17601 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17625 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17637 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17671 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17684 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17692 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17734 | 1：（HTML） |

## FAVORITES

行 17746〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17749 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17753 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17766 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17767 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17768 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17769 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17770 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17772 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17777 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17786 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17789 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17790 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17851 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17883 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17887 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17893 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17897 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18046 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18057〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18063 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18064 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18065 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18068 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18069 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18072 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18081 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18086 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18111 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18154 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18163 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18186 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18224 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18225 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18230 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18240 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18324 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18333 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18368 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18378 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18390 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18394〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18410 | 1：（HTML） |
| `setWindMode` | 関数 | 18419 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18426 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18434 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18442 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18450 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18459 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18492 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18504 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18517 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18525 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18536 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18595 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18602〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18605 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18608 | 1：（トップレベル） |

## LOADING OVERLAY

行 18613〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18616 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18622 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18667〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18674 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18980〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18986 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18987 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18989 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18990 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18991 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18992 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18993 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18994 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18995 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 18996 | 27：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか21 |
| `gpxDbReset` 📝 | 関数 | 18999 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19004 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19027 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19035 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19040 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19044 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19054 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19055 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19061 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19068 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19094 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19102 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19103 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19110 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19117 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19128 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19135 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19143 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19152 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19153 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19188 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19223 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19244 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19250 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19265 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19268 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19269 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19275 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19278 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19285 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19290 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19309 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19318 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19327 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19329 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19337 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19351 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19356 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19362 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19369 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19372 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19387 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19428 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19440 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19446 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19475 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19484〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19490 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19491 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19492 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19493 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19494 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19495 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19496 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19497 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19498 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19499 | 35：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか29 |
| `recActiveId` | 関数 | 19501 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19502 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19503 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19511 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19522 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19547 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19554 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19557 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19561 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19571 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19574 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19587 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19593 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19600 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19602 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19622 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19652 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19670 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19687 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19692 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19737 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19747 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19752 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19760 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19772 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19773 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19777 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19815 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19816 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19826 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19832 | 1：`renderRecBar` |
| `recEle` | 状態 | 19847 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19848 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19855 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 19891 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 19903 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 19911 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19918 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19933 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19941 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19942 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19957 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19965 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19983〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19995 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19996 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19997 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19998 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19999 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20001 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20007 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20011 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20013 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20017 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20018 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20021 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20033 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20046 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20057 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20063 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20064 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20066 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20074 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20085 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20092 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20106 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20107 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20130 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20152 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20154 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20176 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20189 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20208 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20222 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20223 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20225 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20226 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20227 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20228 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20229 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20253 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20259 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20264 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20299 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20326 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20327 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20334 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20335 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20360 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20366 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20372 | 2：`closeMap3d`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20378 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20391 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20405 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20409 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20410 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20418 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20431 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20451 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20453 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20461 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20482 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20483 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20493 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20494 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20495 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20498 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20541 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20553 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20557 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20558 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20560 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20561 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20562 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20563 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20564 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20613 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20626 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20631 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20637 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20638 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20642 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20658 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20679 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20695 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20696 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20717 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20719 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20725 | 2：`map3dPaintControls`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 20729 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20785 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20800 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20813 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20827 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20839 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20840 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20846 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 20854 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20877 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20892 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20893 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20894 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20904 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20907 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20911 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20921 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20927 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20936 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20937 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20951 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20964 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20978 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20994 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21015 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21016 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21026 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21029 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21033 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21053 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 21083 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21089 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21090 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21099 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21107〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21115 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21285 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21286 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21287 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 21289 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21290 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 21291 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21293 | 1：（HTML） |
| `closePano` 📝 | 関数 | 21302 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21311 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21327 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21367 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21371 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21372 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21380 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21395 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21398 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21399 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21456 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21457 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21458 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21459 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21462 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21491 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21497 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21506 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21545 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21550 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21558 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21571 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21589 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21600 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21601 | 1：（HTML） |
| `panoName` | 関数 | 21602 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21604 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21608 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21610 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21618 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21649 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21650 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21651 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21656 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21657 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21674 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21675 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21680 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21698 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21712 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21716 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21730 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21735 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21739 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21752 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21771 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21779 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21780 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21783 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21784 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21791 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21795 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21796 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21797 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21805 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21811 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21817 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21835 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21841 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21842 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 21871〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 21887 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 21888 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 21898 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 21903 | 1：（HTML） |
| `closeWxMap` | 関数 | 21907 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 21910 | 1：（HTML） |
| `setWxMapArea` | 関数 | 21916 | 1：（HTML） |
| `loadWxMapList` | 関数 | 21924 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 21940 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 21950 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 21959 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 21974 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 21984 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22013〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22016 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22019 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22040 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22050 | 1：（トップレベル） |

