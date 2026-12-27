# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：19,832行／本体の `<script>` は 3195〜19829 行
- トップレベルの宣言 1268（関数 906・定数と状態 362）／ブロック 43
- `code_map.md` に説明があるもの：727／1268（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3196：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3276：STATE（16）
- 行 3478：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3720：DATA FETCH（31）
- 行 4232：GPS（2）
- 行 4269：RENDER MASTER（43）
- 行 4741：HUD（28）
- 行 5109：ABC JUDGMENT（6）
- 行 5188：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6669：SKY COLOR HELPER（1）
- 行 6693：WEATHER EMOJI（12）
- 行 6868：PARTICLES (雨・雪エフェクト)（5）
- 行 6959：時刻選択（18）
- 行 7322：MAP — レイヤー定義（55）
- 行 7777：MAP — 本体（140）
- 行 9228：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9498：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9619：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10212：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10330：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10483：風の流れ（Particle Engine）（13）
- 行 10664：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11187：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11392：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（197）
- 行 14261：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15176：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16191：検索の履歴（選んだ地点）（8）
- 行 16319：手元の山の検索（#171・第1段階）（33）
- 行 16729：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 16867：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17081：FAVORITES（18）
- 行 17392：RANKING（全国山域ランキング）（21）
- 行 17729：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 17937：LOCALSTORAGE – 最終地点（2）
- 行 17948：LOADING OVERLAY（2）
- 行 18002：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18307：GPX：ルートの保存・表示・案内（#206・v4.207.0）（51）
- 行 18753：3Dで見る（段1・ADR-0021）（90）
- 行 19606：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 19748：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3196〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3207 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3208 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3209 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3210 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3211 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3215 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3235 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3249 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3254 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3276〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3279 | 82：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか76 |
| `PAST_HOURS` 📝 | 定数 | 3297 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3312 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3316 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3332 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3347 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3377 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3379 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3380 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3383 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3393 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3394 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3409 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3450 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3456 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3469 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3478〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3502 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3503 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3504 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3505 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3506 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3510 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3511 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3515 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3518 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3534 | 6：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact` |
| `wxStore` 📝 | 関数 | 3542 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3548 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3558 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3579 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3582 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3604 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3614 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3639 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3674 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3682 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3695 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3720〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3735 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3741 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3743 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3750 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3762 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3783 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3787 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3795 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3801 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3835 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3840 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3842 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 3962 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 3967 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4004 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4011 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4020 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4043 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4065 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4069 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4083 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4102 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4119 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4128 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4159 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4173 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4174 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4175 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4176 | 1：`processData` |
| `summitGustRange` | 関数 | 4181 | 1：`processData` |
| `processData` 📝 | 関数 | 4186 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4232〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4235 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4260 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4269〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4276 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4306 | 1：`render` |
| `FAV_STEP` | 定数 | 4313 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4315 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4316 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4329 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4330 | 1：`favCircular` |
| `favCount` | 関数 | 4331 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4332 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4334 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4340 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4350 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4359 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4365 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4372 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4374 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4389 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4393 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4394 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4400 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4412 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4417 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4428 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4433 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4440 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4450 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4462 | 0 |
| `saveHome` | 関数 | 4463 | 0 |
| `goHome` | 関数 | 4464 | 0 |
| `currentFavChip` | 関数 | 4468 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4474 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4479 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4525 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4560 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4595 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4608 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4626 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4638 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4650 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4655 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4656 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4658 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4670 | 1：（トップレベル） |

## HUD

行 4741〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4744 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4750 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4756 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4759 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4764 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4769 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4780 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4800 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4805 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4821 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4829 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4847 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4848 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4849 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4859 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4864 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4880 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4881 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4882 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4890 | 1：`peakAt` |
| `peakAt` | 関数 | 4891 | 1：`fillReliability` |
| `loadReliability` | 関数 | 4905 | 1：`fillReliability` |
| `fillReliability` | 関数 | 4933 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 4977 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 4993 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5072 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5087 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5088 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5109〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5114 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5115 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5117 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5123 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5130 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5174 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5188〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5194 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5195 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5196 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5197 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5198 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5200 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5209 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5210 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5214 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5219 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5228 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5229 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5235 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5236 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5244 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5245 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5246 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5247 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5248 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5250 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5251 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5252 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5255 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5256 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5257 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5265 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5268 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5271 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5273 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5448 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5449 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5450 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5462 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5463 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5464 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5465 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5466 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5469 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5487 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5499 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5511 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5520 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5539 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5554 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5663 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5674 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5799 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5858 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5876 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5880 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5881 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5883 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5886 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5890 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5893 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 5906 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 5920 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 5935 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 5978 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 5992 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6006 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6009 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6010 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6011 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6012 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6014 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6023 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6064 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6073 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6080 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6245 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6290 | 1：`feelColor` |
| `feelColor` | 関数 | 6300 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6319 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6360 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6368 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6375 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6386 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6403 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6425 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6431 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6440 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6468 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6551 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6599 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6616 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6624 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6647 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6653 | 1：（HTML） |

## SKY COLOR HELPER

行 6669〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6672 | 0 |

## WEATHER EMOJI

行 6693〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6702 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6709 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6728 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6729 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6730 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6739 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6761 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6774 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6787 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6801 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6849 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6863 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6868〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6871 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6874 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 6927 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 6944 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 6952 | 1：`updateParticles` |

## 時刻選択

行 6959〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 6974 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 6975 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 6982 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 6990 | 0 |
| `positionScrubLine` 📝 | 関数 | 6996 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7017 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7033 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7055 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7075 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7080 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7086 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7118 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7126 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7136 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7149 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7247 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7279 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7288 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7322〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7327 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7328 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7331 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7344 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7348 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7351 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7446 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7447 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7449 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7453 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7460 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7461 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7468 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7470 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7471 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7473 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7474 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7475 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7476 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7477 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7478 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7479 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7480 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7482 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7483 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7484 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7485 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7486 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7489 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7492 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7493 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7494 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7500 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7508 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7511 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7512 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7517 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7518 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7528 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7542 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7547 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7564 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7565 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7570 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7572 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7632 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7633 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7637 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7638 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7641 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7649 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7664 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7676 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7683 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7763 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7777〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7782 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7787 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7790 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7807 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7811 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7815 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7825 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7840 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7861 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7862 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7863 | 0 |
| `DEM_SRC` 📝 | 定数 | 7866 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7872 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7873 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7876 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7884 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7893 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 7917 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 7922 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 7927 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 7929 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 7941 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 7983 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 7986 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8010 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8014 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8037 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8074 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8078 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8098 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8109 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8113 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8129 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8134 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8147 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8167 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8189 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8203 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8207 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8208 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8209 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8212 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8213 | 1：`csCompute` |
| `csPushTime` | 関数 | 8214 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8215 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8218 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8227 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8236 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8238 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8250 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8271 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8285 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8299 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8308 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8314 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8328 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8359 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8360 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8362 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8363 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8364 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8365 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8367 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8368 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8369 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8376 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8382 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8388 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8398 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8412 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8425 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8426 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8427 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8428 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8437 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8451 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8473 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8483 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8487 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8492 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8510 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8511 | 1：`wdPlan` |
| `wd` | 状態 | 8513 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8515 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8525 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8541 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8546 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8548 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8553 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8559 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8581 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8591 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8599 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8609 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8634 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8636 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8640 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8642 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8651 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8673 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8696 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8721 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8732 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8785 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8787 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8802 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8810 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8814 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8817 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8834 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8836 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8841 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8852 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8881 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8883 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 8928 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 8943 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 8976 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 8980 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 8985 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9010 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9011 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9014 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9015 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9017 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9028 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9053 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9054 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9055 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9056 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9059 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9070 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9077 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9088 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9103 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9108 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9131 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9134 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9148 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9211 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9228〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9245 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9246 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9251 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9255 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9260 | 0 |
| `radarNowWet` | 関数 | 9299 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9307 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9320 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9329 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9361 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9371 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9378 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9407 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9408 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9409 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9410 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9453 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9454 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9465 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9466 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9467 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9468 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9482 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9498〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9513 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9514 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9515 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9516 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9519 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9523 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9524 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9525 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9527 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9533 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9574 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9619〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9634 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9642 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9646 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9648 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9649 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9651 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9652 | 1：`windBand` |
| `windBand` | 関数 | 9653 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9655 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9657 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9658 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9659 | 1：（トップレベル） |
| `windDirName` | 関数 | 9661 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9667 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9677 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9682 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9757 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9776 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9777 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9784 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9791 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9826 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9831 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9839 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9858 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9878 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9895 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 9947 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 9961 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 9962 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 9963 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 9965 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 9966 | 1：`ensureWindField` |
| `windError` | 関数 | 9967 | 1：`ensureWindField` |
| `windClear` | 関数 | 9968 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 9972 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10042 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10061 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10076 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10104 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10208 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10212〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10227 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10240 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10244 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10248 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10257 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10271 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10286 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10288 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10304 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10320 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10330〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10344 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10358 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10367 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10374 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10375 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10376 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10378 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10393 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10408 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10423 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10438 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10440 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10456 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10471 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10483〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10496 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10515 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10517 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10528 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10541 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10543 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10558 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10570 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10583 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10589 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10591 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10603 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10607 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10664〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10686 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10705 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10723 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10727 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10738 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10763 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10776 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10782 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10803 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10818 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10821 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10822 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10823 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10828 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10829 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10830 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10831 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10837 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10842 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10846 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10851 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10856 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10862 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10869 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10876 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10885 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10891 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 10915 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 10925 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 10930 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 10946 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 10999 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11006 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11007 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11011 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11053 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11061 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11063 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11105 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11114 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11187〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11205 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11215 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11228 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11234 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11235 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11237 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11245 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11252 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11260 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11275 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11286 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11361 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11386 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11392〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11416 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11422 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11431 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11447 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11448 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11451 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11474 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11502 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11508 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11553 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11579 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11586 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11685 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11700 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11701 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 11900 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 11917 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 11929 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 11937 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 11944 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 11949 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 11950 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 11951 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 11952 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 11953 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 11968 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 11981 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12010 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12043 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12071 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12089 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12102 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12132 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12142 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12165 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12166 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12198 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12245 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12249 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12267 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12274 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12275 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12300 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12350 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12360 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12361 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12379 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12381 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12394 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12416 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12420 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12429 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12436 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12441 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12442 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12443 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12448 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12463 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12478 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12492 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12496 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12509 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12529 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12539 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12548 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12562 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12589 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12685 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12703 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12743 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12755 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12767 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12769 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12774 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12784 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12812 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12841 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12872 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12881 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12891 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12896 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 12904 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 12905 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 12911 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 12918 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 12925 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 12927 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 12952 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 12967 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 12968 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 12969 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 12970 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 12974 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 12983 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 12995 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13011 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13087 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13088 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13089 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13090 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13091 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13092 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13094 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13099 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13115 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13124 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13130 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13139 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13147 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13206 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13207 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13208 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13209 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13214 | 2：`drawOsmPeaks`、`map3dSyncPeaks` |
| `osmPeakAreaOf` 📝 | 関数 | 13231 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13242 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13247 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13256 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13297 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13338 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13346 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13364 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13369 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13375 | 1：（HTML） |
| `stepMapTime` | 関数 | 13376 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13377 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13389 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13390 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13391 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13398 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13402 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13407 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13410 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13413 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13419 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13420 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13425 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13488 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13489 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13492 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13505 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13539 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13549 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13561 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13568 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13574 | 1：`blendChips` |
| `blendChips` | 関数 | 13583 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13590 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13591 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13598 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13619 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13624 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13652 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13660 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13668 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13757 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13778 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13796 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13802 | 22：`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef`、`makeHintEngine` ほか16 |
| `toggleLayerPanel` 📝 | 関数 | 13809 | 1：（HTML） |
| `closeLayerPanel` 📝 | 関数 | 13829 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `amedasElementChips` 📝 | 関数 | 13837 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 13844 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 13858 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 13866 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 13887 | 1：（HTML） |
| `sectionLayers` | 関数 | 13891 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 13892 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 13894 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 13903 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 13912 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 13920 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 13942 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 13954 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 13955 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 13956 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 13957 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 13958 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 13961 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 13964 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 13969 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 13983 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14006 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14017 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14040 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14046 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14056 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14063 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14078 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14081 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14093 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14125 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14136 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14143 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14150 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14159 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14191 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14261〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14264 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14265 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14268 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14282 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14290 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14296 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14323 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14332 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14336 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14363 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14366 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14372 | 6：`closeMap`、`gpxStartNav`、`gpxStopNav`、`toggleWakeLock`、`updateMapToolButtons`、（トップレベル） |
| `toggleWakeLock` 📝 | 関数 | 14401 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14407 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14446 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14450 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14457 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14483 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14493 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14497 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14522 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14523 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14524 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14528 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14532 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14542 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14549 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14571 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14578 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14585 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14608 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14611 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14612 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14641 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14657 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14667 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14672 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14678 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14683 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14691 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14693 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14694 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14696 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14703 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14742 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14786 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14791 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14798 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 14816 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 14823 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 14838 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 14841 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 14865 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 14870 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 14929 | 1：（HTML） |
| `AREA_LS` | 定数 | 14944 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 14945 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 14946 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 14947 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 14949 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 14956 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 14961 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 14971 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 14986 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 14996 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15001 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15006 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15011 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15012 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15013 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15091 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15104 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15146 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15161 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15168 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15176〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15202 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15203 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15209 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15214 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15220 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15227 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15249 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15267 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15269 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15275 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15281 | 5：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`toggleMap3dFollow`、`toggleOrientation` |
| `startTracking` 📝 | 関数 | 15299 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15318 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15331 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15349 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15371 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15404 | 2：`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15436 | 3：`applyNotchSide`、`enableHeading`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15455 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15461 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15478 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15486 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15495 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15506 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15518 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15528 | 4：`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15564 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15565 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15566 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15569 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15575 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15576 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15582 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15624 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15625 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15626 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15632 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15637 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15711 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15712 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15717 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15729 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15733 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15741 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15758 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15759 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15773 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15791 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 15843 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 15864 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 15868 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 15872 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 15891 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 15894 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 15907 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 15908 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 15934 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 15951 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 15954 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 15960 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16021 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16022 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16039 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16162 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16163 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16164 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16171 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16191〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16199 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16200 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16202 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16209 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16213 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16217 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16227 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16236 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16319〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16327 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16337 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16345 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16346 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16356 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16371 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16386 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16393 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16397 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16403 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16414 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16433 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16461 | 1：`ensureMtnIndex` |
| `ensureMtnIndex` | 関数 | 16468 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16478 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16483 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16490 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16493 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16501 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16507 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16516 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16531 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16536 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16547 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16553 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16563 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16580 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16616 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16626 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16642 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16643 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16719 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16720 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16729〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16734 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16739 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16744 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16748 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16759 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16760 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16772 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16793 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16796 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 16810 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 16831 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 16867〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 16877 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 16880 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 16883 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 16884 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 16885 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 16886 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 16887 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 16890 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 16916 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 16917 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 16918 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 16919 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 16924 | 1：`utmResult` |
| `utmResult` | 関数 | 16929 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 16936 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 16960 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 16972 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17006 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17019 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17027 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17069 | 1：（HTML） |

## FAVORITES

行 17081〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17084 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17088 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17101 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17102 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17103 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17104 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17105 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17107 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17112 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17121 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17124 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17125 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17186 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17218 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17222 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17228 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17232 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17381 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17392〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17398 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17399 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17400 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17403 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17404 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17407 | 8：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか2 |
| `fmtDateISO` | 関数 | 17416 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17421 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17446 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17489 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17498 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17521 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17559 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17560 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17565 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17575 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17659 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17668 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17703 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17713 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17725 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17729〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17745 | 1：（HTML） |
| `setWindMode` | 関数 | 17754 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17761 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17769 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17777 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17785 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17794 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 17827 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 17839 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 17852 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 17860 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 17871 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 17930 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 17937〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 17940 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 17943 | 1：（トップレベル） |

## LOADING OVERLAY

行 17948〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 17951 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 17957 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18002〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18009 | 8：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxStartNav` ほか2 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18307〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18313 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18314 | 1：`gpxImportFiles` |
| `GPX_COLORS` | 定数 | 18315 | 1：`gpxImportFiles` |
| `GPX_OFF_LIMITS` | 定数 | 18316 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18317 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18318 | 1：`renderGpxBar` |
| `GPX_RESUME_MS` | 定数 | 18319 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18320 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18321 | 18：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか12 |
| `gpxDb` 📝 | 関数 | 18324 | 2：`gpxLoadRoutes`、`gpxWrite` |
| `gpxWrite` 📝 | 関数 | 18341 | 3：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute` |
| `gpxSettings` | 関数 | 18349 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18354 | 1：`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18358 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18368 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18369 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18375 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18382 | 1：`renderGpxPanel` |
| `gpxFit` | 関数 | 18408 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18416 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18417 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18424 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18431 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18442 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18449 | 1：`drawGpxRoutes` |
| `gpxSegments` | 関数 | 18457 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18466 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18467 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18501 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18536 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18555 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18561 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18576 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18579 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18580 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18586 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18589 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` | 関数 | 18596 | 3：`gpxStartNav`、`gpxStopNav`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18601 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxStopNav` 📝 | 関数 | 18616 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18625 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnFix` 📝 | 関数 | 18626 | 1：`gpxWatchSync` |
| `gpxOnFixError` | 関数 | 18640 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18645 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18651 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18658 | 2：`renderGpxBar`、`renderGpxPanel` |
| `renderGpxBar` 📝 | 関数 | 18661 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18700 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18710 | 5：`closeMap`、`gpxStartNav`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18716 | 9：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか3 |
| `gpxOnMapReady` | 関数 | 18744 | 1：`openMap` |

## 3Dで見る（段1・ADR-0021）

行 18753〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 18764 | 1：`map3dLoadLib` |
| `MAP3D_CSS` 📝 | 定数 | 18765 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 18766 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 18767 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 18768 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 18770 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 18776 | 33：`closeMap3d`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile`、`map3dDrawMe` ほか27 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 18780 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 18782 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 18786 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 18787 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 18790 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 18802 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 18815 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 18826 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 18832 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 18833 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 18835 | 2：`map3dDemElev`、`map3dParentFilled` |
| `map3dDemElev` 📝 | 関数 | 18843 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 18863 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 18885 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 18887 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 18904 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 18917 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 18936 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 18951 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 18955 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 18956 | 1：`map3dOsmTile` |
| `map3dOsmRead` 📝 | 関数 | 18964 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 18977 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 18997 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 18999 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19007 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19027 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19028 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19038 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19039 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19040 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19043 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19086 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19098 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19102 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19103 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19105 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19106 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19107 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19108 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19109 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19158 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19170 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19175 | 1：`openMap3d` |
| `map3dLoadLib` 📝 | 関数 | 19178 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19198 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19211 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19212 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19233 | 2：`openMap3d`、`toggleMap3dFollow` |
| `openMap3d` 📝 | 関数 | 19234 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19289 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19302 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19315 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19329 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19341 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19342 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19348 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19356 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 19377 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 19392 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 19393 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 19394 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 19404 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 19407 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 19411 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 19421 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 19427 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 19436 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 19437 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 19451 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 19464 | 4：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 19478 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 19494 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 19515 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 19516 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 19527 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 19530 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 19534 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 19554 | 5：`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 19584 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 19589 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 19590 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 19598 | 1：（HTML） |

## 天気図（気象庁の速報天気図・予想天気図）

行 19606〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 19622 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 19623 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 19633 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 19638 | 1：（HTML） |
| `closeWxMap` | 関数 | 19642 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 19645 | 1：（HTML） |
| `setWxMapArea` | 関数 | 19651 | 1：（HTML） |
| `loadWxMapList` | 関数 | 19659 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 19675 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 19685 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 19694 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 19709 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 19719 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 19748〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 19751 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 19754 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 19775 | 22：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか16 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 19785 | 1：（トップレベル） |

