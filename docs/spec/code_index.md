# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：21,704行／本体の `<script>` は 3325〜21701 行
- トップレベルの宣言 1438（関数 1041・定数と状態 397）／ブロック 45
- `code_map.md` に説明があるもの：831／1438（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3326：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3406：STATE（16）
- 行 3608：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3850：DATA FETCH（31）
- 行 4362：GPS（2）
- 行 4399：RENDER MASTER（43）
- 行 4871：HUD（28）
- 行 5239：ABC JUDGMENT（6）
- 行 5318：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6799：SKY COLOR HELPER（1）
- 行 6823：WEATHER EMOJI（12）
- 行 6998：PARTICLES (雨・雪エフェクト)（5）
- 行 7089：時刻選択（18）
- 行 7452：MAP — レイヤー定義（55）
- 行 7907：MAP — 本体（140）
- 行 9358：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9628：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9749：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10342：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10460：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10613：風の流れ（Particle Engine）（13）
- 行 10794：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11317：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11522：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14507：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15425：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 16464：検索の履歴（選んだ地点）（8）
- 行 16592：手元の山の検索（#171・第1段階）（33）
- 行 17002：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17140：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17354：FAVORITES（18）
- 行 17665：RANKING（全国山域ランキング）（21）
- 行 18002：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18210：LOCALSTORAGE – 最終地点（2）
- 行 18221：LOADING OVERLAY（2）
- 行 18275：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18588：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19091：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 19590：3Dで見る（段1・ADR-0021）（119）
- 行 20714：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（68）
- 行 21478：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 21620：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3326〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3337 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3338 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3339 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3340 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3341 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3345 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3365 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3379 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3384 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3406〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3409 | 86：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか80 |
| `PAST_HOURS` 📝 | 定数 | 3427 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3442 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3446 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3462 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3477 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3507 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3509 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3510 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3513 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3523 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3524 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3539 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3580 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3586 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3599 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3608〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3632 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3633 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3634 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3635 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3636 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3640 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3641 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3645 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3648 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3664 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3672 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3678 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3688 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3709 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3712 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3734 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3744 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3769 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3804 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3812 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3825 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3850〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3865 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3871 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3873 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3880 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3892 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3913 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3917 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3925 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3931 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3965 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3970 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3972 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4092 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4097 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4134 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4141 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4150 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4173 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4195 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4199 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4213 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4232 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4249 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4258 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4289 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4303 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4304 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4305 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4306 | 1：`processData` |
| `summitGustRange` | 関数 | 4311 | 1：`processData` |
| `processData` 📝 | 関数 | 4316 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4362〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4365 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4390 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4399〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4406 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4436 | 1：`render` |
| `FAV_STEP` | 定数 | 4443 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4445 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4446 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4459 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4460 | 1：`favCircular` |
| `favCount` | 関数 | 4461 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4462 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4464 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4470 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4480 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4489 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4495 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4502 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4504 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4519 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4523 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4524 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4530 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4542 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4547 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4558 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4563 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4570 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4580 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4592 | 0 |
| `saveHome` | 関数 | 4593 | 0 |
| `goHome` | 関数 | 4594 | 0 |
| `currentFavChip` | 関数 | 4598 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4604 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4609 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4655 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4690 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4725 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4738 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4756 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4768 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4780 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4785 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4786 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4788 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4800 | 1：（トップレベル） |

## HUD

行 4871〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4874 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4880 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4886 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4889 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4894 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4899 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4910 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4930 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4935 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4951 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4959 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4977 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4978 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4979 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4989 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4994 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5010 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5011 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5012 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5020 | 1：`peakAt` |
| `peakAt` | 関数 | 5021 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5035 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5063 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5107 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5123 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5202 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5217 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5218 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5239〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5244 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5245 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5247 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5253 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5260 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5304 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5318〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5324 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5325 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5326 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5327 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5328 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5330 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5339 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5340 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5344 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5349 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5358 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5359 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5365 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5366 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5374 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5375 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5376 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5377 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5378 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5380 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5381 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5382 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5385 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5386 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5387 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5395 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5398 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5401 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5403 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5578 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5579 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5580 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5592 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5593 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5594 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5595 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5596 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5599 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5617 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5629 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5641 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5650 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5669 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5684 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5793 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5804 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5929 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5988 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6006 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6010 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6011 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6013 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6016 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6020 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6023 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6036 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6050 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6065 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6108 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6122 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6136 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6139 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6140 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6141 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6142 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6144 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6153 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6194 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6203 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6210 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6375 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6420 | 1：`feelColor` |
| `feelColor` | 関数 | 6430 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6449 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6490 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6498 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6505 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6516 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6533 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6555 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6561 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6570 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6598 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6681 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6729 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6746 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6754 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6777 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6783 | 1：（HTML） |

## SKY COLOR HELPER

