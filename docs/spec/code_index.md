# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：21,071行／本体の `<script>` は 3291〜21068 行
- トップレベルの宣言 1377（関数 996・定数と状態 381）／ブロック 45
- `code_map.md` に説明があるもの：795／1377（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3292：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3372：STATE（16）
- 行 3574：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3816：DATA FETCH（31）
- 行 4328：GPS（2）
- 行 4365：RENDER MASTER（43）
- 行 4837：HUD（28）
- 行 5205：ABC JUDGMENT（6）
- 行 5284：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6765：SKY COLOR HELPER（1）
- 行 6789：WEATHER EMOJI（12）
- 行 6964：PARTICLES (雨・雪エフェクト)（5）
- 行 7055：時刻選択（18）
- 行 7418：MAP — レイヤー定義（55）
- 行 7873：MAP — 本体（140）
- 行 9324：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9594：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9715：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10308：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10426：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10579：風の流れ（Particle Engine）（13）
- 行 10760：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11283：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11488：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（205）
- 行 14447：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15365：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16380：検索の履歴（選んだ地点）（8）
- 行 16508：手元の山の検索（#171・第1段階）（33）
- 行 16918：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17056：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17270：FAVORITES（18）
- 行 17581：RANKING（全国山域ランキング）（21）
- 行 17918：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18126：LOCALSTORAGE – 最終地点（2）
- 行 18137：LOADING OVERLAY（2）
- 行 18191：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18504：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19000：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19352：3Dで見る（段1・ADR-0021）（94）
- 行 20242：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（55）
- 行 20845：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20987：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3292〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3303 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3304 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3305 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3306 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3307 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3311 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3331 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3345 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3350 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3375 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3393 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3408 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3412 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3428 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3443 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3473 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3475 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3476 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3479 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3489 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3490 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3505 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3546 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3552 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3565 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3574〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3598 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3599 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3600 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3601 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3602 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3606 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3607 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3611 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3614 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3630 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3638 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3644 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3654 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3675 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3678 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3700 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3710 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3735 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3770 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3778 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3791 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3816〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3831 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3837 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3839 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3846 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3858 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3879 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3883 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3891 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3897 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3931 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3936 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3938 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4058 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4063 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4100 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4107 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4116 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4139 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4161 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4165 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4179 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4198 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4215 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4224 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4255 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4269 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4270 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4271 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4272 | 1：`processData` |
| `summitGustRange` | 関数 | 4277 | 1：`processData` |
| `processData` 📝 | 関数 | 4282 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4328〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4331 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4356 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4365〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4372 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4402 | 1：`render` |
| `FAV_STEP` | 定数 | 4409 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4411 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4412 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4425 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4426 | 1：`favCircular` |
| `favCount` | 関数 | 4427 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4428 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4430 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4436 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4446 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4455 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4461 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4468 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4470 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4485 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4489 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4490 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4496 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4508 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4513 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4524 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4529 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4536 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4546 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4558 | 0 |
| `saveHome` | 関数 | 4559 | 0 |
| `goHome` | 関数 | 4560 | 0 |
| `currentFavChip` | 関数 | 4564 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4570 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4575 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4621 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4656 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4691 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4704 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4722 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4734 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4746 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4751 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4752 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4754 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4766 | 1：（トップレベル） |

## HUD

行 4837〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4840 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4846 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4852 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4855 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4860 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4865 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4876 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4896 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4901 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4917 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4925 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4943 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4944 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4945 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4955 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4960 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4976 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4977 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4978 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4986 | 1：`peakAt` |
| `peakAt` | 関数 | 4987 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5001 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5029 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5073 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5089 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5168 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5183 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5184 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5205〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5210 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5211 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5213 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5219 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5226 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5270 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5284〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5290 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5291 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5292 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5293 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5294 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5296 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5305 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5306 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5310 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5315 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5324 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5325 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5331 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5332 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5340 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5341 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5342 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5343 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5344 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5346 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5347 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5348 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5351 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5352 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5353 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5361 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5364 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5367 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5369 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5544 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5545 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5546 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5558 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5559 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5560 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5561 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5562 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5565 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5583 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5595 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5607 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5616 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5635 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5650 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5759 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5770 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5895 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5954 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5972 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5976 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5977 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5979 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5982 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5986 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5989 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6002 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6016 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6031 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6074 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6088 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6102 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6105 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6106 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6107 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6108 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6110 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6119 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6160 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6169 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6176 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6341 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6386 | 1：`feelColor` |
| `feelColor` | 関数 | 6396 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6415 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6456 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6464 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6471 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6482 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6499 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6521 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6527 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6536 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6564 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6647 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6695 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6712 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6720 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6743 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6749 | 1：（HTML） |

