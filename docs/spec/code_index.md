# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：18,763行／本体の `<script>` は 3113〜18760 行
- トップレベルの宣言 1187（関数 847・定数と状態 340）／ブロック 41
- `code_map.md` に説明があるもの：691／1187（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3114：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3194：STATE（16）
- 行 3396：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3638：DATA FETCH（31）
- 行 4150：GPS（2）
- 行 4187：RENDER MASTER（43）
- 行 4659：HUD（28）
- 行 5027：ABC JUDGMENT（6）
- 行 5106：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6587：SKY COLOR HELPER（1）
- 行 6611：WEATHER EMOJI（12）
- 行 6786：PARTICLES (雨・雪エフェクト)（5）
- 行 6877：時刻選択（18）
- 行 7240：MAP — レイヤー定義（55）
- 行 7695：MAP — 本体（140）
- 行 9146：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9416：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9537：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10130：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10248：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10401：風の流れ（Particle Engine）（13）
- 行 10582：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11105：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11310：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14175：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（74）
- 行 15077：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16092：検索の履歴（選んだ地点）（8）
- 行 16220：手元の山の検索（#171・第1段階）（33）
- 行 16630：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16768：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16982：FAVORITES（18）
- 行 17293：RANKING（全国山域ランキング）（21）
- 行 17630：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17838：LOCALSTORAGE – 最終地点（2）
- 行 17849：LOADING OVERLAY（2）
- 行 17903：3Dで見る（段1・ADR-0021）（62）
- 行 18537：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 18679：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3114〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3125 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3126 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3127 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3128 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3129 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3133 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3153 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3167 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3172 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3194〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3197 | 80：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか74 |
| `PAST_HOURS` 📝 | 定数 | 3215 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3230 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3234 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3250 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3265 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3295 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3297 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3298 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3301 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3311 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3312 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3327 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3368 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3374 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3387 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3396〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3420 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3421 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3422 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3423 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3424 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3428 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3429 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3433 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3436 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3452 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3460 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3466 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3476 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3497 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3500 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3522 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3532 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3557 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3592 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3600 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3613 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3638〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3653 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3659 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3661 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3668 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3680 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3701 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3705 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3713 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3719 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3753 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3758 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3760 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3880 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3885 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3922 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3929 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3938 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3961 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3983 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3987 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4001 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4020 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4037 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4046 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4077 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4091 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4092 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4093 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4094 | 1：`processData` |
| `summitGustRange` | 関数 | 4099 | 1：`processData` |
| `processData` 📝 | 関数 | 4104 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4150〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4153 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4178 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4187〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4194 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4224 | 1：`render` |
| `FAV_STEP` | 定数 | 4231 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4233 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4234 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4247 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4248 | 1：`favCircular` |
| `favCount` | 関数 | 4249 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4250 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4252 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4258 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4268 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4277 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4283 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4290 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4292 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4307 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4311 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4312 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4318 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4330 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4335 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4346 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4351 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4358 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4368 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4380 | 0 |
| `saveHome` | 関数 | 4381 | 0 |
| `goHome` | 関数 | 4382 | 0 |
| `currentFavChip` | 関数 | 4386 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4392 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4397 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4443 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4478 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4513 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4526 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4544 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4556 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4568 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4573 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4574 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4576 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4588 | 1：（トップレベル） |

## HUD

行 4659〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4662 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4668 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4674 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4677 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4682 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4687 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4698 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4718 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4723 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4739 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4747 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4765 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4766 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4767 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4777 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4782 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4798 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4799 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4800 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4808 | 1：`peakAt` |
| `peakAt` | 関数 | 4809 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4823 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4851 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4895 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4911 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4990 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5005 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5006 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5027〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5032 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5033 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5035 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5041 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5048 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5092 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5106〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5112 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5113 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5114 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5115 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5116 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5118 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5127 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5128 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5132 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5137 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5146 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5147 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5153 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5154 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5162 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5163 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5164 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5165 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5166 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5168 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5169 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5170 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5173 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5174 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5175 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5183 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5186 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5189 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5191 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5366 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5367 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5368 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5380 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5381 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5382 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5383 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5384 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5387 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5405 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5417 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5429 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5438 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5457 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5472 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5581 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5592 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5717 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5776 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5794 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5798 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5799 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5801 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5804 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5808 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5811 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5824 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5838 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5853 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5896 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5910 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5924 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5927 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5928 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5929 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5930 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5932 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5941 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5982 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5991 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5998 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6163 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6208 | 1：`feelColor` |
| `feelColor` | 関数 | 6218 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6237 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6278 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6286 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6293 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6304 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6321 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6343 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6349 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6358 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6386 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6469 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6517 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6534 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6542 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6565 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6571 | 1：（HTML） |