行 6799〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6802 | 0 |

## WEATHER EMOJI

行 6823〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6832 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6839 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6858 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6859 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6860 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6869 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6891 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6904 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6917 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6931 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6979 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6993 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6998〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7001 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7004 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7057 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7074 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7082 | 1：`updateParticles` |

## 時刻選択

行 7089〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7104 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7105 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7112 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7120 | 0 |
| `positionScrubLine` 📝 | 関数 | 7126 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7147 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7163 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7185 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7205 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7210 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7216 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7248 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7256 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7266 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7279 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7377 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7409 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7418 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7452〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7457 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7458 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7461 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7474 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7478 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7481 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7576 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7577 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7579 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7583 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7590 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7591 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7598 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7600 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7601 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7603 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7604 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7605 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7606 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7607 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7608 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7609 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7610 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7612 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7613 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7614 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7615 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7616 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7619 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7622 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7623 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7624 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7630 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7638 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7641 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7642 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7647 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7648 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7658 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7672 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7677 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7694 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7695 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7700 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7702 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7762 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7763 | 23：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか17 |
| `usableOverlays` 📝 | 関数 | 7767 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7768 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7771 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7779 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7794 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7806 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7813 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7893 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7907〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7912 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7917 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7920 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7937 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7941 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7945 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7955 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7970 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7991 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7992 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7993 | 0 |
| `DEM_SRC` 📝 | 定数 | 7996 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8002 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8003 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8006 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8014 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8023 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8047 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8052 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8057 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8059 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8071 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8113 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8116 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8140 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8144 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8167 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8204 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8208 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8228 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8239 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8243 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8259 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8264 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8277 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8297 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8319 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8333 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8337 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8338 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8339 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8342 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8343 | 1：`csCompute` |
| `csPushTime` | 関数 | 8344 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8345 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8348 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8357 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8366 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8368 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8380 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8401 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8415 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8429 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8438 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8444 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8458 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8489 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8490 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8492 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8493 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8494 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8495 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8497 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8498 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8499 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8506 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8512 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8518 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8528 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8542 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8555 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8556 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8557 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8558 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8567 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8581 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8603 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8613 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8617 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8622 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8640 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8641 | 1：`wdPlan` |
| `wd` | 状態 | 8643 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8645 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8655 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8671 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8676 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8678 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8683 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8689 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8711 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8721 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8729 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8739 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8764 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8766 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8770 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8772 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8781 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8803 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8826 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8851 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8862 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8915 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8917 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8932 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8940 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8944 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8947 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8964 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8966 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8971 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8982 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9011 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9013 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9058 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9073 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9106 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9110 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9115 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9140 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9141 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9144 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9145 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9147 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9158 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9183 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9184 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9185 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9186 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9189 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9200 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9207 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9218 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9233 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9238 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9261 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9264 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9278 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9341 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9358〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9375 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9376 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9381 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9385 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9390 | 0 |
| `radarNowWet` | 関数 | 9429 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9437 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9450 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9459 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9491 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9501 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9508 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9537 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9538 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9539 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9540 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9583 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9584 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9595 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9596 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9597 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9598 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9612 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9628〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9643 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9644 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9645 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9646 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9649 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9653 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9654 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9655 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9657 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9663 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9704 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9749〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9764 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9772 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9776 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9778 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9779 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9781 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9782 | 1：`windBand` |
| `windBand` | 関数 | 9783 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9785 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9787 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9788 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9789 | 1：（トップレベル） |
| `windDirName` | 関数 | 9791 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9797 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9807 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9812 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9887 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9906 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9907 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9914 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9921 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9956 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9961 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9969 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9988 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10008 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10025 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10077 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10091 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10092 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10093 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10095 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10096 | 1：`ensureWindField` |
| `windError` | 関数 | 10097 | 1：`ensureWindField` |
| `windClear` | 関数 | 10098 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10102 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10172 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10191 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10206 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10234 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10338 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10342〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10357 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10370 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10374 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10378 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10387 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10401 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10416 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10418 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10434 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10450 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10460〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10474 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10488 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10497 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10504 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10505 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10506 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10508 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10523 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10538 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10553 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10568 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10570 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10586 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10601 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10613〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10626 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10645 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10647 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10658 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10671 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10673 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10688 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10700 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10713 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10719 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10721 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10733 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10737 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10794〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10816 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10835 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10853 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10857 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10868 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10893 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10906 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10912 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10933 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10948 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10951 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10952 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10953 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10958 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10959 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10960 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10961 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10967 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10972 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10976 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10981 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10986 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10992 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10999 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11006 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11015 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11021 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11045 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11055 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11060 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11076 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11129 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11136 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11137 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11141 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11183 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11191 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11193 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11235 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11244 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11317〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11335 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11345 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11358 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11364 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11365 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11367 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11375 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11382 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11390 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11405 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11416 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11491 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11516 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11522〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11546 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11552 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11561 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11577 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11578 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11581 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11604 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11632 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11638 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11683 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11709 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11716 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11815 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11830 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11831 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12030 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12047 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12059 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12067 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12074 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12079 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12080 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12081 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12082 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12083 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12098 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12111 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12140 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12173 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12201 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12219 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12232 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12262 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12272 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12295 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12296 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12328 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12375 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12379 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12397 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12404 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12405 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12430 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12480 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12490 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12491 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12509 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12511 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12524 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12546 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12550 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12559 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12566 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12571 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12572 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12573 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12578 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12593 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12608 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12622 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12626 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12639 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12659 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12669 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12678 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12692 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12719 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12815 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12833 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12873 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12885 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12897 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12899 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12904 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12914 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12942 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12971 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13002 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13011 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13021 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13026 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13034 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13035 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13041 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13048 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13055 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13057 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13082 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13097 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13098 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13099 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13100 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13104 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13113 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13125 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13141 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13217 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13218 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13219 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13220 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13221 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13222 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13224 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13229 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13245 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13254 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13260 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13269 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13277 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13336 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13337 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13338 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13339 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13344 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13361 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13372 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13377 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13386 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13427 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13468 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13476 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13494 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13499 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13505 | 1：（HTML） |
| `stepMapTime` | 関数 | 13506 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13507 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13519 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13520 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13521 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13528 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13532 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13537 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13540 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13543 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13549 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13550 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13555 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13618 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13619 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13622 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13635 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13669 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13679 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13691 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13698 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13704 | 1：`blendChips` |
| `blendChips` | 関数 | 13713 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13720 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13721 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13728 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13749 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13754 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13782 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13790 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13798 | 1：（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13893 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13895 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13901 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13902 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13912 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13935 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13953 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13959 | 26：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか20 |
| `toggleLayerPanel` 📝 | 関数 | 13966 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13987 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 13999 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14000 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14001 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14003 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14008 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14010 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14011 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14013 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14083 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14090 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14104 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14112 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14133 | 1：（HTML） |
| `sectionLayers` | 関数 | 14137 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14138 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14140 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14149 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14158 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14166 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14188 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14200 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14201 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14202 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14203 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14204 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14207 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14210 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14215 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14229 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14252 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14263 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14286 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14292 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14302 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14309 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14324 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14327 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14339 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14371 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14382 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14389 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14396 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14405 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14437 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14507〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14510 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14511 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14514 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14528 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14536 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14542 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14569 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14578 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14582 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14609 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14612 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14618 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14650 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14656 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14695 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14699 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14706 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14732 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14742 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14746 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14771 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14772 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14773 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14777 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14781 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14791 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14798 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14820 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14827 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14834 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14857 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14860 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14861 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14890 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14906 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14916 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14921 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14927 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14932 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14940 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14942 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14943 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14945 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14952 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14991 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15035 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15040 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15047 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15065 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15072 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15087 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15090 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15114 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15119 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15178 | 1：（HTML） |
| `AREA_LS` | 定数 | 15193 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15194 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15195 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15196 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15198 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15205 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15210 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15220 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15235 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15245 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15250 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15255 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15260 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15261 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15262 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15340 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15353 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15395 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15410 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15417 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15425〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15451 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15452 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15458 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15463 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 15469 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15476 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15498 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15516 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15518 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15524 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15530 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15548 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15567 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15580 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15598 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15620 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 15655 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 15657 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 15667 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 15674 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15708 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15727 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15733 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15750 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15758 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15767 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15778 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15790 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15800 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15837 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15838 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15839 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15842 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15848 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15849 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15855 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15897 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15898 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15899 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15905 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15910 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15984 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15985 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15990 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16002 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16006 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16014 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16031 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16032 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16046 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16064 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16116 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16137 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16141 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16145 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16164 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16167 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16180 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16181 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16207 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16224 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16227 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16233 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16294 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16295 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16312 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16435 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16436 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16437 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16444 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16464〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16472 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16473 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16475 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16482 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16486 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16490 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16500 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16509 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16592〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16600 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16610 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16618 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16619 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16629 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16644 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16659 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16666 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16670 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16676 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16687 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16706 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16734 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 16741 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16751 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16756 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16763 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16766 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16774 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16780 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16789 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16804 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16809 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16820 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16826 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16836 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16853 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16889 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16899 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16915 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16916 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16992 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16993 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17007 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17012 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17017 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17021 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17032 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17033 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17045 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17066 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17069 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17083 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17104 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17140〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17150 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17153 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17156 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17157 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17158 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17159 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17160 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17163 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17189 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17190 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17191 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17192 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17197 | 1：`utmResult` |
| `utmResult` | 関数 | 17202 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17209 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17233 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17245 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17279 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17292 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17300 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17342 | 1：（HTML） |

