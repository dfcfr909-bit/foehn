# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：20,587行／本体の `<script>` は 3245〜20584 行
- トップレベルの宣言 1334（関数 960・定数と状態 374）／ブロック 45
- `code_map.md` に説明があるもの：765／1334（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3246：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3326：STATE（16）
- 行 3528：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3770：DATA FETCH（31）
- 行 4282：GPS（2）
- 行 4319：RENDER MASTER（43）
- 行 4791：HUD（28）
- 行 5159：ABC JUDGMENT（6）
- 行 5238：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6719：SKY COLOR HELPER（1）
- 行 6743：WEATHER EMOJI（12）
- 行 6918：PARTICLES (雨・雪エフェクト)（5）
- 行 7009：時刻選択（18）
- 行 7372：MAP — レイヤー定義（55）
- 行 7827：MAP — 本体（140）
- 行 9278：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9548：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9669：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10262：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10380：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10533：風の流れ（Particle Engine）（13）
- 行 10714：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11237：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11442：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14312：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15230：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16245：検索の履歴（選んだ地点）（8）
- 行 16373：手元の山の検索（#171・第1段階）（33）
- 行 16783：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16921：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17135：FAVORITES（18）
- 行 17446：RANKING（全国山域ランキング）（21）
- 行 17783：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17991：LOCALSTORAGE – 最終地点（2）
- 行 18002：LOADING OVERLAY（2）
- 行 18056：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18369：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 18865：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19217：3Dで見る（段1・ADR-0021）（93）
- 行 20099：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（21）
- 行 20361：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 20503：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3246〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3257 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3258 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3259 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3260 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3261 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3265 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3285 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3299 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3304 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3326〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3329 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3347 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3362 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3366 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3382 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3397 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3427 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3429 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3430 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3433 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3443 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3444 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3459 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3500 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3506 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3519 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3528〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3552 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3553 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3554 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3555 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3556 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3560 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3561 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3565 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3568 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3584 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3592 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3598 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3608 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3629 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3632 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3654 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3664 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3689 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3724 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3732 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3745 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3770〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3785 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3791 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3793 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3800 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3812 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3833 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3837 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3845 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3851 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3885 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3890 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3892 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4012 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4017 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4054 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4061 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4070 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4093 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4115 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4119 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4133 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4152 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4169 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4178 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4209 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4223 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4224 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4225 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4226 | 1：`processData` |
| `summitGustRange` | 関数 | 4231 | 1：`processData` |
| `processData` 📝 | 関数 | 4236 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4282〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4285 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4310 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4319〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4326 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4356 | 1：`render` |
| `FAV_STEP` | 定数 | 4363 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4365 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4366 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4379 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4380 | 1：`favCircular` |
| `favCount` | 関数 | 4381 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4382 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4384 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4390 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4400 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4409 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4415 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4422 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4424 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4439 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4443 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4444 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4450 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4462 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4467 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4478 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4483 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4490 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4500 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4512 | 0 |
| `saveHome` | 関数 | 4513 | 0 |
| `goHome` | 関数 | 4514 | 0 |
| `currentFavChip` | 関数 | 4518 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4524 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4529 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4575 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4610 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4645 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4658 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4676 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4688 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4700 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4705 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4706 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4708 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4720 | 1：（トップレベル） |

## HUD

行 4791〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4794 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4800 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4806 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4809 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4814 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4819 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4830 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4850 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4855 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4871 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4879 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4897 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4898 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4899 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4909 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4914 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4930 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4931 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4932 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4940 | 1：`peakAt` |
| `peakAt` | 関数 | 4941 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4955 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4983 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5027 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5043 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5122 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5137 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5138 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5159〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5164 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5165 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5167 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5173 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5180 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5224 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5238〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5244 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5245 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5246 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5247 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5248 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5250 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5259 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5260 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5264 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5269 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5278 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5279 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5285 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5286 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5294 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5295 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5296 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5297 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5298 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5300 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5301 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5302 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5305 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5306 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5307 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5315 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5318 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5321 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5323 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5498 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5499 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5500 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5512 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5513 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5514 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5515 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5516 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5519 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5537 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5549 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5561 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5570 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5589 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5604 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5713 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5724 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5849 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5908 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5926 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5930 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5931 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5933 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5936 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5940 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5943 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5956 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5970 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5985 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6028 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6042 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6056 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6059 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6060 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6061 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6062 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6064 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6073 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6114 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6123 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6130 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6295 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6340 | 1：`feelColor` |
| `feelColor` | 関数 | 6350 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6369 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6410 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6418 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6425 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6436 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6453 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6475 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6481 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6490 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6518 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6601 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6649 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6666 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6674 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6697 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6703 | 1：（HTML） |

## SKY COLOR HELPER

