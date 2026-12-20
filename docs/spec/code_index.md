# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,079行／本体の `<script>` は 3052〜18076 行
- トップレベルの宣言 1143（関数 816・定数と状態 327）／ブロック 41
- `code_map.md` に説明があるもの：656／1143（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3053：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3128：STATE（16）
- 行 3330：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3572：DATA FETCH（31）
- 行 4084：GPS（2）
- 行 4121：RENDER MASTER（43）
- 行 4593：HUD（28）
- 行 4961：ABC JUDGMENT（6）
- 行 5040：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6521：SKY COLOR HELPER（1）
- 行 6545：WEATHER EMOJI（12）
- 行 6720：PARTICLES (雨・雪エフェクト)（5）
- 行 6811：時刻選択（18）
- 行 7174：MAP — レイヤー定義（55）
- 行 7625：MAP — 本体（140）
- 行 9076：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9346：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9467：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10060：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10178：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10331：風の流れ（Particle Engine）（13）
- 行 10512：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11035：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11240：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 13993：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（69）
- 行 14778：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15790：検索の履歴（選んだ地点）（8）
- 行 15918：手元の山の検索（#171・第1段階）（33）
- 行 16328：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16466：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16680：FAVORITES（18）
- 行 16991：RANKING（全国山域ランキング）（21）
- 行 17328：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17536：LOCALSTORAGE – 最終地点（2）
- 行 17547：LOADING OVERLAY（2）
- 行 17601：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 17743：3Dで見る（段1・ADR-0021）（32）
- 行 17995：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3053〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3064 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3065 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3066 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3067 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3068 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3072 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3092 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3101 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3106 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3128〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3131 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3149 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3164 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3168 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3184 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3199 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3229 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3231 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3232 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3235 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3245 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3246 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3261 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3302 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3308 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3321 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3330〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3354 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3355 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3356 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3357 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3358 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3362 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3363 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3367 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3370 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3386 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3394 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3400 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3410 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3431 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3434 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3456 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3466 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3491 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3526 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3534 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3547 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3572〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3587 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3593 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3595 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3602 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3614 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3635 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3639 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3647 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3653 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3687 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3692 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3694 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3814 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3819 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3856 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3863 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3872 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3895 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3917 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3921 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3935 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3954 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 3971 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 3980 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4011 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4025 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4026 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4027 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4028 | 1：`processData` |
| `summitGustRange` | 関数 | 4033 | 1：`processData` |
| `processData` 📝 | 関数 | 4038 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4084〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4087 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4112 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4121〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4128 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4158 | 1：`render` |
| `FAV_STEP` | 定数 | 4165 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4167 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4168 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4181 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4182 | 1：`favCircular` |
| `favCount` | 関数 | 4183 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4184 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4186 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4192 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4202 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4211 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4217 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4224 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4226 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4241 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4245 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4246 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4252 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4264 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4269 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4280 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4285 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4292 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4302 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4314 | 0 |
| `saveHome` | 関数 | 4315 | 0 |
| `goHome` | 関数 | 4316 | 0 |
| `currentFavChip` | 関数 | 4320 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4326 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4331 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4377 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4412 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4447 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4460 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4478 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4490 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4502 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4507 | 2：`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4508 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4510 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4522 | 1：（トップレベル） |

## HUD

行 4593〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4596 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4602 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4608 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4611 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4616 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4621 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4632 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4652 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4657 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4673 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4681 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4699 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4700 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4701 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4711 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4716 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4732 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4733 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4734 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4742 | 1：`peakAt` |
| `peakAt` | 関数 | 4743 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4757 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4785 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4829 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4845 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4924 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4939 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4940 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 4961〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 4966 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 4967 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 4969 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 4975 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 4982 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5026 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5040〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5046 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5047 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5048 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5049 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5050 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5052 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5061 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5062 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5066 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5071 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5080 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5081 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5087 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5088 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5096 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5097 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5098 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5099 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5100 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5102 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5103 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5104 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5107 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5108 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5109 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5117 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5120 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5123 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5125 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5300 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5301 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5302 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5314 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5315 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5316 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5317 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5318 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5321 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5339 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5351 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5363 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5372 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5391 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5406 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5515 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5526 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5651 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5710 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5728 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5732 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5733 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5735 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5738 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5742 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5745 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5758 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5772 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5787 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5830 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5844 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5858 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5861 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5862 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5863 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5864 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5866 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5875 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5916 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5925 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5932 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6097 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6142 | 1：`feelColor` |
| `feelColor` | 関数 | 6152 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6171 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6212 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6220 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6227 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6238 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6255 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6277 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6283 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6292 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6320 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6403 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6451 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6468 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6476 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6499 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6505 | 1：（HTML） |

## SKY COLOR HELPER

行 6521〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6524 | 0 |

## WEATHER EMOJI

行 6545〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6554 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6561 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6580 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6581 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6582 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6591 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6613 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6626 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6639 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6653 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6701 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6715 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6720〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6723 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6726 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6779 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6796 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6804 | 1：`updateParticles` |

## 時刻選択

行 6811〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6826 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6827 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6834 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6842 | 0 |
| `positionScrubLine` 📝 | 関数 | 6848 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6869 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6885 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6907 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6927 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6932 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6938 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 6970 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 6978 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 6988 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7001 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7099 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7131 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7140 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7174〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7179 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7180 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7183 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7196 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7200 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7203 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7294 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7295 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7297 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7301 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7308 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7309 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7316 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7318 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7319 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7321 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7322 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7323 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7324 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7325 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7326 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7327 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7328 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7330 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7331 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7332 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7333 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7334 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7337 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7340 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7341 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7342 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7348 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7356 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7359 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7360 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7365 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7366 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7376 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7390 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7395 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7412 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7413 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7418 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7420 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7480 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7481 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7485 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7486 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7489 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7497 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7512 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7524 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7531 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7611 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7625〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7630 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7635 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7638 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7655 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7659 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7663 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7673 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7688 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7709 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7710 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7711 | 0 |
| `DEM_SRC` 📝 | 定数 | 7714 | 6：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dUrl`、`sxRenderTile` |
| `CI_BLOB_MAX` | 定数 | 7720 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7721 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7724 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7732 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7741 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7765 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7770 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7775 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7777 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7789 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7831 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7834 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7858 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7862 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7885 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7922 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7926 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7946 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7957 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 7961 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 7977 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 7982 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 7995 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8015 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8037 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8051 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8055 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8056 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8057 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8060 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8061 | 1：`csCompute` |
| `csPushTime` | 関数 | 8062 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8063 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8066 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8075 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8084 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8086 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8098 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8119 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8133 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8147 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8156 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8162 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8176 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8207 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8208 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8210 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8211 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8212 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8213 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8215 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8216 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8217 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8224 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8230 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8236 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8246 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8260 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8273 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8274 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8275 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8276 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8285 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8299 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8321 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8331 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8335 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8340 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8358 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8359 | 1：`wdPlan` |
| `wd` | 状態 | 8361 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8363 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8373 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8389 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8394 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8396 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8401 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8407 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8429 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8439 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8447 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8457 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8482 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8484 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8488 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8490 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8499 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8521 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8544 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8569 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8580 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8633 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8635 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8650 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8658 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8662 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8665 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8682 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8684 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8689 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8700 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8729 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8731 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8776 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8791 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8824 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8828 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8833 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8858 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8859 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8862 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8863 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8865 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8876 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8901 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8902 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8903 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8904 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8907 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8918 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8925 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8936 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8951 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8956 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 8979 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 8982 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 8996 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9059 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9076〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9093 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9094 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9099 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9103 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9108 | 0 |
| `radarNowWet` | 関数 | 9147 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9155 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9168 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9177 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9209 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9219 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9226 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9255 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9256 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9257 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9258 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9301 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9302 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9313 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9314 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9315 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9316 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9330 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9346〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9361 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9362 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9363 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9364 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9367 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9371 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9372 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9373 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9375 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9381 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9422 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9467〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9482 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9490 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9494 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9496 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9497 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9499 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9500 | 1：`windBand` |
| `windBand` | 関数 | 9501 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9503 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9505 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9506 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9507 | 1：（トップレベル） |
| `windDirName` | 関数 | 9509 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9515 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9525 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9530 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9605 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9624 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9625 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9632 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9639 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9674 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9679 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9687 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9706 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9726 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9743 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9795 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9809 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9810 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9811 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9813 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9814 | 1：`ensureWindField` |
| `windError` | 関数 | 9815 | 1：`ensureWindField` |
| `windClear` | 関数 | 9816 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9820 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9890 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9909 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9924 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9952 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10056 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10060〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10075 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10088 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10092 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10096 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10105 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10119 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10134 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10136 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10152 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10168 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10178〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10192 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10206 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10215 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10222 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10223 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10224 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10226 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10241 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10256 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10271 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10286 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10288 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10304 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10319 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10344 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10363 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10365 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10376 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10389 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10391 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10406 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10418 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10431 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10437 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10439 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10451 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10455 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10512〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10534 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10553 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10571 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10575 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10586 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10611 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10624 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10630 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10651 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10666 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10669 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10670 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10671 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10676 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10677 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10678 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10679 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10685 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10690 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10694 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10699 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10704 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10710 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10717 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10724 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10733 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10739 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10763 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10773 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10778 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10794 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10847 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10854 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10855 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10859 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10901 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10909 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10911 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10953 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 10962 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11035〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11053 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11063 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11076 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11082 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11083 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11085 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11093 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11100 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11108 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11123 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11134 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11209 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11234 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11240〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11264 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11270 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11279 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11295 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11296 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11299 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11322 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11350 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11356 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11401 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11427 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11434 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11533 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11548 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11549 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11748 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11765 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11777 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11785 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11792 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11797 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11798 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11799 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11800 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11801 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11816 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11829 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11858 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11891 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11919 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11937 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11950 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 11980 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 11990 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12013 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12014 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12046 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12093 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12097 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12115 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12122 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12123 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12148 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12198 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12208 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12209 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12227 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12229 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12242 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12264 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12268 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12277 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12284 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12289 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12290 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12291 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12296 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12311 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12326 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12340 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12344 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12357 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12377 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12387 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12396 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12410 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12437 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12533 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12551 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12591 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12603 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12615 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12617 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12622 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12632 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12660 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12689 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12720 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12729 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12739 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12744 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12752 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12753 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12759 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12766 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12773 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12775 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12800 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12815 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12816 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12817 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12818 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12822 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12831 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12843 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12859 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12935 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12936 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12937 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12938 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12939 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12940 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12942 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12947 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 12962 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 12968 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 12974 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 12983 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 12991 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13042 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 13082 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13090 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13108 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13113 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13119 | 1：（HTML） |
| `stepMapTime` | 関数 | 13120 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13121 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13133 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13134 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13135 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13142 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13146 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13151 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13154 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13157 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13163 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13164 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13169 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13232 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13233 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13236 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13249 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13283 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13293 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13305 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13312 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13318 | 1：`blendChips` |
| `blendChips` | 関数 | 13327 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13334 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13335 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13342 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13363 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13368 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13396 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13404 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13412 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13497 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13516 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13534 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13535 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13542 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13561 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13569 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13576 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13590 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13598 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13619 | 1：（HTML） |
| `sectionLayers` | 関数 | 13623 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13624 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13626 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13635 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13644 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13652 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13674 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13686 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13687 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13688 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13689 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13690 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13693 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13696 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13701 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13715 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13738 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13749 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13772 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13778 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13788 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13795 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13810 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13813 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13825 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13857 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13868 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13875 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13882 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13891 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13923 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 13993〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 13996 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 13997 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14000 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14014 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14022 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14028 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14055 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14064 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14068 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14095 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14099 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14120 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14126 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14165 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14169 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14176 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14202 | 5：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14212 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14216 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14241 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14242 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14243 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14247 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14251 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14261 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14268 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14290 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14297 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14304 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14327 | 2：`bootFinish`、`fetchWeather` |
| `bootAskSwEntry` 📝 | 関数 | 14330 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14347 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14363 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14373 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14378 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14384 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14389 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14397 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14399 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14400 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14402 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14409 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14448 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14486 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14491 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14498 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14516 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14523 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14531 | 1：（HTML） |
| `AREA_LS` | 定数 | 14546 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14547 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14548 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14549 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14551 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14558 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14563 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14573 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14588 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14598 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14603 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14608 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14613 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14614 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14615 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14693 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14706 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14748 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14763 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14770 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14778〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14804 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14805 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14811 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14816 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14822 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14829 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14851 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 14869 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 14871 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 14877 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 14883 | 2：`cycleLocate`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 14901 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 14920 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 14933 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 14950 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 14971 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15004 | 1：`toggleOrientation` |
| `screenAngle` | 関数 | 15036 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15055 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15061 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15078 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15086 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15094 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15105 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15117 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15127 | 3：`releaseFollow`、`stopTracking`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15163 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15164 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15165 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15168 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15174 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15175 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15181 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15223 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15224 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15225 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15231 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15236 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15310 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15311 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15316 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15328 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15332 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15340 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15357 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15358 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15372 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15390 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15442 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15463 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15467 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15471 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15490 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15493 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15506 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15507 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15533 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15550 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15553 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15559 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15620 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15621 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15638 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15761 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15762 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15763 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15770 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15790〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15798 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15799 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15801 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15808 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15812 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15816 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15826 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15835 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 15918〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 15926 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 15936 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 15944 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 15945 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 15955 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 15970 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 15985 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 15992 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 15996 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16002 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16013 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16032 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16060 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16067 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16077 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16082 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16089 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16092 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16100 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16106 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16115 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16130 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16135 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16146 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16152 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16162 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16179 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16215 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16225 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16241 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16242 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16318 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16319 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16328〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16333 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16338 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16343 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16347 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16358 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16359 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16371 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16392 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16395 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16409 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16430 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16466〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16476 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16479 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16482 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16483 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16484 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16485 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16486 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16489 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16515 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16516 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16517 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16518 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16523 | 1：`utmResult` |
| `utmResult` | 関数 | 16528 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16535 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16559 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16571 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16605 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16618 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16626 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16668 | 1：（HTML） |

