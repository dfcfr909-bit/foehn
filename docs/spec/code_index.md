# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,981行／本体の `<script>` は 3490〜22978 行
- トップレベルの宣言 1564（関数 1143・定数と状態 421）／ブロック 46
- `code_map.md` に説明があるもの：904／1564（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3491：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3571：STATE（16）
- 行 3773：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 4015：DATA FETCH（31）
- 行 4527：GPS（2）
- 行 4564：RENDER MASTER（43）
- 行 5036：HUD（28）
- 行 5404：ABC JUDGMENT（6）
- 行 5483：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6964：SKY COLOR HELPER（1）
- 行 6988：WEATHER EMOJI（12）
- 行 7163：PARTICLES (雨・雪エフェクト)（5）
- 行 7254：時刻選択（18）
- 行 7617：MAP — レイヤー定義（56）
- 行 8078：MAP — 本体（140）
- 行 9537：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9807：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9928：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10521：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10639：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10792：風の流れ（Particle Engine）（13）
- 行 10973：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11496：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11701：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14700：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（168）
- 行 16418：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17463：検索の履歴（選んだ地点）（8）
- 行 17591：手元の山の検索（#171・第1段階）（33）
- 行 18001：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 18139：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 18353：FAVORITES（18）
- 行 18664：RANKING（全国山域ランキング）（21）
- 行 19001：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 19209：LOCALSTORAGE – 最終地点（2）
- 行 19220：LOADING OVERLAY（2）
- 行 19274：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19587：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 20091：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20590：3Dで見る（段1・ADR-0021）（130）
- 行 21783：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（1）
- 行 21961：太陽と月の位置（#317・v4.233.0）（88）
- 行 22753：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22895：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3491〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3502 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3503 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3504 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3505 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3506 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3510 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3530 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3544 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3549 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3571〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3574 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3592 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3607 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3611 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3627 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3642 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3672 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3674 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3675 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3678 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3688 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3689 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3704 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3745 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3751 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3764 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3773〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3797 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3798 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3799 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3800 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3801 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3805 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3806 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3810 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3813 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3829 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3837 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3843 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3853 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3874 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3877 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3899 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3909 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3934 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3969 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3977 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3990 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 4015〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 4030 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 4036 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 4038 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 4045 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 4057 | 1：（HTML） |
| `closeModelSheet` | 関数 | 4078 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 4082 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 4090 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 4096 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 4130 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4135 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4137 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4257 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4262 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4299 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4306 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4315 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4338 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4360 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4364 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4378 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4397 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4414 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4423 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4454 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4468 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4469 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4470 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4471 | 1：`processData` |
| `summitGustRange` | 関数 | 4476 | 1：`processData` |
| `processData` 📝 | 関数 | 4481 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4527〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4530 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4555 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4564〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4571 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4601 | 1：`render` |
| `FAV_STEP` | 定数 | 4608 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4610 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4611 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4624 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4625 | 1：`favCircular` |
| `favCount` | 関数 | 4626 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4627 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4629 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4635 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4645 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4654 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4660 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4667 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4669 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4684 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4688 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4689 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4695 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4707 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4712 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4723 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4728 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4735 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4745 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4757 | 0 |
| `saveHome` | 関数 | 4758 | 0 |
| `goHome` | 関数 | 4759 | 0 |
| `currentFavChip` | 関数 | 4763 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4769 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4774 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4820 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4855 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4890 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4903 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4921 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4933 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4945 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4950 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4951 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4953 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4965 | 1：（トップレベル） |

## HUD