行 6719〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6722 | 0 |

## WEATHER EMOJI

行 6743〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6752 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6759 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6778 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6779 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6780 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6789 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6811 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6824 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6837 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6851 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6899 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6913 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6918〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6921 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6924 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6977 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6994 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7002 | 1：`updateParticles` |

## 時刻選択

行 7009〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7024 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7025 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7032 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7040 | 0 |
| `positionScrubLine` 📝 | 関数 | 7046 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7067 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7083 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7105 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7125 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7130 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7136 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7168 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7176 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7186 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7199 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7297 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7329 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7338 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7377 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7378 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7381 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7394 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7398 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7401 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7496 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7497 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7499 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7503 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7510 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7511 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7518 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7520 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7521 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7523 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7524 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7525 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7526 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7527 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7528 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7529 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7530 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7532 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7533 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7534 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7535 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7536 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7539 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7542 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7543 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7544 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7550 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7558 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7561 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7562 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7567 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7568 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7578 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7592 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7597 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7614 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7615 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7620 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7622 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7682 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7683 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7687 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7688 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7691 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7699 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7714 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7726 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7733 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7813 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7827〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7832 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7837 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7840 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7857 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7861 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7865 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7875 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7890 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7911 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7912 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7913 | 0 |
| `DEM_SRC` 📝 | 定数 | 7916 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7922 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7923 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7926 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7934 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7943 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7967 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7972 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7977 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7979 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7991 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8033 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8036 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8060 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8064 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8087 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8124 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8128 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8148 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8159 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8163 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8179 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8184 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8197 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8217 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8239 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8253 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8257 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8258 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8259 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8262 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8263 | 1：`csCompute` |
| `csPushTime` | 関数 | 8264 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8265 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8268 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8277 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8286 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8288 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8300 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8321 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8335 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8349 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8358 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8364 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8378 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8409 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8410 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8412 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8413 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8414 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8415 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8417 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8418 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8419 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8426 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8432 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8438 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8448 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8462 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8475 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8476 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8477 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8478 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8487 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8501 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8523 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8533 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8537 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8542 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8560 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8561 | 1：`wdPlan` |
| `wd` | 状態 | 8563 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8565 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8575 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8591 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8596 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8598 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8603 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8609 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8631 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8641 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8649 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8659 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8684 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8686 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8690 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8692 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8701 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8723 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8746 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8771 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8782 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8835 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8837 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8852 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8860 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8864 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8867 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8884 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8886 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8891 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8902 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8931 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8933 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8978 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8993 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9026 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9030 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9035 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9060 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9061 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9064 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9065 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9067 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9078 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9103 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9104 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9105 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9106 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9109 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9120 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9127 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9138 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9153 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9158 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9181 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9184 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9198 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9261 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9278〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9295 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9296 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9301 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9305 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9310 | 0 |
| `radarNowWet` | 関数 | 9349 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9357 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9370 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9379 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9411 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9421 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9428 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9457 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9458 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9459 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9460 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9503 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9504 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9515 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9516 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9517 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9518 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9532 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9563 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9564 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9565 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9566 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9569 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9573 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9574 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9575 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9577 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9583 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9624 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9669〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9684 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9692 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9696 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9698 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9699 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9701 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9702 | 1：`windBand` |
| `windBand` | 関数 | 9703 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9705 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9707 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9708 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9709 | 1：（トップレベル） |
| `windDirName` | 関数 | 9711 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9717 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9727 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9732 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9807 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9826 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9827 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9834 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9841 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9876 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9881 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9889 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9908 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9928 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9945 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9997 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10011 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10012 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10013 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10015 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10016 | 1：`ensureWindField` |
| `windError` | 関数 | 10017 | 1：`ensureWindField` |
| `windClear` | 関数 | 10018 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10022 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10092 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10111 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10126 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10154 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10258 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10262〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10277 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10290 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10294 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10298 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10307 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10321 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10336 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10338 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10354 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10370 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10380〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10394 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10408 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10417 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10424 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10425 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10426 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10428 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10443 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10458 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10473 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10488 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10490 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10506 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10521 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10533〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10546 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10565 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10567 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10578 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10591 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10593 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10608 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10620 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10633 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10639 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10641 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10653 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10657 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10714〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10736 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10755 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10773 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10777 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10788 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10813 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10826 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10832 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10853 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10868 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10871 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10872 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10873 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10878 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10879 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10880 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10881 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10887 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10892 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10896 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10901 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10906 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10912 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10919 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10926 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10935 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10941 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10965 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10975 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10980 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10996 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11049 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11056 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11057 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11061 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11103 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11111 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11113 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11155 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11164 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11237〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11255 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11265 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11278 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11284 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11285 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11287 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11295 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11302 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11310 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11325 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11336 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11411 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11436 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11442〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11466 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11472 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11481 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11497 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11498 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11501 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11524 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11552 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11558 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11603 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11629 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11636 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11735 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11750 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11751 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11950 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11967 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11979 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11987 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11994 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11999 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12000 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12001 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12002 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12003 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12018 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12031 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12060 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12093 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12121 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12139 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12152 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12182 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12192 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12215 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12216 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12248 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12295 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12299 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12317 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12324 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12325 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12350 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12400 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12410 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12411 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12429 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12431 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12444 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12466 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12470 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12479 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12486 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12491 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12492 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12493 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12498 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12513 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12528 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12542 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12546 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12559 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12579 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12589 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12598 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12612 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12639 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12735 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12753 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12793 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12805 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12817 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12819 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12824 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12834 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12862 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12891 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12922 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12931 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12941 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12946 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12954 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12955 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12961 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12968 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12975 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12977 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13002 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13017 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13018 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13019 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13020 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13024 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13033 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13045 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13061 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13137 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13138 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13139 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13140 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13141 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13142 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13144 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13149 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13165 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13174 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13180 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13189 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13197 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13256 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13257 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13258 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13259 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13264 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13281 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13292 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13297 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13306 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13347 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13388 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13396 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13414 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13419 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13425 | 1：（HTML） |
| `stepMapTime` | 関数 | 13426 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13427 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13439 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13440 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13441 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13448 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13452 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13457 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13460 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13463 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13469 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13470 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13475 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13538 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13539 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13542 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13555 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13589 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13599 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13611 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13618 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13624 | 1：`blendChips` |
| `blendChips` | 関数 | 13633 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13640 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13641 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13648 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13669 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13674 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13702 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13710 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13718 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13807 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13829 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13847 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13853 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13860 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13880 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13888 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13895 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13909 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13917 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13938 | 1：（HTML） |
| `sectionLayers` | 関数 | 13942 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13943 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13945 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13954 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13963 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13971 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13993 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14005 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14006 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14007 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14008 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14009 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14012 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14015 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14020 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14034 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14057 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14068 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14091 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14097 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14107 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14114 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14129 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14132 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14144 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14176 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14187 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14194 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14201 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14210 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14242 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14312〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14315 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14316 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14319 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14333 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14341 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14347 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14374 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14383 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14387 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14414 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14417 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14423 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14455 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14461 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14500 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14504 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14511 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14537 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14547 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14551 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14576 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14577 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14578 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14582 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14586 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14596 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14603 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14625 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14632 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14639 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14662 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14665 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14666 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14695 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14711 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14721 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14726 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14732 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14737 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14745 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14747 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14748 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14750 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14757 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14796 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14840 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14845 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14852 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14870 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14877 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14892 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14895 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14919 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14924 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14983 | 1：（HTML） |
| `AREA_LS` | 定数 | 14998 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14999 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15000 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15001 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15003 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15010 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15015 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15025 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15040 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15050 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15055 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15060 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15065 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15066 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15067 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15145 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15158 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15200 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15215 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15222 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15230〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15256 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15257 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15263 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15268 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15274 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15281 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15303 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15321 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15323 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15329 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15335 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15353 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15372 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15385 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15403 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15425 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15458 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15490 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15509 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15515 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15532 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15540 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15549 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15560 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15572 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15582 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15618 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15619 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15620 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15623 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15629 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15630 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15636 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15678 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15679 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15680 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15686 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15691 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15765 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15766 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15771 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15783 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15787 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15795 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15812 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15813 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15827 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15845 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15897 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15918 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15922 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15926 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15945 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15948 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15961 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15962 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15988 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16005 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16008 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16014 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16075 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16076 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16093 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16216 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16217 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16218 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16225 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16245〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16253 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16254 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16256 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16263 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16267 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16271 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16281 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16290 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16373〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16381 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16391 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16399 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16400 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16410 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16425 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16440 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16447 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16451 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16457 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16468 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16487 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16515 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16522 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16532 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16537 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16544 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16547 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16555 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16561 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16570 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16585 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16590 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16601 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16607 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16617 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16634 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16670 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16680 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16696 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16697 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16773 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16774 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16783〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16788 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16793 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16798 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16802 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16813 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16814 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16826 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16847 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16850 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16864 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16885 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16921〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16931 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16934 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16937 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16938 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16939 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16940 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16941 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16944 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16970 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16971 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16972 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16973 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16978 | 1：`utmResult` |
| `utmResult` | 関数 | 16983 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16990 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17014 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17026 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17060 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17073 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17081 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17123 | 1：（HTML） |