## SKY COLOR HELPER

行 6587〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6590 | 0 |

## WEATHER EMOJI

行 6611〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6620 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6627 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6646 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6647 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6648 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6657 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6679 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6692 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6705 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6719 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6767 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6781 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6786〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6789 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6792 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6845 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6862 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6870 | 1：`updateParticles` |

## 時刻選択

行 6877〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6892 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6893 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6900 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6908 | 0 |
| `positionScrubLine` 📝 | 関数 | 6914 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6935 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6951 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6973 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6993 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6998 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7004 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7036 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7044 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7054 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7067 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7165 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7197 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7206 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7240〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7245 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7246 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7249 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7262 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7266 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7269 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7364 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7365 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7367 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7371 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7378 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7379 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7386 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7388 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7389 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7391 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7392 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7393 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7394 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7395 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7396 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7397 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7398 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7400 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7401 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7402 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7403 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7404 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7407 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7410 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7411 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7412 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7418 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7426 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7429 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7430 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7435 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7436 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7446 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7460 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7465 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7482 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7483 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7488 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7490 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7550 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7551 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7555 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7556 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7559 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7567 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7582 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7594 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7601 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7681 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7695〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7700 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7705 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7708 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7725 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7729 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7733 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7743 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7758 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7779 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7780 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7781 | 0 |
| `DEM_SRC` 📝 | 定数 | 7784 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7790 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7791 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7794 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7802 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7811 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7835 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7840 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7845 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7847 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7859 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7901 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7904 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7928 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7932 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7955 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7992 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7996 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8016 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8027 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8031 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8047 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8052 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8065 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8085 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8107 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8121 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8125 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8126 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8127 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8130 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8131 | 1：`csCompute` |
| `csPushTime` | 関数 | 8132 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8133 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8136 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8145 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8154 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8156 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8168 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8189 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8203 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8217 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8226 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8232 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8246 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8277 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8278 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8280 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8281 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8282 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8283 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8285 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8286 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8287 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8294 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8300 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8306 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8316 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8330 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8343 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8344 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8345 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8346 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8355 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8369 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8391 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8401 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8405 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8410 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8428 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8429 | 1：`wdPlan` |
| `wd` | 状態 | 8431 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8433 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8443 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8459 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8464 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8466 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8471 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8477 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8499 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8509 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8517 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8527 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8552 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8554 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8558 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8560 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8569 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8591 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8614 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8639 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8650 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8703 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8705 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8720 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8728 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8732 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8735 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8752 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8754 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8759 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8770 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8799 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8801 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8846 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8861 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8894 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8898 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8903 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8928 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8929 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8932 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8933 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8935 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8946 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8971 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8972 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8973 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8974 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8977 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8988 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8995 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9006 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9021 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9026 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9049 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9052 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9066 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9129 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9146〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9163 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9164 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9169 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9173 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9178 | 0 |
| `radarNowWet` | 関数 | 9217 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9225 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9238 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9247 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9279 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9289 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9296 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9325 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9326 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9327 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9328 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9371 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9372 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9383 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9384 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9385 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9386 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9400 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9416〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9431 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9432 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9433 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9434 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9437 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9441 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9442 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9443 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9445 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9451 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9492 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9537〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9552 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9560 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9564 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9566 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9567 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9569 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9570 | 1：`windBand` |
| `windBand` | 関数 | 9571 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9573 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9575 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9576 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9577 | 1：（トップレベル） |
| `windDirName` | 関数 | 9579 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9585 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9595 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9600 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9675 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9694 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9695 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9702 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9709 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9744 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9749 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9757 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9776 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9796 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9813 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9865 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9879 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9880 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9881 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9883 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9884 | 1：`ensureWindField` |
| `windError` | 関数 | 9885 | 1：`ensureWindField` |
| `windClear` | 関数 | 9886 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9890 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9960 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9979 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9994 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10022 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10126 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10130〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10145 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10158 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10162 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10166 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10175 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10189 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10204 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10206 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10222 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10238 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10248〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10262 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10276 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10285 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10292 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10293 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10294 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10296 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10311 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10326 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10341 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10356 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10358 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10374 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10389 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10401〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10414 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10433 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10435 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10446 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10459 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10461 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10476 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10488 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10501 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10507 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10509 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10521 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10525 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10582〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10604 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10623 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10641 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10645 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10656 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10681 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10694 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10700 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10721 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10736 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10739 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10740 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10741 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10746 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10747 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10748 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10749 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10755 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10760 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10764 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10769 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10774 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10780 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10787 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10794 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10803 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10809 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10833 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10843 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10848 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10864 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10917 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10924 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10925 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10929 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10971 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10979 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10981 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11023 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11032 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11105〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11123 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11133 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11146 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11152 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11153 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11155 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11163 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11170 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11178 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11193 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11204 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11279 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11304 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11310〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11334 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11340 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11349 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11365 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11366 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11369 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11392 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11420 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11426 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11471 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11497 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11504 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11603 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11618 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11619 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11818 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11835 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11847 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11855 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11862 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11867 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11868 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11869 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11870 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11871 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11886 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11899 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11928 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11961 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11989 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12007 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12020 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12050 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12060 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12083 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12084 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12116 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12163 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12167 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12185 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12192 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12193 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12218 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12268 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12278 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12279 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12297 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12299 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12312 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12334 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12338 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12347 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12354 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12359 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12360 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12361 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12366 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12381 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12396 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12410 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12414 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12427 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12447 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12457 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12466 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12480 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12507 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12603 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12621 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12661 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12673 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12685 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12687 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12692 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12702 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12730 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12759 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12790 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12799 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12809 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12814 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12822 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12823 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12829 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12836 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12843 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12845 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12870 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12885 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12886 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12887 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12888 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12892 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12901 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12913 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12929 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13005 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13006 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13007 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13008 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13009 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13010 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13012 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 13017 | 1：`drawPoi` |
| `osmAttribution` 📝 | 関数 | 13033 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13042 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13048 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13057 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13065 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13124 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13125 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13126 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13127 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13132 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13149 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13160 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13165 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13174 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13215 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13256 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13264 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13282 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13287 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13293 | 1：（HTML） |
| `stepMapTime` | 関数 | 13294 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13295 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13307 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13308 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13309 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13316 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13320 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13325 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13328 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13331 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13337 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13338 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13343 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13406 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13407 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13410 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13423 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13457 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13467 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13479 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13486 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13492 | 1：`blendChips` |
| `blendChips` | 関数 | 13501 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13508 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13509 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13516 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13537 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13542 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13570 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13578 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13586 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13673 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13693 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13711 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13717 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13724 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13743 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13751 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13758 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13772 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13780 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13801 | 1：（HTML） |
| `sectionLayers` | 関数 | 13805 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13806 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13808 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13817 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13826 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13834 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13856 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13868 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13869 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13870 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13871 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13872 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13875 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13878 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13883 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13897 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13920 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13931 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13954 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13960 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13970 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13977 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13992 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13995 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14007 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14039 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14050 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14057 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14064 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14073 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14105 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14175〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14178 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14179 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14182 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14196 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14204 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14210 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14237 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14246 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14250 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 14277 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14281 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14302 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14308 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14347 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14351 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14358 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14384 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14394 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14398 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14423 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14424 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14425 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14429 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14433 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14443 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14450 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14472 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14479 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14486 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14509 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14512 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14513 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14542 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14558 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14568 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14573 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14579 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14584 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14592 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14594 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14595 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14597 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14604 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14643 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14687 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14692 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14699 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14717 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14724 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14739 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14742 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14766 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14771 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14830 | 1：（HTML） |
| `AREA_LS` | 定数 | 14845 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14846 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14847 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14848 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14850 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14857 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14862 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14872 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14887 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14897 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14902 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14907 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 14912 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14913 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14914 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14992 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15005 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15047 | 5：`drawAreas`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15062 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15069 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15077〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15103 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15104 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15110 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15115 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15121 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15128 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15150 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15168 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15170 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15176 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15182 | 3：`cycleLocate`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15200 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15219 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15232 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15250 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15272 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15305 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15337 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15356 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15362 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15379 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15387 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15396 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15407 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15419 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15429 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15465 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15466 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15467 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15470 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15476 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15477 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15483 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15525 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15526 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15527 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15533 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15538 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15612 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15613 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15618 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15630 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15634 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15642 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15659 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15660 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15674 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15692 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15744 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15765 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15769 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15773 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15792 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15795 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15808 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15809 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15835 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15852 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15855 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15861 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15922 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15923 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15940 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16063 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16064 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16065 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16072 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16092〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16100 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16101 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16103 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16110 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16114 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16118 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16128 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16137 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16220〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16228 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16238 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16246 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16247 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16257 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16272 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16287 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16294 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16298 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16304 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16315 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16334 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16362 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16369 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16379 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16384 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16391 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16394 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16402 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16408 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16417 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16432 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16437 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16448 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16454 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16464 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16481 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16517 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16527 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16543 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16544 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16620 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16621 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16630〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16635 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16640 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16645 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16649 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16660 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16661 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16673 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16694 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16697 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16711 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16732 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16768〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16778 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16781 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16784 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16785 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16786 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16787 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16788 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16791 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16817 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16818 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16819 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16820 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16825 | 1：`utmResult` |
| `utmResult` | 関数 | 16830 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16837 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16861 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16873 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16907 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16920 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16928 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16970 | 1：（HTML） |