## SKY COLOR HELPER

行 6765〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6768 | 0 |

## WEATHER EMOJI

行 6789〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6798 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6805 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6824 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6825 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6826 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6835 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6857 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6870 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6883 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6897 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6945 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6959 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6964〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6967 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6970 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7023 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7040 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7048 | 1：`updateParticles` |

## 時刻選択

行 7055〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7070 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7071 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7078 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7086 | 0 |
| `positionScrubLine` 📝 | 関数 | 7092 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7113 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7129 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7151 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7171 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7176 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7182 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7214 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7222 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7232 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7245 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7343 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7375 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7384 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7418〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7423 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7424 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7427 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7440 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7444 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7447 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7542 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7543 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7545 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7549 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7556 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7557 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7564 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7566 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7567 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7569 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7570 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7571 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7572 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7573 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7574 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7575 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7576 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7578 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7579 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7580 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7581 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7582 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7585 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7588 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7589 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7590 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7596 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7604 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7607 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7608 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7613 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7614 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7624 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7638 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7643 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7660 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7661 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7666 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7668 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7728 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7729 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7733 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7734 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7737 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7745 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7760 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7772 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7779 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7859 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7873〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7878 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7883 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7886 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7903 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7907 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7911 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7921 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7936 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7957 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7958 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7959 | 0 |
| `DEM_SRC` 📝 | 定数 | 7962 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7968 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7969 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7972 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7980 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7989 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8013 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8018 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8023 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8025 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8037 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8079 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8082 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8106 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8110 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8133 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8170 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8174 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8194 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8205 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8209 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8225 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8230 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8243 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8263 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8285 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8299 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8303 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8304 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8305 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8308 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8309 | 1：`csCompute` |
| `csPushTime` | 関数 | 8310 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8311 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8314 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8323 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8332 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8334 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8346 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8367 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8381 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8395 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8404 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8410 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8424 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8455 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8456 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8458 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8459 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8460 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8461 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8463 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8464 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8465 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8472 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8478 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8484 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8494 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8508 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8521 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8522 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8523 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8524 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8533 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8547 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8569 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8579 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8583 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8588 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8606 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8607 | 1：`wdPlan` |
| `wd` | 状態 | 8609 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8611 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8621 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8637 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8642 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8644 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8649 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8655 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8677 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8687 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8695 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8705 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8730 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8732 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8736 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8738 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8747 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8769 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8792 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8817 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8828 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8881 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8883 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8898 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8906 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8910 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8913 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8930 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8932 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8937 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8948 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8977 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8979 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9024 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9039 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9072 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9076 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9081 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9106 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9107 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9110 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9111 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9113 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9124 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9149 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9150 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9151 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9152 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9155 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9166 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9173 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9184 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9199 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9204 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9227 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9230 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9244 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9307 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9324〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9341 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9342 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9347 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9351 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9356 | 0 |
| `radarNowWet` | 関数 | 9395 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9403 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9416 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9425 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9457 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9467 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9474 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9503 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9504 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9505 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9506 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9549 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9550 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9561 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9562 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9563 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9564 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9578 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9594〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9609 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9610 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9611 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9612 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9615 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9619 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9620 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9621 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9623 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9629 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9670 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9715〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9730 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9738 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9742 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9744 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9745 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9747 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9748 | 1：`windBand` |
| `windBand` | 関数 | 9749 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9751 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9753 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9754 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9755 | 1：（トップレベル） |
| `windDirName` | 関数 | 9757 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9763 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9773 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9778 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9853 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9872 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9873 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9880 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9887 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9922 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9927 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9935 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9954 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9974 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9991 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10043 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10057 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10058 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10059 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10061 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10062 | 1：`ensureWindField` |
| `windError` | 関数 | 10063 | 1：`ensureWindField` |
| `windClear` | 関数 | 10064 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10068 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10138 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10157 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10172 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10200 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10304 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10308〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10323 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10336 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10340 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10344 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10353 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10367 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10382 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10384 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10400 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10416 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10426〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10440 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10454 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10463 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10470 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10471 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10472 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10474 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10489 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10504 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10519 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10534 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10536 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10552 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10567 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10579〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10592 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10611 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10613 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10624 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10637 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10639 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10654 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10666 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10679 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10685 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10687 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10699 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10703 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10760〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10782 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10801 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10819 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10823 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10834 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10859 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10872 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10878 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10899 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10914 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10917 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10918 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10919 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10924 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10925 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10926 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10927 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10933 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10938 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10942 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10947 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10952 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10958 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10965 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10972 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10981 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10987 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11011 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11021 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11026 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11042 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11095 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11102 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11103 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11107 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11149 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11157 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11159 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11201 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11210 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11283〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11301 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11311 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11324 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11330 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11331 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11333 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11341 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11348 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11356 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11371 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11382 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11457 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11482 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11488〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11512 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11518 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11527 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11543 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11544 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11547 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11570 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11598 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11604 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11649 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11675 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11682 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11781 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11796 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11797 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11996 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12013 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12025 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12033 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12040 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12045 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12046 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12047 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12048 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12049 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12064 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12077 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12106 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12139 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12167 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12185 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12198 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12228 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12238 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12261 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12262 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12294 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12341 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12345 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12363 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12370 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12371 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12396 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12446 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12456 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12457 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12475 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12477 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12490 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12512 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12516 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12525 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12532 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12537 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12538 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12539 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12544 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12559 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12574 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12588 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12592 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12605 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12625 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12635 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12644 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12658 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12685 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12781 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12799 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12839 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12851 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12863 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12865 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12870 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12880 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12908 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12937 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12968 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12977 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12987 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12992 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13000 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13001 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13007 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13014 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13021 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13023 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13048 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13063 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13064 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13065 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13066 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13070 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13079 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13091 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13107 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13183 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13184 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13185 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13186 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13187 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13188 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13190 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13195 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13211 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13220 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13226 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13235 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13243 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13302 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13303 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13304 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13305 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13310 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13327 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13338 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13343 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13352 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13393 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13434 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13442 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13460 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13465 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13471 | 1：（HTML） |
| `stepMapTime` | 関数 | 13472 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13473 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13485 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13486 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13487 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13494 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13498 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13503 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13506 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13509 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13515 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13516 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13521 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13584 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13585 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13588 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13601 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13635 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13645 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13657 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13664 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13670 | 1：`blendChips` |
| `blendChips` | 関数 | 13679 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13686 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13687 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13694 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13715 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13720 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13748 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13756 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13764 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13853 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13875 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13893 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13899 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13906 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13927 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 13939 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 13940 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 13941 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 13943 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 13948 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 13950 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 13951 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 13953 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14023 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14030 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14044 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14052 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14073 | 1：（HTML） |
| `sectionLayers` | 関数 | 14077 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14078 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14080 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14089 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14098 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14106 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14128 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14140 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14141 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14142 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14143 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14144 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14147 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14150 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14155 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14169 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14192 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14203 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14226 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14232 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14242 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14249 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14264 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14267 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14279 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14311 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14322 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14329 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14336 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14345 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14377 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14447〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14450 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14451 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14454 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14468 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14476 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14482 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14509 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14518 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14522 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14549 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14552 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14558 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14590 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14596 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14635 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14639 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14646 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14672 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14682 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14686 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14711 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14712 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14713 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14717 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14721 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14731 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14738 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14760 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14767 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14774 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14797 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14800 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14801 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14830 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14846 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14856 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14861 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14867 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14872 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14880 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14882 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14883 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14885 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14892 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14931 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14975 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14980 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14987 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15005 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15012 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15027 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15030 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15054 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15059 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15118 | 1：（HTML） |
| `AREA_LS` | 定数 | 15133 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15134 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15135 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15136 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15138 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15145 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15150 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15160 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15175 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15185 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15190 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15195 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15200 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15201 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15202 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15280 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15293 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15335 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15350 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15357 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15365〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15391 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15392 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15398 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15403 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15409 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15416 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15438 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15456 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15458 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15464 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15470 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15488 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15507 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15520 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15538 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15560 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15593 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15625 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15644 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15650 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15667 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15675 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15684 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15695 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15707 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15717 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15753 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15754 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15755 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15758 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15764 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15765 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15771 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15813 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15814 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15815 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15821 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15826 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15900 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15901 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15906 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15918 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15922 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15930 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15947 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15948 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15962 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15980 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16032 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16053 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16057 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16061 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16080 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16083 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16096 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16097 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16123 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16140 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16143 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16149 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16210 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16211 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16228 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16351 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16352 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16353 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16360 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16380〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16388 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16389 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16391 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16398 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16402 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16406 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16416 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16425 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16508〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16516 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16526 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16534 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16535 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16545 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16560 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16575 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16582 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16586 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16592 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16603 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16622 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16650 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16657 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16667 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16672 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16679 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16682 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16690 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16696 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16705 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16720 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16725 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16736 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16742 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16752 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16769 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16805 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16815 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16831 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16832 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16908 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16909 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16918〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16923 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16928 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16933 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16937 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16948 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16949 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16961 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16982 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16985 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16999 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17020 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17056〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17066 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17069 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17072 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17073 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17074 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17075 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17076 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17079 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17105 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17106 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17107 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17108 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17113 | 1：`utmResult` |
| `utmResult` | 関数 | 17118 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17125 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17149 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17161 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17195 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17208 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17216 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17258 | 1：（HTML） |

