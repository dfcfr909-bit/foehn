# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：21,210行／本体の `<script>` は 3298〜21207 行
- トップレベルの宣言 1386（関数 1003・定数と状態 383）／ブロック 45
- `code_map.md` に説明があるもの：803／1386（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3299：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3379：STATE（16）
- 行 3581：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3823：DATA FETCH（31）
- 行 4335：GPS（2）
- 行 4372：RENDER MASTER（43）
- 行 4844：HUD（28）
- 行 5212：ABC JUDGMENT（6）
- 行 5291：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6772：SKY COLOR HELPER（1）
- 行 6796：WEATHER EMOJI（12）
- 行 6971：PARTICLES (雨・雪エフェクト)（5）
- 行 7062：時刻選択（18）
- 行 7425：MAP — レイヤー定義（55）
- 行 7880：MAP — 本体（140）
- 行 9331：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9601：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9722：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10315：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10433：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10586：風の流れ（Particle Engine）（13）
- 行 10767：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11290：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11495：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（205）
- 行 14454：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（75）
- 行 15372：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（67）
- 行 16387：検索の履歴（選んだ地点）（8）
- 行 16515：手元の山の検索（#171・第1段階）（33）
- 行 16925：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17063：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17277：FAVORITES（18）
- 行 17588：RANKING（全国山域ランキング）（21）
- 行 17925：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18133：LOCALSTORAGE – 最終地点（2）
- 行 18144：LOADING OVERLAY（2）
- 行 18198：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 18511：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19007：GPX：軌跡の記録・試験版（#206・v4.208.0）（37）
- 行 19359：3Dで見る（段1・ADR-0021）（94）
- 行 20249：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（64）
- 行 20984：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 21126：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3299〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3310 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3311 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3312 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3313 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3314 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3318 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3338 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3352 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3357 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3379〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3382 | 84：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか78 |
| `PAST_HOURS` 📝 | 定数 | 3400 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3415 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3419 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3435 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3450 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3480 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3482 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3483 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3486 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3496 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3497 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3512 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3553 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3559 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3572 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3581〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3605 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3606 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3607 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3608 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3609 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3613 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3614 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3618 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3621 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3637 | 9：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか3 |
| `wxStore` 📝 | 関数 | 3645 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3651 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3661 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3682 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3685 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3707 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3717 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3742 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3777 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3785 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3798 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3823〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3838 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3844 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3846 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3853 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3865 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3886 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3890 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3898 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3904 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3938 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 3943 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 3945 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4065 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4070 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4107 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4114 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4123 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4146 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4168 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4172 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4186 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4205 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4222 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4231 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4262 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4276 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4277 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4278 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4279 | 1：`processData` |
| `summitGustRange` | 関数 | 4284 | 1：`processData` |
| `processData` 📝 | 関数 | 4289 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4335〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4338 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4363 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4379 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4409 | 1：`render` |
| `FAV_STEP` | 定数 | 4416 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4418 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4419 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4432 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4433 | 1：`favCircular` |
| `favCount` | 関数 | 4434 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4435 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4437 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4443 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4453 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4462 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4468 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4475 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4477 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4492 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4496 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4497 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4503 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4515 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4520 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4531 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4536 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4543 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4553 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4565 | 0 |
| `saveHome` | 関数 | 4566 | 0 |
| `goHome` | 関数 | 4567 | 0 |
| `currentFavChip` | 関数 | 4571 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4577 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4582 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4628 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4663 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4698 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4711 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4729 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4741 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4753 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4758 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4759 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4761 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4773 | 1：（トップレベル） |

## HUD