## FAVORITES

行 16982〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16985 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16989 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17002 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17003 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17004 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17005 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17006 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17008 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17013 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17022 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17025 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17026 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17087 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17119 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17123 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17129 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17133 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17282 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17293〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17299 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17300 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17301 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17304 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17305 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17308 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17317 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17322 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17347 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17390 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17399 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17422 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17460 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17461 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17466 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17476 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17560 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17569 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17604 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17614 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17626 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17630〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17646 | 1：（HTML） |
| `setWindMode` | 関数 | 17655 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17662 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17670 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17678 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17686 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17695 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17728 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17740 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17753 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17761 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17772 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17831 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17838〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17841 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17844 | 1：（トップレベル） |

## LOADING OVERLAY

行 17849〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17852 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17858 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 3Dで見る（段1・ADR-0021）

行 17903〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 17914 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 17915 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 17916 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 17917 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 17918 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 17920 | 6：`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase`、（トップレベル） |
| `map3dState` 📝 | 状態 | 17926 | 25：`closeMap3d`、`map3dAddPoiIcons`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe`、`map3dLoadLib` ほか19 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 17930 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 17932 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 17936 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 17937 | 7：`closeMap3d`、`map3dOsmTile`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d`、`setMap3dBase` ほか1 |
| `gsiToTerrarium` 📝 | 関数 | 17940 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 17952 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 17965 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmTile` |
| `map3dDecode` | 関数 | 17976 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 17982 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmTile` |
| `map3dUrl` | 関数 | 17983 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 17985 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 17993 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 18013 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18035 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18037 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18054 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18067 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18086 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 18101 | 2：`map3dOsmTile`、（トップレベル） |
| `map3dOsmTile` 📝 | 関数 | 18103 | 1：`map3dLoadLib` |
| `MAP3D_POI` 📝 | 定数 | 18126 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 18134 | 1：`map3dOsmLayers` |
| `map3dPoiIcon` 📝 | 関数 | 18135 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 18149 | 1：`openMap3d` |
| `map3dOsmLayers` 📝 | 関数 | 18153 | 1：`map3dStyle` |
| `map3dShowDemFail` | 関数 | 18201 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 18206 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 18209 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 18229 | 4：`openMap3d`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dStyle` | 関数 | 18241 | 2：`openMap3d`、`setMap3dBase` |
| `isMap3dOpen` 📝 | 関数 | 18261 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 18262 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 18314 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 18325 | 1：（HTML） |
| `resetMap3dView` 📝 | 関数 | 18341 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 18353 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 18354 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 18360 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 18368 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 18389 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 18404 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 18405 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 18406 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 18416 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 18419 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 18423 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 18433 | 1：（HTML） |
| `map3dSetFollow` 📝 | 関数 | 18438 | 3：`map3dOnStopTracking`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 18451 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 18467 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `map3dSyncCamera` 📝 | 関数 | 18485 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 18515 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 18520 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 18521 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 18529 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 18537〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 18553 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 18554 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 18564 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 18569 | 1：（HTML） |
| `closeWxMap` | 関数 | 18573 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 18576 | 1：（HTML） |
| `setWxMapArea` | 関数 | 18582 | 1：（HTML） |
| `loadWxMapList` | 関数 | 18590 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 18606 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 18616 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 18625 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 18640 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 18650 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 18679〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 18682 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 18685 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 18706 | 19：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`layerEditRows`、`loadOutlook` ほか13 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 18716 | 1：（トップレベル） |

