# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：17,661行／本体の `<script>` は 2989〜17658 行
- トップレベルの宣言 1107（関数 788・定数と状態 319）／ブロック 40
- `code_map.md` に説明があるもの：636／1107（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 2990：起動の内訳の計測（v4.185.0・#227）（7）
- 行 3028：STATE（16）
- 行 3230：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3472：DATA FETCH（31）
- 行 3984：GPS（2）
- 行 4021：RENDER MASTER（43）
- 行 4493：HUD（28）
- 行 4861：ABC JUDGMENT（6）
- 行 4940：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6421：SKY COLOR HELPER（1）
- 行 6445：WEATHER EMOJI（12）
- 行 6620：PARTICLES (雨・雪エフェクト)（5）
- 行 6711：時刻選択（18）
- 行 7074：MAP — レイヤー定義（55）
- 行 7525：MAP — 本体（140）
- 行 8976：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9246：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9367：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 9960：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10078：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10231：風の流れ（Particle Engine）（13）
- 行 10412：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 10935：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11140：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（188）
- 行 13893：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（67）
- 行 14613：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 15625：検索の履歴（選んだ地点）（8）
- 行 15753：手元の山の検索（#171・第1段階）（33）
- 行 16163：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16301：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 16515：FAVORITES（18）
- 行 16826：RANKING（全国山域ランキング）（21）
- 行 17163：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17371：LOCALSTORAGE – 最終地点（2）
- 行 17382：LOADING OVERLAY（2）
- 行 17436：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 17578：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 2990〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3001 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3002 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3003 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3004 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3005 | 8：`bootAmend`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord`、`fetchWeather` ほか2 |
| `bootMark` 📝 | 関数 | 3006 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3011 | 2：`bootRecord`、（トップレベル） |

## STATE

行 3028〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3031 | 79：`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts`、`cloudProfileAt` ほか73 |
| `PAST_HOURS` 📝 | 定数 | 3049 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3064 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3068 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3084 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3099 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3129 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3131 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3132 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3135 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3145 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3146 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3161 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3202 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3208 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3221 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3230〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3254 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3255 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3256 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3257 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3258 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3262 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3263 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3267 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3270 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3286 | 5：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3294 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3300 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3310 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3331 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3334 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3356 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3366 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3391 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3426 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3434 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3447 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3472〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3487 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3493 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3495 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3502 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3514 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3535 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3539 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3547 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3553 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3587 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3592 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3594 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3714 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3719 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 3756 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 3763 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 3772 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 3795 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 3817 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 3821 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 3835 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 3854 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 3871 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 3880 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 3911 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 3925 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 3926 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 3927 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 3928 | 1：`processData` |
| `summitGustRange` | 関数 | 3933 | 1：`processData` |
| `processData` 📝 | 関数 | 3938 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 3984〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 3987 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4012 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4021〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4028 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4058 | 1：`render` |
| `FAV_STEP` | 定数 | 4065 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4067 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4068 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4081 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4082 | 1：`favCircular` |
| `favCount` | 関数 | 4083 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4084 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4086 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4092 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4102 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4111 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4117 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4124 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4126 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4141 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4145 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4146 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4152 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4164 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4169 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4180 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4185 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4192 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4202 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4214 | 0 |
| `saveHome` | 関数 | 4215 | 0 |
| `goHome` | 関数 | 4216 | 0 |
| `currentFavChip` | 関数 | 4220 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4226 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4231 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4277 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4312 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4347 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4360 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4378 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4390 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4402 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4407 | 2：`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4408 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4410 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4422 | 1：（トップレベル） |

## HUD