行 4844〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4847 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4853 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4859 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4862 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4867 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4872 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4883 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4903 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4908 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4924 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4932 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 4950 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 4951 | 1：`forecastLead` |
| `forecastLead` | 関数 | 4952 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 4962 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 4967 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 4983 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 4984 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 4985 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 4993 | 1：`peakAt` |
| `peakAt` | 関数 | 4994 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5008 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5036 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5080 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5096 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5175 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5190 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5191 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5212〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5217 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5218 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5220 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5226 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5233 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5277 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5291〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5297 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5298 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5299 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5300 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5301 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5303 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5312 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5313 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5317 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5322 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5331 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5332 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5338 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5339 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5347 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5348 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5349 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5350 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5351 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5353 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5354 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5355 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5358 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5359 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5360 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5368 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5371 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5374 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5376 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5551 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5552 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5553 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5565 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5566 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5567 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5568 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5569 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5572 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5590 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5602 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5614 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5623 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5642 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5657 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5766 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5777 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5902 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 5961 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 5979 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 5983 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 5984 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 5986 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 5989 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 5993 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 5996 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6009 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6023 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6038 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6081 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6095 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6109 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6112 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6113 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6114 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6115 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6117 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6126 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6167 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6176 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6183 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6348 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6393 | 1：`feelColor` |
| `feelColor` | 関数 | 6403 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6422 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6463 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6471 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6478 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6489 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6506 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6528 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6534 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6543 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6571 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6654 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6702 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6719 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6727 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6750 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6756 | 1：（HTML） |

## SKY COLOR HELPER

行 6772〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6775 | 0 |

## WEATHER EMOJI

行 6796〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6805 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6812 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6831 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6832 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6833 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6842 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6864 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6877 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6890 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6904 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 6952 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 6966 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 6971〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 6974 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 6977 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7030 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7047 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7055 | 1：`updateParticles` |

## 時刻選択