行 5036〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 5039 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 5045 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 5051 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 5054 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 5059 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 5064 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 5075 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 5095 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 5100 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 5116 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 5124 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5142 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5143 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5144 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5154 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5159 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5175 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5176 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5177 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5185 | 1：`peakAt` |
| `peakAt` | 関数 | 5186 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5200 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5228 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5272 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5288 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5367 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5382 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5383 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5404〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5409 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5410 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5412 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5418 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5425 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5469 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5483〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5489 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5490 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5491 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5492 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5493 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5495 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5504 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5505 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5509 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5514 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5523 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5524 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5530 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5531 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5539 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5540 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5541 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5542 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5543 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5545 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5546 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5547 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5550 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5551 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5552 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5560 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5563 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5566 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5568 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5743 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5744 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5745 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5757 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5758 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5759 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5760 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5761 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5764 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5782 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5794 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5806 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5815 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5834 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5849 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5958 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5969 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 6094 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6153 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6171 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6175 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6176 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6178 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6181 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6185 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6188 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6201 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6215 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6230 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6273 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6287 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6301 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6304 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6305 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6306 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6307 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6309 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6318 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6359 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6368 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6375 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6540 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6585 | 1：`feelColor` |
| `feelColor` | 関数 | 6595 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6614 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6655 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6663 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6670 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6681 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6698 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6720 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6726 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6735 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6763 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6846 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6894 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6911 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6919 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6942 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6948 | 1：（HTML） |

## SKY COLOR HELPER

行 6964〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6967 | 0 |

## WEATHER EMOJI

行 6988〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6997 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 7004 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 7023 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 7024 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 7025 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 7034 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 7056 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 7069 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 7082 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 7096 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7144 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7158 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7163〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7166 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7169 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7222 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7239 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7247 | 1：`updateParticles` |

## 時刻選択