## FAVORITES

行 16680〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16683 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16687 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16700 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16701 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16702 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16703 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16704 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16706 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16711 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16720 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16723 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16724 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16785 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16817 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16821 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16827 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16831 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 16980 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 16991〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 16997 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 16998 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 16999 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17002 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17003 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17006 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 17015 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17020 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17045 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17088 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17097 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17120 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17158 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17159 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17164 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17174 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17258 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17267 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17302 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17312 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17324 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17328〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17344 | 1：（HTML） |
| `setWindMode` | 関数 | 17353 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17360 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17368 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17376 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17384 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17393 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17426 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17438 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17451 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17459 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17470 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17529 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17536〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17539 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17542 | 1：（トップレベル） |

## LOADING OVERLAY

行 17547〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17550 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17556 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 天気図（気象庁の速報天気図・予想天気図）

行 17601〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 17617 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 17618 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 17628 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 17633 | 1：（HTML） |
| `closeWxMap` | 関数 | 17637 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 17640 | 1：（HTML） |
| `setWxMapArea` | 関数 | 17646 | 1：（HTML） |
| `loadWxMapList` | 関数 | 17654 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 17670 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 17680 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 17689 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 17704 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 17714 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## 3Dで見る（段1・ADR-0021）

行 17743〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17754 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17755 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17756 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17757 | 2：`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17758 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17760 | 5：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` |
| `map3dState` 📝 | 状態 | 17765 | 10：`closeMap3d`、`map3dDemTile`、`map3dLoadLib`、`map3dPaintControls`、`map3dSavePrefs`、`map3dStyle` ほか4 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17767 | 1：`map3dDemTile` |
| `map3dLoadPrefs` | 関数 | 17769 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17773 | 1：`setMap3dExag` |
| `map3dMsg` | 関数 | 17774 | 3：`closeMap3d`、`map3dShowDemFail`、`openMap3d` |
| `gsiToTerrarium` 📝 | 関数 | 17777 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17789 | 1：`map3dDemElev` |
| `map3dFetch` | 関数 | 17802 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDecode` | 関数 | 17813 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17819 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dUrl` | 関数 | 17820 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17822 | 1：`map3dDemElev` |
| `map3dDemElev` 📝 | 関数 | 17830 | 1：`map3dDemTile` |
| `map3dDemTile` 📝 | 関数 | 17847 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 17866 | 1：`map3dLoadLib` |
| `map3dShowDemFail` | 関数 | 17875 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 17880 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 17883 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 17902 | 3：`openMap3d`、`setMap3dBase`、`setMap3dExag` |
| `map3dStyle` | 関数 | 17908 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 17925 | 1：`openMap3d` |
| `openMap3d` 📝 | 関数 | 17926 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 17968 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 17974 | 1：（HTML） |
| `resetMap3dView` | 関数 | 17984 | 1：（HTML） |
| `setMap3dExag` 📝 | 関数 | 17987 | 1：（HTML） |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 17995〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 17998 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18001 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18022 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18032 | 1：（トップレベル） |