行 4493〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4496 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4502 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4508 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4511 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4516 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4521 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4532 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4552 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4557 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4573 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4581 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4599 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4600 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4601 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4611 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4616 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4632 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4633 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4634 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4642 | 1：`peakAt` |
| `peakAt` | 関数 | 4643 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4657 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4685 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4729 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4745 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 4824 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 4839 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 4840 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 4861〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 4866 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 4867 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 4869 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 4875 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 4882 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 4926 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 4940〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 4946 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 4947 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 4948 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 4949 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 4950 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 4952 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 4961 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 4962 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 4966 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 4971 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 4980 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 4981 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 4987 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 4988 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 4996 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 4997 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 4998 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 4999 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5000 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5002 | 1：`isWideGraph` |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5003 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5004 | 4：`buildCharts`、`hoursPerScreen`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5007 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5008 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5009 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5017 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5020 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5023 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5025 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5200 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5201 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5202 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5214 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5215 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5216 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5217 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5218 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5221 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5239 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5251 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5263 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5272 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5291 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5306 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5415 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5426 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5551 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5610 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5628 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5632 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5633 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5635 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5638 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5642 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5645 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5658 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5672 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5687 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5730 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5744 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 5758 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 5761 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 5762 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 5763 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 5764 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 5766 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 5775 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 5816 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 5825 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 5832 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 5997 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6042 | 1：`feelColor` |
| `feelColor` | 関数 | 6052 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6071 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6112 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6120 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6127 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6138 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6155 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6177 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6183 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6192 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6220 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6303 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6351 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6368 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6376 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6399 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6405 | 1：（HTML） |

## SKY COLOR HELPER

行 6421〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6424 | 0 |

## WEATHER EMOJI

行 6445〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6454 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6461 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6480 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6481 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6482 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6491 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6513 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6526 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6539 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6553 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6601 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6615 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6620〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6623 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6626 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6679 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6696 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6704 | 1：`updateParticles` |

## 時刻選択