## FAVORITES

行 17135〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17138 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17142 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17155 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17156 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17157 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17158 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17159 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17161 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17166 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17175 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17178 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17179 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17240 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17272 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17276 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17282 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17286 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17435 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17446〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17452 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17453 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17454 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17457 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17458 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17461 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17470 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17475 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17500 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17543 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17552 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17575 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17613 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17614 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17619 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17629 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17713 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17722 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17757 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17767 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17779 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17783〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17799 | 1：（HTML） |
| `setWindMode` | 関数 | 17808 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17815 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17823 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17831 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17839 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17848 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17881 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17893 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17906 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17914 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17925 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17984 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17991〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17994 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17997 | 1：（トップレベル） |

## LOADING OVERLAY

行 18002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18005 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18011 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18056〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18063 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18369〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18375 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18376 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18378 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18379 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18380 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18381 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18382 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18383 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18384 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18385 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18388 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18393 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18416 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18424 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18429 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18433 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18443 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18444 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18450 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18457 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18483 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18491 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18492 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18499 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18506 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18517 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18524 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18532 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18541 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18542 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18576 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18611 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18630 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18636 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18651 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18654 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18655 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18661 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18664 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18671 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18676 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18692 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18701 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18710 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18712 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18719 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18733 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18738 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18744 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18751 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18754 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18769 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18810 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18821 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18827 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18856 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 18865〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 18871 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 18872 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 18873 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 18874 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 18875 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 18876 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 18878 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 18879 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 18880 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 18888 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 18899 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 18924 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 18931 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 18934 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 18938 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 18948 | 1：`recStart` |
| `recStart` 📝 | 関数 | 18951 | 1：`recPanelHtml` |
| `recRun` | 関数 | 18964 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 18970 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 18977 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 18979 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 18999 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19028 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19079 | 1：`recLayer` |
| `recLayer` | 関数 | 19089 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19094 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19101 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19111 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19112 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19116 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19146 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19152 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19167 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19175 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19176 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19191 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19199 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19217〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19228 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19229 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19230 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19231 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19232 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19234 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19240 | 37：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか31 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19244 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19246 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19250 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19251 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19254 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19266 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19279 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19290 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19296 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19297 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19299 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19307 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19327 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19349 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19351 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19368 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19381 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19400 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19415 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19419 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19420 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 19428 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19441 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19461 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19463 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19471 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19491 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19492 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19502 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19503 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19504 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19507 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19550 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19562 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19566 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19567 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19569 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19570 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19571 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19572 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19573 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19622 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19634 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19639 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19645 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19646 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19650 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19666 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19686 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19699 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19700 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19721 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19722 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19777 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19791 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19804 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19818 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19830 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19831 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19837 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19845 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19868 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19883 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19884 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19885 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19895 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19898 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19902 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19912 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19918 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19927 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19928 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19942 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19955 | 5：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19969 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19985 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20006 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20007 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20018 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20021 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20025 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20045 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20075 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20081 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20082 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20091 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20099〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20107 | 3：`panoCompute`、`panoDrawNow`、`panoOnGeo` |
| `PANO_N` | 定数 | 20179 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20180 | 1：`panoDrawNow` |
| `panoState` | 状態 | 20181 | 18：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoCompute`、`panoDraw` ほか12 |
| `isPanoOpen` | 関数 | 20183 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20184 | 4：`openPano`、`panoCompute`、`panoLoadTiles`、`panoToggleFollow` |
| `panoHere` | 関数 | 20185 | 1：`panoCompute` |
| `openPano` 📝 | 関数 | 20187 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20195 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20202 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20218 | 4：`openPano`、`panoEye`、`panoOnGeo`、`panoToggleFollow` |
| `panoDraw` | 関数 | 20249 | 8：`openPano`、`panoCompute`、`panoDrawNow`、`panoOnHeading`、`panoToggleFollow`、`panoTurnBack` ほか2 |
| `panoDrawNow` 📝 | 関数 | 20250 | 1：`panoDraw` |
| `panoPaint` 📝 | 関数 | 20308 | 7：`openPano`、`panoCompute`、`panoOnHeading`、`panoOnStop`、`panoToggleFollow`、`panoTurnBack` ほか1 |
| `panoZoom` | 関数 | 20315 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20316 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20317 | 1：（HTML） |
| `panoToggleFollow` 📝 | 関数 | 20318 | 1：（HTML） |
| `panoOnGeo` 📝 | 関数 | 20335 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20341 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20342 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20361〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 20377 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 20378 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 20388 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 20393 | 1：（HTML） |
| `closeWxMap` | 関数 | 20397 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 20400 | 1：（HTML） |
| `setWxMapArea` | 関数 | 20406 | 1：（HTML） |
| `loadWxMapList` | 関数 | 20414 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 20430 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 20440 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 20449 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 20464 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 20474 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 20503〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 20506 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 20509 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 20530 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 20540 | 1：（トップレベル） |