## FAVORITES

行 17354〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17357 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17361 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17374 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17375 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17376 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17377 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17378 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17380 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17385 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17394 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17397 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17398 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17459 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17491 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17495 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17501 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17505 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17654 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17665〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17671 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17672 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17673 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17676 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17677 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17680 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17689 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17694 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17719 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17762 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17771 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17794 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17832 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17833 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17838 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17848 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17932 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17941 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17976 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17986 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17998 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18018 | 1：（HTML） |
| `setWindMode` | 関数 | 18027 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18034 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18042 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18050 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18058 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18067 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18100 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18112 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18125 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18133 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18144 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18203 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18210〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18213 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18216 | 1：（トップレベル） |

## LOADING OVERLAY

行 18221〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18224 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18230 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18275〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18282 | 12：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか6 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18588〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18594 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18595 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18597 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18598 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18599 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18600 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18601 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18602 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18603 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 18604 | 23：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか17 |
| `gpxDbReset` 📝 | 関数 | 18607 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18612 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 18635 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18643 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18648 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18652 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18662 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18663 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18669 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18676 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18702 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18710 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18711 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18718 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18725 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18736 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18743 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18751 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 18760 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18761 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18796 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18831 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18852 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18858 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18873 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18876 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18877 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18883 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18886 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18893 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18898 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18917 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18926 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18935 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18937 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18944 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18958 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18963 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18969 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18976 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18979 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18994 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19035 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19047 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19053 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19082 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19091〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19097 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19098 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19099 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19100 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19101 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19102 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19103 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19104 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19105 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19106 | 33：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか27 |
| `recActiveId` | 関数 | 19108 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19109 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19110 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19118 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19129 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19154 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19161 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19164 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19168 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19178 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19181 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19194 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19200 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19207 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19209 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19229 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19259 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19277 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19294 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19299 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19344 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19354 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19359 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19367 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19379 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19380 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19384 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19422 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19423 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19433 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19439 | 1：`renderRecBar` |
| `recEle` | 状態 | 19454 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 19455 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 19462 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 19498 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 19510 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 19518 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19525 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19540 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19548 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19549 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19564 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19572 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19590〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19602 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19603 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19604 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19605 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19606 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19608 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 19614 | 48：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか42 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19618 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19620 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19624 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19625 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 19628 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19640 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 19653 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 19664 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19670 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 19671 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19673 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 19681 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 19692 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 19699 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 19713 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 19714 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19737 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19759 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19761 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19783 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19796 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19815 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 19829 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 19830 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 19832 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 19833 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 19834 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 19835 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 19836 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 19860 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 19866 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 19871 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 19906 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 19933 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 19934 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 19941 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 19942 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 19967 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 19973 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 19979 | 2：`closeMap3d`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 19985 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 19998 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20012 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20016 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20017 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20025 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20038 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20058 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20060 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20068 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20089 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20090 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20100 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20101 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20102 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20105 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20148 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20160 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20164 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20165 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20167 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20168 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20169 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20170 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20171 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20220 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20233 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20238 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20244 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20245 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20249 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20265 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20286 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20302 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20303 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20324 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20326 | 2：`openMap3d`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20332 | 2：`map3dPaintControls`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 20336 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 20392 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20407 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20420 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 20434 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 20446 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 20447 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 20453 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 20461 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20484 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20499 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20500 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20501 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20511 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20514 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20518 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20528 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20534 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20543 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20544 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20558 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20571 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20585 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20601 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20622 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20623 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20633 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20636 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20640 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20660 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20690 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20696 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20697 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20706 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20714〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20722 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 20892 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20893 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20894 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 20896 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20897 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20898 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20900 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20909 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20918 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20934 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20974 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 20978 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 20979 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20987 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21002 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21005 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21006 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21063 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21064 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21065 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21066 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21069 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21098 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21104 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21113 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21152 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21157 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21165 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21178 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21196 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21207 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21208 | 1：（HTML） |
| `panoName` | 関数 | 21209 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21211 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21215 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21217 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21225 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21256 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21257 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 21258 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21263 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21264 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21281 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21282 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21287 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21305 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21319 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21323 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21337 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21342 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21346 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21359 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21378 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21386 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21387 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21390 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21391 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21398 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21402 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21403 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21404 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 21412 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 21418 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 21424 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 21442 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 21448 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 21449 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 21478〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 21494 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 21495 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 21505 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 21510 | 1：（HTML） |
| `closeWxMap` | 関数 | 21514 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 21517 | 1：（HTML） |
| `setWxMapArea` | 関数 | 21523 | 1：（HTML） |
| `loadWxMapList` | 関数 | 21531 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 21547 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 21557 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 21566 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 21581 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 21591 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 21620〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 21623 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 21626 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 21647 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 21657 | 1：（トップレベル） |