## FAVORITES

行 17270〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17273 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17277 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17290 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17291 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17292 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17293 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17294 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17296 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17301 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17310 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17313 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17314 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17375 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17407 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17411 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17417 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17421 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17570 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17581〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17587 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17588 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17589 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17592 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17593 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17596 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17605 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17610 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17635 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17678 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17687 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17710 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17748 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17749 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17754 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17764 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17848 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17857 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17892 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17902 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17914 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17918〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17934 | 1：（HTML） |
| `setWindMode` | 関数 | 17943 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17950 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17958 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17966 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17974 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17983 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18016 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18028 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18041 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18049 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18060 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18119 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18126〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18129 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18132 | 1：（トップレベル） |

## LOADING OVERLAY

行 18137〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18140 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18146 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18191〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18198 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18504〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18510 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18511 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18513 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18514 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18515 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18516 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18517 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18518 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18519 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18520 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18523 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18528 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18551 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18559 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18564 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18568 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18578 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18579 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18585 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18592 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18618 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18626 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18627 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18634 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18641 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18652 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18659 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18667 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18676 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18677 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18711 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18746 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18765 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18771 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18786 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18789 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18790 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18796 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18799 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18806 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18811 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18827 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18836 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18845 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18847 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18854 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18868 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18873 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18879 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18886 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18889 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18904 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18945 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18956 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18962 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18991 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19000〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19006 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19007 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19008 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 19009 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 19010 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 19011 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 19013 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19014 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19015 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19023 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19034 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19059 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19066 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19069 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19073 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19083 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19086 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19099 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19105 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 19112 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19114 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19134 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19163 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19214 | 1：`recLayer` |
| `recLayer` | 関数 | 19224 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19229 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19236 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19246 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19247 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19251 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19281 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19287 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19302 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19310 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19311 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19326 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19334 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19352〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19363 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19364 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19365 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19366 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19367 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19369 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19375 | 38：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか32 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19379 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19381 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19385 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19386 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19389 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19401 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19414 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19425 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19431 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19432 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19434 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19442 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19462 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19484 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19486 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19503 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19516 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19535 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19550 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19554 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19555 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19563 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19576 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19596 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19598 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19606 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19626 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19627 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19637 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19638 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19639 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19642 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19685 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19697 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19701 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19702 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19704 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19705 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19706 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19707 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19708 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19757 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19769 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19774 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19780 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19781 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19785 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19801 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19821 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19834 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19835 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19856 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 19858 | 2：`openMap3d`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 19864 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19920 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19934 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19947 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19961 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19973 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19974 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19980 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19988 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20011 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20026 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20027 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20028 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20038 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20041 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20045 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20055 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20061 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20070 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20071 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20085 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20098 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20112 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20128 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20149 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20150 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20161 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20164 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20168 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20188 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20218 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20224 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20225 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20234 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20242〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20250 | 4：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo` |
| `PANO_N` | 定数 | 20398 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20399 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20400 | 33：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか27 |
| `isPanoOpen` | 関数 | 20402 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20403 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20404 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20406 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20415 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20423 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20439 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20479 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20480 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 20492 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20495 | 14：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか8 |
| `panoDrawNow` 📝 | 関数 | 20496 | 1：`panoDraw` |
| `panoRidges` 📝 | 関数 | 20547 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 20565 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 20576 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 20577 | 1：（HTML） |
| `panoName` | 関数 | 20578 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 20580 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 20584 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 20586 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 20594 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20625 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20626 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 20627 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20632 | 3：`panoCamOrient`、`panoDrawCam`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20633 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20650 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20651 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20656 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20674 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20688 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20692 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20706 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20711 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20715 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20727 | 13：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか7 |
| `panoZoom` | 関数 | 20745 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20753 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20754 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 20757 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 20758 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 20765 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 20769 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 20770 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 20771 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 20779 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 20785 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 20791 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20809 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20815 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20816 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20845〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20861 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20862 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20872 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20877 | 1：（HTML） |
| `closeWxMap` | 関数 | 20881 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20884 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20890 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20898 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20914 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20924 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20933 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20948 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20958 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20987〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20990 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20993 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 21014 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 21024 | 1：（トップレベル） |

