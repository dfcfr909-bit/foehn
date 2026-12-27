# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：19,785行／本体の `<script>` は 3191〜19782 行
- トップレベルの宣言 1267（関数 905・定数と状態 362）／ブロック 43
- `code_map.md` に説明があるもの：727／1267（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3192：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3272：STATE（16）
- 行 3474：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3716：DATA FETCH（31）
- 行 4228：GPS（2）
- 行 4265：RENDER MASTER（43）
- 行 4737：HUD（28）
- 行 5105：ABC JUDGMENT（6）
- 行 5184：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6665：SKY COLOR HELPER（1）
- 行 6689：WEATHER EMOJI（12）
- 行 6864：PARTICLES (雨・雪エフェクト)（5）
- 行 6955：時刻選択（18）
- 行 7318：MAP — レイヤー定義（55）
- 行 7773：MAP — 本体（140）
- 行 9224：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9494：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9615：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10208：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10326：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10479：風の流れ（Particle Engine）（13）
- 行 10660：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11183：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11388：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14257：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15160：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16175：検索の履歴（選んだ地点）（8）
- 行 16303：手元の山の検索（#171・第1段階）（33）
- 行 16713：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16851：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17065：FAVORITES（18）
- 行 17376：RANKING（全国山域ランキング）（21）
- 行 17713：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17921：LOCALSTORAGE – 最終地点（2）
- 行 17932：LOADING OVERLAY（2）
- 行 17986：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18272：GPX：ルートの保存・表示・案内（#206・v4.207.0）（50）
- 行 18706：3Dで見る（段1・ADR-0021）（90）
- 行 19559：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 19701：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3192〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3203 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3204 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3205 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3206 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3207 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3211 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3231 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3245 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3250 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3272〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3275 | 82：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか76 |
| `PAST_HOURS` 📝 | 定数 | 3293 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3308 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3312 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3328 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3343 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3373 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3375 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3376 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3379 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3389 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3390 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3405 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3446 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3452 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3465 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3474〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3498 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3499 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3500 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3501 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3502 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3506 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3507 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3511 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3514 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3530 | 6：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3538 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3544 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3554 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3575 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3578 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3600 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3610 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3635 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3670 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3678 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3691 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3716〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3731 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3737 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3739 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3746 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3758 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3779 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3783 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3791 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3797 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3831 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3836 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3838 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3958 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3963 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4000 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4007 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4016 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4039 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4061 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4065 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4079 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4098 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4115 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4124 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4155 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4169 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4170 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4171 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4172 | 1：`processData` |
| `summitGustRange` | 関数 | 4177 | 1：`processData` |
| `processData` 📝 | 関数 | 4182 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4228〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4231 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4256 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4265〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4272 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4302 | 1：`render` |
| `FAV_STEP` | 定数 | 4309 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4311 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4312 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4325 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4326 | 1：`favCircular` |
| `favCount` | 関数 | 4327 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4328 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4330 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4336 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4346 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4355 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4361 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4368 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4370 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4385 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4389 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4390 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4396 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4408 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4413 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4424 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4429 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4436 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4446 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4458 | 0 |
| `saveHome` | 関数 | 4459 | 0 |
| `goHome` | 関数 | 4460 | 0 |
| `currentFavChip` | 関数 | 4464 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4470 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4475 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4521 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4556 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4591 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4604 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4622 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4634 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4646 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4651 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4652 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4654 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4666 | 1：（トップレベル） |

## HUD

行 4737〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4740 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4746 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4752 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4755 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4760 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4765 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4776 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4796 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4801 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4817 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4825 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4843 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4844 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4845 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4855 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4860 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4876 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4877 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4878 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4886 | 1：`peakAt` |
| `peakAt` | 関数 | 4887 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4901 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4929 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4973 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4989 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5068 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5083 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5084 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5105〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5110 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5111 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5113 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5119 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5126 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5170 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5184〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5190 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5191 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5192 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5193 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5194 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5196 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5205 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5206 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5210 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5215 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5224 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5225 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5231 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5232 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5240 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5241 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5242 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5243 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5244 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5246 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5247 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5248 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5251 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5252 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5253 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5261 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5264 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5267 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5269 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5444 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5445 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5446 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5458 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5459 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5460 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5461 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5462 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5465 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5483 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5495 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5507 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5516 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5535 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5550 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5659 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5670 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5795 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5854 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5872 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5876 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5877 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5879 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5882 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5886 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5889 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5902 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5916 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5931 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5974 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5988 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6002 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6005 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6006 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6007 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6008 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6010 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6019 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6060 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6069 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6076 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6241 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6286 | 1：`feelColor` |
| `feelColor` | 関数 | 6296 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6315 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6356 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6364 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6371 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6382 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6399 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6421 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6427 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6436 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6464 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6547 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6595 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6612 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6620 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6643 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6649 | 1：（HTML） |

