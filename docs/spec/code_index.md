# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,610行／本体の `<script>` は 3251〜20607 行
- トップレベルの宣言 1336（関数 961・定数と状態 375）／ブロック 45
- `code_map.md` に説明があるもの：767／1336（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3252：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3332：STATE（16）
- 行 3534：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3776：DATA FETCH（31）
- 行 4288：GPS（2）
- 行 4325：RENDER MASTER（43）
- 行 4797：HUD（28）
- 行 5165：ABC JUDGMENT（6）
- 行 5244：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6725：SKY COLOR HELPER（1）
- 行 6749：WEATHER EMOJI（12）
- 行 6924：PARTICLES (雨・雪エフェクト)（5）
- 行 7015：時刻選択（18）
- 行 7378：MAP — レイヤー定義（55）
- 行 7833：MAP — 本体（140）
- 行 9284：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9554：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9675：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10268：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10386：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10539：風の流れ（Particle Engine）（13）
- 行 10720：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11243：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11448：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14318：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15236：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16251：検索の履歴（選んだ地点）（8）
- 行 16379：手元の山の検索（#171・第1段階）（33）
- 行 16789：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16927：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17141：FAVORITES（18）
- 行 17452：RANKING（全国山域ランキング）（21）
- 行 17789：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17997：LOCALSTORAGE – 最終地点（2）
- 行 18008：LOADING OVERLAY（2）
- 行 18062：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18375：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18871：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19223：3Dで見る（段1・ADR-0021）（93）
- 行 20105：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（23）
- 行 20384：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20526：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3252〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3263 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3264 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3265 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3266 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3267 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3271 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3291 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3305 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3310 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3332〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3335 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3353 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3368 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3372 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3388 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3403 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3433 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3435 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3436 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3439 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3449 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3450 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3465 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3506 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3512 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3525 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3534〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3558 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3559 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3560 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3561 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3562 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3566 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3567 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3571 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3574 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3590 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3598 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3604 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3614 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3635 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3638 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3660 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3670 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3695 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3730 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3738 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3751 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3776〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3791 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3797 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3799 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3806 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3818 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3839 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3843 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3851 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3857 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3891 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3896 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3898 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4018 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4023 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4060 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4067 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4076 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4099 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4121 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4125 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4139 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4158 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4175 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4184 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4215 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4229 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4230 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4231 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4232 | 1：`processData` |
| `summitGustRange` | 関数 | 4237 | 1：`processData` |
| `processData` 📝 | 関数 | 4242 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4288〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4291 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4316 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4325〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4332 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4362 | 1：`render` |
| `FAV_STEP` | 定数 | 4369 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4371 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4372 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4385 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4386 | 1：`favCircular` |
| `favCount` | 関数 | 4387 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4388 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4390 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4396 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4406 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4415 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4421 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4428 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4430 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4445 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4449 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4450 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4456 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4468 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4473 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4484 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4489 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4496 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4506 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4518 | 0 |
| `saveHome` | 関数 | 4519 | 0 |
| `goHome` | 関数 | 4520 | 0 |
| `currentFavChip` | 関数 | 4524 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4530 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4535 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4581 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4616 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4651 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4664 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4682 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4694 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4706 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4711 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4712 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4714 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4726 | 1：（トップレベル） |

## HUD

行 4797〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4800 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4806 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4812 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4815 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4820 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4825 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4836 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4856 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4861 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4877 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4885 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4903 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4904 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4905 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4915 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4920 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4936 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4937 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4938 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4946 | 1：`peakAt` |
| `peakAt` | 関数 | 4947 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4961 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4989 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5033 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5049 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5128 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5143 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5144 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5165〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5170 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5171 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5173 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5179 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5186 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5230 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5244〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5250 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5251 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5252 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5253 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5254 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5256 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5265 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5266 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5270 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5275 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5284 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5285 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5291 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5292 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5300 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5301 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5302 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5303 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5304 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5306 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5307 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5308 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5311 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5312 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5313 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5321 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5324 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5327 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5329 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5504 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5505 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5506 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5518 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5519 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5520 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5521 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5522 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5525 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5543 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5555 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5567 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5576 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5595 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5610 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5719 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5730 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5855 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5914 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5932 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5936 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5937 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5939 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5942 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5946 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5949 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5962 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5976 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5991 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6034 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6048 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6062 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6065 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6066 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6067 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6068 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6070 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6079 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6120 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6129 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6136 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6301 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6346 | 1：`feelColor` |
| `feelColor` | 関数 | 6356 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6375 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6416 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6424 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6431 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6442 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6459 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6481 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6487 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6496 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6524 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6607 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6655 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6672 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6680 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6703 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6709 | 1：（HTML） |

