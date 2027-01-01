# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,884行／本体の `<script>` は 3457〜22881 行
- トップレベルの宣言 1557（関数 1138・定数と状態 419）／ブロック 46
- `code_map.md` に説明があるもの：898／1557（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3458：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3538：STATE（16）
- 行 3740：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3982：DATA FETCH（31）
- 行 4494：GPS（2）
- 行 4531：RENDER MASTER（43）
- 行 5003：HUD（28）
- 行 5371：ABC JUDGMENT（6）
- 行 5450：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6931：SKY COLOR HELPER（1）
- 行 6955：WEATHER EMOJI（12）
- 行 7130：PARTICLES (雨・雪エフェクト)（5）
- 行 7221：時刻選択（18）
- 行 7584：MAP — レイヤー定義（56）
- 行 8045：MAP — 本体（140）
- 行 9504：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9774：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9895：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10488：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10606：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10759：風の流れ（Particle Engine）（13）
- 行 10940：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11463：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11668：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14663：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（163）
- 行 16331：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17375：検索の履歴（選んだ地点）（8）
- 行 17503：手元の山の検索（#171・第1段階）（33）
- 行 17913：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 18051：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18265：FAVORITES（18）
- 行 18576：RANKING（全国山域ランキング）（21）
- 行 18913：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 19121：LOCALSTORAGE – 最終地点（2）
- 行 19132：LOADING OVERLAY（2）
- 行 19186：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19499：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 20003：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20502：3Dで見る（段1・ADR-0021）（128）
- 行 21686：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21864：太陽と月の位置（#317・v4.233.0）（88）
- 行 22656：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22798：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3458〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3469 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3470 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3471 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3472 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3473 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3477 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3497 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3511 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3516 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3538〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3541 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3559 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3574 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3578 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3594 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3609 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3639 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3641 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3642 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3645 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3655 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3656 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3671 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3712 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3718 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3731 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3740〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3764 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3765 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3766 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3767 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3768 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3772 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3773 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3777 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3780 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3796 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3804 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3810 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3820 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3841 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3844 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3866 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3876 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3901 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3936 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3944 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3957 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3982〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3997 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 4003 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 4005 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 4012 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 4024 | 1：（HTML） |
| `closeModelSheet` | 関数 | 4045 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 4049 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4057 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4063 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4097 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4102 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4104 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4224 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4229 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4266 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4273 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4282 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4305 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4327 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4331 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4345 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4364 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4381 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4390 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4421 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4435 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4436 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4437 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4438 | 1：`processData` |
| `summitGustRange` | 関数 | 4443 | 1：`processData` |
| `processData` 📝 | 関数 | 4448 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4494〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4497 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4522 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4531〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4538 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4568 | 1：`render` |
| `FAV_STEP` | 定数 | 4575 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4577 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4578 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4591 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4592 | 1：`favCircular` |
| `favCount` | 関数 | 4593 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4594 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4596 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4602 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4612 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4621 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4627 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4634 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4636 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4651 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4655 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4656 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4662 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4674 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4679 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4690 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4695 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4702 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4712 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4724 | 0 |
| `saveHome` | 関数 | 4725 | 0 |
| `goHome` | 関数 | 4726 | 0 |
| `currentFavChip` | 関数 | 4730 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4736 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4741 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4787 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4822 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4857 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4870 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4888 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4900 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4912 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4917 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4918 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4920 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4932 | 1：（トップレベル） |

## HUD

行 5003〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 5006 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 5012 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 5018 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 5021 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 5026 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 5031 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 5042 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5062 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5067 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5083 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5091 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5109 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5110 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5111 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5121 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5126 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5142 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5143 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5144 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5152 | 1：`peakAt` |
| `peakAt` | 関数 | 5153 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5167 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5195 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5239 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5255 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5334 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5349 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5350 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5371〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5376 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5377 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5379 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5385 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5392 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5436 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5450〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5456 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5457 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5458 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5459 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5460 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5462 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5471 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5472 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5476 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5481 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5490 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5491 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5497 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5498 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5506 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5507 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5508 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5509 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5510 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5512 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5513 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5514 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5517 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5518 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5519 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5527 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5530 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5533 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5535 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5710 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5711 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5712 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5724 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5725 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5726 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5727 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5728 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5731 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5749 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5761 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5773 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5782 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5801 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5816 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5925 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5936 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6061 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6120 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6138 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6142 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6143 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6145 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6148 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6152 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6155 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6168 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6182 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6197 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6240 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6254 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6268 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6271 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6272 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6273 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6274 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6276 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6285 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6326 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6335 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6342 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6507 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6552 | 1：`feelColor` |
| `feelColor` | 関数 | 6562 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6581 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6622 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6630 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6637 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6648 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6665 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6687 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6693 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6702 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6730 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6813 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6861 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6878 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6886 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6909 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6915 | 1：（HTML） |