## SKY COLOR HELPER

行 6665〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6668 | 0 |

## WEATHER EMOJI

行 6689〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6698 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6705 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6724 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6725 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6726 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6735 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6757 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6770 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6783 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6797 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6845 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6859 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6864〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6867 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6870 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6923 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6940 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6948 | 1：`updateParticles` |

## 時刻選択

行 6955〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6970 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6971 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6978 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6986 | 0 |
| `positionScrubLine` 📝 | 関数 | 6992 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7013 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7029 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7051 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7071 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7076 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7082 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7114 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7122 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7132 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7145 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7243 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7275 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7284 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7318〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7323 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7324 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7327 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7340 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7344 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7347 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7442 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7443 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7445 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7449 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7456 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7457 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7464 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7466 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7467 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7469 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7470 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7471 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7472 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7473 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7474 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7475 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7476 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7478 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7479 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7480 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7481 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7482 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7485 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7488 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7489 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7490 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7496 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7504 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7507 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7508 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7513 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7514 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7524 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7538 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7543 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7560 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7561 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7566 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7568 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7628 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7629 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7633 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7634 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7637 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7645 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7660 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7672 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7679 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7759 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7773〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7778 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7783 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7786 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7803 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7807 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7811 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7821 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7836 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7857 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7858 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7859 | 0 |
| `DEM_SRC` 📝 | 定数 | 7862 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7868 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7869 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7872 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7880 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7889 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7913 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7918 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7923 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7925 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7937 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7979 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7982 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8006 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8010 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8033 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8070 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8074 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8094 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8105 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8109 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8125 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8130 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8143 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8163 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8185 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8199 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8203 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8204 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8205 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8208 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8209 | 1：`csCompute` |
| `csPushTime` | 関数 | 8210 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8211 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8214 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8223 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8232 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8234 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8246 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8267 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8281 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8295 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8304 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8310 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8324 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8355 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8356 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8358 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8359 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8360 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8361 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8363 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8364 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8365 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8372 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8378 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8384 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8394 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8408 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8421 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8422 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8423 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8424 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8433 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8447 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8469 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8479 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8483 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8488 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8506 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8507 | 1：`wdPlan` |
| `wd` | 状態 | 8509 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8511 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8521 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8537 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8542 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8544 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8549 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8555 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8577 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8587 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8595 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8605 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8630 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8632 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8636 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8638 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8647 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8669 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8692 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8717 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8728 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8781 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8783 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8798 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8806 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8810 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8813 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8830 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8832 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8837 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8848 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8877 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8879 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8924 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8939 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8972 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8976 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8981 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9006 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9007 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9010 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9011 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9013 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9024 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9049 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9050 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9051 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9052 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9055 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9066 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9073 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9084 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9099 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9104 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9127 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9130 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9144 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9207 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9224〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9241 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9242 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9247 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9251 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9256 | 0 |
| `radarNowWet` | 関数 | 9295 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9303 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9316 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9325 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9357 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9367 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9374 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9403 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9404 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9405 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9406 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9449 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9450 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9461 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9462 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9463 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9464 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9478 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9494〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9509 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9510 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9511 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9512 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9515 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9519 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9520 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9521 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9523 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9529 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9570 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9615〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9630 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9638 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9642 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9644 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9645 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9647 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9648 | 1：`windBand` |
| `windBand` | 関数 | 9649 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9651 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9653 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9654 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9655 | 1：（トップレベル） |
| `windDirName` | 関数 | 9657 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9663 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9673 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9678 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9753 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9772 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9773 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9780 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9787 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9822 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9827 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9835 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9854 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9874 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9891 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9943 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9957 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9958 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9959 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9961 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9962 | 1：`ensureWindField` |
| `windError` | 関数 | 9963 | 1：`ensureWindField` |
| `windClear` | 関数 | 9964 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9968 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10038 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10057 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10072 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10100 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10204 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10208〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10223 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10236 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10240 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10244 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10253 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10267 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10282 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10284 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10300 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10316 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10326〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10340 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10354 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10363 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10370 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10371 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10372 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10374 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10389 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10404 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10419 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10434 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10436 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10452 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10467 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10479〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10492 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10511 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10513 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10524 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10537 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10539 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10554 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10566 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10579 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10585 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10587 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10599 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10603 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10660〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10682 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10701 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10719 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10723 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10734 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10759 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10772 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10778 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10799 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10814 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10817 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10818 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10819 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10824 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10825 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10826 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10827 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10833 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10838 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10842 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10847 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10852 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10858 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10865 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10872 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10881 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10887 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10911 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10921 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10926 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10942 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10995 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11002 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11003 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11007 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11049 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11057 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11059 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11101 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11110 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11183〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11201 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11211 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11224 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11230 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11231 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11233 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11241 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11248 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11256 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11271 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11282 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11357 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11382 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11388〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11412 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11418 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11427 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11443 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11444 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11447 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11470 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11498 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11504 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11549 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11575 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11582 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11681 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11696 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11697 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11896 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11913 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11925 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11933 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11940 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11945 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11946 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11947 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11948 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11949 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11964 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11977 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12006 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12039 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12067 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12085 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12098 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12128 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12138 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12161 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12162 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12194 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12241 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12245 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12263 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12270 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12271 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12296 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12346 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12356 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12357 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12375 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12377 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12390 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12412 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12416 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12425 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12432 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12437 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12438 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12439 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12444 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12459 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12474 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12488 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12492 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12505 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12525 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12535 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12544 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12558 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12585 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12681 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12699 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12739 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12751 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12763 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12765 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12770 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12780 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12808 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12837 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12868 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12877 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12887 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12892 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12900 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12901 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12907 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12914 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12921 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12923 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12948 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12963 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12964 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12965 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12966 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12970 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12979 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12991 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13007 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13083 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13084 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13085 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13086 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13087 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13088 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13090 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13095 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13111 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13120 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13126 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13135 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13143 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13202 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13203 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13204 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13205 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13210 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13227 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13238 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13243 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13252 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13293 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13334 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13342 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13360 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13365 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13371 | 1：（HTML） |
| `stepMapTime` | 関数 | 13372 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13373 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13385 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13386 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13387 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13394 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13398 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13403 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13406 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13409 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13415 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13416 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13421 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13484 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13485 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13488 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13501 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13535 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13545 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13557 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13564 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13570 | 1：`blendChips` |
| `blendChips` | 関数 | 13579 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13586 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13587 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13594 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13615 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13620 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13648 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13656 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13664 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13753 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13774 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13792 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13798 | 22：`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef`、`makeHintEngine` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13805 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13825 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13833 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13840 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13854 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13862 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13883 | 1：（HTML） |
| `sectionLayers` | 関数 | 13887 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13888 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13890 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13899 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13908 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13916 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13938 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13950 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13951 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13952 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13953 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13954 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13957 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13960 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13965 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13979 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14002 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14013 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14036 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14042 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14052 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14059 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14074 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14077 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14089 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14121 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14132 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14139 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14146 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14155 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14187 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14257〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14260 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14261 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14264 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14278 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14286 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14292 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14319 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14328 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14332 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14359 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14362 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14364 | 6：`closeMap`、`gpxStartNav`、`gpxStopNav`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14385 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14391 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14430 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14434 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14441 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14467 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14477 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14481 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14506 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14507 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14508 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14512 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14516 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14526 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14533 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14555 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14562 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14569 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14592 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14595 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14596 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14625 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14641 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14651 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14656 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14662 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14667 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14675 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14677 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14678 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14680 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14687 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14726 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14770 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14775 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14782 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14800 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14807 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14822 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14825 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14849 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14854 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14913 | 1：（HTML） |
| `AREA_LS` | 定数 | 14928 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14929 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14930 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14931 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14933 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14940 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14945 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14955 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14970 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14980 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14985 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14990 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14995 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14996 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14997 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15075 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15088 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15130 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15145 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15152 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15160〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15186 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15187 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15193 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15198 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15204 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15211 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15233 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15251 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15253 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15259 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15265 | 5：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15283 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15302 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15315 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15333 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15355 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15388 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15420 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15439 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15445 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15462 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15470 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15479 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15490 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15502 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15512 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15548 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15549 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15550 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15553 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15559 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15560 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15566 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15608 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15609 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15610 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15616 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15621 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15695 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15696 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15701 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15713 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15717 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15725 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15742 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15743 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15757 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15775 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15827 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15848 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15852 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15856 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15875 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15878 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15891 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15892 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15918 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15935 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15938 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15944 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16005 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16006 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16023 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16146 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16147 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16148 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16155 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16175〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16183 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16184 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16186 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16193 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16197 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16201 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16211 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16220 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16303〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16311 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16321 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16329 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16330 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16340 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16355 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16370 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16377 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16381 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16387 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16398 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16417 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16445 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16452 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16462 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16467 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16474 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16477 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16485 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16491 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16500 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16515 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16520 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16531 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16537 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16547 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16564 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16600 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16610 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16626 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16627 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16703 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16704 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16713〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16718 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16723 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16728 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16732 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16743 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16744 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16756 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16777 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16780 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16794 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16815 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16851〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16861 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16864 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16867 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16868 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16869 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16870 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16871 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16874 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16900 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16901 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16902 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16903 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16908 | 1：`utmResult` |
| `utmResult` | 関数 | 16913 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16920 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16944 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16956 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16990 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17003 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17011 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17053 | 1：（HTML） |