## SKY COLOR HELPER

行 6725〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6728 | 0 |

## WEATHER EMOJI

行 6749〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6758 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6765 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6784 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6785 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6786 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6795 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6817 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6830 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6843 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6857 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6905 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6919 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6924〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6927 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6930 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6983 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7000 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7008 | 1：`updateParticles` |

## 時刻選択

行 7015〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7030 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7031 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7038 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7046 | 0 |
| `positionScrubLine` 📝 | 関数 | 7052 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7073 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7089 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7111 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7131 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7136 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7142 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7174 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7182 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7192 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7205 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7303 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7335 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7344 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7378〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7383 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7384 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7387 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7400 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7404 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7407 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7502 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7503 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7505 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7509 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7516 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7517 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7524 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7526 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7527 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7529 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7530 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7531 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7532 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7533 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7534 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7535 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7536 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7538 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7539 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7540 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7541 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7542 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7545 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7548 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7549 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7550 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7556 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7564 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7567 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7568 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7573 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7574 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7584 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7598 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7603 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7620 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7621 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7626 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7628 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7688 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7689 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7693 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7694 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7697 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7705 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7720 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7732 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7739 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7819 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7833〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7838 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7843 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7846 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7863 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7867 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7871 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7881 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7896 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7917 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7918 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7919 | 0 |
| `DEM_SRC` 📝 | 定数 | 7922 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7928 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7929 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7932 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7940 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7949 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7973 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7978 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7983 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7985 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7997 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8039 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8042 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8066 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8070 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8093 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8130 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8134 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8154 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8165 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8169 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8185 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8190 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8203 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8223 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8245 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8259 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8263 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8264 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8265 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8268 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8269 | 1：`csCompute` |
| `csPushTime` | 関数 | 8270 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8271 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8274 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8283 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8292 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8294 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8306 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8327 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8341 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8355 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8364 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8370 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8384 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8415 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8416 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8418 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8419 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8420 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8421 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8423 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8424 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8425 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8432 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8438 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8444 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8454 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8468 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8481 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8482 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8483 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8484 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8493 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8507 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8529 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8539 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8543 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8548 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8566 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8567 | 1：`wdPlan` |
| `wd` | 状態 | 8569 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8571 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8581 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8597 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8602 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8604 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8609 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8615 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8637 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8647 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8655 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8665 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8690 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8692 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8696 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8698 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8707 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8729 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8752 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8777 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8788 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8841 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8843 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8858 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8866 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8870 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8873 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8890 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8892 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8897 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8908 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8937 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8939 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8984 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8999 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9032 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9036 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9041 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9066 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9067 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9070 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9071 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9073 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9084 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9109 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9110 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9111 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9112 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9115 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9126 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9133 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9144 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9159 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9164 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9187 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9190 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9204 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9267 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9284〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9301 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9302 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9307 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9311 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9316 | 0 |
| `radarNowWet` | 関数 | 9355 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9363 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9376 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9385 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9417 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9427 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9434 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9463 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9464 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9465 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9466 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9509 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9510 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9521 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9522 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9523 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9524 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9538 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9554〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9569 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9570 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9571 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9572 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9575 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9579 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9580 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9581 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9583 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9589 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9630 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9675〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9690 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9698 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9702 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9704 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9705 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9707 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9708 | 1：`windBand` |
| `windBand` | 関数 | 9709 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9711 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9713 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9714 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9715 | 1：（トップレベル） |
| `windDirName` | 関数 | 9717 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9723 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9733 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9738 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9813 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9832 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9833 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9840 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9847 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9882 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9887 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9895 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9914 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9934 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9951 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10003 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10017 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10018 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10019 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10021 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10022 | 1：`ensureWindField` |
| `windError` | 関数 | 10023 | 1：`ensureWindField` |
| `windClear` | 関数 | 10024 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10028 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10098 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10117 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10132 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10160 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10264 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10268〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10283 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10296 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10300 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10304 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10313 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10327 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10342 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10344 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10360 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10376 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10386〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10400 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10414 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10423 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10430 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10431 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10432 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10434 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10449 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10464 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10479 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10494 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10496 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10512 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10527 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10539〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10552 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10571 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10573 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10584 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10597 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10599 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10614 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10626 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10639 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10645 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10647 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10659 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10663 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10720〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10742 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10761 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10779 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10783 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10794 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10819 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10832 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10838 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10859 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10874 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10877 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10878 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10879 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10884 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10885 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10886 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10887 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10893 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10898 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10902 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10907 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10912 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10918 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10925 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10932 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10941 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10947 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10971 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10981 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10986 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11002 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11055 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11062 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11063 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11067 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11109 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11117 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11119 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11161 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11170 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11243〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11261 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11271 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11284 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11290 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11291 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11293 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11301 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11308 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11316 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11331 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11342 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11417 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11442 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11448〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11472 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11478 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11487 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11503 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11504 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11507 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11530 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11558 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11564 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11609 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11635 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11642 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11741 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11756 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11757 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11956 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11973 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11985 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11993 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12000 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12005 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12006 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12007 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12008 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12009 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12024 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12037 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12066 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12099 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12127 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12145 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12158 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12188 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12198 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12221 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12222 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12254 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12301 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12305 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12323 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12330 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12331 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12356 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12406 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12416 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12417 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12435 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12437 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12450 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12472 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12476 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12485 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12492 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12497 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12498 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12499 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12504 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12519 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12534 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12548 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12552 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12565 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12585 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12595 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12604 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12618 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12645 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12741 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12759 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12799 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12811 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12823 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12825 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12830 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12840 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12868 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12897 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12928 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12937 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12947 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12952 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12960 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12961 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12967 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12974 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12981 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12983 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13008 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13023 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13024 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13025 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13026 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13030 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13039 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13051 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13067 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13143 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13144 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13145 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13146 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13147 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13148 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13150 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13155 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13171 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13180 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13186 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13195 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13203 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13262 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13263 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13264 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13265 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13270 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13287 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13298 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13303 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13312 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13353 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13394 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13402 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13420 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13425 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13431 | 1：（HTML） |
| `stepMapTime` | 関数 | 13432 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13433 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13445 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13446 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13447 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13454 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13458 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13463 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13466 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13469 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13475 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13476 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13481 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13544 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13545 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13548 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13561 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13595 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13605 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13617 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13624 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13630 | 1：`blendChips` |
| `blendChips` | 関数 | 13639 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13646 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13647 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13654 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13675 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13680 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13708 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13716 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13724 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13813 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13835 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13853 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13859 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13866 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13886 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13894 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13901 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13915 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13923 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13944 | 1：（HTML） |
| `sectionLayers` | 関数 | 13948 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13949 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13951 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13960 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13969 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13977 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13999 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14011 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14012 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14013 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14014 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14015 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14018 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14021 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14026 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14040 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14063 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14074 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14097 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14103 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14113 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14120 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14135 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14138 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14150 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14182 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14193 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14200 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14207 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14216 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14248 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14318〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14321 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14322 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14325 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14339 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14347 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14353 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14380 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14389 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14393 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14420 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14423 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14429 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14461 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14467 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14506 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14510 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14517 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14543 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14553 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14557 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14582 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14583 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14584 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14588 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14592 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14602 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14609 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14631 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14638 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14645 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14668 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14671 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14672 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14701 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14717 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14727 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14732 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14738 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14743 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14751 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14753 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14754 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14756 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14763 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14802 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14846 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14851 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14858 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14876 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14883 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14898 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14901 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14925 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14930 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14989 | 1：（HTML） |
| `AREA_LS` | 定数 | 15004 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15005 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15006 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15007 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15009 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15016 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15021 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15031 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15046 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15056 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15061 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15066 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15071 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15072 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15073 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15151 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15164 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15206 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15221 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15228 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15236〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15262 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15263 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15269 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15274 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15280 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15287 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15309 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15327 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15329 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15335 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15341 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15359 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15378 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15391 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15409 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15431 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15464 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15496 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15515 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15521 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15538 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15546 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15555 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15566 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15578 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15588 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15624 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15625 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15626 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15629 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15635 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15636 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15642 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15684 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15685 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15686 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15692 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15697 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15771 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15772 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15777 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15789 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15793 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15801 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15818 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15819 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15833 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15851 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15903 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15924 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15928 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15932 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15951 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15954 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15967 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15968 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15994 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16011 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16014 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16020 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16081 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16082 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16099 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16222 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16223 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16224 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16231 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16251〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16259 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16260 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16262 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16269 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16273 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16277 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16287 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16296 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16379〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16387 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16397 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16405 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16406 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16416 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16431 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16446 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16453 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16457 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16463 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16474 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16493 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16521 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16528 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16538 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16543 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16550 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16553 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16561 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16567 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16576 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16591 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16596 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16607 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16613 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16623 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16640 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16676 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16686 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16702 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16703 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16779 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16780 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16789〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16794 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16799 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16804 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16808 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16819 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16820 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16832 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16853 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16856 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16870 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16891 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16927〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16937 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16940 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16943 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16944 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16945 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16946 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16947 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16950 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16976 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16977 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16978 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16979 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16984 | 1：`utmResult` |
| `utmResult` | 関数 | 16989 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16996 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17020 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17032 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17066 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17079 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17087 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17129 | 1：（HTML） |