## SKY COLOR HELPER

行 6931〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6934 | 0 |

## WEATHER EMOJI

行 6955〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6964 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6971 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6990 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6991 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6992 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 7001 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 7023 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 7036 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 7049 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7063 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7111 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7125 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7130〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7133 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7136 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7189 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7206 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7214 | 1：`updateParticles` |

## 時刻選択

行 7221〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7236 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7237 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7244 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7252 | 0 |
| `positionScrubLine` 📝 | 関数 | 7258 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7279 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7295 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7317 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7337 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7342 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7348 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7380 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7388 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7398 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7411 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7509 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7541 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7550 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7584〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7589 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7590 | 3：`gbaseOff`、`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7593 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7606 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7610 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7613 | 4：`blendShown`、`findOverlay`、`gbaseRefresh`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7712 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7713 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7715 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7719 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7726 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7727 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7734 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7736 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7737 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7739 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7740 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7741 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7742 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7743 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7744 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7745 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7746 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7748 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7749 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7750 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7751 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7752 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7755 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7758 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7759 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7760 | 11：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`blendShown`、`captureLayerSet`、`gbaseRefresh` ほか5 |
| `blendOf` | 関数 | 7766 | 3：`blendChips`、`blendShown`、`captureLayerSet` |
| `blendShown` 📝 | 関数 | 7768 | 4：`applyBlendHost`、`blendChips`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7776 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7779 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7780 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7785 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7786 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7796 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7810 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7815 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7832 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7833 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7838 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7840 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7900 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7901 | 25：`applyLayerSet`、`applyOverlays`、`blendShown`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive` ほか19 |
| `usableOverlays` 📝 | 関数 | 7905 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7906 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7909 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7917 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7932 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7944 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7951 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 8031 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 8045〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 8050 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8055 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8058 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8075 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8079 | 3：`applyBaseLayer`、`gbasePaint`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8083 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8093 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8110 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8131 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8132 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8133 | 0 |
| `DEM_SRC` 📝 | 定数 | 8136 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8142 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8143 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8146 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8154 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8163 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8187 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8192 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8197 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8199 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8211 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8253 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8256 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8280 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8284 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8307 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8344 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8348 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8368 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8379 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8383 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8399 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8404 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8417 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8437 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8459 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8473 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8477 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8478 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8479 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8482 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8483 | 1：`csCompute` |
| `csPushTime` | 関数 | 8484 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8485 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8488 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8497 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8506 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8508 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8520 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8541 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8555 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8569 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8578 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8584 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8598 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8629 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8630 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8632 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8633 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8634 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8635 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8637 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8638 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8639 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8646 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8652 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8658 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8668 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8682 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8695 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8696 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8697 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8698 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8707 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8721 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8743 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8753 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8757 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8762 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8780 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8781 | 1：`wdPlan` |
| `wd` | 状態 | 8783 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8785 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8795 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8811 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8816 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8818 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8823 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8829 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8851 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8861 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8869 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8879 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8904 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8906 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8910 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8912 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8921 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8943 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8966 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8991 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 9002 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9061 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9063 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9078 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9086 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9090 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9093 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9110 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9112 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9117 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9128 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9157 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9159 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9204 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9219 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9252 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9256 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9261 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9286 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9287 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9290 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9291 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9293 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9304 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9329 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9330 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9331 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9332 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9335 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9346 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9353 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9364 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9379 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9384 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9407 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9410 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9424 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9487 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9504〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9521 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9522 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9527 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9531 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9536 | 0 |
| `radarNowWet` | 関数 | 9575 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9583 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9596 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9605 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9637 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9647 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9654 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9683 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9684 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9685 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9686 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9729 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9730 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9741 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9742 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9743 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9744 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9758 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9774〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9789 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9790 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9791 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9792 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9795 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9799 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9800 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9801 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9803 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9809 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9850 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9895〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9910 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9918 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9922 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9924 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9925 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9927 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9928 | 1：`windBand` |
| `windBand` | 関数 | 9929 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9931 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9933 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9934 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9935 | 1：（トップレベル） |
| `windDirName` | 関数 | 9937 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9943 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9953 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9958 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 10033 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 10052 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 10053 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10060 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10067 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10102 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10107 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10115 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10134 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10154 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10171 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10223 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10237 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10238 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10239 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10241 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10242 | 1：`ensureWindField` |
| `windError` | 関数 | 10243 | 1：`ensureWindField` |
| `windClear` | 関数 | 10244 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10248 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10318 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10337 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10352 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10380 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10484 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10488〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10503 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10516 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10520 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10524 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10533 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10547 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10562 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10564 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10580 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10596 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10606〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10620 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10634 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10643 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10650 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10651 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10652 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10654 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10669 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10684 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10699 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10714 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10716 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10732 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10747 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10759〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10772 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10791 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10793 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10804 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10817 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10819 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10834 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10846 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10859 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10865 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10867 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10879 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10883 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10940〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10962 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10981 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10999 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 11003 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 11014 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 11039 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 11052 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11058 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11079 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11094 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11097 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11098 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11099 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11104 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11105 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11106 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11107 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11113 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11118 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11122 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11127 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11132 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11138 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11145 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11152 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11161 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11167 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11191 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11201 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11206 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11222 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11275 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11282 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11283 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11287 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11329 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11337 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11339 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11381 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11390 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11463〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11481 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11491 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11504 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11510 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11511 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11513 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11521 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11528 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11536 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11551 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11562 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11637 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11662 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11668〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11692 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11698 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11707 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11723 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11724 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11727 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11750 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11778 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11784 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11829 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11855 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11862 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11961 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11976 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11977 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12176 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12193 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12205 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12213 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12220 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12225 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12226 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12227 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12228 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12229 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12244 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12257 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12286 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12319 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12347 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12365 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12378 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12408 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12418 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12441 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12442 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12474 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12521 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12525 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12543 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12550 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12551 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12576 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12626 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12636 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12637 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12655 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12657 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12670 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12692 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12696 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12705 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12712 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12717 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12718 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12719 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12724 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12739 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12754 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12768 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12772 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12785 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12805 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12815 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12824 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12838 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12865 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12961 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12979 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 13019 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 13031 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 13043 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 13045 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 13050 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13060 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13088 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13117 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13148 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13157 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13167 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13172 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13180 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13181 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13187 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13194 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13201 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13203 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13228 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13243 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13244 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13245 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13246 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13250 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13259 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13271 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13287 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13363 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13364 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13365 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13366 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13367 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13368 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13370 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13375 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13391 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13400 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13406 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13415 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13423 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13482 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13483 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13484 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13485 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13490 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13507 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13518 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13523 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13532 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13573 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13614 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13622 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13640 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13645 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13651 | 1：（HTML） |
| `stepMapTime` | 関数 | 13652 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13653 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13665 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13666 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13667 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13674 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13678 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13683 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13686 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13689 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13695 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13696 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13701 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13764 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13765 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13768 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13781 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13816 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13827 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13839 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13846 | 4：`addTimedTileLayer`、`applyLayerSet`、`gbaseRefresh`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13852 | 1：`blendChips` |
| `blendChips` | 関数 | 13861 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13868 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13869 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13876 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13897 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13902 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13930 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13938 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13946 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 14044 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 14046 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 14052 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 14053 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14063 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14087 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14105 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14111 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14118 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14140 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14152 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14153 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14154 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14156 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14161 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14163 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14164 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14166 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14236 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14243 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14257 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14265 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14286 | 1：（HTML） |
| `sectionLayers` | 関数 | 14290 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14291 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14293 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14302 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14311 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14319 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14341 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14353 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14354 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14355 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14356 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14357 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14360 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14363 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14368 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14382 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14405 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14416 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14439 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14445 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14455 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14462 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14477 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14480 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14492 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14525 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14536 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14543 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14550 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14559 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14591 | 24：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`gbaseRefresh`、`gbaseTraffic`、`gbaseType` ほか18 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14663〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14666 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14667 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14670 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14684 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14692 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14698 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14725 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14734 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14738 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14765 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14768 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14774 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14806 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14812 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14851 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14855 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14862 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14888 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14898 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14902 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14927 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14928 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14929 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14933 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14937 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14947 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14954 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14976 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14983 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14990 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 15013 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 15016 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 15017 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 15046 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15062 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15072 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15077 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15083 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15088 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15096 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15098 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15099 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15101 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15108 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15147 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15191 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15196 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15203 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15221 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15228 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15243 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15246 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15270 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15275 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15334 | 1：（HTML） |
| `AREA_LS` | 定数 | 15349 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15350 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15351 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15353 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15354 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15357 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15363 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15370 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15375 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15385 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15402 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15413 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15418 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15423 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15428 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15429 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15430 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15507 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15520 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15571 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15572 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15573 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15574 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15575 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15576 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15577 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15578 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15580 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15584 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15589 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15590 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15600 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15606 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15617 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15626 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15644 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15654 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15656 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15671 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15685 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15702 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15710 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15716 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15733 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15749 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15796 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15812 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15817 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15829 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15833 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15847 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15862 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15869 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15875 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15879 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15895 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15904 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15943 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15944 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15945 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15946 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15954 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15975 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15986 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15998 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 16004 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 16023 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 16032 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 16040 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 16055 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16063 | 3：`gbasePick`、`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16064 | 4：`gbaseMake`、`map3dShowSpot`、`openGmaps`、（HTML） |
| `openGmaps` 📝 | 関数 | 16067 | 1：（HTML） |
| `GBASE_KEY` | 定数 | 16081 | 5：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `GBASE_ZOOM_MAX` | 定数 | 16082 | 2：`gbaseMake`、`gbaseShow` |
| `GBASE_HIDE` | 定数 | 16083 | 2：`applyOverlays`、`updateMapAttribution` |
| `GBASE_TYPES` | 定数 | 16084 | 1：`gbaseChips` |
| `gbase` | 状態 | 16085 | 35：`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`bindDoubleTapZoom`、`blendShown`、`closeMap` ほか29 |
| `gbaseGet` | 関数 | 16086 | 5：`gbaseCount`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `gbasePut` | 関数 | 16087 | 4：`gbaseKeyForget`、`gbaseKeySave`、`gbaseMake`、（トップレベル） |
| `gbaseDay` | 関数 | 16089 | 2：`gbaseCount`、`gbaseMake` |
| `gbaseCount` | 関数 | 16090 | 3：`gbaseKeyOpen`、`gbaseMake`、`gbaseOn` |
| `gbaseSay` | 関数 | 16091 | 6：`closeMap`、`gbaseOff`、`gbaseOn`、`gbaseShow`、`toggleOrientation`、（トップレベル） |
| `toggleGbase` 📝 | 関数 | 16097 | 1：（HTML） |
| `gbaseOn` 📝 | 関数 | 16098 | 3：`gbaseKeySave`、`gbaseType`、`toggleGbase` |
| `gbaseShow` 📝 | 関数 | 16122 | 3：`gbaseOn`、`gbaseRest`、（トップレベル） |
| `gbaseOff` 📝 | 関数 | 16130 | 4：`applyLayerSet`、`setMapBase`、`toggleGbase`、（トップレベル） |
| `gbaseRefresh` 📝 | 関数 | 16137 | 2：`gbaseOff`、`gbaseShow` |
| `gbasePaint` 📝 | 関数 | 16145 | 3：`applyBaseLayer`、`gbaseRest`、`openMap` |
| `gbaseRest` 📝 | 関数 | 16156 | 2：`closeMap3d`、`openMap3d` |
| `gbaseMake` 📝 | 関数 | 16162 | 1：`gbaseShow` |
| `gbaseSync` 📝 | 関数 | 16184 | 4：`gbaseBind`、`gbaseFollowEnd`、`gbasePaint`、`gbaseZoomAnim` |
| `gbaseZoomAnim` 📝 | 関数 | 16194 | 1：`gbaseBind` |
| `gbaseFollow` 📝 | 関数 | 16211 | 1：`gbaseMake` |
| `gbaseFollowEnd` 📝 | 関数 | 16219 | 1：`gbaseMake` |
| `gbaseBind` 📝 | 関数 | 16220 | 1：`openMap` |
| `gbaseTap` 📝 | 関数 | 16236 | 1：`gbaseBind` |
| `gbaseSend` 📝 | 関数 | 16243 | 1：`gbaseTap` |
| `gbasePick` 📝 | 関数 | 16264 | 5：`closeMap`、`gbaseMake`、`gbaseOff`、`gbasePaint`、`gbaseRest` |
| `gbaseChips` 📝 | 関数 | 16282 | 1：`renderLayerPanel` |
| `gbaseType` 📝 | 関数 | 16288 | 1：`gbaseChips` |
| `gbaseTraffic` 📝 | 関数 | 16293 | 2：`gbaseChips`、`gbaseMake` |
| `gbaseKeyMsg` | 関数 | 16303 | 3：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave` |
| `gbaseKeyOpen` 📝 | 関数 | 16304 | 3：`gbaseChips`、`gbaseOn`、（トップレベル） |
| `gbaseKeyClose` | 関数 | 16309 | 2：`gbaseKeySave`、（HTML） |
| `gbaseKeySave` | 関数 | 16310 | 1：（HTML） |
| `gbaseKeyForget` | 関数 | 16319 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 16323 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16357 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16358 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16364 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16369 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16375 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16382 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16404 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16422 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16424 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16430 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16436 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16454 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16473 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16486 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16504 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16526 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16561 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16563 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16573 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16580 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16614 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16633 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16639 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16656 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16664 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16673 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16684 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16696 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16707 | 7：`gbaseRest`、`gbaseShow`、`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow` ほか1 |
| `ME_DOT_R` 📝 | 定数 | 16744 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16745 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16746 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16749 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16755 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16756 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16762 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16804 | 3：`bindDoubleTapZoom`、`flashPinHint`、`gbaseTap` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16805 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16806 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16812 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16817 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16892 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16893 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16899 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16911 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16915 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16923 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16940 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16941 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16955 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16974 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 17027 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 17048 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 17052 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 17056 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 17075 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 17078 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 17091 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 17092 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 17118 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 17135 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 17138 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 17144 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 17205 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 17206 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 17223 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17346 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17347 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17348 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17355 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17375〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17383 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17384 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17386 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17393 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17397 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17401 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17411 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17420 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17503〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17511 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17521 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17529 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17530 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17540 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17555 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17570 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17577 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17581 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17587 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17598 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17617 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17645 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17652 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17662 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17667 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17674 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17677 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17685 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17691 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17700 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17715 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17720 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17731 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17737 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17747 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17764 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17800 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17810 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17826 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17827 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17903 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17904 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17913〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17918 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17923 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17928 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17932 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17943 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17944 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17956 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17977 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17980 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17994 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 18015 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 18051〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 18061 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 18064 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 18067 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 18068 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 18069 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 18070 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 18071 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 18074 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 18100 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 18101 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 18102 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 18103 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 18108 | 1：`utmResult` |
| `utmResult` | 関数 | 18113 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 18120 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 18144 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 18156 | 1：`parseCoordInput` |
| `copyText` | 関数 | 18190 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 18203 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 18211 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 18253 | 1：（HTML） |

## FAVORITES

行 18265〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18268 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18272 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18285 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18286 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18287 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18288 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18289 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18291 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18296 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18305 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18308 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18309 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18370 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18402 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18406 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18412 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18416 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18565 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18576〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18582 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18583 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18584 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18587 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18588 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18591 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18600 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18605 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18630 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18673 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18682 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18705 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18743 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18744 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18749 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18759 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18843 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18852 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18887 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18897 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18909 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18913〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18929 | 1：（HTML） |
| `setWindMode` | 関数 | 18938 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18945 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18953 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18961 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18969 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18978 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 19011 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 19023 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 19036 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 19044 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 19055 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 19114 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 19121〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 19124 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 19127 | 1：（トップレベル） |

## LOADING OVERLAY

行 19132〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 19135 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 19141 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 19186〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 19193 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19499〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19505 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19506 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19508 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19509 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19510 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19511 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19512 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19513 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19514 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19515 | 28：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19518 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19523 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19546 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19554 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19559 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19563 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19573 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19574 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19580 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19587 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19613 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19621 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19622 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19629 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19636 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19647 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19654 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19662 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19671 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19672 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19707 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19742 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19763 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19769 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19784 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19787 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19788 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19794 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19797 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19804 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19809 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19828 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19837 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19846 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19848 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19856 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19870 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19875 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19881 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19888 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19891 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19906 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19947 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19959 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19965 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19994 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 20003〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 20009 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 20010 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 20011 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 20012 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 20013 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 20014 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 20015 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 20016 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 20017 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 20018 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 20020 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 20021 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 20022 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 20030 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 20041 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 20066 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 20073 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 20076 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 20080 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 20090 | 1：`recStart` |
| `recStart` 📝 | 関数 | 20093 | 1：`recPanelHtml` |
| `recRun` | 関数 | 20106 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 20112 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 20119 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 20121 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 20141 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 20171 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 20189 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 20206 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 20211 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 20256 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20266 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20271 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20279 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20291 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20292 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20296 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20334 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20335 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20345 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20351 | 1：`renderRecBar` |
| `recEle` | 状態 | 20366 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20367 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20374 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20410 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20422 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20430 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20437 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20452 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20460 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20461 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20476 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20484 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20502〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20514 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20515 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20516 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20517 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20518 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20520 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20526 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20530 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20532 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20536 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20537 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20540 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20552 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20565 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20576 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20582 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20583 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20585 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20593 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20604 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20611 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20625 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20626 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20649 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20671 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20673 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20695 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20708 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20727 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20741 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20742 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20744 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20745 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20746 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20747 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20748 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20772 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20778 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20783 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20818 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20845 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20846 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20853 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20854 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20879 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20885 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20891 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20897 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20910 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20924 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20928 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20929 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20937 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20950 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20970 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20972 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20980 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 21001 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 21002 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 21012 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 21013 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 21014 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 21017 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 21060 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 21072 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 21076 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 21077 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 21079 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 21080 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 21081 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 21082 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 21083 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 21132 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 21145 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 21150 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 21156 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 21157 | 1：`map3dImport` |
| `map3dImport` | 関数 | 21161 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 21177 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 21198 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 21214 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 21215 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 21236 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 21238 | 3：`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 21244 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 21248 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 21259 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21268 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21275 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 21337 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21350 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21363 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21377 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21389 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21390 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21396 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21404 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21427 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21442 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21443 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21444 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21454 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21457 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21461 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21471 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21477 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21486 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21487 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21503 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21504 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21510 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21516 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21517 | 2：`gbasePick`、`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21518 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21529 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21543 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21557 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21573 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21594 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21595 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21605 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21608 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21612 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21632 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21662 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21668 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21669 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21678 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21686〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21694 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21864〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21871 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 21934 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21935 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21936 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 21938 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21939 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21940 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 21942 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21953 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21954 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21955 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21966 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21975 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21991 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 22031 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 22035 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 22036 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 22044 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 22059 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 22062 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 22063 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 22125 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 22126 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 22127 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 22128 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 22131 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 22160 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 22166 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 22175 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 22214 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 22219 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 22227 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 22240 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 22258 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22269 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22270 | 1：（HTML） |
| `panoName` | 関数 | 22271 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22273 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22277 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22279 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22287 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22313 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22314 | 1：`panoLight` |
| `panoTime` | 関数 | 22319 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22320 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22322 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22331 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22338 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22364 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22370 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22372 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22387 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22402 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22406 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22407 | 1：（HTML） |
| `panoSetDate` | 関数 | 22408 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22410 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22416 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22430 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22431 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22432 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22437 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22438 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22455 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22456 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22461 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22480 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22494 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22498 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22512 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22517 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22521 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22536 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22556 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22564 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22565 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22568 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22569 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22576 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22580 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22581 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22582 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22590 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22596 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22602 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22620 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22626 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22627 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22656〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22672 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22673 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22683 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22688 | 1：（HTML） |
| `closeWxMap` | 関数 | 22692 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22695 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22701 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22709 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22725 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22735 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22744 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22759 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22769 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22798〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22801 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22804 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22825 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22835 | 1：（トップレベル） |