行 6711〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6726 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6727 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6734 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6742 | 0 |
| `positionScrubLine` 📝 | 関数 | 6748 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 6769 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 6785 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 6807 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 6827 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 6832 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 6838 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 6870 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 6878 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 6888 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 6901 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 6999 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7031 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7040 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7074〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7079 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7080 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7083 | 2：`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7096 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7100 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7103 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7194 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7195 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7197 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7201 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7208 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7209 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7216 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7218 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7219 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7221 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7222 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7223 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7224 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7225 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7226 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7227 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7228 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7230 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7231 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7232 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7233 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7234 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7237 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7240 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7241 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7242 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7248 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7256 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7259 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7260 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7265 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7266 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7276 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7290 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7295 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7312 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7313 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7318 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7320 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7380 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7381 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7385 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7386 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7389 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7397 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7412 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7424 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7431 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7511 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7525〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7530 | 37：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか31 |
| `overlayTileLayers` | 状態 | 7535 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7538 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7555 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7559 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7563 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7573 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7588 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7609 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7610 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7611 | 0 |
| `DEM_SRC` 📝 | 定数 | 7614 | 4：`areaTile`、`csRenderTile`、`demFetchBlob`、`sxRenderTile` |
| `CI_BLOB_MAX` | 定数 | 7620 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7621 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7624 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7632 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `ciGaussBlur` 📝 | 関数 | 7641 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7665 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7670 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7675 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7677 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7689 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7731 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7734 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 7758 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 7762 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 7785 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 7822 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 7826 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 7846 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 7857 | 5：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob` |
| `demFetchBlob` 📝 | 関数 | 7861 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 7877 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 7882 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 7895 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 7915 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 7937 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 7951 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 7955 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 7956 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 7957 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 7960 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 7961 | 1：`csCompute` |
| `csPushTime` | 関数 | 7962 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 7963 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 7966 | 4：`csRender1m`、`csRenderTile`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 7975 | 3：`csRender1m`、`csRenderTile`、`sxRenderTile` |
| `csNetError` | 関数 | 7984 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 7986 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 7998 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8019 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8033 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8047 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8056 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8062 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8076 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8107 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8108 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8110 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8111 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8112 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8113 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8115 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8116 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8117 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8124 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8130 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8136 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8146 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8160 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8173 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8174 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8175 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8176 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8185 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8199 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8221 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8231 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8235 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8240 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8258 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8259 | 1：`wdPlan` |
| `wd` | 状態 | 8261 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8263 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8273 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8289 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8294 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8296 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8301 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8307 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8329 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8339 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8347 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8357 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8382 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8384 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8388 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8390 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8399 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8421 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8444 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8469 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8480 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8533 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8535 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8550 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8558 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8562 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8565 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8582 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8584 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8589 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8600 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8629 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8631 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8676 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8691 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8724 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8728 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8733 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 8758 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 8759 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 8762 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 8763 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 8765 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 8776 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 8801 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 8802 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 8803 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 8804 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 8807 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 8818 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 8825 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 8836 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 8851 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 8856 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 8879 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 8882 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 8896 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 8959 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 8976〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 8993 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 8994 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 8999 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9003 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9008 | 0 |
| `radarNowWet` | 関数 | 9047 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9055 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9068 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9077 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9109 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9119 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9126 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9155 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9156 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9157 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9158 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9201 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9202 | 3：`applyLayerStatus`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9213 | 7：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`watchTileStatus` ほか1 |
| `setLayerNote` 📝 | 関数 | 9214 | 9：`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote`、`updateWindFlowGL` ほか3 |
| `clearLayerStatus` 📝 | 関数 | 9215 | 9：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか3 |
| `applyLayerStatus` | 関数 | 9216 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9230 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9246〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9261 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9262 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9263 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9264 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9267 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9271 | 7：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawPoi`、`drawSnowHint`、`drawThunderHint` ほか1 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9272 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9273 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9275 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9281 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9322 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9367〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9382 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9390 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9394 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9396 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9397 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9399 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9400 | 1：`windBand` |
| `windBand` | 関数 | 9401 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9403 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9405 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9406 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9407 | 1：（トップレベル） |
| `windDirName` | 関数 | 9409 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9415 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9425 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9430 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9505 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9524 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9525 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9532 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9539 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9574 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9579 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9587 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9606 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9626 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9643 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9695 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9709 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9710 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9711 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9713 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9714 | 1：`ensureWindField` |
| `windError` | 関数 | 9715 | 1：`ensureWindField` |
| `windClear` | 関数 | 9716 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9720 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 9790 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 9809 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 9824 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 9852 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 9956 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 9960〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 9975 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 9988 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 9992 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 9996 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10005 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10019 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10034 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10036 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10052 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10068 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10078〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10092 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10106 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10115 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10122 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10123 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10124 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10126 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10141 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10156 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10171 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10186 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10188 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10204 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10219 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10231〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10244 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10263 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10265 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10276 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10289 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10291 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10306 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10318 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10331 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10337 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10339 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10351 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10355 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10412〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10434 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10453 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10471 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10475 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10486 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10511 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10524 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10530 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10551 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10566 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10569 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10570 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10571 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10576 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10577 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10578 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10579 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10585 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10590 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10594 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10599 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10604 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10610 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10617 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10624 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10633 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10639 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10663 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10673 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10678 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10694 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10747 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 10754 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 10755 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 10759 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 10801 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 10809 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 10811 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 10853 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 10862 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 10935〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 10953 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 10963 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 10976 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 10982 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 10983 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 10985 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 10993 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11000 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11008 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11023 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11034 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11109 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11134 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11140〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11164 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11170 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11179 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11195 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11196 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11199 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11222 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11250 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11256 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11301 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11327 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11334 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11433 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11448 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11449 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11648 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11665 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11677 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11685 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11692 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11697 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11698 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11699 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11700 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11701 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11716 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11729 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 11758 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 11791 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 11819 | 1：`smoothPath` |
| `smoothPath` | 関数 | 11837 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 11850 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 11880 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 11890 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 11913 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 11914 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 11946 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 11993 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 11997 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12015 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12022 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12023 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12048 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12098 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12108 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12109 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12127 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12129 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12142 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12164 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12168 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12177 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12184 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12189 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12190 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12191 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12196 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12211 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12226 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12240 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12244 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12257 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12277 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12287 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12296 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12310 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12337 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12433 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12451 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12491 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12503 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12515 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12517 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12522 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12532 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12560 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12589 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12620 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12629 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12639 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12644 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12652 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12653 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12659 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12666 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12673 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12675 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12700 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12715 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12716 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12717 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12718 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12722 | 5：`areaShape`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`renderMtnSection` |
| `areaShape` 📝 | 関数 | 12731 | 1：`drawAreas` |
| `updateMapWhen` 📝 | 関数 | 12743 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 12759 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 12835 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 12836 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 12837 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 12838 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 12839 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 12840 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 12842 | 1：`poiTypeChips` |
| `loadPoi` | 関数 | 12847 | 1：`drawPoi` |
| `poiAttribution` | 関数 | 12862 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 12868 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 12874 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 12883 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 12891 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 12942 | 17：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawPoi`、`ensureWindField`、`loadTerrainRef` ほか11 |
| `mapTimeLabel` | 関数 | 12982 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 12990 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13008 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13013 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13019 | 1：（HTML） |
| `stepMapTime` | 関数 | 13020 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13021 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13033 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13034 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13035 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13042 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13046 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13051 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13054 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13057 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13063 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13064 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13069 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13132 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13133 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13136 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13149 | 4：`applyBaseLayer`、`applyOverlays`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13183 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13193 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13205 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13212 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13218 | 1：`blendChips` |
| `blendChips` | 関数 | 13227 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13234 | 23：`addTimedTileLayer`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`paintThunderIcons`、`placeWindFlowCanvas` ほか17 |
| `overlayOpacity` 📝 | 関数 | 13235 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13242 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13263 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13268 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13296 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13304 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13312 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13397 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13416 | 3：`closeMap`、`openMap`、`toggleMapDeclutter` |
| `toggleMapDeclutter` 📝 | 関数 | 13434 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13435 | 22：`ensureWindField`、`fetchGPS`、`hideLoading`、`loadTerrainRef`、`makeHintEngine`、`openMap` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13442 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13461 | 3：`closeMap`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13469 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13476 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13490 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13498 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13519 | 1：（HTML） |
| `sectionLayers` | 関数 | 13523 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13524 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13526 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13535 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13544 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13552 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13574 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13586 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13587 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13588 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13589 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13590 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13593 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13596 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13601 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13615 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 13638 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 13649 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 13672 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 13678 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 13688 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 13695 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 13710 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 13713 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 13725 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 13757 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 13768 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 13775 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 13782 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 13791 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 13823 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 13893〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 13896 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 13897 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 13900 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 13914 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 13922 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 13928 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 13955 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 13964 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 13968 | 1：`fetchPointElevation` |
| `wantsWakeLock` 📝 | 関数 | 13995 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 13999 | 4：`closeMap`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14020 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14026 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14065 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14069 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14076 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14102 | 4：`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14112 | 3：`refreshTileCacheUsage`、`renderAreaPanel`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14116 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14141 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14142 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14143 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14147 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14151 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14161 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14168 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14190 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14197 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14204 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14227 | 2：`bootFinish`、`fetchWeather` |
| `bootNavInfo` 📝 | 関数 | 14228 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14244 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14254 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14259 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14265 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14270 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14278 | 2：`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14280 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14281 | 4：`bootHeadline`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14283 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14290 | 2：`bootLogText`、`refreshBootLogView` |
| `bootWhen` 📝 | 関数 | 14321 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14326 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14333 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14351 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14358 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14366 | 1：（HTML） |
| `AREA_LS` | 定数 | 14381 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14382 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14383 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14384 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14386 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14393 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14398 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14408 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14423 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14433 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 14438 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 14443 | 3：`csRender1m`、`csRenderTile`、`sxRenderTile` |
| `areaJob` | 状態 | 14448 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 14449 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 14450 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 14528 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 14541 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 14583 | 4：`drawAreas`、`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 14598 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 14605 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 14613〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 14639 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 14640 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 14646 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 14651 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 14657 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 14664 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 14686 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 14704 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 14706 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 14712 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 14718 | 2：`cycleLocate`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 14736 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 14755 | 3：`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 14768 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 14785 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 14806 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 14839 | 1：`toggleOrientation` |
| `screenAngle` | 関数 | 14871 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 14890 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 14896 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 14913 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 14921 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 14929 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 14940 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 14952 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 14962 | 3：`releaseFollow`、`stopTracking`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 14998 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 14999 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15000 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15003 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15009 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15010 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15016 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15058 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15059 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15060 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15066 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15071 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15145 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15146 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15151 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15163 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15167 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15175 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15192 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15193 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15207 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15225 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15277 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15298 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15302 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15306 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15325 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15328 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15341 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15342 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15368 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15385 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15388 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15394 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 15455 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 15456 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 15473 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 15596 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 15597 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 15598 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 15605 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 15625〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 15633 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 15634 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 15636 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 15643 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 15647 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 15651 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 15661 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 15670 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 15753〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 15761 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 15771 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 15779 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 15780 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 15790 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 15805 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 15820 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 15827 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 15831 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 15837 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 15848 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 15867 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 15895 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 15902 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 15912 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 15917 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 15924 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 15927 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 15935 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 15941 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 15950 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 15965 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 15970 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 15981 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 15987 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 15997 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16014 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16050 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16060 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16076 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16077 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16153 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16154 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16163〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16168 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16173 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16178 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16182 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16193 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16194 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16206 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16227 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16230 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16244 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16265 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16301〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16311 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16314 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16317 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16318 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16319 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16320 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16321 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16324 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16350 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16351 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16352 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16353 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16358 | 1：`utmResult` |
| `utmResult` | 関数 | 16363 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16370 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16394 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16406 | 1：`parseCoordInput` |
| `copyText` | 関数 | 16440 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 16453 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 16461 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 16503 | 1：（HTML） |