## FAVORITES

行 17065〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17068 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17072 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17085 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17086 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17087 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17088 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17089 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17091 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17096 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17105 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17108 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17109 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17170 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17202 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17206 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17212 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17216 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17365 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17376〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17382 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17383 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17384 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17387 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17388 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17391 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17400 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17405 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17430 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17473 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17482 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17505 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17543 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17544 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17549 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17559 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17643 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17652 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17687 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17697 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17709 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17713〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17729 | 1：（HTML） |
| `setWindMode` | 関数 | 17738 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17745 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17753 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17761 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17769 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17778 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17811 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17823 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17836 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17844 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17855 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17914 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17921〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17924 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17927 | 1：（トップレベル） |

## LOADING OVERLAY

行 17932〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17935 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17941 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 17986〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 17993 | 8：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxStartNav` ほか2 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18272〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18278 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18279 | 1：`gpxImportFiles` |
| `GPX_COLORS` | 定数 | 18280 | 1：`gpxImportFiles` |
| `GPX_OFF_LIMITS` | 定数 | 18281 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18282 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18283 | 1：`renderGpxBar` |
| `GPX_RESUME_MS` | 定数 | 18284 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18285 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18286 | 17：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか11 |
| `gpxDb` 📝 | 関数 | 18289 | 2：`gpxLoadRoutes`、`gpxWrite` |
| `gpxWrite` 📝 | 関数 | 18301 | 3：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute` |
| `gpxSettings` | 関数 | 18309 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18314 | 1：`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18318 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18328 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18329 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18335 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18342 | 1：`renderGpxPanel` |
| `gpxFit` | 関数 | 18368 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18376 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18377 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18384 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18391 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18402 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18409 | 1：`drawGpxRoutes` |
| `gpxSegments` | 関数 | 18417 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18426 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18427 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18461 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18496 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18515 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18521 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18536 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18539 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18540 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18546 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18549 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18555 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxStopNav` 📝 | 関数 | 18570 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18579 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnFix` 📝 | 関数 | 18580 | 1：`gpxStartNav` |
| `gpxOnFixError` | 関数 | 18594 | 1：`gpxStartNav` |
| `gpxAltTarget` | 関数 | 18599 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18605 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18612 | 2：`renderGpxBar`、`renderGpxPanel` |
| `renderGpxBar` 📝 | 関数 | 18615 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18653 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18663 | 5：`closeMap`、`gpxStartNav`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18669 | 9：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか3 |
| `gpxOnMapReady` | 関数 | 18697 | 1：`openMap` |

## 3Dで見る（段1・ADR-0021）

行 18706〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 18717 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 18718 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 18719 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 18720 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 18721 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 18723 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 18729 | 33：`closeMap3d`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe` ほか27 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 18733 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 18735 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 18739 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 18740 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 18743 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 18755 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 18768 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 18779 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 18785 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 18786 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 18788 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 18796 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 18816 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18838 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18840 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18857 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18870 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18889 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 18904 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 18908 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 18909 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 18917 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 18930 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 18950 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 18952 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 18960 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 18980 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 18981 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 18991 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 18992 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 18993 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 18996 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19039 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19051 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19055 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19056 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19058 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19059 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19060 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19061 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19062 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19111 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19123 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19128 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 19131 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19151 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19164 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19165 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19186 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19187 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19242 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19255 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19268 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19282 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19294 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19295 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19301 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19309 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19330 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19345 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19346 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19347 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19357 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19360 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19364 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19374 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19380 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19389 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19390 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19404 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19417 | 4：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19431 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19447 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 19468 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 19469 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 19480 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 19483 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 19487 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 19507 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 19537 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 19542 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 19543 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 19551 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 19559〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 19575 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 19576 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 19586 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 19591 | 1：（HTML） |
| `closeWxMap` | 関数 | 19595 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 19598 | 1：（HTML） |
| `setWxMapArea` | 関数 | 19604 | 1：（HTML） |
| `loadWxMapList` | 関数 | 19612 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 19628 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 19638 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 19647 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 19662 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 19672 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 19701〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 19704 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 19707 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 19728 | 22：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか16 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 19738 | 1：（トップレベル） |