## FAVORITES

行 17141〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17144 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17148 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17161 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17162 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17163 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17164 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17165 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17167 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17172 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17181 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17184 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17185 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17246 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17278 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17282 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17288 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17292 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17441 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17452〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17458 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17459 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17460 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17463 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17464 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17467 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17476 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17481 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17506 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17549 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17558 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17581 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17619 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17620 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17625 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17635 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17719 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17728 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17763 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17773 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17785 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17789〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17805 | 1：（HTML） |
| `setWindMode` | 関数 | 17814 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17821 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17829 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17837 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17845 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17854 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17887 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17899 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17912 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17920 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17931 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17990 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17997〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18000 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18003 | 1：（トップレベル） |

## LOADING OVERLAY

行 18008〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18011 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18017 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18062〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18069 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18375〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18381 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18382 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18384 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18385 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18386 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18387 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18388 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18389 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18390 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18391 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18394 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18399 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18422 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18430 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18435 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18439 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18449 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18450 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18456 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18463 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18489 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18497 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18498 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18505 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18512 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18523 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18530 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18538 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18547 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18548 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18582 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18617 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18636 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18642 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18657 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18660 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18661 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18667 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18670 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18677 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18682 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18698 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18707 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18716 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18718 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18725 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18739 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18744 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18750 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18757 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18760 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18775 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18816 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18827 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18833 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18862 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18871〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18877 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18878 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18879 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18880 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18881 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18882 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18884 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18885 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18886 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18894 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18905 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18930 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18937 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18940 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18944 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18954 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18957 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18970 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18976 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18983 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18985 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19005 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19034 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19085 | 1：`recLayer` |
| `recLayer` | 関数 | 19095 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19100 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19107 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19117 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19118 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19122 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19152 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19158 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19173 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19181 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19182 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19197 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19205 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19223〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19234 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19235 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19236 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19237 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19238 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19240 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19246 | 37：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか31 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19250 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19252 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19256 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19257 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19260 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19272 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19285 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19296 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19302 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19303 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19305 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19313 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19333 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19355 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19357 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19374 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19387 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19406 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19421 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19425 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19426 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19434 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19447 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19467 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19469 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19477 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19497 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19498 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19508 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19509 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19510 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19513 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19556 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19568 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19572 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19573 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19575 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19576 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19577 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19578 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19579 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19628 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19640 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19645 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19651 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19652 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19656 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19672 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19692 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19705 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19706 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19727 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19728 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19783 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19797 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19810 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19824 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19836 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19837 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19843 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19851 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19874 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19889 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19890 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19891 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19901 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19904 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19908 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19918 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19924 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19933 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19934 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19948 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19961 | 5：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19975 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19991 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20012 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20013 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20024 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20027 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20031 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20051 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20081 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20087 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20088 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20097 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20105〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20113 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20185 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20186 | 1：`panoDrawNow` |
| `panoState` | 状態 | 20187 | 18：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoCompute`、`panoDraw` ほか12 |
| `isPanoOpen` | 関数 | 20189 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20190 | 5：`openPano`、`panoCompute`、`panoEye`、`panoLoadTiles`、`panoToggleFollow` |
| `panoHere` | 関数 | 20191 | 1：`panoCompute` |
| `openPano` 📝 | 関数 | 20193 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20201 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20208 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20224 | 4：`openPano`、`panoEye`、`panoOnGeo`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20258 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20259 | 1：`panoCompute` |
| `panoDraw` | 関数 | 20269 | 8：`openPano`、`panoCompute`、`panoDrawNow`、`panoOnHeading`、`panoToggleFollow`、`panoTurnBack` ほか2 |
| `panoDrawNow` 📝 | 関数 | 20270 | 1：`panoDraw` |
| `panoPaint` 📝 | 関数 | 20328 | 8：`openPano`、`panoCompute`、`panoEye`、`panoOnHeading`、`panoOnStop`、`panoToggleFollow` ほか2 |
| `panoZoom` | 関数 | 20338 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20339 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20340 | 1：（HTML） |
| `panoToggleFollow` 📝 | 関数 | 20341 | 1：（HTML） |
| `panoOnGeo` 📝 | 関数 | 20358 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20364 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20365 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20384〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20400 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20401 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20411 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20416 | 1：（HTML） |
| `closeWxMap` | 関数 | 20420 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20423 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20429 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20437 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20453 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20463 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20472 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20487 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20497 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20526〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20529 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20532 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20553 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20563 | 1：（トップレベル） |