## FAVORITES

行 16515〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 16518 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 16522 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 16535 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 16536 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 16537 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 16538 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 16539 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 16541 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 16546 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 16555 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 16558 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 16559 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 16620 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 16652 | 1：（HTML） |
| `openFav` 📝 | 関数 | 16656 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 16662 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 16666 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 16815 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 16826〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 16832 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 16833 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 16834 | 1：`openRank` |
| `rankFetchCache` | 状態 | 16837 | 1：`fetchRankData` |
| `rankDates` | 状態 | 16838 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 16841 | 7：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか1 |
| `fmtDateISO` | 関数 | 16850 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 16855 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 16880 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 16923 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 16932 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 16955 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 16993 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 16994 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 16999 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17009 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17093 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17102 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17137 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17147 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17159 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17163〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17179 | 1：（HTML） |
| `setWindMode` | 関数 | 17188 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17195 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17203 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17211 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17219 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17228 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17261 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17273 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17286 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17294 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17305 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17364 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17371〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17374 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17377 | 1：（トップレベル） |

## LOADING OVERLAY

行 17382〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17385 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17391 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## 天気図（気象庁の速報天気図・予想天気図）

行 17436〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 17452 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 17453 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 17463 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 17468 | 1：（HTML） |
| `closeWxMap` | 関数 | 17472 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 17475 | 1：（HTML） |
| `setWxMapArea` | 関数 | 17481 | 1：（HTML） |
| `loadWxMapList` | 関数 | 17489 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 17505 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 17515 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 17524 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 17539 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 17549 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 17578〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 17581 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 17584 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 17605 | 17：`drawAmedas`、`drawAreas`、`drawPoi`、`layerEditRows`、`loadOutlook`、`poiTypeChips` ほか11 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 17615 | 1：（トップレベル） |