行 7254〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7269 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7270 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7277 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7285 | 0 |
| `positionScrubLine` 📝 | 関数 | 7291 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7312 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7328 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7350 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7370 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7375 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7381 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7413 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7421 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7431 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7444 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7542 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7574 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7583 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7617〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7622 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7623 | 3：`gbaseOff`、`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7626 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7639 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7643 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7646 | 4：`blendShown`、`findOverlay`、`gbaseRefresh`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7745 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7746 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7748 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7752 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7759 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7760 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7767 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7769 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7770 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7772 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7773 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7774 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7775 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7776 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7777 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7778 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7779 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7781 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7782 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7783 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7784 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7785 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7788 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7791 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7792 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7793 | 11：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`blendShown`、`captureLayerSet`、`gbaseRefresh` ほか5 |
| `blendOf` | 関数 | 7799 | 3：`blendChips`、`blendShown`、`captureLayerSet` |
| `blendShown` 📝 | 関数 | 7801 | 4：`applyBlendHost`、`blendChips`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7809 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7812 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7813 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7818 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7819 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7829 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7843 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7848 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7865 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7866 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7871 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7873 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7933 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7934 | 25：`applyLayerSet`、`applyOverlays`、`blendShown`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive` ほか19 |
| `usableOverlays` 📝 | 関数 | 7938 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7939 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7942 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7950 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7965 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7977 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7984 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 8064 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 8078〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 8083 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 8088 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 8091 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 8108 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 8112 | 3：`applyBaseLayer`、`gbasePaint`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 8116 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 8126 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8143 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8164 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8165 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8166 | 0 |
| `DEM_SRC` 📝 | 定数 | 8169 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8175 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8176 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8179 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8187 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8196 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8220 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8225 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8230 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8232 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8244 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8286 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8289 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8313 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8317 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8340 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8377 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8381 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8401 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8412 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8416 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8432 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8437 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8450 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8470 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8492 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8506 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8510 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8511 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8512 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8515 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8516 | 1：`csCompute` |
| `csPushTime` | 関数 | 8517 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8518 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8521 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8530 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8539 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8541 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8553 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8574 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8588 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8602 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8611 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8617 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8631 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8662 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8663 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8665 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8666 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8667 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8668 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8670 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8671 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8672 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8679 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8685 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8691 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8701 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8715 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8728 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8729 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8730 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8731 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8740 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8754 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8776 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8786 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8790 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8795 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8813 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8814 | 1：`wdPlan` |
| `wd` | 状態 | 8816 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8818 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8828 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8844 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8849 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8851 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8856 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8862 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8884 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8894 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8902 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8912 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8937 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8939 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8943 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8945 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8954 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8976 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8999 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 9024 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 9035 | 4：`applyLayerSet`、`gbaseRefresh`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 9094 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 9096 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 9111 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 9119 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 9123 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 9126 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9143 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9145 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9150 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9161 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9190 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9192 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9237 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9252 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9285 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9289 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9294 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9319 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9320 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9323 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9324 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9326 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9337 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9362 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9363 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9364 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9365 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9368 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9379 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9386 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9397 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9412 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9417 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9440 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9443 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9457 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9520 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9537〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9554 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9555 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9560 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9564 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9569 | 0 |
| `radarNowWet` | 関数 | 9608 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9616 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9629 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9638 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9670 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9680 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9687 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9716 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9717 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9718 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9719 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9762 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9763 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9774 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9775 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9776 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9777 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9791 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9807〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9822 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9823 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9824 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9825 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9828 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9832 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9833 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9834 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9836 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9842 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9883 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9928〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9943 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9951 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9955 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9957 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9958 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9960 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9961 | 1：`windBand` |
| `windBand` | 関数 | 9962 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9964 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9966 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9967 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9968 | 1：（トップレベル） |
| `windDirName` | 関数 | 9970 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9976 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9986 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9991 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 10066 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 10085 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 10086 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 10093 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 10100 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 10135 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10140 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10148 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10167 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10187 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10204 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10256 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10270 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10271 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10272 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10274 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10275 | 1：`ensureWindField` |
| `windError` | 関数 | 10276 | 1：`ensureWindField` |
| `windClear` | 関数 | 10277 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10281 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10351 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10370 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10385 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10413 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10517 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10521〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10536 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10549 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10553 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10557 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10566 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10580 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10595 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10597 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10613 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10629 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10639〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10653 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10667 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10676 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10683 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10684 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10685 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10687 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10702 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10717 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10732 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10747 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10749 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10765 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10780 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10792〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10805 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10824 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10826 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10837 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10850 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10852 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10867 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10879 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10892 | 6：`closeMap`、`gbase3dOpen`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10898 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10900 | 3：`gbase3dClose`、`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10912 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10916 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10973〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10995 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 11014 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 11032 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 11036 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 11047 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 11072 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 11085 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 11091 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 11112 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 11127 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 11130 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 11131 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 11132 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 11137 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11138 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11139 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11140 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11146 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11151 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11155 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11160 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11165 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11171 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11178 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11185 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11194 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11200 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11224 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11234 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11239 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11255 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11308 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11315 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11316 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11320 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11362 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11370 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11372 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11414 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11423 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11496〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11514 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11524 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11537 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11543 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11544 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11546 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11554 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11561 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11569 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11584 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11595 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11670 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11695 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11701〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11725 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11731 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11740 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11756 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11757 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11760 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11783 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11811 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11817 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11862 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11888 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11895 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11994 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 12009 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 12010 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12209 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12226 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12238 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12246 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12253 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12258 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12259 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12260 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12261 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12262 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12277 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12290 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12319 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12352 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12380 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12398 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12411 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12441 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12451 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12474 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12475 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12507 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12554 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12558 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12576 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12583 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12584 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12609 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12659 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12669 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12670 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12688 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12690 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12703 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12725 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12729 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12738 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12745 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12750 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12751 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12752 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12757 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12772 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12787 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12801 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12805 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12818 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12838 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12848 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12857 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12871 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12898 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12994 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 13012 | 6：`gbase3dClose`、`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 13052 | 6：`closeMap`、`gbase3dOpen`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 13064 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 13076 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 13078 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 13083 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 13093 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 13121 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13150 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13181 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13190 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13200 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13205 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13213 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13214 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13220 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13227 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13234 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13236 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13261 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13276 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13277 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13278 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13279 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13283 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13292 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13304 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13320 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13396 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13397 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13398 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13399 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13400 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13401 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13403 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13408 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13424 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13433 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13439 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13448 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13456 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13515 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13516 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13517 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13518 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13523 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13540 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13551 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13556 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13565 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13606 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13647 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13655 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13673 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13678 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13684 | 1：（HTML） |
| `stepMapTime` | 関数 | 13685 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13686 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13698 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13699 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13700 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13707 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13711 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13716 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13719 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13722 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13728 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13729 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13734 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13797 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13798 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13801 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13814 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13849 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13860 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13872 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13879 | 4：`addTimedTileLayer`、`applyLayerSet`、`gbaseRefresh`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13885 | 1：`blendChips` |
| `blendChips` | 関数 | 13894 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13901 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13902 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13909 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13930 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13935 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13963 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13971 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13979 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 14079 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 14081 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 14087 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 14088 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 14098 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 14124 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 14142 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14148 | 29：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gbasePaint`、`gpxOnMapReady`、`hideLoading` ほか23 |
| `toggleLayerPanel` 📝 | 関数 | 14155 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14177 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14189 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14190 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14191 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14193 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14198 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14200 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14201 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14203 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14273 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14280 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14294 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14302 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14323 | 1：（HTML） |
| `sectionLayers` | 関数 | 14327 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14328 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14330 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14339 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14348 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14356 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14378 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14390 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14391 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14392 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14393 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14394 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14397 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14400 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14405 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14419 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14442 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14453 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14476 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14482 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14492 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14499 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14514 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14517 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14529 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14562 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14573 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14580 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14587 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14596 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14628 | 24：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`gbaseRefresh`、`gbaseTraffic`、`gbaseType` ほか18 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14700〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14703 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14704 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14707 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14721 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14729 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14735 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14762 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14771 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14775 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14802 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14805 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14811 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14843 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14849 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14888 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14892 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14899 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14925 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14935 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14939 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14964 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14965 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14966 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14970 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14974 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14984 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14991 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 15013 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 15020 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 15027 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 15050 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 15053 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 15054 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 15083 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 15099 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 15109 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 15114 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 15120 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 15125 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 15133 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 15135 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 15136 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 15138 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 15145 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15184 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15228 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15233 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15240 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15258 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15265 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15280 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15283 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15307 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15312 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15371 | 1：（HTML） |
| `AREA_LS` | 定数 | 15386 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15387 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15388 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15390 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15391 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15394 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15400 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15407 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15412 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15422 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15439 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15450 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15455 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15460 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15465 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15466 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15467 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15544 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15557 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15608 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15609 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15610 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15611 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15612 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15613 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15614 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15615 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15617 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15621 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15626 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15627 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15637 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15643 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15654 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15663 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15681 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15691 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15693 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15708 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15722 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15739 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15747 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15753 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15770 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15786 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15833 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15849 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15854 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15866 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15870 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15884 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15899 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15906 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15912 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15916 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15932 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15941 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15980 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15981 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15982 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15983 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15991 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 16012 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 16023 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 16035 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 16041 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 16060 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 16069 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 16077 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 16092 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 16100 | 3：`gbasePick`、`map3dShowSpot`、`openGmaps` |
| `gmapsLeaveOk` 📝 | 関数 | 16101 | 5：`gbaseMake`、`map3dShowSpot`、`openGmaps`、（HTML）、（トップレベル） |
| `openGmaps` 📝 | 関数 | 16104 | 1：（HTML） |
| `GBASE_KEY` | 定数 | 16118 | 5：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `GBASE_ZOOM_MAX` | 定数 | 16119 | 2：`gbaseMake`、`gbaseShow` |
| `GBASE_HIDE` | 定数 | 16120 | 2：`applyOverlays`、`updateMapAttribution` |
| `GBASE_TYPES` | 定数 | 16121 | 1：`gbaseChips` |
| `gbase` | 状態 | 16122 | 36：`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`bindDoubleTapZoom`、`blendShown`、`closeMap` ほか30 |
| `gbaseGet` | 関数 | 16123 | 5：`gbaseCount`、`gbaseKeyOpen`、`gbaseKeySave`、`gbaseOn`、（トップレベル） |
| `gbasePut` | 関数 | 16124 | 4：`gbaseKeyForget`、`gbaseKeySave`、`gbaseMake`、（トップレベル） |
| `gbaseDay` | 関数 | 16126 | 2：`gbaseCount`、`gbaseMake` |
| `gbaseCount` | 関数 | 16127 | 3：`gbaseKeyOpen`、`gbaseMake`、`gbaseOn` |
| `gbaseSay` | 関数 | 16128 | 6：`closeMap`、`gbaseOff`、`gbaseOn`、`gbaseShow`、`toggleOrientation`、（トップレベル） |
| `toggleGbase` 📝 | 関数 | 16134 | 1：（HTML） |
| `gbaseOn` 📝 | 関数 | 16135 | 3：`gbaseKeySave`、`gbaseType`、`toggleGbase` |
| `gbaseShow` 📝 | 関数 | 16159 | 3：`gbaseOn`、`gbaseRest`、（トップレベル） |
| `gbaseOff` 📝 | 関数 | 16167 | 4：`applyLayerSet`、`setMapBase`、`toggleGbase`、（トップレベル） |
| `gbaseRefresh` 📝 | 関数 | 16174 | 2：`gbaseOff`、`gbaseShow` |
| `gbasePaint` 📝 | 関数 | 16182 | 3：`applyBaseLayer`、`gbaseRest`、`openMap` |
| `gbaseRest` 📝 | 関数 | 16197 | 4：`closeMap3d`、`gbase3dClose`、`gbase3dOpen`、`openMap3d` |
| `gbaseMake` 📝 | 関数 | 16203 | 1：`gbaseShow` |
| `gbaseSync` 📝 | 関数 | 16225 | 4：`gbaseBind`、`gbaseFollowEnd`、`gbasePaint`、`gbaseZoomAnim` |
| `gbaseZoomAnim` 📝 | 関数 | 16235 | 1：`gbaseBind` |
| `gbaseFollow` 📝 | 関数 | 16252 | 1：`gbaseMake` |
| `gbaseFollowEnd` 📝 | 関数 | 16260 | 1：`gbaseMake` |
| `gbaseBind` 📝 | 関数 | 16261 | 1：`openMap` |
| `gbaseTap` 📝 | 関数 | 16277 | 1：`gbaseBind` |
| `gbaseSend` 📝 | 関数 | 16284 | 1：`gbaseTap` |
| `gbasePick` 📝 | 関数 | 16305 | 5：`closeMap`、`gbaseMake`、`gbaseOff`、`gbasePaint`、`gbaseRest` |
| `gbaseChips` 📝 | 関数 | 16323 | 1：`renderLayerPanel` |
| `gbaseType` 📝 | 関数 | 16329 | 1：`gbaseChips` |
| `gbaseTraffic` 📝 | 関数 | 16334 | 2：`gbaseChips`、`gbaseMake` |
| `G3D_PAGE` | 定数 | 16346 | 1：`gbase3dOpen` |
| `g3d` | 状態 | 16347 | 6：`gbase3dClose`、`gbase3dOpen`、`updateWindFlow`、`updateWindFlowGL`、（HTML）、（トップレベル） |
| `open3d` 📝 | 関数 | 16348 | 1：（HTML） |
| `gbase3dOpen` 📝 | 関数 | 16349 | 1：`open3d` |
| `gbase3dClose` 📝 | 関数 | 16368 | 3：`closeMap`、（HTML）、（トップレベル） |
| `gbaseKeyMsg` | 関数 | 16390 | 3：`gbaseKeyForget`、`gbaseKeyOpen`、`gbaseKeySave` |
| `gbaseKeyOpen` 📝 | 関数 | 16391 | 3：`gbaseChips`、`gbaseOn`、（トップレベル） |
| `gbaseKeyClose` | 関数 | 16396 | 2：`gbaseKeySave`、（HTML） |
| `gbaseKeySave` | 関数 | 16397 | 1：（HTML） |
| `gbaseKeyForget` | 関数 | 16406 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 16410 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 16418〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 16444 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 16445 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16451 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16456 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16462 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16469 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16491 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16509 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16511 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16517 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16523 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16541 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16560 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16573 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16591 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16613 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16648 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16650 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16660 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16667 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16701 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16720 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16726 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16743 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16751 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16760 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16772 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16784 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16795 | 7：`gbaseRest`、`gbaseShow`、`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow` ほか1 |
| `ME_DOT_R` 📝 | 定数 | 16832 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16833 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16834 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16837 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16843 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16844 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16850 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16892 | 3：`bindDoubleTapZoom`、`flashPinHint`、`gbaseTap` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16893 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16894 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16900 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16905 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16980 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16981 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16987 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16999 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 17003 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 17011 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 17028 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 17029 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 17043 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 17062 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 17115 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 17136 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 17140 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 17144 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 17163 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 17166 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 17179 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 17180 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 17206 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 17223 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 17226 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 17232 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 17293 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 17294 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 17311 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 17434 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 17435 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 17436 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 17443 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17463〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17471 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17472 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17474 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17481 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17485 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17489 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17499 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17508 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17591〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17599 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17609 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17617 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17618 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17628 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17643 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17658 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17665 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17669 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17675 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17686 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17705 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17733 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17740 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17750 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17755 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17762 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17765 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17773 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17779 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17788 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17803 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17808 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17819 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17825 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17835 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17852 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17888 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17898 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17914 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17915 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17991 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17992 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 18001〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 18006 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 18011 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 18016 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 18020 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 18031 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 18032 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 18044 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 18065 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 18068 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 18082 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 18103 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 18139〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 18149 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 18152 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 18155 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 18156 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 18157 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 18158 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 18159 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 18162 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 18188 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 18189 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 18190 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 18191 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 18196 | 1：`utmResult` |
| `utmResult` | 関数 | 18201 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 18208 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 18232 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 18244 | 1：`parseCoordInput` |
| `copyText` | 関数 | 18278 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 18291 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 18299 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 18341 | 1：（HTML） |