行 7062〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7077 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7078 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7085 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7093 | 0 |
| `positionScrubLine` 📝 | 関数 | 7099 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7120 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7136 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7158 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7178 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7183 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7189 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7221 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7229 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7239 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7252 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7350 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7382 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7391 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7425〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7430 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7431 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7434 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7447 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7451 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7454 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7549 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7550 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7552 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7556 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7563 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7564 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7571 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7573 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7574 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7576 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7577 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7578 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7579 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7580 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7581 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7582 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7583 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7585 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7586 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7587 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7588 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7589 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7592 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7595 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7596 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7597 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7603 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7611 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7614 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7615 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7620 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7621 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7631 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7645 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7650 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7667 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7668 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7673 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7675 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7735 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7736 | 19：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか13 |
| `usableOverlays` 📝 | 関数 | 7740 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7741 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7744 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7752 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7767 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7779 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7786 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7866 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7880〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7885 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7890 | 7：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`setOverlayOpacity`、`sxSync`、`wdClear` ほか1 |
| `tileOpts` 📝 | 関数 | 7893 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7910 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7914 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7918 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7928 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 7943 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 7964 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 7965 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 7966 | 0 |
| `DEM_SRC` 📝 | 定数 | 7969 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElev`、`map3dDemElevFilled`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 7975 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 7976 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 7979 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 7987 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 7996 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8020 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8025 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8030 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8032 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8044 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8086 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8089 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8113 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8117 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8140 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8177 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8181 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8201 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8212 | 6：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` |
| `demFetchBlob` 📝 | 関数 | 8216 | 2：`ciFetchBlob`、`csGather` |
| `ciFetchBlob` 📝 | 関数 | 8232 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8237 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8250 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8270 | 1：`CiMapLayerClass` |
| `ciCancel` 📝 | 関数 | 8292 | 1：`applyOverlays` |
| `CS_PRM` 📝 | 定数 | 8306 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8310 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8311 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8312 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8315 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8316 | 1：`csCompute` |
| `csPushTime` | 関数 | 8317 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8318 | 2：`csMissAny`、`csMissMark` |
| `csMissMark` | 関数 | 8321 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile` |
| `csMissAny` | 関数 | 8330 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `csNetError` | 関数 | 8339 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8341 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8353 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8374 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8388 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8402 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8411 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8417 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8431 | 2：`CsLayerClass`、`csZ15` |
| `SX_PRM` | 定数 | 8462 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8463 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8465 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8466 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8467 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8468 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8470 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8471 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8472 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8479 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8485 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8491 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8501 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8515 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8528 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8529 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8530 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8531 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8540 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8554 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8576 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8586 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8590 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8595 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8613 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8614 | 1：`wdPlan` |
| `wd` | 状態 | 8616 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8618 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8628 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8644 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8649 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8651 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8656 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8662 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8684 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8694 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8702 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8712 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8737 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8739 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8743 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8745 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8754 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8776 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8799 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8824 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8835 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8888 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8890 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8905 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8913 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8917 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8920 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 8937 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 8939 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 8944 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 8955 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 8984 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 8986 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9031 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9046 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9079 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9083 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9088 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9113 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9114 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9117 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9118 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9120 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9131 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9156 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9157 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9158 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9159 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9162 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9173 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9180 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9191 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9206 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9211 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9234 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9237 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9251 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9314 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9331〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9348 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9349 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9354 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9358 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9363 | 0 |
| `radarNowWet` | 関数 | 9402 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9410 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9423 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9432 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9464 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9474 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9481 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9510 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9511 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9512 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9513 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9556 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9557 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9568 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9569 | 10：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`updateCiZoomNote` ほか4 |
| `clearLayerStatus` 📝 | 関数 | 9570 | 10：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか4 |
| `applyLayerStatus` | 関数 | 9571 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9585 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9601〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9616 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9617 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9618 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9619 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9622 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9626 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9627 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9628 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9630 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9636 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9677 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9722〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9737 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9745 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9749 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9751 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9752 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9754 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9755 | 1：`windBand` |
| `windBand` | 関数 | 9756 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9758 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9760 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9761 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9762 | 1：（トップレベル） |
| `windDirName` | 関数 | 9764 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9770 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9780 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9785 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9860 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9879 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9880 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9887 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9894 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9929 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 9934 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 9942 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 9961 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 9981 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 9998 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10050 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10064 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10065 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10066 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10068 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10069 | 1：`ensureWindField` |
| `windError` | 関数 | 10070 | 1：`ensureWindField` |
| `windClear` | 関数 | 10071 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10075 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10145 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10164 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10179 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10207 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10311 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10315〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10330 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10343 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10347 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10351 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10360 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10374 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10389 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10391 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10407 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10423 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10433〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10447 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10461 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10470 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10477 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10478 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10479 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10481 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10496 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10511 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10526 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10541 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10543 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10559 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10574 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10586〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10599 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10618 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10620 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10631 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10644 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10646 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10661 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10673 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10686 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10692 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10694 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10706 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10710 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10767〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10789 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10808 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10826 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10830 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10841 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10866 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10879 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10885 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10906 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10921 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10924 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10925 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10926 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10931 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 10932 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 10933 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 10934 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 10940 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 10945 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 10949 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 10954 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 10959 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 10965 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 10972 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 10979 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 10988 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 10994 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11018 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11028 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11033 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11049 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11102 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11109 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11110 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11114 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11156 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11164 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11166 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11208 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11217 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11290〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11308 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11318 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11331 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11337 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11338 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11340 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11348 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11355 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11363 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11378 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11389 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11464 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11489 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11495〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11519 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11525 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11534 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11550 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11551 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11554 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11577 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11605 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11611 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11656 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11682 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11689 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11788 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11803 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11804 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12003 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12020 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12032 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12040 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12047 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12052 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12053 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12054 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12055 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12056 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12071 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12084 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12113 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12146 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12174 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12192 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12205 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12235 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12245 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12268 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12269 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12301 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12348 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12352 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12370 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12377 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12378 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12403 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12453 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12463 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12464 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12482 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12484 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12497 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12519 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12523 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12532 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12539 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12544 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12545 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12546 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12551 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12566 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12581 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12595 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12599 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12612 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12632 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12642 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12651 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12665 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12692 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12788 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12806 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12846 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12858 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12870 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12872 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12877 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12887 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12915 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 12944 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 12975 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 12984 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 12994 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 12999 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13007 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13008 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13014 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13021 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13028 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13030 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13055 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13070 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13071 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13072 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13073 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13077 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13086 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13098 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13114 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13190 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13191 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13192 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13193 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13194 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13195 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13197 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13202 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13218 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13227 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13233 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13242 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13250 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13309 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13310 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13311 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13312 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13317 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13334 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13345 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13350 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13359 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13400 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13441 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13449 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13467 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13472 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13478 | 1：（HTML） |
| `stepMapTime` | 関数 | 13479 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13480 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13492 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13493 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13494 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13501 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13505 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13510 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13513 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13516 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13522 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13523 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13528 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13591 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13592 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13595 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13608 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13642 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13652 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13664 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13671 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13677 | 1：`blendChips` |
| `blendChips` | 関数 | 13686 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13693 | 25：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか19 |
| `overlayOpacity` 📝 | 関数 | 13694 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13701 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13722 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13727 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13755 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13763 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13771 | 1：（HTML） |
| `closeMap` 📝 | 関数 | 13860 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13882 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13900 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 13906 | 25：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか19 |
| `toggleLayerPanel` 📝 | 関数 | 13913 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 13934 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 13946 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 13947 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 13948 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 13950 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 13955 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 13957 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 13958 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 13960 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14030 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14037 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14051 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14059 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14080 | 1：（HTML） |
| `sectionLayers` | 関数 | 14084 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14085 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14087 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14096 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14105 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14113 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14135 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14147 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14148 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14149 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14150 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14151 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14154 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14157 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14162 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14176 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14199 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14210 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14233 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14239 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14249 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14256 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14271 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14274 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14286 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14318 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14329 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14336 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14343 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14352 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14384 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14454〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14457 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14458 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14461 | 1：`readDemElevation` |
| `decodeDemPixel` 📝 | 関数 | 14475 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14483 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14489 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14516 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14525 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14529 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14556 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14559 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14565 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14597 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14603 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14642 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14646 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14653 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14679 | 6：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` |
| `formatBytes` 📝 | 関数 | 14689 | 4：`refreshTileCacheUsage`、`renderAreaPanel`、`runCacheDiag`、`saveArea` |
| `refreshTileCacheUsage` 📝 | 関数 | 14693 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14718 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14719 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14720 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14724 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14728 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14738 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14745 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14767 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14774 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14781 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14804 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14807 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14808 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14837 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14853 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14863 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14868 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14874 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14879 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14887 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14889 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14890 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14892 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14899 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 14938 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 14982 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 14987 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 14994 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15012 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15019 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15034 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15037 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15061 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15066 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15125 | 1：（HTML） |
| `AREA_LS` | 定数 | 15140 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15141 | 2：`areaPlan`、`saveArea` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15142 | 2：`deleteArea`、`saveArea` |
| `AREA_STD_URL` | 定数 | 15143 | 1：`areaTile` |
| `areaTileRange` 📝 | 関数 | 15145 | 1：`areaTilesIn` |
| `areaTile` 📝 | 関数 | 15152 | 2：`areaTiles10b`、`areaTilesIn` |
| `areaTilesIn` 📝 | 関数 | 15157 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15167 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15182 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15192 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15197 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15202 | 4：`csRender1m`、`csRenderTile`、`map3dDemElev`、`sxRenderTile` |
| `areaJob` | 状態 | 15207 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15208 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15209 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15287 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15300 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15342 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15357 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `mapFlyTo` 📝 | 関数 | 15364 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15372〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15398 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15399 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 15405 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 15410 | 1：`enableHeading` |
| `updatePinVisibility` 📝 | 関数 | 15416 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 15423 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 15445 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 15463 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 15465 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 15471 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 15477 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 15495 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 15514 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 15527 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 15545 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 15567 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `enableHeading` 📝 | 関数 | 15600 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 15632 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 15651 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 15657 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 15674 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 15682 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 15691 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 15702 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 15714 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 15724 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 15760 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 15761 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 15762 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 15765 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 15771 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 15772 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 15778 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 15820 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 15821 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 15822 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 15828 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 15833 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 15907 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 15908 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 15913 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 15925 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 15929 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 15937 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 15954 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 15955 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 15969 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 15987 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16039 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16060 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16064 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16068 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16087 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16090 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16103 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16104 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16130 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16147 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16150 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16156 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16217 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16218 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16235 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16358 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16359 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16360 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16367 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 16387〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 16395 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 16396 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 16398 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 16405 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 16409 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 16413 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 16423 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 16432 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 16515〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 16523 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 16533 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 16541 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 16542 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 16552 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 16567 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 16582 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 16589 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 16593 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 16599 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 16610 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 16629 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 16657 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 16664 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 16674 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 16679 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 16686 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 16689 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 16697 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 16703 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 16712 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 16727 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 16732 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 16743 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 16749 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 16759 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 16776 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 16812 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 16822 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 16838 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 16839 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 16915 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 16916 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 16925〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 16930 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 16935 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 16940 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 16944 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 16955 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 16956 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 16968 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 16989 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 16992 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17006 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17027 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17063〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17073 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17076 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17079 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17080 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17081 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17082 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17083 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17086 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17112 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17113 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17114 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17115 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17120 | 1：`utmResult` |
| `utmResult` | 関数 | 17125 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17132 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17156 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17168 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17202 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17215 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17223 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17265 | 1：（HTML） |

## FAVORITES

行 17277〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17280 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17284 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17297 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17298 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17299 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17300 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17301 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17303 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17308 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17317 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17320 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17321 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 17382 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 17414 | 1：（HTML） |
| `openFav` 📝 | 関数 | 17418 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 17424 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 17428 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 17577 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 17588〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 17594 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 17595 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 17596 | 1：`openRank` |
| `rankFetchCache` | 状態 | 17599 | 1：`fetchRankData` |
| `rankDates` | 状態 | 17600 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 17603 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 17612 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 17617 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 17642 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 17685 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 17694 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 17717 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 17755 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 17756 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 17761 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 17771 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 17855 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 17864 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 17899 | 1：（HTML） |
| `openRank` 📝 | 関数 | 17909 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 17921 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 17925〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 17941 | 1：（HTML） |
| `setWindMode` | 関数 | 17950 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 17957 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 17965 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 17973 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 17981 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 17990 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18023 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18035 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18048 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18056 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18067 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18126 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18133〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18136 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18139 | 1：（トップレベル） |

## LOADING OVERLAY

行 18144〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18147 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18153 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18198〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18205 | 10：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか4 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 18511〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 18517 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 18518 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 18520 | 3：`gpxLoadRoutes`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 18521 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 18522 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 18523 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 18524 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 18525 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 18526 | 9：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか3 |
| `gpxNav` 📝 | 状態 | 18527 | 22：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか16 |
| `gpxDbReset` 📝 | 関数 | 18530 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 18535 | 7：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recGet`、`recLoadList`、`recReadPoints` ほか1 |
| `gpxWrite` 📝 | 関数 | 18558 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 18566 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 18571 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 18575 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 18585 | 7：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか1 |
| `gpxSaveRoute` | 関数 | 18586 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 18592 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 18599 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 18625 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 18633 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 18634 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 18641 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 18648 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 18659 | 3：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel` |
| `gpxPane` | 関数 | 18666 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 18674 | 1：`drawGpxRoutes` |
| `gpxDot` | 関数 | 18683 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 18684 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 18718 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 18753 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 18772 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 18778 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 18793 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 18796 | 2：`setHeadingUp`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 18797 | 2：`gpxStartNav`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 18803 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 18806 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 18813 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 18818 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 18834 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 18843 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 18852 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 18854 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 18861 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 18875 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 18880 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 18886 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 18893 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 18896 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 18911 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 18952 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 18963 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 18969 | 15：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか9 |
| `gpxOnMapReady` | 関数 | 18998 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19007〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19013 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19014 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19015 | 1：`recOnFix` |
| `REC_GAP_MS` | 定数 | 19016 | 1：`recOnFix` |
| `REC_WHY` | 定数 | 19017 | 2：`recCopyDiag`、`recOnFix` |
| `recState` 📝 | 状態 | 19018 | 28：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか22 |
| `recActiveId` | 関数 | 19020 | 5：`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19021 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19022 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19030 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19041 | 6：`recFinish`、`recOnFix`、`recPause`、`recRun`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19066 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19073 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19076 | 4：`drawRecs`、`recExport`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19080 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19090 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19093 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19106 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19112 | 2：`recFinish`、`renderRecBar` |
| `recGet` | 関数 | 19119 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19121 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19141 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19170 | 1：`gpxOnPosition` |
| `recLines` 📝 | 関数 | 19221 | 1：`recLayer` |
| `recLayer` | 関数 | 19231 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19236 | 3：`drawRecs`、`gpxOnMapReady`、`recOnFix` |
| `drawRecs` 📝 | 関数 | 19243 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19253 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19254 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19258 | 12：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか6 |
| `recToGpx` 📝 | 関数 | 19288 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 19294 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 19309 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 19317 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 19318 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 19333 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 19341 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 19359〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 19370 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 19371 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 19372 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 19373 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 19374 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 19376 | 7：`map3dApplyBase`、`map3dBaseTile`、`map3dPaintControls`、`map3dStyle`、`openMap3d`、`setMap3dBase` ほか1 |
| `map3dState` 📝 | 状態 | 19382 | 38：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか32 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 19386 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 19388 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 19392 | 3：`setMap3dBase`、`setMap3dExag`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 19393 | 8：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dShowDemFail`、`map3dSyncPeaks`、`openMap3d` ほか2 |
| `gsiToTerrarium` 📝 | 関数 | 19396 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 19408 | 2：`map3dDemElev`、`map3dDemElevFilled` |
| `map3dFetch` | 関数 | 19421 | 3：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead` |
| `map3dDecode` | 関数 | 19432 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 19438 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead` |
| `map3dUrl` | 関数 | 19439 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 19441 | 3：`map3dDemElev`、`map3dParentFilled`、`panoLoadTiles` |
| `map3dDemElev` 📝 | 関数 | 19449 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 19469 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 19491 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 19493 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 19510 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 19523 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 19542 | 1：`map3dLoadLib` |
| `OFM_BASE` | 定数 | 19557 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 19561 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 19562 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 19570 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 19583 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 19603 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 19605 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 19613 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 19633 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 19634 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 19644 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 19645 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 19646 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 19649 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 19692 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 19704 | 1：`openMap3d` |
| `MAP3D_NAME` | 定数 | 19708 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 19709 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 19711 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 19712 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 19713 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 19714 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 19715 | 1：`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 19764 | 1：`openMap3d` |
| `map3dShowDemFail` | 関数 | 19776 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 19781 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 19787 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 19788 | 1：`map3dImport` |
| `map3dImport` | 関数 | 19792 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 19808 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 19828 | 4：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 19841 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 19842 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 19863 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 19865 | 2：`openMap3d`、（トップレベル） |
| `openMap3d` 📝 | 関数 | 19871 | 1：（HTML） |
| `closeMap3d` 📝 | 関数 | 19927 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 19941 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 19954 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 19968 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 19980 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 19981 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 19987 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 19995 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 20018 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 20033 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 20034 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 20035 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 20045 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 20048 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 20052 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 20062 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 20068 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 20077 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 20078 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 20092 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 20105 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 20119 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 20135 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 20156 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 20157 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 20168 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 20171 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 20175 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 20195 | 6：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` |
| `map3dOnStopTracking` 📝 | 関数 | 20225 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 20231 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 20232 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 20241 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 20249〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 20257 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 20426 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 20427 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 20428 | 36：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか30 |
| `isPanoOpen` | 関数 | 20430 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 20431 | 10：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか4 |
| `panoHere` | 関数 | 20432 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 20434 | 1：（HTML） |
| `closePano` 📝 | 関数 | 20443 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 20452 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 20468 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 20508 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 20512 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 20513 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 20521 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 20536 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 20539 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 20540 | 1：`panoDraw` |
| `PANO_TRAIL_M` | 定数 | 20595 | 2：`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 20598 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 20627 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 20632 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 20658 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 20663 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 20671 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 20684 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 20702 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 20713 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 20714 | 1：（HTML） |
| `panoName` | 関数 | 20715 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 20717 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 20721 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 20723 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 20731 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 20762 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 20763 | 16：`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart`、`panoCamStop` ほか10 |
| `panoCamPose` 📝 | 関数 | 20764 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 20769 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 20770 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 20787 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 20788 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 20793 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 20811 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 20825 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 20829 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 20843 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 20848 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 20852 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 20865 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 20884 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 20892 | 1：（HTML） |
| `panoTurnBack` | 関数 | 20893 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 20896 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 20897 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 20904 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 20908 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 20909 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 20910 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 20918 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 20924 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 20930 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 20948 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 20954 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 20955 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 20984〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 21000 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 21001 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 21011 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 21016 | 1：（HTML） |
| `closeWxMap` | 関数 | 21020 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 21023 | 1：（HTML） |
| `setWxMapArea` | 関数 | 21029 | 1：（HTML） |
| `loadWxMapList` | 関数 | 21037 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 21053 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 21063 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 21072 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 21087 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 21097 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 21126〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 21129 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 21132 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 21153 | 24：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか18 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 21163 | 1：（トップレベル） |