## FAVORITES

行 18353〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 18356 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 18360 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 18373 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 18374 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 18375 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 18376 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 18377 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 18379 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 18384 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 18393 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 18396 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 18397 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18458 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18490 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18494 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18500 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18504 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18653 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18664〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18670 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18671 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18672 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18675 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18676 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18679 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18688 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18693 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18718 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18761 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18770 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18793 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18831 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18832 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18837 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18847 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18931 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18940 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18975 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18985 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18997 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 19001〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 19017 | 1：（HTML） |
| `setWindMode` | 関数 | 19026 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 19033 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 19041 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 19049 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 19057 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 19066 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 19099 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 19111 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 19124 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 19132 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 19143 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 19202 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 19209〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 19212 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 19215 | 1：（トップレベル） |

## LOADING OVERLAY

行 19220〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 19223 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 19229 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 19274〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 19281 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19587〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19593 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19594 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19596 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19597 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19598 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19599 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19600 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19601 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19602 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19603 | 28：`drawGpxRoutes`、`gmapsLeaveOk`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19606 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19611 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19634 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19642 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19647 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19651 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19661 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19662 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19668 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19675 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19701 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19709 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19710 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19717 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19724 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19735 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19742 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19750 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19759 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19760 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19795 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19830 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19851 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19857 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19872 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19875 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19876 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19882 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19885 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19892 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19897 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19916 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19925 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19934 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19936 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19944 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19958 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19963 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19969 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19976 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19979 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19994 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 20035 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 20047 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 20053 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 20082 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 20091〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 20097 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 20098 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 20099 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 20100 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 20101 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 20102 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 20103 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 20104 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 20105 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 20106 | 36：`drawRecCur`、`drawRecs`、`gmapsLeaveOk`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition` ほか30 |
| `recActiveId` | 関数 | 20108 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 20109 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 20110 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 20118 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 20129 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 20154 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 20161 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 20164 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 20168 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 20178 | 1：`recStart` |
| `recStart` 📝 | 関数 | 20181 | 1：`recPanelHtml` |
| `recRun` | 関数 | 20194 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 20200 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 20207 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 20209 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 20229 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 20259 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 20277 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 20294 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 20299 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 20344 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 20354 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 20359 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 20367 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 20379 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 20380 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 20384 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 20422 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 20423 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 20433 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 20439 | 1：`renderRecBar` |
| `recEle` | 状態 | 20454 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20455 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20462 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20498 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20510 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20518 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20525 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20540 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20548 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20549 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20564 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20572 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20590〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20602 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20603 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20604 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20605 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20606 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20608 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20614 | 52：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか46 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20618 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20620 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20624 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20625 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20628 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20640 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20653 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20664 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20670 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20671 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20673 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20681 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20692 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20699 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20713 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20714 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20737 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20759 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20761 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20783 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20796 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20815 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20829 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20830 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20832 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20833 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20834 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20835 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20836 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20860 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20866 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20871 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20906 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20933 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20934 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20941 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20942 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20967 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20973 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20979 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20985 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20998 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 21012 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 21016 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 21017 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 21025 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 21038 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 21058 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 21060 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 21068 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 21089 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 21090 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 21100 | 2：`map3dOsmLayers`、`map3dSpotKind` |
| `MAP3D_POI_DROP` 📝 | 定数 | 21101 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 21102 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 21105 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 21148 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 21160 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 21164 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 21165 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 21167 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 21168 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 21169 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 21170 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 21171 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 21220 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 21233 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 21238 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 21244 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 21245 | 1：`map3dImport` |
| `map3dImport` | 関数 | 21249 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 21265 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 21286 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 21302 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 21303 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 21324 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `mapTyping` 📝 | 関数 | 21328 | 2：`map3dFitScreen`、`mapUnscroll` |
| `map3dFitScreen` 📝 | 関数 | 21329 | 5：`gbase3dOpen`、`openMap`、`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 21337 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 21341 | 2：`closeMap3d`、（HTML） |
| `mapUnscroll` 📝 | 関数 | 21352 | 1：（トップレベル） |
| `map3dDropMap` 📝 | 関数 | 21356 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 21365 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 21372 | 2：`closePano`、`open3d` |
| `closeMap3d` 📝 | 関数 | 21434 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 21447 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 21460 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21474 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21486 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21487 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21493 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21501 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21524 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21539 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21540 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21541 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21551 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21554 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21558 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21568 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21574 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21583 | 1：`map3dHitAt` |
| `map3dHitAt` 📝 | 関数 | 21584 | 1：`map3dOnTap` |
| `MAP3D_SPOT_LAYERS` | 定数 | 21600 | 1：`map3dOnTap` |
| `MAP3D_KIND` 📝 | 定数 | 21601 | 1：`map3dSpotKind` |
| `map3dSpotKind` 📝 | 関数 | 21607 | 1：`map3dShowSpot` |
| `gmapsSpotUrl` 📝 | 関数 | 21613 | 1：`map3dShowSpot` |
| `gmapsNavUrl` 📝 | 関数 | 21614 | 2：`gbasePick`、`map3dShowSpot` |
| `map3dShowSpot` 📝 | 関数 | 21615 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21626 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21640 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21654 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21670 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21691 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21692 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21702 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21705 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21709 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21729 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21759 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21765 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21766 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21775 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21783〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21791 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |

## 太陽と月の位置（#317・v4.233.0）

行 21961〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `skyCore` 📝 | 関数 | 21968 | 10：`panoDrawSky`、`panoDrawTimes`、`panoEvText`、`panoFace`、`panoHm`、`panoLight` ほか4 |
| `PANO_N` | 定数 | 22031 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 22032 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 22033 | 45：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか39 |
| `isPanoOpen` | 関数 | 22035 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 22036 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 22037 | 3：`panoCompute`、`panoDrawNow`、`panoGo` |
| `openPano` 📝 | 関数 | 22039 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 22050 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 22051 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 22052 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 22063 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 22072 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 22088 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 22128 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 22132 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 22133 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 22141 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 22156 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 22159 | 20：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoClock`、`panoCompute` ほか14 |
| `panoDrawNow` 📝 | 関数 | 22160 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 22222 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 22223 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 22224 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 22225 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 22228 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 22257 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 22263 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 22272 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 22311 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 22316 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 22324 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 22337 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 22355 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 22366 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 22367 | 1：（HTML） |
| `panoName` | 関数 | 22368 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 22370 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 22374 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 22376 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 22384 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_SUN_KEY` | 定数 | 22410 | 2：`panoSunToggle`、（トップレベル） |
| `PANO_LIGHTS` 📝 | 定数 | 22411 | 1：`panoLight` |
| `panoTime` | 関数 | 22416 | 7：`panoDrawSky`、`panoFace`、`panoLight`、`panoSetDate`、`panoSetMin`、`panoSunPaint` ほか1 |
| `panoHm` | 関数 | 22417 | 2：`panoEvText`、`panoSunPaint` |
| `panoLight` 📝 | 関数 | 22419 | 1：`panoDrawNow` |
| `panoTracks` 📝 | 関数 | 22428 | 3：`panoDrawSky`、`panoDrawTimes`、`panoSunPaint` |
| `panoDrawSky` 📝 | 関数 | 22435 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoMoon` 📝 | 関数 | 22461 | 1：`panoDrawSky` |
| `panoEvText` | 関数 | 22467 | 1：`panoDrawTimes` |
| `panoDrawTimes` 📝 | 関数 | 22469 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSunPaint` 📝 | 関数 | 22484 | 4：`panoClock`、`panoPaint`、`panoSetDate`、`panoSetTime` |
| `panoSunToggle` 📝 | 関数 | 22499 | 1：（HTML） |
| `panoSetTime` 📝 | 関数 | 22503 | 3：`panoSetDate`、`panoSetMin`、（HTML） |
| `panoSetMin` | 関数 | 22504 | 1：（HTML） |
| `panoSetDate` | 関数 | 22505 | 1：（HTML） |
| `panoFace` 📝 | 関数 | 22507 | 1：（HTML） |
| `panoClock` 📝 | 関数 | 22513 | 2：`closePano`、`openPano` |
| `PANO_CAM_FOV` | 定数 | 22527 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 22528 | 20：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか14 |
| `panoCamPose` 📝 | 関数 | 22529 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 22534 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 22535 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 22552 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 22553 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 22558 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 22577 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 22591 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 22595 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 22609 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 22614 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 22618 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 22633 | 17：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoFace` ほか11 |
| `panoZoom` | 関数 | 22653 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 22661 | 1：（HTML） |
| `panoTurnBack` | 関数 | 22662 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 22665 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 22666 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 22673 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 22677 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 22678 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 22679 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22687 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22693 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22699 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22717 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22723 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22724 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22753〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22769 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22770 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22780 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22785 | 1：（HTML） |
| `closeWxMap` | 関数 | 22789 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22792 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22798 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22806 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22822 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22832 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22841 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22856 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22866 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22895〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22898 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22901 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22922 | 26：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか20 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22932 | 1：（トップレベル） |

