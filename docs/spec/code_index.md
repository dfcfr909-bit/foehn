# コードの全索引（自動生成）

> ⚠ **このファイルは手で直さない。** `node scripts/genCodeIndex.mjs` で作り直す。
> 関数・定数を足す・消す・改名したら作り直す（`tests/smoke_codeindex.mjs` が顔ぶれのずれで落とす。行番号のずれでは落とさない）。
> 説明・地雷・「なぜ」は手書きの [`code_map.md`](code_map.md) と `docs/adr/`。ここは「どこに何があり、誰が使うか」だけ。

- `sotoki_v4.html`：22,298行／本体の `<script>` は 3357〜22295 行
- トップレベルの宣言 1497（関数 1087・定数と状態 410）／ブロック 45
- `code_map.md` に説明があるもの：859／1497（📝 印）
- **参照元**＝その名前を使っているトップレベルの関数（推定。文字列の中の `onclick="名前()"` も数える。コメントは除く）。
  変更の影響範囲を見るときの手がかりで、網羅は保証しない。`（HTML）` は `<script>` の外（マークアップ）、`（トップレベル）` は関数の外の文（起動時の登録など）からの参照
- 参照元が 0 のもの＝どこからも呼ばれていない候補（起動時に1回だけ動くものや、テストからだけ使うものもある）

## 目次

- 行 3358：起動の内訳の計測（v4.185.0・#227）（9）
- 行 3438：STATE（16）
- 行 3640：OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）（21）
- 行 3882：DATA FETCH（31）
- 行 4394：GPS（2）
- 行 4431：RENDER MASTER（43）
- 行 4903：HUD（28）
- 行 5271：ABC JUDGMENT（6）
- 行 5350：CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。（89）
- 行 6831：SKY COLOR HELPER（1）
- 行 6855：WEATHER EMOJI（12）
- 行 7030：PARTICLES (雨・雪エフェクト)（5）
- 行 7121：時刻選択（18）
- 行 7484：MAP — レイヤー定義（55）
- 行 7943：MAP — 本体（140）
- 行 9399：レーダー実況とモデル予報の突き合わせ（v4.98.0）（23）
- 行 9669：点で描く気象レイヤー（アメダス実測・風の矢印）（11）
- 行 9790：高度別の風の場（Wind Field Engine）— ADR-0012（41）
- 行 10383：降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md（10）
- 行 10501：雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md（14）
- 行 10654：風の流れ（Particle Engine）（13）
- 行 10835：風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）（40）
- 行 11358：段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）（13）
- 行 11563：段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）（209）
- 行 14551：標高タイル（国土地理院 dem_png）から選択地点の標高を読む（128）
- 行 15970：現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）（70）
- 行 17010：検索の履歴（選んだ地点）（8）
- 行 17138：手元の山の検索（#171・第1段階）（33）
- 行 17548：座標の表記（DD・DMS・DDM・度分秒）— v4.109.0（11）
- 行 17686：座標の入力を読む（v4.158.0・findings-09 の B・第1段）（21）
- 行 17900：FAVORITES（18）
- 行 18211：RANKING（全国山域ランキング）（21）
- 行 18548：新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）（13）
- 行 18756：LOCALSTORAGE – 最終地点（2）
- 行 18767：LOADING OVERLAY（2）
- 行 18821：GPX：計算だけの塊（#206・v4.207.0）（1）
- 行 19134：GPX：ルートの保存・表示・案内（#206・v4.207.0）（56）
- 行 19638：GPX：軌跡の記録・試験版（#206・v4.208.0）（53）
- 行 20137：3Dで見る（段1・ADR-0021）（122）
- 行 21290：眺め（いまいる所から見える山・ADR-0025・v4.210.0）（71）
- 行 22070：天気図（気象庁の速報天気図・予想天気図）（13）
- 行 22212：AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）（4）

## 起動の内訳の計測（v4.185.0・#227）

行 3358〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `BOOT_LS_LOG` 📝 | 定数 | 3369 | 2：`bootSave`、`loadBootLog` |
| `BOOT_SS_HOP` 📝 | 定数 | 3370 | 1：（トップレベル） |
| `BOOT_LOG_KEEP` 📝 | 定数 | 3371 | 1：`bootLogPush` |
| `BOOT_HOP_MAX_MS` | 定数 | 3372 | 1：（トップレベル） |
| `bootTime` 📝 | 状態 | 3373 | 9：`bootAmend`、`bootAskSwEntry`、`bootFinish`、`bootMark`、`bootOut`、`bootRecord` ほか3 |
| `bootHopExtras` 📝 | 関数 | 3377 | 1：（トップレベル） |
| `bootAcceptSwEntry` 📝 | 関数 | 3397 | 1：`bootAskSwEntry` |
| `bootMark` 📝 | 関数 | 3411 | 4：`applyWeatherJson`、`fetchWeather`、`render`、（トップレベル） |
| `bootOrigin` 📝 | 関数 | 3416 | 3：`bootAskSwEntry`、`bootRecord`、（トップレベル） |

## STATE

行 3438〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `state` 📝 | 状態 | 3441 | 87：`MAP3D_FADE`、`applyPressWindow`、`applyRange`、`applySupplemental`、`applyWeatherJson`、`buildCharts` ほか81 |
| `PAST_HOURS` 📝 | 定数 | 3459 | 1：`applyRange` |
| `WIND_LEVELS` 📝 | 定数 | 3474 | 3：`pickWindSource`、`windInterpLevels`、`windLevelFor` |
| `windLevelFor` 📝 | 関数 | 3478 | 1：`pickWindSource` |
| `pickWindSource` 📝 | 関数 | 3494 | 3：`applyWeatherJson`、`buildRanking`、`fetchRankData` |
| `windSourceLabel` 📝 | 関数 | 3509 | 1：`windTraceLabel` |
| `GSM_LEVELS` 📝 | 定数 | 3539 | 1：`fetchRankData` |
| `WIND_INTERP_EXTRA` | 定数 | 3541 | 1：`windInterpLevels` |
| `windInterpLevels` 📝 | 関数 | 3542 | 3：`fetchRankData`、`summitWindAt`、`wxForecastUrl` |
| `MSM_BLEND_HOURS` | 定数 | 3545 | 1：`windModelPhases` |
| `MSM_ONLY_PROBE_LEVELS` | 定数 | 3555 | 3：`SNOW_HINT`、`THUNDER_HINT`、`windModelPhases` |
| `windModelPhases` 📝 | 関数 | 3556 | 3：`makeHintEngine`、`processData`、`windRecHydrate` |
| `summitWindAt` 📝 | 関数 | 3571 | 1：`processData` |
| `gradeOf` 📝 | 関数 | 3612 | 3：`drawScrubber`、`judgePeakDay`、`updatePopup` |
| `windTraceLabel` 📝 | 関数 | 3618 | 1：`updatePopup` |
| `THRESH` 📝 | 定数 | 3631 | 3：`drawWindOverlay`、`judgeBreakdown`、`judgePoint` |

## OFFLINE WEATHER CACHE（圏外で、直近に取れた予報を出す）

行 3640〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX_DB_NAME` | 定数 | 3664 | 1：`wxDb` |
| `WX_STORE` | 定数 | 3665 | 3：`trimWxCache`、`wxDb`、`wxStore` |
| `WX_WIND_STORE` | 定数 | 3666 | 4：`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxDb` |
| `WX_MAX_AGE_MS` 📝 | 定数 | 3667 | 6：`fetchWeather`、`renderFavPrefetch`、`setWxSource`、`trimWxCache`、`windRecord`、`windUseSaved` |
| `WX_STALE_MS` 📝 | 定数 | 3668 | 3：`fetchWeather`、`setWxSource`、`windSavedNote` |
| `WX_MAX_BYTES` 📝 | 定数 | 3672 | 1：`trimWxCache` |
| `WX_MAX_ENTRIES` 📝 | 定数 | 3673 | 1：`trimWxCache` |
| `WX_NEAR_KM` 📝 | 定数 | 3677 | 1：`loadWxCache` |
| `wxDb` 📝 | 関数 | 3680 | 1：`wxStore` |
| `wxReq` 📝 | 関数 | 3696 | 10：`gpxLoadRoutes`、`loadWxCache`、`prefetchFavs`、`recGet`、`recLoadList`、`recReadPoints` ほか4 |
| `wxStore` 📝 | 関数 | 3704 | 6：`loadWxCache`、`prefetchFavs`、`trimWxCache`、`windUseSaved`、`wxRecordExact`、`wxUpdate` |
| `wxKey` 📝 | 関数 | 3710 | 4：`loadWxCache`、`saveWxCache`、`saveWxSupplemental`、`wxRecordExact` |
| `wxUpdate` 📝 | 関数 | 3720 | 2：`saveWxCache`、`saveWxSupplemental` |
| `wxRecSize` 📝 | 関数 | 3741 | 4：`prefetchFavs`、`saveWxCache`、`saveWxSupplemental`、`trimWxCache` |
| `saveWxCache` 📝 | 関数 | 3744 | 2：`fetchWeather`、`prefetchFavs` |
| `saveWxSupplemental` 📝 | 関数 | 3766 | 2：`fetchSupplemental`、`prefetchFavs` |
| `loadWxCache` 📝 | 関数 | 3776 | 1：`fetchWeather` |
| `trimWxCache` 📝 | 関数 | 3801 | 2：`prefetchFavs`、`saveWxCache` |
| `wxAgeText` 📝 | 関数 | 3836 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `wxStampText` 📝 | 関数 | 3844 | 3：`renderFavPrefetch`、`setWxSource`、`windSavedNote` |
| `setWxSource` 📝 | 関数 | 3857 | 2：`fetchWeather`、（HTML） |

## DATA FETCH

行 3882〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `FORECAST_MODELS` 📝 | 定数 | 3897 | 6：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`openModelSheet`、`switchModel`、`updateModelChip` |
| `DEFAULT_MODEL` 📝 | 定数 | 3903 | 11：`applyWeatherJson`、`fetchWeather`、`forecastModel`、`loadWxCache`、`openModelSheet`、`prefetchFavs` ほか5 |
| `forecastModel` 📝 | 関数 | 3905 | 5：`fetchWeather`、`prefetchFavs`、`processData`、`switchModel`、`updateModelChip` |
| `updateModelChip` 📝 | 関数 | 3912 | 3：`applyWeatherJson`、`switchModel`、（HTML） |
| `openModelSheet` 📝 | 関数 | 3924 | 1：（HTML） |
| `closeModelSheet` | 関数 | 3945 | 3：`switchModel`、（HTML）、（トップレベル） |
| `showModelNote` 📝 | 関数 | 3949 | 2：`switchModel`、（HTML） |
| `hideModelNote` | 関数 | 3957 | 3：`showModelNote`、`switchModel`、（HTML） |
| `switchModel` 📝 | 関数 | 3963 | 1：`openModelSheet` |
| `wxForecastUrl` 📝 | 関数 | 3997 | 2：`fetchWeather`、`prefetchFavs` |
| `WX_SOFT_MS` 📝 | 定数 | 4002 | 1：`fetchWeather` |
| `fetchWeather` 📝 | 関数 | 4004 | 8：`fetchGPS`、`gotoPeak`、`pickMapPoint`、`pickPinPoint`、`renderFavList`、`selectFav` ほか2 |
| `weatherJsonUsable` | 関数 | 4124 | 2：`fetchWeather`、`prefetchFavs` |
| `applyWeatherJson` 📝 | 関数 | 4129 | 1：`fetchWeather` |
| `CLOUD_LEVELS` 📝 | 定数 | 4166 | 2：`applySupplemental`、`fetchSupplementalHourly` |
| `fetchSupplemental` 📝 | 関数 | 4173 | 1：`fetchWeather` |
| `fetchSupplementalHourly` 📝 | 関数 | 4182 | 2：`fetchSupplemental`、`prefetchFavs` |
| `applySupplemental` 📝 | 関数 | 4205 | 2：`fetchSupplemental`、`fetchWeather` |
| `isoHour` 📝 | 関数 | 4227 | 4：`cloudProfileAt`、`ensureWindField`、`makeHintEngine`、`terrainVerifyCols` |
| `cloudProfileAt` 📝 | 関数 | 4231 | 1：`buildCloudRaster` |
| `cloudSlopes` 📝 | 関数 | 4245 | 1：`buildCloudRaster` |
| `cloudAt` 📝 | 関数 | 4264 | 1：`buildCloudRaster` |
| `indexOfNow` 📝 | 関数 | 4281 | 3：`applyRange`、`radarNoteText`、`updateRainOutlook` |
| `applyRange` 📝 | 関数 | 4290 | 1：`applyWeatherJson` |
| `aheadHour` | 関数 | 4321 | 1：`processData` |
| `GUST_FACTOR` | 定数 | 4335 | 2：`summitGust`、`summitGustRange` |
| `GUST_FACTOR_SD` | 定数 | 4336 | 1：`summitGustRange` |
| `GUST_MIN_WIND` | 定数 | 4337 | 2：`summitGust`、`summitGustRange` |
| `summitGust` | 関数 | 4338 | 1：`processData` |
| `summitGustRange` | 関数 | 4343 | 1：`processData` |
| `processData` 📝 | 関数 | 4348 | 2：`applyWeatherJson`、`buildRanking` |

## GPS

行 4394〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `fetchGPS` 📝 | 関数 | 4397 | 2：`setLocateMode`、（HTML） |
| `reverseGeocode` 📝 | 関数 | 4422 | 3：`fetchGPS`、`pickPinPoint`、（トップレベル） |

## RENDER MASTER

行 4431〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `render` 📝 | 関数 | 4438 | 1：`applyWeatherJson` |
| `updateLocationName` 📝 | 関数 | 4468 | 1：`render` |
| `FAV_STEP` | 定数 | 4475 | 5：`centerActiveChip`、`favPos`、`layoutFavRotary`、`spinToIndex`、（トップレベル） |
| `FAV_ANGLE` 📝 | 定数 | 4477 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_R` 📝 | 定数 | 4478 | 2：`layoutFavRotary`、`updateFavRotaryTransforms` |
| `FAV_CYCLES` 📝 | 定数 | 4491 | 3：`favTargetPos`、`layoutFavRotary`、（トップレベル） |
| `FAV_CYCLE_MIN` | 定数 | 4492 | 1：`favCircular` |
| `favCount` | 関数 | 4493 | 4：`centeredChip`、`favCircular`、`favTargetPos`、（トップレベル） |
| `favCircular` | 関数 | 4494 | 4：`favTargetPos`、`favWrapD`、`layoutFavRotary`、（トップレベル） |
| `favWrapD` 📝 | 関数 | 4496 | 2：`centeredChip`、`updateFavRotaryTransforms` |
| `favTargetPos` 📝 | 関数 | 4502 | 2：`centerActiveChip`、`spinToIndex` |
| `sameLoc` 📝 | 関数 | 4512 | 13：`assignSpot`、`currentFavChip`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`renderFavRotary` ほか7 |
| `distKm` | 関数 | 4521 | 3：`renderFavList`、`sortedFavs`、`wdPlan` |
| `sortedFavs` | 関数 | 4527 | 2：`favRotaryItems`、`renderFavList` |
| `fmtKm` | 関数 | 4534 | 1：`renderFavList` |
| `favRotaryItems` 📝 | 関数 | 4536 | 1：`renderFavRotary` |
| `SPOTS` 📝 | 定数 | 4551 | 7：`SPOT_KINDS`、`goSpot`、`loadSpot`、`renderFavList`、`saveSpot`、`toggleFavStar` ほか1 |
| `SPOT_KINDS` | 定数 | 4555 | 7：`assignSpot`、`favRotaryItems`、`migrateSpotsOutOfFavs`、`renderFavList`、`toggleFavStar`、`updateFavRotaryTransforms` ほか1 |
| `loadSpot` 📝 | 関数 | 4556 | 11：`assignSpot`、`favRotaryItems`、`goSpot`、`loadHome`、`migrateSpotsOutOfFavs`、`releaseSpot` ほか5 |
| `saveSpot` 📝 | 関数 | 4562 | 3：`assignSpot`、`releaseSpot`、`saveHome` |
| `returnToFavs` | 関数 | 4574 | 2：`assignSpot`、`releaseSpot` |
| `assignSpot` | 関数 | 4579 | 2：`goSpot`、`renderFavList` |
| `releaseSpot` | 関数 | 4590 | 1：`renderFavList` |
| `migrateSpotsOutOfFavs` | 関数 | 4595 | 1：（トップレベル） |
| `goSpot` 📝 | 関数 | 4602 | 3：`goHome`、`renderFavList`、（HTML） |
| `updateSpotButtons` 📝 | 関数 | 4612 | 2：`saveSpot`、（トップレベル） |
| `loadHome` | 関数 | 4624 | 0 |
| `saveHome` | 関数 | 4625 | 0 |
| `goHome` | 関数 | 4626 | 0 |
| `currentFavChip` | 関数 | 4630 | 1：`centerActiveChip` |
| `favPos` | 関数 | 4636 | 4：`centeredChip`、`favTargetPos`、`updateFavRotaryTransforms`、（トップレベル） |
| `renderFavRotary` 📝 | 関数 | 4641 | 5：`renderFavList`、`saveCurrentAsFav`、`saveSpot`、`toggleFavStar`、`updateLocationName` |
| `layoutFavRotary` 📝 | 関数 | 4687 | 4：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、（トップレベル） |
| `updateFavRotaryTransforms` 📝 | 関数 | 4722 | 5：`centerActiveChip`、`layoutFavRotary`、`renderFavRotary`、`spinToIndex`、（トップレベル） |
| `spinToIndex` 📝 | 関数 | 4757 | 1：`renderFavRotary` |
| `centerActiveChip` 📝 | 関数 | 4770 | 5：`moveFavRotaryTo`、`renderFavRotary`、`restoreFavRotary`、`selectFav`、（トップレベル） |
| `toggleFavStar` 📝 | 関数 | 4788 | 1：（HTML） |
| `updateFavStar` 📝 | 関数 | 4800 | 1：`renderFavRotary` |
| `FAV_GO_ZOOM` | 定数 | 4812 | 1：`selectFav` |
| `LOCATE_GO_ZOOM` 📝 | 定数 | 4817 | 3：`MAP3D_CAM_MS`、`fetchGPS`、`locateFlyToMe` |
| `SEARCH_GO_ZOOM` 📝 | 定数 | 4818 | 3：`pickMtn`、`renderMapResults`、`renderSearchHist` |
| `selectFav` 📝 | 関数 | 4820 | 3：`goSpot`、`spinToIndex`、（トップレベル） |
| `centeredChip` 📝 | 関数 | 4832 | 1：（トップレベル） |

## HUD

行 4903〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DOW_JP` | 定数 | 4906 | 4：`drawScrubber`、`mapTimeLabel`、`updateDateBadge`、`updatePopup` |
| `HOLIDAY_FIXED` | 定数 | 4912 | 1：`jpHolidayBase` |
| `HOLIDAY_NTH` | 定数 | 4918 | 1：`jpHolidayBase` |
| `nthMondayDate` 📝 | 関数 | 4921 | 1：`jpHolidayBase` |
| `equinoxDate` 📝 | 関数 | 4926 | 1：`jpHolidayBase` |
| `jpHolidayBase` 📝 | 関数 | 4931 | 1：`jpHoliday` |
| `jpHoliday` 📝 | 関数 | 4942 | 3：`drawScrubber`、`isRestDay`、`updateDateBadge` |
| `isRestDay` 📝 | 関数 | 4962 | 1：`drawScrubber` |
| `updateDateBadge` 📝 | 関数 | 4967 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `rainWord` 📝 | 関数 | 4983 | 1：`updatePopup` |
| `windWord` 📝 | 関数 | 4991 | 1：`updatePopup` |
| `LEAD_SHOW_H` | 定数 | 5009 | 1：`forecastLead` |
| `LEAD_LOW_H` | 定数 | 5010 | 1：`forecastLead` |
| `forecastLead` | 関数 | 5011 | 3：`fillReliability`、`refreshRanking`、`updatePopup` |
| `forecastLeadText` | 関数 | 5021 | 2：`refreshRanking`、`updatePopup` |
| `LEAD_TITLE` | 定数 | 5026 | 2：`refreshRanking`、`updatePopup` |
| `JMA_FORECAST_BASE` | 定数 | 5042 | 1：`loadReliability` |
| `RELIABILITY_TTL_MS` | 定数 | 5043 | 1：`loadReliability` |
| `RELIABILITY_LABEL` | 定数 | 5044 | 1：`fillReliability` |
| `PEAK_MATCH_DEG` | 定数 | 5052 | 1：`peakAt` |
| `peakAt` | 関数 | 5053 | 1：`fillReliability` |
| `loadReliability` | 関数 | 5067 | 1：`fillReliability` |
| `fillReliability` | 関数 | 5095 | 1：`updatePopup` |
| `updateLegendValues` | 関数 | 5139 | 1：`updatePopup` |
| `updatePopup` 📝 | 関数 | 5155 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`setSelectedIndex`、（トップレベル） |
| `positionPopupAt` 📝 | 関数 | 5234 | 2：`selectFromPointer`、（トップレベル） |
| `POPUP_HOME` 📝 | 定数 | 5249 | 1：`resetPopupPosition` |
| `resetPopupPosition` 📝 | 関数 | 5250 | 2：`render`、（トップレベル） |

## ABC JUDGMENT

行 5271〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GRADE_COL` 📝 | 定数 | 5276 | 4：`drawAreas`、`drawCloudPrecip`、`drawFeelBand`、`drawScrubber` |
| `GRADE_COL_NONE` 📝 | 定数 | 5277 | 2：`drawAreas`、`drawScrubber` |
| `abcScore` 📝 | 関数 | 5279 | 2：`judgeBreakdown`、`judgePoint` |
| `abcScoreInv` 📝 | 関数 | 5285 | 2：`judgeBreakdown`、`judgePoint` |
| `judgePoint` 📝 | 関数 | 5292 | 1：`gradeOf` |
| `judgeBreakdown` 📝 | 関数 | 5336 | 3：`drawCloudPrecip`、`drawFeelBand`、`updatePopup` |

## CHARTS (uPlot)  ── 1日≒1画面の広い時間軸を横スクロール。

行 5350〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `CHART_H_SKY` | 定数 | 5356 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_CLOUD` | 定数 | 5357 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_WIND` | 定数 | 5358 | 5：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter`、`drawAxisGutterRight` |
| `CHART_H_PRESS` | 定数 | 5359 | 4：`buildCharts`、`chartsTotalH`、`computeChartHeights`、`drawAxisGutter` |
| `chartsTotalH` 📝 | 関数 | 5360 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `computeChartHeights` 📝 | 関数 | 5362 | 1：`buildCharts` |
| `ALT_TOP` | 定数 | 5371 | 3：`altFrac`、`buildCloudRaster`、`drawCloudPrecip` |
| `ALT_TICKS` | 定数 | 5372 | 2：`drawAxisGutterRight`、`drawCloudPrecip` |
| `altFrac` | 関数 | 5376 | 3：`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight` |
| `niceRange` 📝 | 関数 | 5381 | 1：`buildCharts` |
| `PADDING_L` 📝 | 定数 | 5390 | 11：`buildCharts`、`chartTotalW`、`drawAxisGutter`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか5 |
| `PADDING_R` 📝 | 定数 | 5391 | 7：`buildCharts`、`chartTotalW`、`drawAxisGutterRight`、`drawCloudOverlay`、`drawCloudPrecip`、`drawDayBackground` ほか1 |
| `MODEL_BAND_H` | 定数 | 5397 | 3：`SKY_TOP_PAD`、`drawModelBand`、`drawTempOverlay` |
| `SKY_TOP_PAD` 📝 | 定数 | 5398 | 3：`buildCharts`、`drawAxisGutter`、`drawTempOverlay` |
| `FEEL_BAND_H` | 定数 | 5406 | 3：`buildCharts`、`drawAxisGutter`、`drawFeelBand` |
| `FORECAST_HOURS` | 定数 | 5407 | 2：`HOURS`、`applyRange` |
| `HOURS` | 定数 | 5408 | 12：`applyRange`、`buildCharts`、`chartTotalW`、`cursorX`、`dayBandsFracs`、`drawDayBackground` ほか6 |
| `TIME_AXIS_H` | 定数 | 5409 | 6：`buildCharts`、`cloudPlotBox`、`drawAxisGutter`、`drawAxisGutterRight`、`drawFeelBand`、`drawPressOverlay` |
| `HOURS_PER_SCREEN` | 定数 | 5410 | 1：`hoursPerScreen` |
| `WIDE_GRAPH_MQ` 📝 | 定数 | 5412 | 2：`isWideGraph`、（トップレベル） |
| `HOURS_PER_SCREEN_WIDE` | 定数 | 5413 | 1：`hoursPerScreen` |
| `isWideGraph` 📝 | 関数 | 5414 | 5：`buildCharts`、`hoursPerScreen`、`openMap`、`updateParticles`、（トップレベル） |
| `hoursPerScreen` 📝 | 関数 | 5417 | 2：`buildCharts`、`pressWindowFor` |
| `SCRUB_POS` | 定数 | 5418 | 2：`cursorX`、`scrollToIndex` |
| `PX_RATIO` | 定数 | 5419 | 3：`buildCharts`、`drawAxisGutter`、`drawAxisGutterRight` |
| `chartTotalW` 📝 | 関数 | 5427 | 5：`buildCharts`、`chartMaxOffset`、`cursorX`、`drawScrubber`、`layoutScrubber` |
| `idxToX` 📝 | 関数 | 5430 | 5：`cursorX`、`drawScrubber`、`indexScreenX`、`positionScrubLine`、`scrollToIndex` |
| `canvasRatio` 📝 | 関数 | 5433 | 9：`cloudPlotBox`、`drawDayBackground`、`drawFreezingLine`、`drawNowMarker`、`drawPressOverlay`、`drawTempOverlay` ほか3 |
| `buildCharts` 📝 | 関数 | 5435 | 5：`applySupplemental`、`refreshRadarCheck`、`render`、`updateElevationLabel`、（トップレベル） |
| `PRESS_LINE_FRAC` | 定数 | 5610 | 2：`drawPressOverlay`、`pressGutterLayout` |
| `PRESS_BAR_MAX` | 定数 | 5611 | 1：`drawPressOverlay` |
| `PRESS_BOMB_DP` | 定数 | 5612 | 1：`pressBombIndices` |
| `PRESS_WIN_MIN_HPA` | 定数 | 5624 | 1：`pressWindowFor` |
| `PRESS_WIN_PAD` | 定数 | 5625 | 1：`pressWindowFor` |
| `PRESS_WIN_COARSE` | 定数 | 5626 | 1：`updatePressWindow` |
| `PRESS_WIN_FINE` | 定数 | 5627 | 1：`updatePressWindow` |
| `PRESS_WIN_SETTLE_MS` | 定数 | 5628 | 1：`updatePressWindow` |
| `pressWindowFor` 📝 | 関数 | 5631 | 2：`applyPressWindow`、`buildCharts` |
| `applyPressWindow` 📝 | 関数 | 5649 | 1：`updatePressWindow` |
| `updatePressWindow` 📝 | 関数 | 5661 | 1：`setSelectedIndex` |
| `pressSegStyle` 📝 | 関数 | 5673 | 1：`drawPressOverlay` |
| `drawPressBomb` 📝 | 関数 | 5682 | 1：`drawPressOverlay` |
| `pressBombIndices` 📝 | 関数 | 5701 | 1：`drawPressOverlay` |
| `drawPressOverlay` 📝 | 関数 | 5716 | 1：`buildCharts` |
| `pressGutterLayout` 📝 | 関数 | 5825 | 1：`drawAxisGutter` |
| `drawAxisGutter` 📝 | 関数 | 5836 | 2：`applyPressWindow`、`buildCharts` |
| `drawAxisGutterRight` 📝 | 関数 | 5961 | 1：`drawAxisGutter` |
| `dayBandsFracs` 📝 | 関数 | 6020 | 4：`drawDayBackground`、`drawScrubber`、`isNightIdx`、`nightBandsFracs` |
| `NIGHT_RGB` | 定数 | 6038 | 1：`paintNightOverlay` |
| `NIGHT_ALPHA_NEW` | 定数 | 6042 | 1：`nightAlphaAt` |
| `NIGHT_ALPHA_FULL` | 定数 | 6043 | 1：`nightAlphaAt` |
| `moonIllum` 📝 | 関数 | 6045 | 1：`nightAlphaAt` |
| `nightAlphaAt` 📝 | 関数 | 6048 | 1：`paintNightOverlay` |
| `softEdgePx` 📝 | 関数 | 6052 | 2：`drawDayBackground`、`paintNightOverlay` |
| `softGradient` 📝 | 関数 | 6055 | 2：`drawDayBackground`、`paintNightOverlay` |
| `nightBandsFracs` 📝 | 関数 | 6068 | 1：`paintNightOverlay` |
| `paintNightOverlay` 📝 | 関数 | 6082 | 2：`drawCloudPrecip`、`drawDayBackground` |
| `drawDayBackground` 📝 | 関数 | 6097 | 1：`buildCharts` |
| `drawTimeLabels` 📝 | 関数 | 6140 | 5：`drawCloudOverlay`、`drawPressOverlay`、`drawTempOverlay`、`drawTimeLabelsHook`、`drawWindOverlay` |
| `drawTimeLabelsHook` | 関数 | 6154 | 0 |
| `CLOUD_RGB` 📝 | 定数 | 6168 | 1：`buildCloudRaster` |
| `SKY_TOP` 📝 | 定数 | 6171 | 1：`drawCloudPrecip` |
| `SKY_BOTTOM` 📝 | 定数 | 6172 | 1：`drawCloudPrecip` |
| `CLOUD_ROWS` 📝 | 定数 | 6173 | 1：`buildCloudRaster` |
| `CLOUD_SUB` 📝 | 定数 | 6174 | 1：`buildCloudRaster` |
| `cloudAlpha` 📝 | 関数 | 6176 | 1：`buildCloudRaster` |
| `buildCloudRaster` 📝 | 関数 | 6185 | 1：`cloudRasterFor` |
| `cloudRasterFor` 📝 | 関数 | 6226 | 1：`drawCloudPrecip` |
| `cloudPlotBox` 📝 | 関数 | 6235 | 2：`drawCloudOverlay`、`drawCloudPrecip` |
| `drawCloudPrecip` 📝 | 関数 | 6242 | 1：`buildCharts` |
| `drawCloudOverlay` 📝 | 関数 | 6407 | 1：`buildCharts` |
| `FEEL_STOPS` | 定数 | 6452 | 1：`feelColor` |
| `feelColor` | 関数 | 6462 | 1：`drawFeelBand` |
| `drawFeelBand` | 関数 | 6481 | 1：`drawTempOverlay` |
| `FREEZING_LINE_COLOR` | 定数 | 6522 | 2：`drawAxisGutter`、`drawFreezingLine` |
| `COLD_ZONE_STOPS` | 定数 | 6530 | 1：`coldZoneRgba` |
| `coldZoneRgba` | 関数 | 6537 | 1：`drawColdZone` |
| `drawColdZone` | 関数 | 6548 | 1：`drawFreezingLine` |
| `drawFreezingLine` 📝 | 関数 | 6565 | 1：`buildCharts` |
| `MODEL_BAND_STYLE` | 定数 | 6587 | 1：`drawModelBand` |
| `modelBandSegments` 📝 | 関数 | 6593 | 1：`drawModelBand` |
| `drawModelBand` 📝 | 関数 | 6602 | 1：`drawTempOverlay` |
| `drawTempOverlay` 📝 | 関数 | 6630 | 1：`buildCharts` |
| `drawWindOverlay` 📝 | 関数 | 6713 | 1：`buildCharts` |
| `drawWindArrow` 📝 | 関数 | 6761 | 1：`drawWindOverlay` |
| `nowIndexFrac` 📝 | 関数 | 6778 | 7：`drawNowMarker`、`drawScrubber`、`jumpToNow`、`mapTimeLabel`、`mapTimeNow`、`updateMapTime` ほか1 |
| `drawNowMarker` 📝 | 関数 | 6786 | 1：`buildCharts` |
| `updateNowButton` 📝 | 関数 | 6809 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `jumpToNow` 📝 | 関数 | 6815 | 1：（HTML） |

## SKY COLOR HELPER

行 6831〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `getSkyColor` 📝 | 関数 | 6834 | 0 |

## WEATHER EMOJI

行 6855〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WX` | 定数 | 6864 | 5：`drawWeatherGlyph`、`wxBolt`、`wxDrops`、`wxMoon`、`wxSun` |
| `wxSun` 📝 | 関数 | 6871 | 1：`drawWeatherGlyph` |
| `SYNODIC_MONTH` | 定数 | 6890 | 1：`moonPhase` |
| `NEW_MOON_EPOCH` | 定数 | 6891 | 1：`moonPhase` |
| `moonPhase` 📝 | 関数 | 6892 | 2：`drawWeatherGlyph`、`moonIllum` |
| `wxMoon` 📝 | 関数 | 6901 | 1：`drawWeatherGlyph` |
| `wxCloud` 📝 | 関数 | 6923 | 1：`drawWeatherGlyph` |
| `wxDrops` 📝 | 関数 | 6936 | 1：`drawWeatherGlyph` |
| `wxBolt` 📝 | 関数 | 6949 | 1：`drawWeatherGlyph` |
| `drawWeatherGlyph` 📝 | 関数 | 6963 | 1：`drawTempOverlay` |
| `weatherEmoji` 📝 | 関数 | 7011 | 1：`updatePopup` |
| `isNightIdx` 📝 | 関数 | 7025 | 1：`drawTempOverlay` |

## PARTICLES (雨・雪エフェクト)

行 7030〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `particles` | 状態 | 7033 | 1：`updateParticles` |
| `updateParticles` 📝 | 関数 | 7036 | 3：`render`、`scrubFrame`、（トップレベル） |
| `makeParticle` 📝 | 関数 | 7089 | 1：`updateParticles` |
| `drawRaindrop` 📝 | 関数 | 7106 | 1：`updateParticles` |
| `drawSnowflake` 📝 | 関数 | 7114 | 1：`updateParticles` |

## 時刻選択

行 7121〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `chartMaxOffset` 📝 | 関数 | 7136 | 3：`cursorX`、`scrollToIndex`、`setChartOffset` |
| `setChartOffset` 📝 | 関数 | 7137 | 2：`scrubFrame`、`setScrollBoth` |
| `indexFromClientX` 📝 | 関数 | 7144 | 1：`selectFromPointer` |
| `indexScreenX` 📝 | 関数 | 7152 | 0 |
| `positionScrubLine` 📝 | 関数 | 7158 | 8：`animateScrollTo`、`applySupplemental`、`refreshRadarCheck`、`render`、`scrollToIndex`、`scrubFrame` ほか2 |
| `setSelectedIndex` 📝 | 関数 | 7179 | 4：`jumpToNow`、`scrubFrame`、`selectFromPointer`、`setMapTime` |
| `cursorX` 📝 | 関数 | 7195 | 2：`scrollToIndex`、`scrubberIndexFromScroll` |
| `scrollToIndex` 📝 | 関数 | 7217 | 3：`render`、`setSelectedIndex`、（トップレベル） |
| `setScrollBoth` 📝 | 関数 | 7237 | 2：`animateScrollTo`、`scrollToIndex` |
| `cancelScrollAnim` 📝 | 関数 | 7242 | 3：`animateScrollTo`、`scrollToIndex`、（トップレベル） |
| `animateScrollTo` 📝 | 関数 | 7248 | 1：`scrollToIndex` |
| `scrubberIndexFromScroll` 📝 | 関数 | 7280 | 1：`scrubFrame` |
| `mirrorScrollToScrubber` 📝 | 関数 | 7288 | 1：`layoutScrubber` |
| `layoutScrubber` 📝 | 関数 | 7298 | 2：`render`、（トップレベル） |
| `drawScrubber` 📝 | 関数 | 7311 | 1：`layoutScrubber` |
| `scrubFrame` 📝 | 関数 | 7409 | 1：（トップレベル） |
| `selectFromPointer` 📝 | 関数 | 7441 | 1：（トップレベル） |
| `TOUCH_AXIS_PX` | 定数 | 7450 | 1：（トップレベル） |

## MAP — レイヤー定義

行 7484〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP_ZOOM_MIN` 📝 | 定数 | 7489 | 2：`openMap`、`tileOpts` |
| `MAP_ZOOM_MAX` 📝 | 定数 | 7490 | 2：`openMap`、`tileOpts` |
| `MAP_BASES` 📝 | 定数 | 7493 | 3：`MAP3D_BASES`、`findBase`、`layerSectionDefs` |
| `MAP_BASE_DEFAULT` | 定数 | 7506 | 4：`applyBaseLayer`、`loadMapPrefs`、`mapPrefs`、`renderLayerPanel` |
| `TOCHIGI_CREDIT` | 定数 | 7510 | 1：`MAP_OVERLAYS` |
| `MAP_OVERLAYS` 📝 | 定数 | 7513 | 2：`findOverlay`、`usableOverlays` |
| `RRIM_SHADE` 📝 | 定数 | 7612 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_SLOPE` 📝 | 定数 | 7613 | 2：`RRIM_CONFLICTS`、`buildRrimLayers` |
| `RRIM_CONFLICTS` 📝 | 定数 | 7615 | 2：`sanitizeSetOverlays`、`toggleOverlay` |
| `AMEDAS_ELEMENTS` 📝 | 定数 | 7619 | 5：`amedasElementChips`、`amedasElementDef`、`drawAmedas`、`loadMapPrefs`、`sanitizeLayerSet` |
| `AMEDAS_ELEMENT_DEFAULT` | 定数 | 7626 | 2：`loadMapPrefs`、`mapPrefs` |
| `amedasElementDef` 📝 | 関数 | 7627 | 2：`drawAmedas`、`setAmedasElement` |
| `AMEDAS_DIR16` 📝 | 定数 | 7634 | 2：`amedasDirName`、`windDirName` |
| `amedasDirName` 📝 | 関数 | 7636 | 1：`drawAmedas` |
| `amedasDirDeg` 📝 | 関数 | 7637 | 1：`drawAmedas` |
| `MAP_LS_BASE` | 定数 | 7639 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OVERLAYS` | 定数 | 7640 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_CS_STRENGTH` | 定数 | 7641 | 1：`loadMapPrefs` |
| `MAP_LS_AMEDAS_EL` | 定数 | 7642 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_WIND_MODE` | 定数 | 7643 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_SAT_BAND` | 定数 | 7644 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_OPENS` 📝 | 定数 | 7645 | 2：`loadMapOpens`、`recordMapOpen` |
| `MAP_LS_BLEND` | 定数 | 7646 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_ORDER` | 定数 | 7648 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_LAYER_HIDDEN` | 定数 | 7649 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `MAP_LS_BASE_OPACITY` | 定数 | 7650 | 2：`loadMapPrefs`、`saveMapPrefs` |
| `LAYER_SECTIONS` | 定数 | 7651 | 2：`sanitizeLayerHiddenIds`、`sanitizeLayerOrder` |
| `MAP_BLEND_MODES` | 定数 | 7652 | 4：`blendChips`、`loadMapPrefs`、`sanitizeLayerSet`、`setOverlayBlend` |
| `MAP_BLEND_KINDS_EXCLUDED` | 定数 | 7655 | 1：`isBlendable` |
| `BLEND_HOST` | 定数 | 7658 | 2：`applyBlendHost`、`isBlendable` |
| `BLEND_DEFAULT` | 定数 | 7659 | 3：`applyLayerSet`、`blendOf`、`isLayerSetActive` |
| `isBlendable` | 関数 | 7660 | 9：`addTimedTileLayer`、`applyLayerSet`、`applyOverlays`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs` ほか3 |
| `blendOf` | 関数 | 7666 | 5：`applyBlendHost`、`blendChips`、`captureLayerSet`、`openMap`、`overlayPane` |
| `JMA_NOWCAST_BASE` 📝 | 定数 | 7674 | 3：`JMA_TIMES_PRECIP`、`JMA_TIMES_THUNDER`、`timedTileUrl` |
| `JMA_TIMES_PRECIP` 📝 | 定数 | 7677 | 1：`MAP_WEATHER` |
| `JMA_TIMES_THUNDER` 📝 | 定数 | 7678 | 1：`MAP_WEATHER` |
| `JMA_SAT_BASE` 📝 | 定数 | 7683 | 2：`JMA_TIMES_SAT`、`timedTileUrl` |
| `JMA_TIMES_SAT` 📝 | 定数 | 7684 | 1：`MAP_WEATHER` |
| `SAT_BANDS` 📝 | 定数 | 7694 | 2：`satBandDef`、`satBands` |
| `SAT_BAND_DEFAULT` | 定数 | 7708 | 2：`loadMapPrefs`、`mapPrefs` |
| `SAT_COMMON_HINT` | 定数 | 7713 | 1：`satBandChips` |
| `satBands` 📝 | 関数 | 7730 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`satBandChips`、`satBandDef` |
| `satBandDef` 📝 | 関数 | 7731 | 4：`applyWxBlend`、`satBandChips`、`setSatBand`、`timedTileUrl` |
| `WX_REFRESH_MS` 📝 | 定数 | 7736 | 1：`startWxRefresh` |
| `MAP_WEATHER` 📝 | 定数 | 7738 | 2：`findOverlay`、`usableWeather` |
| `findBase` 📝 | 関数 | 7798 | 7：`applyBaseLayer`、`loadMapPrefs`、`paintTileTrouble`、`renderLayerPanel`、`sanitizeLayerSet`、`setMapBase` ほか1 |
| `findOverlay` 📝 | 関数 | 7799 | 24：`applyLayerSet`、`applyOverlays`、`buildRrimLayers`、`captureLayerSet`、`isLayerSetActive`、`loadLayerSets` ほか18 |
| `usableOverlays` 📝 | 関数 | 7803 | 1：`layerSectionDefs` |
| `usableWeather` 📝 | 関数 | 7804 | 1：`layerSectionDefs` |
| `layerSectionDefs` 📝 | 関数 | 7807 | 4：`layerHiddenSummary`、`sanitizeLayerHiddenIds`、`sanitizeLayerOrder`、`sectionLayers` |
| `orderLayers` 📝 | 関数 | 7815 | 2：`sanitizeLayerOrder`、`sectionLayers` |
| `sanitizeLayerOrder` 📝 | 関数 | 7830 | 1：`loadMapPrefs` |
| `sanitizeLayerHiddenIds` 📝 | 関数 | 7842 | 1：`loadMapPrefs` |
| `loadMapPrefs` 📝 | 関数 | 7849 | 1：`openMap` |
| `saveMapPrefs` 📝 | 関数 | 7929 | 12：`applyLayerSet`、`moveLayer`、`resetLayerOrder`、`setAmedasElement`、`setBaseOpacity`、`setMapBase` ほか6 |

## MAP — 本体

行 7943〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `mapPrefs` 📝 | 状態 | 7948 | 38：`amedasElementChips`、`applyBaseLayer`、`applyLayerSet`、`applyOverlays`、`applyWxBlend`、`baseOpacity` ほか32 |
| `overlayTileLayers` | 状態 | 7953 | 8：`addTimedTileLayer`、`applyOverlays`、`paintThunderIcons`、`savedMapRead`、`setOverlayOpacity`、`sxSync` ほか2 |
| `tileOpts` 📝 | 関数 | 7956 | 4：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays`、`buildRrimLayers` |
| `baseOpacity` 📝 | 関数 | 7973 | 9：`applyBaseLayer`、`applyLayerSet`、`captureLayerSet`、`isLayerSetActive`、`loadMapPrefs`、`mapPrefs` ほか3 |
| `paintBaseFaded` 📝 | 関数 | 7977 | 2：`applyBaseLayer`、`setBaseOpacity` |
| `setBaseOpacity` 📝 | 関数 | 7981 | 1：`renderLayerPanel` |
| `applyBaseLayer` 📝 | 関数 | 7991 | 3：`applyLayerSet`、`openMap`、`setMapBase` |
| `buildRrimLayers` 📝 | 関数 | 8006 | 1：`applyOverlays` |
| `CI_TERRAIN_URL` | 定数 | 8027 | 1：`DEM_SRC` |
| `CI_PRM` 📝 | 定数 | 8028 | 3：`CiMapLayerClass`、`ciComputeMain`、`ciRenderTile` |
| `CI_ZOOM_NOTE` | 定数 | 8029 | 0 |
| `DEM_SRC` 📝 | 定数 | 8032 | 7：`areaTile`、`csRenderTile`、`demFetchBlob`、`map3dDemElevFilled`、`map3dTenAt`、`map3dUrl` ほか1 |
| `CI_BLOB_MAX` | 定数 | 8038 | 2：`ciDecodeMain`、`demFetchBlob` |
| `ciStats` 📝 | 状態 | 8039 | 2：`ciComputeMain`、`ciRenderTile` |
| `decodeTochigiDem` 📝 | 関数 | 8042 | 3：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain` |
| `decodeGsiDem` 📝 | 関数 | 8050 | 4：`CI_WORKER_FNS`、`ciDecodeMain`、`ciWorkerMain`、`map3dDecode` |
| `ciGaussBlur` 📝 | 関数 | 8059 | 4：`CI_WORKER_FNS`、`computeCiTile`、`computeCsTile`、`computeSxTile` |
| `ciAcos` 📝 | 関数 | 8083 | 2：`CI_WORKER_FNS`、`computeCiTile` |
| `ciMetersPerPx` | 関数 | 8088 | 2：`ciRenderTile`、`csCompute` |
| `ciMargin` 📝 | 関数 | 8093 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciAssembleGrid` 📝 | 関数 | 8095 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCiTile` 📝 | 関数 | 8107 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `csMargin` 📝 | 関数 | 8149 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeCsTile` 📝 | 関数 | 8152 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `sxMargin` 📝 | 関数 | 8176 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `computeSxTile` 📝 | 関数 | 8180 | 3：`CI_WORKER_FNS`、`ciComputeMain`、`ciWorkerMain` |
| `ciWorkerMain` 📝 | 関数 | 8203 | 1：`getCiWorker` |
| `CI_WORKER_FNS` 📝 | 定数 | 8240 | 1：`getCiWorker` |
| `getCiWorker` 📝 | 関数 | 8244 | 2：`ciRenderTile`、`csCompute` |
| `ciBreakWorker` 📝 | 関数 | 8264 | 1：`getCiWorker` |
| `ciTileKey` 📝 | 関数 | 8275 | 9：`areaTile`、`ciRenderTile`、`csGather`、`csRender1m`、`demFetchBlob`、`map3dDemElev` ほか3 |
| `demFetchBlob` 📝 | 関数 | 8279 | 3：`ciFetchBlob`、`csGather`、`map3dOvTile` |
| `ciFetchBlob` 📝 | 関数 | 8295 | 1：`ciRenderTile` |
| `ciDecodeMain` 📝 | 関数 | 8300 | 1：`ciComputeMain` |
| `ciComputeMain` 📝 | 関数 | 8313 | 2：`ciRenderTile`、`csCompute` |
| `ciRenderTile` 📝 | 関数 | 8333 | 2：`CiMapLayerClass`、`map3dOvTile` |
| `ciCancel` 📝 | 関数 | 8355 | 2：`applyOverlays`、`map3dOvTile` |
| `CS_PRM` 📝 | 定数 | 8369 | 3：`CsLayerClass`、`csCompute`、`csCropPart` |
| `CS_PRM_1M` 📝 | 定数 | 8373 | 1：`csRender1m` |
| `CS_MISS_KEY` | 定数 | 8374 | 3：`csMissAny`、`csMissLoad`、`csMissMark` |
| `CS_MISS1A_KEY` 📝 | 定数 | 8375 | 2：`csRender1m`、`saveArea` |
| `csStats` 📝 | 状態 | 8378 | 2：`csCompute`、`csPushTime` |
| `CS_SRC_STAT` | 定数 | 8379 | 1：`csCompute` |
| `csPushTime` | 関数 | 8380 | 2：`csCompute`、`csGather` |
| `csMissLoad` | 関数 | 8381 | 3：`csMissAny`、`csMissMark`、`savedMapCells` |
| `csMissMark` | 関数 | 8384 | 6：`csRender1m`、`csRenderTile`、`map3dDemElev`、`saveArea`、`sxRenderTile`、`tripFetchBatch` |
| `csMissAny` | 関数 | 8393 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `csNetError` | 関数 | 8402 | 4：`csParent`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csGather` 📝 | 関数 | 8404 | 5：`csParent`、`csRender1m`、`csRenderTile`、`sxParent`、`sxRenderTile` |
| `csCompute` 📝 | 関数 | 8416 | 4：`csParent`、`csRender1m`、`csRenderTile`、`sxComputeCached` |
| `csParent` 📝 | 関数 | 8437 | 1：`csRenderTile` |
| `csCropPart` 📝 | 関数 | 8451 | 2：`csRenderTile`、`csStretch15` |
| `csZ15` 📝 | 関数 | 8465 | 1：`csStretch15` |
| `csStretch15` 📝 | 関数 | 8474 | 1：`csRender1m` |
| `csRender1m` 📝 | 関数 | 8480 | 1：`csRenderTile` |
| `csRenderTile` 📝 | 関数 | 8494 | 3：`CsLayerClass`、`csZ15`、`map3dOvTile` |
| `SX_PRM` | 定数 | 8525 | 3：`SxLayerClass`、`sxPrm`、`sxRenderTile` |
| `SX_DMAX` | 定数 | 8526 | 3：`setWindExpDmax`、`windExpLoad`、`windExpSettings` |
| `SX_COLOR` | 定数 | 8528 | 2：`sxColorize`、`windExpSettings` |
| `SX_WEAK_MS` | 定数 | 8529 | 1：`windExpInfoText` |
| `SX_DIR16` | 定数 | 8530 | 3：`wdInfoText`、`windExpInfoText`、`windExpSettings` |
| `sxStats` | 状態 | 8531 | 1：`sxComputeCached` |
| `windExp` 📝 | 状態 | 8533 | 16：`MAP_OVERLAYS`、`SxLayerClass`、`WINDEXP_KEY`、`applyOverlays`、`isBlendable`、`refreshWeatherPoints` ほか10 |
| `WINDEXP_KEY` | 定数 | 8534 | 2：`windExpLoad`、`windExpSave` |
| `windExpLoad` | 関数 | 8535 | 1：（トップレベル） |
| `windExpSave` | 関数 | 8542 | 2：`setWindExpDmax`、`setWindExpMode` |
| `windExpDir` 📝 | 関数 | 8548 | 3：`applyOverlays`、`sxSync`、`windExpSettings` |
| `windExpInfoText` | 関数 | 8554 | 2：`sxSync`、`windExpSettings` |
| `sxColorize` 📝 | 関数 | 8564 | 1：`SxLayerClass` |
| `sxCropQuarter` 📝 | 関数 | 8578 | 1：`sxRenderTile` |
| `sxCacheGet` | 関数 | 8591 | 1：`sxComputeCached` |
| `sxCacheSet` | 関数 | 8592 | 1：`sxComputeCached` |
| `sxPrm` | 関数 | 8593 | 1：`sxComputeCached` |
| `sxComputeCached` | 関数 | 8594 | 2：`sxParent`、`sxRenderTile` |
| `sxParent` 📝 | 関数 | 8603 | 1：`sxRenderTile` |
| `sxRenderTile` 📝 | 関数 | 8617 | 1：`SxLayerClass` |
| `sxSync` 📝 | 関数 | 8639 | 3：`refreshWeatherPoints`、`setWindExpDmax`、`setWindExpMode` |
| `setWindExpMode` | 関数 | 8649 | 1：`windExpSettings` |
| `setWindExpDmax` | 関数 | 8653 | 1：`windExpSettings` |
| `windExpSettings` 📝 | 関数 | 8658 | 1：`renderLayerPanel` |
| `WIND_TABLE_AREAS` 📝 | 定数 | 8676 | 1：`wdTablesFor` |
| `WD` 📝 | 定数 | 8677 | 1：`wdPlan` |
| `wd` | 状態 | 8679 | 3：`wdSetInfo`、`wdSync`、`windDownSettings` |
| `wdDecodePng` 📝 | 関数 | 8681 | 1：`wdLoadTable` |
| `wdLoadTable` 📝 | 関数 | 8691 | 1：`wdTablesFor` |
| `wdDirWeights` 📝 | 関数 | 8707 | 1：`wdPlan` |
| `wdInterp` | 関数 | 8712 | 1：`wdPlan` |
| `wdCell` 📝 | 関数 | 8714 | 2：`wdPlan`、`wdTablesFor` |
| `wdDistKm` | 関数 | 8719 | 1：`wdPlan` |
| `wdPlan` 📝 | 関数 | 8725 | 1：`wdSync` |
| `wdPaint` 📝 | 関数 | 8747 | 1：`wdSync` |
| `wdInfoText` | 関数 | 8757 | 2：`wdSync`、`windDownSettings` |
| `wdTablesFor` 📝 | 関数 | 8765 | 1：`wdSync` |
| `wdSync` 📝 | 関数 | 8775 | 1：`refreshWeatherPoints` |
| `WD_BLANK` | 定数 | 8800 | 2：`applyOverlays`、`wdClear` |
| `wdClear` | 関数 | 8802 | 1：`wdSync` |
| `wdSetInfo` | 関数 | 8806 | 1：`wdSync` |
| `windDownSettings` 📝 | 関数 | 8808 | 1：`renderLayerPanel` |
| `CiMapLayerClass` 📝 | 関数 | 8817 | 1：`applyOverlays` |
| `CsLayerClass` 📝 | 関数 | 8839 | 1：`applyOverlays` |
| `SxLayerClass` 📝 | 関数 | 8862 | 1：`applyOverlays` |
| `updateCiZoomNote` 📝 | 関数 | 8887 | 2：`applyOverlays`、`openMap` |
| `applyOverlays` 📝 | 関数 | 8898 | 3：`applyLayerSet`、`openMap`、`toggleOverlay` |
| `wxTimesPromises` | 状態 | 8956 | 2：`clearWxTimes`、`jmaTimesList` |
| `jmaTimesList` 📝 | 関数 | 8958 | 2：`jmaTimes`、`readNowcastSeriesRaw` |
| `latestObsTime` 📝 | 関数 | 8973 | 2：`jmaTimes`、`nowcastSeries` |
| `jmaTimes` 📝 | 関数 | 8981 | 1：`addTimedTileLayer` |
| `clearWxTimes` 📝 | 関数 | 8985 | 1：`refreshWeatherLayers` |
| `timedTileUrl` 📝 | 関数 | 8988 | 2：`addTimedTileLayer`、`readNowcastSeriesRaw` |
| `WX_DROP_MS` 📝 | 定数 | 9005 | 1：`addTimedTileLayer` |
| `dropStaleWxLayer` 📝 | 関数 | 9007 | 1：`addTimedTileLayer` |
| `dropAllStaleWxLayers` 📝 | 関数 | 9012 | 2：`applyOverlays`、`closeMap` |
| `wxPaneFor` 📝 | 関数 | 9023 | 1：`addTimedTileLayer` |
| `SVG_NS` | 定数 | 9052 | 1：`buildSatFilter` |
| `buildSatFilter` 📝 | 関数 | 9054 | 2：`applyWxBlend`、（HTML） |
| `applyWxBlend` 📝 | 関数 | 9099 | 1：`addTimedTileLayer` |
| `addTimedTileLayer` 📝 | 関数 | 9114 | 3：`applyOverlays`、`refreshWeatherLayers`、`setSatBand` |
| `startWxRefresh` 📝 | 関数 | 9147 | 1：`openMap` |
| `stopWxRefresh` 📝 | 関数 | 9151 | 1：`closeMap` |
| `refreshWeatherLayers` 📝 | 関数 | 9156 | 2：`openMap`、`startWxRefresh` |
| `RAIN_MM` | 定数 | 9181 | 2：`radarNoteText`、`rainOutlookHourly` |
| `RAIN_LOOK_H` | 定数 | 9182 | 1：`rainOutlookHourly` |
| `JMA_BANDS` | 定数 | 9185 | 1：`timeBandWord` |
| `timeBandWord` 📝 | 関数 | 9186 | 1：`rainOutlookHourly` |
| `dayWord` 📝 | 関数 | 9188 | 1：`rainOutlookHourly` |
| `rainOutlookHourly` 📝 | 関数 | 9199 | 1：`updateRainOutlook` |
| `NOWC_TILE_Z` | 定数 | 9224 | 1：`readNowcastSeriesRaw` |
| `NOWC_ALPHA_MIN` | 定数 | 9225 | 1：`readNowcastSeriesRaw` |
| `NOWC_MAX_STEPS` | 定数 | 9226 | 1：`readNowcastSeriesRaw` |
| `NOWC_STEP_MIN` | 定数 | 9227 | 3：`drawCloudPrecip`、`radarWetAt`、`rainOutlookNowcast` |
| `tilePixelAt` 📝 | 関数 | 9230 | 1：`readNowcastSeriesRaw` |
| `parseJmaTime` 📝 | 関数 | 9241 | 1：`readNowcastSeriesRaw` |
| `nowcastSeries` 📝 | 関数 | 9248 | 1：`readNowcastSeriesRaw` |
| `probeTileAlpha` 📝 | 関数 | 9259 | 1：`readNowcastSeriesRaw` |
| `tileReachable` | 関数 | 9274 | 1：`readNowcastSeriesRaw` |
| `loadTileImage` 📝 | 関数 | 9279 | 1：`readNowcastSeriesRaw` |
| `NOWC_CACHE_MS` | 定数 | 9302 | 1：`readNowcastSeries` |
| `readNowcastSeries` | 関数 | 9305 | 2：`rainOutlookNowcast`、`refreshRadarCheck` |
| `readNowcastSeriesRaw` | 関数 | 9319 | 1：`readNowcastSeries` |
| `rainOutlookNowcast` 📝 | 関数 | 9382 | 1：`updateRainOutlook` |

## レーダー実況とモデル予報の突き合わせ（v4.98.0）

行 9399〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RADAR_MAX_AGE_MS` | 定数 | 9416 | 1：`radarUsable` |
| `RADAR_REFRESH_MS` | 定数 | 9417 | 1：`startRadarWatch` |
| `radarAgeMs` | 関数 | 9422 | 1：`radarUsable` |
| `radarUsable` | 関数 | 9426 | 4：`drawCloudPrecip`、`radarNoteText`、`radarNowWet`、`radarWetAt` |
| `radarWetAt` | 関数 | 9431 | 0 |
| `radarNowWet` | 関数 | 9470 | 1：`radarNoteText` |
| `refreshRadarCheck` | 関数 | 9478 | 2：`applyWeatherJson`、`startRadarWatch` |
| `startRadarWatch` | 関数 | 9491 | 1：`applyWeatherJson` |
| `radarNoteText` | 関数 | 9500 | 1：`paintRadarNote` |
| `paintRadarNote` | 関数 | 9532 | 3：`applyWeatherJson`、`refreshRadarCheck`、（HTML） |
| `setRainText` 📝 | 関数 | 9542 | 1：`updateRainOutlook` |
| `updateRainOutlook` 📝 | 関数 | 9549 | 4：`applyWeatherJson`、`openMap`、`pickPinPoint`、`refreshWeatherLayers` |
| `WX_FAIL_MIN_TILES` | 定数 | 9578 | 1：`watchTileStatus` |
| `WX_FAIL_RATIO` | 定数 | 9579 | 1：`watchTileStatus` |
| `WX_FAIL_SETTLE_MS` | 定数 | 9580 | 1：`watchTileStatus` |
| `watchTileStatus` 📝 | 関数 | 9581 | 3：`addTimedTileLayer`、`applyBaseLayer`、`applyOverlays` |
| `layerStatus` | 状態 | 9624 | 4：`applyLayerStatus`、`paintTileTrouble`、`renderLayerPanel`、`updateCiZoomNote` |
| `layerFailed` 📝 | 状態 | 9625 | 4：`applyLayerStatus`、`drawOsmPeaks`、`drawPoi`、`paintTileTrouble` |
| `setLayerError` 📝 | 関数 | 9636 | 8：`addTimedTileLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか2 |
| `setLayerNote` 📝 | 関数 | 9637 | 11：`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine`、`savedMapNote` ほか5 |
| `clearLayerStatus` 📝 | 関数 | 9638 | 11：`applyBaseLayer`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`makeHintEngine` ほか5 |
| `applyLayerStatus` | 関数 | 9639 | 3：`clearLayerStatus`、`setLayerError`、`setLayerNote` |
| `paintTileTrouble` 📝 | 関数 | 9653 | 2：`applyLayerStatus`、`closeMap` |

## 点で描く気象レイヤー（アメダス実測・風の矢印）

行 9669〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_CACHE_MS` | 定数 | 9684 | 2：`windRecord`、`windUseSaved` |
| `WIND_CACHE_MAX` | 定数 | 9685 | 2：`fetchWindColumns`、`windUseSaved` |
| `WIND_FETCH_DELAY_MS` | 定数 | 9686 | 1：`ensureWindField` |
| `WIND_BACKOFF_MS` | 定数 | 9687 | 4：`ensureWindField`、`fetchWindRaw`、`makeHintEngine`、`prefetchFavs` |
| `WIND_FETCH_MAX_POINTS` | 定数 | 9690 | 2：`ensureWindField`、`prefetchFavs` |
| `weatherMarkers` | 状態 | 9694 | 8：`clearWeatherMarkers`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`drawSnowHint` ほか2 |
| `AMEDAS_MIN_ZOOM` | 定数 | 9695 | 1：`drawAmedas` |
| `WIND_MIN_ZOOM` | 定数 | 9696 | 2：`ensureWindField`、`makeHintEngine` |
| `clearWeatherMarkers` 📝 | 関数 | 9698 | 1：`refreshWeatherPoints` |
| `loadAmedas` 📝 | 関数 | 9704 | 1：`drawAmedas` |
| `drawAmedas` 📝 | 関数 | 9745 | 1：`refreshWeatherPoints` |

## 高度別の風の場（Wind Field Engine）— ADR-0012

行 9790〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FIELD_LEVELS` 📝 | 定数 | 9805 | 5：`WIND_FIELD_MODES`、`fetchWindRaw`、`windColumnAt`、`windModeNote`、`windTraceText` |
| `wfVars` | 関数 | 9813 | 2：`fetchWindRaw`、`windColumnAt` |
| `WIND_FIELD_MODES` 📝 | 定数 | 9817 | 4：`loadMapPrefs`、`sanitizeLayerSet`、`windModeChips`、`windModeDef` |
| `WIND_MODE_DEFAULT` | 定数 | 9819 | 2：`ensureWindField`、`loadMapPrefs` |
| `windModeDef` | 関数 | 9820 | 2：`setWindMode`、`windModeNote` |
| `WIND_GRID` | 定数 | 9822 | 3：`buildWindField`、`favWindPoints`、`windFieldLattice` |
| `WIND_BANDS` | 定数 | 9823 | 1：`windBand` |
| `windBand` | 関数 | 9824 | 1：`windFieldLattice` |
| `WIND_SPANS` | 定数 | 9826 | 1：`fetchWindRaw` |
| `windUV` | 関数 | 9828 | 1：`windColumnAt` |
| `windSpdDir` | 関数 | 9829 | 5：`drawWindArrows`、`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow`、`windTraceText` |
| `windLerp` | 関数 | 9830 | 1：（トップレベル） |
| `windDirName` | 関数 | 9832 | 2：`terrainColText`、`windTraceText` |
| `loadTerrainRef` 📝 | 関数 | 9838 | 3：`ensureWindField`、`makeHintEngine`、`prefetchFavs` |
| `zRefAt` 📝 | 関数 | 9848 | 3：`resolveWindAt`、`snowHintAt`、`windGLTerrainHeight` |
| `zMaxAt` | 関数 | 9853 | 1：`resolveWindAt` |
| `windFieldLattice` 📝 | 関数 | 9928 | 2：`buildWindField`、`makeHintEngine` |
| `WIND_OFFLINE_RETRY_MS` 📝 | 定数 | 9947 | 2：`ensureWindField`、`windUseSaved` |
| `windRecord` 📝 | 関数 | 9948 | 1：`buildWindField` |
| `fetchWindColumns` 📝 | 関数 | 9955 | 1：`ensureWindField` |
| `fetchWindRaw` 📝 | 関数 | 9962 | 2：`fetchWindColumns`、`prefetchFavs` |
| `windRecHydrate` 📝 | 関数 | 9997 | 2：`fetchWindColumns`、`windUseSaved` |
| `windColumnAt` | 関数 | 10002 | 1：`resolveWindAt` |
| `resolveWindAt` 📝 | 関数 | 10010 | 1：`buildWindField` |
| `buildWindField` 📝 | 関数 | 10029 | 1：`ensureWindField` |
| `sampleWindField` 📝 | 関数 | 10049 | 2：`buildFlowGrid`、`buildGLGrid` |
| `windTraceText` 📝 | 関数 | 10066 | 1：`drawWindArrows` |
| `windModeNote` | 関数 | 10118 | 1：`ensureWindField` |
| `WIND_LAYER_IDS` | 定数 | 10132 | 1：`windLayersOn` |
| `windLayersOn` | 関数 | 10133 | 4：`windAnyOn`、`windClear`、`windError`、`windNote` |
| `windAnyOn` | 関数 | 10134 | 4：`ensureWindField`、`pointHintAnyOn`、`refreshWeatherPoints`、（トップレベル） |
| `pointHintAnyOn` | 関数 | 10136 | 2：`loadTerrainRef`、`updateMapTime` |
| `windNote` | 関数 | 10137 | 1：`ensureWindField` |
| `windError` | 関数 | 10138 | 1：`ensureWindField` |
| `windClear` | 関数 | 10139 | 1：`ensureWindField` |
| `ensureWindField` 📝 | 関数 | 10143 | 1：`refreshWeatherPoints` |
| `windUseSaved` 📝 | 関数 | 10213 | 1：`ensureWindField` |
| `windSavedNote` 📝 | 関数 | 10232 | 1：`ensureWindField` |
| `drawWindArrows` 📝 | 関数 | 10247 | 1：`refreshWeatherPoints` |
| `makeHintEngine` 📝 | 関数 | 10275 | 1：（トップレベル） |
| `hintModelText` 📝 | 関数 | 10379 | 2：`snowHintText`、`thunderHintText` |

## 降雪の目安（段階2・#131）→ docs/requirements_snow_thunder_hint.md

行 10383〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SNOW_HINT` 📝 | 定数 | 10398 | 6：`snowHintAt`、`snowHintLegend`、`snowHintText`、`snowTempAt`、`snowTypeOf`、（トップレベル） |
| `SNOW_TYPES` | 定数 | 10411 | 3：`drawSnowHint`、`snowHintLegend`、`snowHintText` |
| `snowTypeOf` 📝 | 関数 | 10415 | 1：`snowHintAt` |
| `snowTempAt` 📝 | 関数 | 10419 | 1：`snowHintAt` |
| `snowHintAt` 📝 | 関数 | 10428 | 1：（トップレベル） |
| `snowHintStateNote` | 関数 | 10442 | 1：（トップレベル） |
| `ensureSnowHint` 📝 | 関数 | 10457 | 1：`refreshWeatherPoints` |
| `snowHintText` | 関数 | 10459 | 1：`drawSnowHint` |
| `drawSnowHint` 📝 | 関数 | 10475 | 1：`refreshWeatherPoints` |
| `snowHintLegend` 📝 | 関数 | 10491 | 1：`renderLayerPanel` |

## 雷雨の目安（段階3・#138）→ docs/requirements_snow_thunder_hint.md

行 10501〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `THUNDER_HINT` | 定数 | 10515 | 5：`thunderHintAt`、`thunderHintLegend`、`thunderHintStateNote`、`thunderLevelOf`、（トップレベル） |
| `THUNDER_LEVELS` | 定数 | 10529 | 2：`thunderHintLegend`、`thunderHintText` |
| `thunderLevelOf` 📝 | 関数 | 10538 | 1：`thunderHintAt` |
| `THERMO` | 定数 | 10545 | 2：`moistAscentC`、`showalterIndex` |
| `satVapPressure` | 関数 | 10546 | 1：`moistAscentC` |
| `lclTempK` 📝 | 関数 | 10547 | 1：`showalterIndex` |
| `moistAscentC` 📝 | 関数 | 10549 | 1：`showalterIndex` |
| `showalterIndex` 📝 | 関数 | 10564 | 1：`thunderHintAt` |
| `thunderHintAt` 📝 | 関数 | 10579 | 1：（トップレベル） |
| `thunderHintStateNote` | 関数 | 10594 | 1：（トップレベル） |
| `ensureThunderHint` 📝 | 関数 | 10609 | 1：`refreshWeatherPoints` |
| `thunderHintText` | 関数 | 10611 | 1：`drawThunderHint` |
| `drawThunderHint` 📝 | 関数 | 10627 | 1：`refreshWeatherPoints` |
| `thunderHintLegend` 📝 | 関数 | 10642 | 1：`renderLayerPanel` |

## 風の流れ（Particle Engine）

行 10654〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_FLOW` 📝 | 定数 | 10667 | 10：`WIND_GL`、`buildFlowGrid`、`placeWindFlowCanvas`、`spawnParticle`、`updateWindFlow`、`windBgRGB` ほか4 |
| `windFlow` 📝 | 状態 | 10686 | 19：`MAP_BLEND_KINDS_EXCLUDED`、`MAP_WEATHER`、`WIND_LAYER_IDS`、`applyOverlays`、`buildFlowGrid`、`loadMapPrefs` ほか13 |
| `windFlowCanvas` | 関数 | 10688 | 1：`placeWindFlowCanvas` |
| `placeWindFlowCanvas` | 関数 | 10699 | 1：`updateWindFlow` |
| `windFlowPx` | 関数 | 10712 | 0 |
| `buildFlowGrid` 📝 | 関数 | 10714 | 1：`updateWindFlow` |
| `flowAt` 📝 | 関数 | 10729 | 2：`spawnParticle`、`windFlowFrame` |
| `spawnParticle` | 関数 | 10741 | 2：`updateWindFlow`、`windFlowFrame` |
| `stopWindFlow` 📝 | 関数 | 10754 | 5：`closeMap`、`pauseWindFlow`、`refreshWeatherPoints`、`updateWindFlow`、（トップレベル） |
| `pauseWindFlow` 📝 | 関数 | 10760 | 1：`openMap` |
| `updateWindFlow` 📝 | 関数 | 10762 | 2：`refreshWeatherPoints`、（トップレベル） |
| `windFlowColorIndex` | 関数 | 10774 | 1：`windFlowFrame` |
| `windFlowFrame` 📝 | 関数 | 10778 | 1：`updateWindFlow` |

## 風の流れ（実験・WebGL）— PoC（v4.120.0・ADR-0013）

行 10835〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_GL` 📝 | 定数 | 10857 | 9：`buildGLGrid`、`glWindAt`、`placeGLCanvas`、`windGLFrame`、`windGLParticleCount`、`windGLRender` ほか3 |
| `windGL` 📝 | 状態 | 10876 | 47：`glView`、`glWindAt`、`placeGLCanvas`、`setOverlayOpacity`、`stopWindFlowGL`、`terrainDraw` ほか41 |
| `windPref` 📝 | 状態 | 10894 | 15：`windBgAbsolute`、`windBgAlpha`、`windBgToggleSpeedMinMode`、`windGLInit`、`windGLParticleCount`、`windGLSetBgAlpha` ほか9 |
| `windGLParticleCount` 📝 | 関数 | 10898 | 4：`updateWindFlowGL`、`windFlowSettings`、`windFlowSettingsSync`、`windGLScaleCount` |
| `WIND_GL_SEG_VS` | 定数 | 10909 | 1：`windGLInit` |
| `WIND_GL_SEG_FS` | 定数 | 10934 | 1：`windGLInit` |
| `WIND_GL_QUAD_VS` | 定数 | 10947 | 1：`windGLInit` |
| `WIND_GL_QUAD_FS` | 定数 | 10953 | 1：`windGLInit` |
| `WIND_BG` 📝 | 定数 | 10974 | 5：`windBgAlpha`、`windBgFade`、`windBgMinSpeed`、`windBgRGB`、`windSpeedPos` |
| `WIND_SLIDER` 📝 | 定数 | 10989 | 9：`windBgAlpha`、`windFlowSettings`、`windGLParticleCount`、`windGLSetBgAlpha`、`windGLSetCount`、`windGLSetPAlpha` ほか3 |
| `WIND_COUNT_STEPS` | 定数 | 10992 | 2：`windCountIndex`、`windFlowSettings` |
| `windCountIndex` | 関数 | 10993 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgAlpha` 📝 | 関数 | 10994 | 4：`windFlowSettings`、`windFlowSettingsSync`、`windGLBgTexture`、`windGLHudText` |
| `windBgAbsolute` | 関数 | 10999 | 5：`windBgMinSpeed`、`windBgSpeedLabel`、`windBgToggleSpeedMinMode`、`windFlowSettings`、`windFlowSettingsSync` |
| `windBgMinSpeed` | 関数 | 11000 | 2：`windBgSpeedLabel`、`windGLBgTexture` |
| `windBgSpeedLabel` | 関数 | 11001 | 2：`windFlowSettings`、`windFlowSettingsSync` |
| `windBgToggleSpeedMinMode` | 関数 | 11002 | 1：`windFlowSettings` |
| `windPWidth` | 関数 | 11008 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windPAlpha` | 関数 | 11013 | 3：`windFlowSettings`、`windFlowSettingsSync`、`windGLRender` |
| `windGLSetWidth` | 関数 | 11017 | 1：`windFlowSettings` |
| `windGLSetPAlpha` | 関数 | 11022 | 1：`windFlowSettings` |
| `windGLSetCount` 📝 | 関数 | 11027 | 2：`windFlowSettings`、`windGLScaleCount` |
| `windGLSetBgAlpha` 📝 | 関数 | 11033 | 1：`windFlowSettings` |
| `windSpeedPos` | 関数 | 11040 | 1：`windGLStep` |
| `windBgRGB` 📝 | 関数 | 11047 | 2：`wdPaint`、`windGLBgTexture` |
| `windBgFade` | 関数 | 11056 | 1：`windGLBgTexture` |
| `windGLBgTexture` 📝 | 関数 | 11062 | 4：`updateWindFlowGL`、`windBgToggleSpeedMinMode`、`windGLSetBgAlpha`、`windGLToggleColor` |
| `WIND_GL_BG_VS` 📝 | 定数 | 11086 | 1：`windGLInit` |
| `WIND_GL_BG_FS` | 定数 | 11096 | 1：`windGLInit` |
| `windGLProgram` | 関数 | 11101 | 1：`windGLInit` |
| `windGLInit` 📝 | 関数 | 11117 | 1：`updateWindFlowGL` |
| `windGLFail` 📝 | 関数 | 11170 | 1：`windGLInit` |
| `windGLFallback` | 関数 | 11177 | 1：`windFlowWanted` |
| `windFlowWanted` 📝 | 関数 | 11178 | 2：`updateWindFlow`、（トップレベル） |
| `buildGLGrid` 📝 | 関数 | 11182 | 1：`updateWindFlowGL` |
| `WIND_TERRAIN` 📝 | 定数 | 11224 | 2：`windDemTile`、`windGLTerrainHeight` |
| `windDem` | 状態 | 11232 | 2：`windDemTile`、`windGLMeasure` |
| `windDemTile` 📝 | 関数 | 11234 | 2：`terrainDemBlock`、`windDemAt` |
| `windDemAt` 📝 | 関数 | 11276 | 2：`terrainProbeCenter`、`windGLTerrainHeight` |
| `windGLTerrainHeight` 📝 | 関数 | 11285 | 1：`updateWindFlowGL` |

## 段階3a：風下の遮蔽（v4.133.0〜・実験・**既定は切**。計測表示の「補正」で入れる）

行 11358〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WIND_SHELTER` 📝 | 定数 | 11376 | 5：`shelterFactor`、`terrainSx`、`windShelterActive`、`windShelterHudText`、`windShelterProbeLines` |
| `WIND_COL` 📝 | 定数 | 11386 | 4：`colBoostFactor`、`windColMinDepth`、`windGLShelter`、`windShelterProbeLines` |
| `WIND_CONV` 📝 | 定数 | 11399 | 2：`windGLShelter`、`windShelterProbeLines` |
| `turnDeg` 📝 | 関数 | 11405 | 1：`windGLShelter` |
| `windColMinDepth` 📝 | 関数 | 11406 | 3：`colBoostFactor`、`windGLShelter`、`windShelterProbeLines` |
| `colBoostFactor` 📝 | 関数 | 11408 | 1：`windGLShelter` |
| `shelterFactor` 📝 | 関数 | 11416 | 1：`windGLShelter` |
| `terrainGridBil` | 関数 | 11423 | 1：`terrainSx` |
| `terrainSx` 📝 | 関数 | 11431 | 1：`windGLShelter` |
| `windShelterGrid` | 関数 | 11446 | 1：`windGLShelter` |
| `windGLShelter` 📝 | 関数 | 11457 | 1：`updateWindFlowGL` |
| `windShelterProbeLines` 📝 | 関数 | 11532 | 2：`terrainProbeCenter`、`windShelterProbe` |
| `windShelterProbe` | 関数 | 11557 | 1：`windGLHud` |

## 段階2：地形の構造の抽出（尾根・沢・鞍部）— 検証用（v4.122.0〜v4.124.0）

行 11563〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `TERRAIN_SCALES` 📝 | 定数 | 11587 | 1：`terrainProbeCenter` |
| `TERRAIN_AN` 📝 | 定数 | 11593 | 3：`terrainAnalyzeScale`、`terrainDraw`、`terrainProbeCenter` |
| `COL` 📝 | 定数 | 11602 | 8：`terrainAn`、`terrainColText`、`terrainCycleShowMin`、`terrainDemGrid`、`terrainFindCols`、`terrainProbeCenter` ほか2 |
| `terrainAn` 📝 | 状態 | 11618 | 19：`stopWindFlowGL`、`terrainClearMarkers`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainDraw`、`terrainDrawBands` ほか13 |
| `demPxM` | 関数 | 11619 | 3：`terrainAnalyzeScale`、`terrainDemGrid`、`terrainProbeCenter` |
| `terrainDemBlock` | 関数 | 11622 | 2：`terrainAnalyzeScale`、`terrainDemGrid` |
| `terrainGauss` | 関数 | 11645 | 1：`terrainAnalyzeScale` |
| `terrainView` | 関数 | 11673 | 4：`terrainAnalyze`、`terrainDraw`、`terrainProbeCenter`、`windShelterGrid` |
| `terrainAnalyzeScale` 📝 | 関数 | 11679 | 1：`terrainProbeCenter` |
| `terrainDemGrid` 📝 | 関数 | 11724 | 2：`terrainAnalyze`、`windShelterGrid` |
| `terrainGridIndex` 📝 | 関数 | 11750 | 1：`terrainProbeCenter` |
| `terrainFindCols` 📝 | 関数 | 11757 | 2：`terrainAnalyze`、`windShelterGrid` |
| `FLOW` 📝 | 定数 | 11856 | 4：`terrainCycleBand`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy` |
| `RIDGE_SRC` 📝 | 定数 | 11871 | 3：`terrainFlow`、`terrainRidgeWhy`、`terrainVectorize` |
| `terrainFlow` 📝 | 関数 | 11872 | 1：`terrainAnalyze` |
| `terrainLinkColsToRidges` 📝 | 関数 | 12071 | 1：`terrainAnalyze` |
| `terrainAnalyze` 📝 | 関数 | 12088 | 1：`terrainRefresh` |
| `terrainCellAt` | 関数 | 12100 | 1：`terrainProbeCenter` |
| `terrainWindAt` | 関数 | 12108 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyCols`、`terrainVerifyRow` |
| `terrainCrossAngle` | 関数 | 12115 | 5：`terrainColText`、`terrainDraw`、`terrainProbeCenter`、`terrainVerifyRow`、`windGLShelter` |
| `bearingOf` | 関数 | 12120 | 7：`geoBearing`、`terrainColText`、`terrainFlow`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` ほか1 |
| `geoDist` | 関数 | 12121 | 2：`terrainNearestCols`、`terrainRidgeWhy` |
| `geoBearing` | 関数 | 12122 | 3：`terrainColText`、`terrainProbeCenter`、`terrainVerifyRow` |
| `DIR8` | 定数 | 12123 | 2：`dir8`、`terrainRidgeWhy` |
| `dir8` | 関数 | 12124 | 4：`terrainColText`、`terrainProbeCenter`、`terrainRidgeWhy`、`terrainVerifyRow` |
| `VEC` | 定数 | 12139 | 4：`smoothPath`、`terrainDrawBands`、`terrainDrawLines`、`terrainVectorize` |
| `thinMask` | 関数 | 12152 | 1：`terrainVectorize` |
| `skeletonEdges` | 関数 | 12181 | 1：`terrainVectorize` |
| `pruneEdges` | 関数 | 12214 | 1：`terrainVectorize` |
| `dpSimplify` | 関数 | 12242 | 1：`smoothPath` |
| `smoothPath` | 関数 | 12260 | 1：`terrainVectorize` |
| `terrainVectorize` | 関数 | 12273 | 1：`terrainAnalyze` |
| `strokeSmooth` | 関数 | 12303 | 1：`terrainDrawLines` |
| `terrainDrawLines` | 関数 | 12313 | 1：`terrainDraw` |
| `BAND_COLORS` | 定数 | 12336 | 1：`terrainDrawBands` |
| `terrainDrawBands` | 関数 | 12337 | 1：`terrainDraw` |
| `terrainDraw` 📝 | 関数 | 12369 | 6：`stopWindFlowGL`、`terrainCycleBand`、`terrainCycleShowMin`、`terrainRefresh`、`terrainToggleBands`、`terrainToggleLines` |
| `terrainClearMarkers` | 関数 | 12416 | 1：`terrainDraw` |
| `terrainColText` 📝 | 関数 | 12420 | 1：`terrainDraw` |
| `terrainNearestCols` | 関数 | 12438 | 2：`terrainProbeCenter`、`terrainVerifyRow` |
| `RIDGE_WHY_R` | 定数 | 12445 | 1：`terrainRidgeWhy` |
| `terrainRidgeWhy` 📝 | 関数 | 12446 | 1：`terrainProbeCenter` |
| `terrainProbeCenter` 📝 | 関数 | 12471 | 1：`windGLHud` |
| `TERRAIN_VERIFY_COLS` 📝 | 定数 | 12521 | 1：`terrainVerifyCols` |
| `VERIFY_ZOOM` | 定数 | 12531 | 1：`terrainVerifyCols` |
| `terrainVerifyRow` | 関数 | 12532 | 1：`terrainVerifyCols` |
| `TERRAIN_VERIFY_HEAD` | 定数 | 12550 | 1：`terrainVerifyCols` |
| `terrainWaitReady` | 関数 | 12552 | 1：`terrainVerifyCols` |
| `terrainVerifyCols` 📝 | 関数 | 12565 | 1：`windGLHud` |
| `terrainKey` | 関数 | 12587 | 3：`terrainRefresh`、`terrainWaitReady`、`windShelterGrid` |
| `terrainRefresh` 📝 | 関数 | 12591 | 4：`terrainToggle`、`terrainVerifyCols`、`terrainWaitReady`、`updateWindFlowGL` |
| `terrainToggle` | 関数 | 12600 | 3：`terrainVerifyCols`、`windGLHud`、`windGLSetHud` |
| `terrainCycleBand` 📝 | 関数 | 12607 | 1：`windGLHud` |
| `terrainToggleBands` | 関数 | 12612 | 1：`windGLHud` |
| `terrainToggleLines` | 関数 | 12613 | 1：`windGLHud` |
| `terrainCycleShowMin` | 関数 | 12614 | 1：`windGLHud` |
| `terrainHudText` | 関数 | 12619 | 1：`windGLHudText` |
| `glGridSample` 📝 | 関数 | 12634 | 5：`glWindAt`、`terrainWindAt`、`windGLShelter`、`windGLSpawn`、`windGLStep` |
| `glWindAt` 📝 | 関数 | 12649 | 1：`windGLStep` |
| `glView` 📝 | 関数 | 12663 | 2：`windGLAlloc`、`windGLFrame` |
| `placeGLCanvas` | 関数 | 12667 | 2：`updateWindFlowGL`、`windGLFrame` |
| `windGLTrailTextures` | 関数 | 12680 | 1：`placeGLCanvas` |
| `windGLZoomAnim` 📝 | 関数 | 12700 | 1：`windGLInit` |
| `windGLAlloc` | 関数 | 12710 | 2：`updateWindFlowGL`、`windGLSetCount` |
| `windGLSpawn` | 関数 | 12719 | 2：`windGLAlloc`、`windGLStep` |
| `windGLStep` 📝 | 関数 | 12733 | 1：`windGLFrame` |
| `windGLRender` 📝 | 関数 | 12760 | 1：`windGLFrame` |
| `windGLFrame` 📝 | 関数 | 12856 | 1：`updateWindFlowGL` |
| `updateWindFlowGL` 📝 | 関数 | 12874 | 5：`refreshWeatherPoints`、`windDemTile`、`windGLToggleShelter`、`windGLToggleTerrain`、（トップレベル） |
| `stopWindFlowGL` 📝 | 関数 | 12914 | 5：`closeMap`、`refreshWeatherPoints`、`updateWindFlowGL`、`windGLFail`、（トップレベル） |
| `windFlowStat` 📝 | 関数 | 12926 | 2：`windFlowFrame`、`windGLFrame` |
| `windFlowStats` | 状態 | 12938 | 3：`windFlowFrame`、`windGLHudText`、`windGLMeasure` |
| `windGLTimerBegin` | 関数 | 12940 | 1：`windGLFrame` |
| `windGLTimerEnd` | 関数 | 12945 | 1：`windGLFrame` |
| `windGLHud` | 関数 | 12955 | 3：`stopWindFlowGL`、`updateWindFlowGL`、`windGLSetHud` |
| `windFlowSettingsSync` 📝 | 関数 | 12983 | 1：`windGLHudText` |
| `windGLHudText` | 関数 | 13012 | 11：`terrainDraw`、`windBgToggleSpeedMinMode`、`windFlowStat`、`windGLHud`、`windGLSetBgAlpha`、`windGLSetCount` ほか5 |
| `windGLTerrainText` 📝 | 関数 | 13043 | 2：`windGLHudText`、`windGLMeasure` |
| `windShelterHudText` | 関数 | 13052 | 1：`windGLHudText` |
| `windGLSetHud` 📝 | 関数 | 13062 | 1：`windFlowSettings` |
| `windGLToggleColor` 📝 | 関数 | 13067 | 1：`windFlowSettings` |
| `windShelterActive` | 関数 | 13075 | 4：`updateWindFlowGL`、`windGLHudText`、`windShelterHudText`、`windShelterProbeLines` |
| `windGLToggleShelter` 📝 | 関数 | 13076 | 1：`windFlowSettings` |
| `windGLToggleTerrain` 📝 | 関数 | 13082 | 1：`windFlowSettings` |
| `windGLHudMin` | 関数 | 13089 | 1：`windGLHud` |
| `windGLScaleCount` | 関数 | 13096 | 1：`windFlowSettings` |
| `windGLMeasure` 📝 | 関数 | 13098 | 1：`windGLHud` |
| `windGLCopy` | 関数 | 13123 | 1：`windGLHud` |
| `AREA_LABEL_MIN_ZOOM` | 定数 | 13138 | 1：`drawAreas` |
| `PEAK_NAME_MIN_ZOOM` | 定数 | 13139 | 1：`drawAreas` |
| `AREA_PAD_KM` | 定数 | 13140 | 1：`areaShape` |
| `AREA_MIN_R_KM` | 定数 | 13141 | 1：`areaShape` |
| `haversineKm` 📝 | 関数 | 13145 | 7：`areaShape`、`drawOsmPeaks`、`isShownMtn`、`loadWxCache`、`mtnSortList`、`osmPeakAreaOf` ほか1 |
| `areaShape` 📝 | 関数 | 13154 | 2：`drawAreas`、`osmPeakAreaOf` |
| `updateMapWhen` 📝 | 関数 | 13166 | 1：`refreshWeatherPoints` |
| `drawAreas` 📝 | 関数 | 13182 | 1：`refreshWeatherPoints` |
| `POI_MIN_ZOOM` | 定数 | 13258 | 1：`drawPoi` |
| `POI_NAME_MIN_ZOOM` | 定数 | 13259 | 1：`drawPoi` |
| `POI_THIN_PX` | 定数 | 13260 | 1：`drawPoi` |
| `POI_MAX_MARKERS` | 定数 | 13261 | 1：`drawPoi` |
| `POI_LS_HIDDEN` | 定数 | 13262 | 2：`poiHiddenSet`、`togglePoiType` |
| `POI_ICONS` | 定数 | 13263 | 4：`drawPoi`、`poiHiddenSet`、`poiTypeChips`、`togglePoiType` |
| `POI_NAMES` | 定数 | 13265 | 1：`poiTypeChips` |
| `loadPoi` 📝 | 関数 | 13270 | 2：`drawPoi`、`map3dSyncOnsen` |
| `osmAttribution` 📝 | 関数 | 13286 | 1：`updateMapAttribution` |
| `poiHiddenSet` | 関数 | 13295 | 3：`drawPoi`、`poiTypeChips`、`togglePoiType` |
| `togglePoiType` | 関数 | 13301 | 1：`poiTypeChips` |
| `poiTypeChips` | 関数 | 13310 | 1：`renderLayerPanel` |
| `drawPoi` | 関数 | 13318 | 1：`refreshWeatherPoints` |
| `OSM_PEAK_MIN_ZOOM` | 定数 | 13377 | 1：`drawOsmPeaks` |
| `OSM_PEAK_THIN_PX` | 定数 | 13378 | 1：`drawOsmPeaks` |
| `OSM_PEAK_MAX` | 定数 | 13379 | 1：`drawOsmPeaks` |
| `OSM_PEAK_DUP_M` | 定数 | 13380 | 1：`drawOsmPeaks` |
| `loadOsmPeaks` 📝 | 関数 | 13385 | 3：`drawOsmPeaks`、`map3dSyncPeaks`、`panoCompute` |
| `osmPeakAreaOf` 📝 | 関数 | 13402 | 1：`pickOsmPeak` |
| `osmPeakCard` 📝 | 関数 | 13413 | 1：`pickOsmPeak` |
| `pickOsmPeak` 📝 | 関数 | 13418 | 1：`drawOsmPeaks` |
| `drawOsmPeaks` 📝 | 関数 | 13427 | 1：`refreshWeatherPoints` |
| `refreshWeatherPoints` 📝 | 関数 | 13468 | 18：`applyOverlays`、`drawAmedas`、`drawAreas`、`drawOsmPeaks`、`drawPoi`、`ensureWindField` ほか12 |
| `mapTimeLabel` | 関数 | 13509 | 2：`onMapTimeInput`、`updateMapTime` |
| `updateMapTime` 📝 | 関数 | 13517 | 3：`refreshWeatherPoints`、`setWindExpMode`、（HTML） |
| `onMapTimeInput` | 関数 | 13535 | 1：（HTML） |
| `setMapTime` 📝 | 関数 | 13540 | 3：`mapTimeNow`、`onMapTimeCommit`、`stepMapTime` |
| `onMapTimeCommit` | 関数 | 13546 | 1：（HTML） |
| `stepMapTime` | 関数 | 13547 | 1：（HTML） |
| `mapTimeNow` | 関数 | 13548 | 1：（HTML） |
| `THUNDER_CELL_PX` | 定数 | 13560 | 1：`paintThunderIcons` |
| `THUNDER_MIN_HITS` | 定数 | 13561 | 1：`paintThunderIcons` |
| `THUNDER_MAX_ICONS` | 定数 | 13562 | 1：`paintThunderIcons` |
| `THUNDER_SCAN_SCALE` | 定数 | 13569 | 1：`paintThunderIcons` |
| `releaseThunderScan` 📝 | 関数 | 13573 | 2：`closeMap`、`paintThunderIcons` |
| `THUNDER_BOLT` | 定数 | 13578 | 1：`paintThunderIcons` |
| `thunderMarkers` | 状態 | 13581 | 2：`clearThunderIcons`、`paintThunderIcons` |
| `clearThunderIcons` 📝 | 関数 | 13584 | 1：`paintThunderIcons` |
| `THUNDER_DEBOUNCE_MS` | 定数 | 13590 | 1：`updateThunderIcons` |
| `updateThunderIcons` 📝 | 関数 | 13591 | 2：`addTimedTileLayer`、`refreshWeatherPoints` |
| `paintThunderIcons` 📝 | 関数 | 13596 | 1：`updateThunderIcons` |
| `GSI_TILE_LIST_URL` | 定数 | 13659 | 1：`updateMapAttribution` |
| `GSI_DEM_CREDIT` | 定数 | 13660 | 1：`updateMapAttribution` |
| `watchAttributionHeight` | 関数 | 13663 | 1：（トップレベル） |
| `updateMapAttribution` 📝 | 関数 | 13676 | 5：`applyBaseLayer`、`applyOverlays`、`drawOsmPeaks`、`drawPoi`、`renderLayerPanel` |
| `setMapBase` 📝 | 関数 | 13710 | 1：`renderLayerPanel` |
| `overlayPane` | 関数 | 13720 | 1：`applyOverlays` |
| `orderNowcastBoxes` | 関数 | 13732 | 1：`applyOverlays` |
| `applyBlendHost` | 関数 | 13739 | 3：`addTimedTileLayer`、`applyLayerSet`、`setOverlayBlend` |
| `setOverlayBlend` | 関数 | 13745 | 1：`blendChips` |
| `blendChips` | 関数 | 13754 | 1：`renderLayerPanel` |
| `isOverlayOn` 📝 | 関数 | 13761 | 28：`addTimedTileLayer`、`drawOsmPeaks`、`layerEditRows`、`layerHiddenSummary`、`makeHintEngine`、`osmAttribution` ほか22 |
| `overlayOpacity` 📝 | 関数 | 13762 | 6：`placeGLCanvas`、`placeWindFlowCanvas`、`refreshWeatherPoints`、`renderLayerPanel`、`setSatBand`、`toggleOverlay` |
| `toggleOverlay` 📝 | 関数 | 13769 | 2：`renderLayerPanel`、`terrainVerifyCols` |
| `csStrength` | 関数 | 13790 | 2：`applyOverlays`、`setOverlayOpacity` |
| `setOverlayOpacity` 📝 | 関数 | 13795 | 1：`renderLayerPanel` |
| `moveFavRotaryTo` 📝 | 関数 | 13823 | 2：`openMap`、（HTML） |
| `restoreFavRotary` 📝 | 関数 | 13831 | 1：`closeMap` |
| `openMap` 📝 | 関数 | 13839 | 2：`panoResume`、（HTML） |
| `MAP_VIEW_KEY` | 定数 | 13936 | 3：`mapViewForget`、`mapViewSave`、`mapViewSaved` |
| `mapViewSave` 📝 | 関数 | 13938 | 2：`openMap`、（トップレベル） |
| `mapViewForget` 📝 | 関数 | 13944 | 1：`closeMap` |
| `mapViewSaved` 📝 | 関数 | 13945 | 1：`openMap` |
| `closeMap` 📝 | 関数 | 13955 | 1：（HTML） |
| `setMapDeclutter` 📝 | 関数 | 13978 | 4：`closeMap`、`openMap`、`toggleMapDeclutter`、（トップレベル） |
| `toggleMapDeclutter` 📝 | 関数 | 13996 | 1：（HTML） |
| `isMapOpen` 📝 | 関数 | 14002 | 28：`drawRecCur`、`ensureWindField`、`fetchGPS`、`gpxOnMapReady`、`hideLoading`、`loadTerrainRef` ほか22 |
| `toggleLayerPanel` 📝 | 関数 | 14009 | 2：（HTML）、（トップレベル） |
| `closeLayerPanel` 📝 | 関数 | 14031 | 4：`closeMap`、`openGpxPanel`、`toggleLayerPanel`、（HTML） |
| `SHEET_RESPONSE` | 定数 | 14043 | 1：`sheetSpringStep` |
| `SHEET_PULL_MAX` | 定数 | 14044 | 2：`sheetPull`、`sheetUnpull` |
| `SHEET_SLOP_PX` | 定数 | 14045 | 1：`fluidSheet` |
| `sheetSpringStep` 📝 | 関数 | 14047 | 1：`fluidSheet` |
| `sheetShouldClose` 📝 | 関数 | 14052 | 1：`fluidSheet` |
| `sheetPull` 📝 | 関数 | 14054 | 1：`fluidSheet` |
| `sheetUnpull` 📝 | 関数 | 14055 | 1：`fluidSheet` |
| `fluidSheet` 📝 | 関数 | 14057 | 1：（トップレベル） |
| `amedasElementChips` 📝 | 関数 | 14127 | 1：`renderLayerPanel` |
| `satBandChips` 📝 | 関数 | 14134 | 1：`renderLayerPanel` |
| `windModeChips` | 関数 | 14148 | 1：`renderLayerPanel` |
| `windFlowSettings` 📝 | 関数 | 14156 | 1：`renderLayerPanel` |
| `toggleLayerEdit` 📝 | 関数 | 14177 | 1：（HTML） |
| `sectionLayers` | 関数 | 14181 | 3：`layerEditRows`、`moveLayer`、`renderLayerPanel` |
| `isLayerHidden` | 関数 | 14182 | 3：`layerEditRows`、`layerHiddenSummary`、`renderLayerPanel` |
| `moveLayer` 📝 | 関数 | 14184 | 1：`layerEditRows` |
| `toggleLayerHidden` 📝 | 関数 | 14193 | 1：`layerEditRows` |
| `resetLayerOrder` 📝 | 関数 | 14202 | 1：`layerEditRows` |
| `layerEditRows` 📝 | 関数 | 14210 | 1：`renderLayerPanel` |
| `layerHiddenSummary` 📝 | 関数 | 14232 | 1：`renderLayerPanel` |
| `MAP_LS_LAYER_SETS` | 定数 | 14244 | 2：`loadLayerSets`、`saveLayerSets` |
| `MAP_LS_CS_STRENGTH_SETS` | 定数 | 14245 | 1：`loadLayerSets` |
| `LAYER_SETS_MAX` | 定数 | 14246 | 3：`renderLayerSets`、`sanitizeLayerSets`、`saveCurrentLayerSet` |
| `LAYER_SET_NAME_MAX` | 定数 | 14247 | 2：`cutLayerSetName`、`saveCurrentLayerSet` |
| `LAYER_SET_ID_RE` | 定数 | 14248 | 1：`sanitizeLayerSet` |
| `cutLayerSetName` | 関数 | 14251 | 3：`renameLayerSet`、`sanitizeLayerSet`、`saveCurrentLayerSet` |
| `layerSetOpacity` | 関数 | 14254 | 2：`sanitizeLayerSet`、`sanitizeSetOverlays` |
| `sanitizeSetOverlays` | 関数 | 14259 | 1：`sanitizeLayerSet` |
| `sanitizeLayerSet` | 関数 | 14273 | 1：`sanitizeLayerSets` |
| `sanitizeLayerSets` 📝 | 関数 | 14296 | 1：`loadLayerSets` |
| `loadLayerSets` | 関数 | 14307 | 7：`applyLayerSet`、`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`renderLayerSets` ほか1 |
| `saveLayerSets` | 関数 | 14330 | 5：`deleteLayerSet`、`moveLayerSet`、`overwriteLayerSet`、`renameLayerSet`、`saveCurrentLayerSet` |
| `captureLayerSet` 📝 | 関数 | 14336 | 3：`isLayerSetActive`、`overwriteLayerSet`、`saveCurrentLayerSet` |
| `layerSetKey` | 関数 | 14346 | 1：`isLayerSetActive` |
| `isLayerSetActive` 📝 | 関数 | 14353 | 1：`renderLayerSets` |
| `newLayerSetId` | 関数 | 14368 | 1：`saveCurrentLayerSet` |
| `saveCurrentLayerSet` 📝 | 関数 | 14371 | 1：`renderLayerSets` |
| `applyLayerSet` 📝 | 関数 | 14383 | 1：`renderLayerSets` |
| `renameLayerSet` 📝 | 関数 | 14415 | 1：`renderLayerSets` |
| `overwriteLayerSet` 📝 | 関数 | 14426 | 1：`renderLayerSets` |
| `deleteLayerSet` 📝 | 関数 | 14433 | 1：`renderLayerSets` |
| `moveLayerSet` 📝 | 関数 | 14440 | 1：`renderLayerSets` |
| `renderLayerSets` 📝 | 関数 | 14449 | 1：`renderLayerPanel` |
| `renderLayerPanel` 📝 | 関数 | 14481 | 21：`applyLayerSet`、`deleteLayerSet`、`drawPoi`、`moveLayer`、`moveLayerSet`、`openMap` ほか15 |

## 標高タイル（国土地理院 dem_png）から選択地点の標高を読む

行 14551〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `DEM_TILE_URL` | 定数 | 14554 | 2：`readDemElevation`、`windDemTile` |
| `DEM_ZOOM` | 定数 | 14555 | 2：`COL`、`readDemElevation` |
| `lonLatToTilePixel` 📝 | 関数 | 14558 | 2：`readDemElevation`、`recFillEle` |
| `decodeDemPixel` 📝 | 関数 | 14572 | 2：`readDemElevation`、`windDemTile` |
| `demKey` | 関数 | 14580 | 1：`readDemElevation` |
| `readDemElevation` | 関数 | 14586 | 3：`doMapSearch`、`fetchPointElevation`、`prefetchFavs` |
| `fetchPointElevation` 📝 | 関数 | 14613 | 3：`fetchGPS`、`fetchWeather`、`pickPinPoint` |
| `displayElevation` 📝 | 関数 | 14622 | 2：`drawAxisGutter`、`drawCloudOverlay` |
| `updateElevationLabel` 📝 | 関数 | 14626 | 1：`fetchPointElevation` |
| `wakeLockScene` 📝 | 関数 | 14653 | 2：`paintWakeBadge`、`wantsWakeLock` |
| `wantsWakeLock` 📝 | 関数 | 14656 | 1：`syncWakeLock` |
| `syncWakeLock` 📝 | 関数 | 14662 | 10：`closeMap`、`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun` ほか4 |
| `toggleWakeLock` 📝 | 関数 | 14694 | 1：（HTML） |
| `paintWakeBadge` 📝 | 関数 | 14700 | 1：`syncWakeLock` |
| `MAP_SCALE_MAX_PX` 📝 | 定数 | 14739 | 1：`updateMapScale` |
| `niceScaleMeters` 📝 | 関数 | 14743 | 1：`updateMapScale` |
| `updateMapScale` 📝 | 関数 | 14750 | 2：`openMap`、`setHeadingUp` |
| `swMessage` 📝 | 関数 | 14776 | 9：`bootAskSwEntry`、`clearTileCache`、`deleteArea`、`refreshTileCacheUsage`、`runCacheDiag`、`saveArea` ほか3 |
| `formatBytes` 📝 | 関数 | 14786 | 6：`refreshTileCacheUsage`、`renderAreaPanel`、`renderTripPanel`、`runCacheDiag`、`saveArea`、`tripStatusText` |
| `refreshTileCacheUsage` 📝 | 関数 | 14790 | 3：`clearTileCache`、`openMap`、`toggleLayerPanel` |
| `MAP_OPENS_KEEP_DAYS` | 定数 | 14815 | 1：`bumpMapOpens` |
| `MAP_OPENS_WINDOW` | 定数 | 14816 | 1：`summarizeMapOpens` |
| `localDayKey` 📝 | 関数 | 14817 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `dayKeyToUtcMs` | 関数 | 14821 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `normalizeMapOpens` | 関数 | 14825 | 2：`bumpMapOpens`、`summarizeMapOpens` |
| `bumpMapOpens` 📝 | 関数 | 14835 | 1：`recordMapOpen` |
| `summarizeMapOpens` 📝 | 関数 | 14842 | 1：`refreshMapOpensView` |
| `loadMapOpens` | 関数 | 14864 | 2：`recordMapOpen`、`refreshMapOpensView` |
| `recordMapOpen` 📝 | 関数 | 14871 | 1：`openMap` |
| `refreshMapOpensView` 📝 | 関数 | 14878 | 1：`toggleLayerPanel` |
| `bootOut` 📝 | 関数 | 14901 | 2：`bootFinish`、`fetchWeather` |
| `BOOT_SW_REASK_MS` | 定数 | 14904 | 1：`bootAskSwEntry` |
| `bootAskSwEntry` 📝 | 関数 | 14905 | 1：（トップレベル） |
| `bootNavInfo` 📝 | 関数 | 14934 | 1：`bootRecord` |
| `bootRecord` 📝 | 関数 | 14950 | 1：`bootSave` |
| `bootLogPush` 📝 | 関数 | 14960 | 1：`bootSave` |
| `loadBootLog` 📝 | 関数 | 14965 | 3：`bootLogText`、`bootSave`、`refreshBootLogView` |
| `bootSave` 📝 | 関数 | 14971 | 2：`bootAmend`、`bootFinish` |
| `bootFinish` 📝 | 関数 | 14976 | 2：`fetchWeather`、`render` |
| `bootAmend` 📝 | 関数 | 14984 | 3：`bootAskSwEntry`、`fetchWeather`、`render` |
| `BOOT_OUT_LABEL` | 定数 | 14986 | 2：`bootHeadline`、`bootRows` |
| `bootSec` 📝 | 関数 | 14987 | 5：`bootHeadline`、`bootHopRows`、`bootLogText`、`bootRows`、`refreshBootLogView` |
| `bootTotal` 📝 | 関数 | 14989 | 1：`bootHeadline` |
| `bootRows` 📝 | 関数 | 14996 | 2：`bootLogText`、`refreshBootLogView` |
| `bootHopRows` 📝 | 関数 | 15035 | 1：`bootRows` |
| `bootWhen` 📝 | 関数 | 15079 | 1：`bootHeadline` |
| `bootHeadline` 📝 | 関数 | 15084 | 2：`bootLogText`、`refreshBootLogView` |
| `refreshBootLogView` 📝 | 関数 | 15091 | 1：`toggleLayerPanel` |
| `bootLogText` 📝 | 関数 | 15109 | 1：`copyBootLog` |
| `copyBootLog` 📝 | 関数 | 15116 | 1：（HTML） |
| `CACHE_DIAG_TIMEOUT_MS` | 定数 | 15131 | 2：`cacheDiagTimed`、`runCacheDiag` |
| `cacheDiagSummarize` 📝 | 関数 | 15134 | 1：`runCacheDiag` |
| `cacheDiagTimed` 📝 | 関数 | 15158 | 1：`runCacheDiag` |
| `runCacheDiag` 📝 | 関数 | 15163 | 1：（HTML） |
| `clearTileCache` 📝 | 関数 | 15222 | 1：（HTML） |
| `AREA_LS` | 定数 | 15237 | 2：`loadSavedAreas`、`storeSavedAreas` |
| `AREA_DEM_MAX` 📝 | 定数 | 15238 | 1：`areaPlan` |
| `AREA_FETCH_TIMEOUT_MS` | 定数 | 15239 | 5：`deleteArea`、`saveArea`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `AREA_PNG_URL` | 定数 | 15241 | 1：`areaTile` |
| `AREA_VER` | 定数 | 15242 | 2：`renderAreaPanel`、`saveArea` |
| `areaPace` 📝 | 関数 | 15245 | 2：`saveArea`、`tripRun` |
| `areaTileRange` 📝 | 関数 | 15251 | 2：`areaTilesIn`、`tripPlan` |
| `areaTile` 📝 | 関数 | 15258 | 4：`areaTiles10b`、`areaTilesIn`、`savedMapCells`、`tripPlan` |
| `areaTilesIn` 📝 | 関数 | 15263 | 1：`areaPlan` |
| `areaTiles10b` 📝 | 関数 | 15273 | 1：`areaPlan` |
| `areaPlan` 📝 | 関数 | 15290 | 2：`deleteArea`、`saveArea` |
| `loadSavedAreas` 📝 | 関数 | 15301 | 4：`areaMissHas`、`deleteArea`、`renderAreaPanel`、`saveArea` |
| `storeSavedAreas` 📝 | 関数 | 15306 | 2：`deleteArea`、`saveArea` |
| `areaMissHas` 📝 | 関数 | 15311 | 5：`csRender1m`、`csRenderTile`、`map3dDemElev`、`savedMapCells`、`sxRenderTile` |
| `areaJob` | 状態 | 15316 | 3：`deleteArea`、`renderAreaPanel`、`saveArea` |
| `areaIdOf` | 関数 | 15317 | 2：`renderAreaPanel`、`saveArea` |
| `saveArea` 📝 | 関数 | 15318 | 1：`renderAreaPanel` |
| `deleteArea` 📝 | 関数 | 15395 | 1：`renderAreaPanel` |
| `renderAreaPanel` 📝 | 関数 | 15408 | 3：`deleteArea`、`saveArea`、`toggleLayerPanel` |
| `TRIP_LS` | 定数 | 15459 | 2：`loadTrips`、`storeTrips` |
| `TRIP_MAX_BYTES` | 定数 | 15460 | 2：`tripRoom`、`tripStatusText` |
| `TRIP_SIDE_KM` | 定数 | 15461 | 1：`tripPlan` |
| `TRIP_CAR_V` | 定数 | 15462 | 1：`tripOnFix` |
| `TRIP_TILES_MAX` | 定数 | 15463 | 2：`tripPlan`、`tripRouteTap` |
| `TRIP_WAIT_MS` | 定数 | 15464 | 2：`tripOnFix`、`tripRun` |
| `TRIP_KB` | 定数 | 15465 | 1：`tripRouteTap` |
| `tripState` | 状態 | 15466 | 18：`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripBytes`、`tripCheckBox`、`tripDrop` ほか12 |
| `loadTrips` | 関数 | 15468 | 10：`areaMissHas`、`renderTripPanel`、`tripAdd`、`tripBtnText`、`tripCheckBox`、`tripLoad` ほか4 |
| `storeTrips` | 関数 | 15472 | 5：`tripAdd`、`tripLoad`、`tripRemove`、`tripStart`、`tripSum` |
| `tripAutoOn` | 関数 | 15477 | 3：`renderTripPanel`、`tripOnFix`、`tripRun` |
| `tripSetAuto` | 関数 | 15478 | 1：`renderTripPanel` |
| `tripTurn` | 関数 | 15488 | 4：`renderTripPanel`、`tripDrop`、`tripRun`、`tripWant` |
| `tripDb` | 関数 | 15494 | 2：`tripLoad`、`tripWrite` |
| `tripWrite` | 関数 | 15505 | 4：`tripAdd`、`tripCheckBox`、`tripFetchBatch`、`tripRemove` |
| `tripLoad` 📝 | 関数 | 15514 | 5：`renderTripPanel`、`tripDrop`、`tripRouteTap`、`tripRun`、`tripWant` |
| `tripCheckBox` 📝 | 関数 | 15532 | 2：`renderTripPanel`、`tripRun` |
| `tripBytes` | 関数 | 15542 | 2：`tripRoom`、`tripStatusText` |
| `tripSum` 📝 | 関数 | 15544 | 4：`tripAdd`、`tripCheckBox`、`tripLoad`、`tripRun` |
| `tripPath` 📝 | 関数 | 15559 | 2：`tripPoints`、`tripRouteTap` |
| `tripPlan` 📝 | 関数 | 15573 | 2：`tripOnFix`、`tripRouteTap` |
| `tripAhead` 📝 | 関数 | 15590 | 1：`tripPoints` |
| `tripWant` 📝 | 関数 | 15598 | 2：`tripOnFix`、`tripStart` |
| `tripAdd` | 関数 | 15604 | 1：`tripWant` |
| `tripFetchBatch` | 関数 | 15621 | 1：`tripRun` |
| `tripRun` 📝 | 関数 | 15637 | 2：`tripWant`、（トップレベル） |
| `tripRoom` 📝 | 関数 | 15684 | 1：`tripRun` |
| `tripDrop` 📝 | 関数 | 15700 | 2：`renderTripPanel`、`tripRoom` |
| `tripRemove` | 関数 | 15705 | 1：`tripDrop` |
| `tripLiveNow` | 関数 | 15717 | 2：`tripOnFix`、`tripRun` |
| `tripOnFix` 📝 | 関数 | 15721 | 1：`gpxOnPosition` |
| `tripPoints` | 関数 | 15735 | 1：`tripOnFix` |
| `tripBtnText` 📝 | 関数 | 15750 | 2：`renderGpxPanel`、`tripPaint` |
| `tripPaint` 📝 | 関数 | 15757 | 4：`renderTripPanel`、`tripRouteTap`、`tripRun`、`tripStart` |
| `tripStatusText` | 関数 | 15763 | 2：`renderTripPanel`、`tripPaint` |
| `tripRouteTap` 📝 | 関数 | 15767 | 1：`renderGpxPanel` |
| `tripStart` | 関数 | 15783 | 2：`renderTripPanel`、`tripRouteTap` |
| `renderTripPanel` 📝 | 関数 | 15792 | 4：`toggleLayerPanel`、`tripRun`、`tripSetAuto`、`tripStart` |
| `SAVED_MAP_GAP_MS` | 定数 | 15831 | 1：`savedMapSync` |
| `SAVED_MAP_COLOR` | 定数 | 15832 | 2：`savedMapLegend`、`savedMapPaint` |
| `savedMap` | 状態 | 15833 | 7：`MAP_OVERLAYS`、`applyOverlays`、`renderLayerPanel`、`savedMapNote`、`savedMapPaint`、`savedMapRead` ほか1 |
| `savedMapUrls` | 関数 | 15834 | 1：`savedMapRead` |
| `savedMapCells` 📝 | 関数 | 15842 | 1：`savedMapRead` |
| `savedMapPaint` 📝 | 関数 | 15863 | 2：`SavedMapLayerClass`、`savedMapRead` |
| `SavedMapLayerClass` 📝 | 関数 | 15874 | 1：`applyOverlays` |
| `savedMapSync` 📝 | 関数 | 15886 | 8：`applyOverlays`、`deleteArea`、`openMap`、`renderTripPanel`、`saveArea`、`savedMapRead` ほか2 |
| `savedMapRead` 📝 | 関数 | 15892 | 1：`savedMapSync` |
| `savedMapNote` | 関数 | 15911 | 3：`applyOverlays`、`openMap`、`savedMapRead` |
| `savedMapLegend` | 関数 | 15920 | 1：`renderLayerPanel` |
| `pickMapPoint` 📝 | 関数 | 15928 | 6：`drawAreas`、`map3dOnTap`、`pickMtn`、`pickOsmPeak`、`renderMapResults`、`renderSearchHist` |
| `setPickedName` 📝 | 関数 | 15943 | 7：`fetchGPS`、`hideLoading`、`openMap`、`pickMapPoint`、`pickPinPoint`、`selectFav` ほか1 |
| `gmapsUrl` 📝 | 関数 | 15951 | 1：`openGmaps` |
| `openGmaps` 📝 | 関数 | 15952 | 1：（HTML） |
| `mapFlyTo` 📝 | 関数 | 15962 | 4：`fetchGPS`、`goCoordPoint`、`pickMapPoint`、`selectFav` |

## 現在地の追跡と、地図の向き（ノースアップ／ヘディングアップ）

行 15970〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `HEADING_GPS_MIN_SPEED` | 定数 | 15996 | 1：`gpsCourseUsable` |
| `HEADING_GPS_HOLD_MS` | 定数 | 15997 | 1：`compassHeadingAllowed` |
| `gpsCourseUsable` 📝 | 関数 | 16003 | 1：`onGeoUpdate` |
| `compassHeadingAllowed` 📝 | 関数 | 16008 | 2：`enableHeading`、`headingAccStep` |
| `updatePinVisibility` 📝 | 関数 | 16014 | 5：`openMap`、`releaseFollow`、`setLocateMode`、`startTracking`、`stopTracking` |
| `updateMapToolButtons` 📝 | 関数 | 16021 | 5：`releaseFollow`、`setHeadingUp`、`setLocateMode`、`startTracking`、`stopTracking` |
| `paintCompass` 📝 | 関数 | 16043 | 2：`applyMapRotation`、`updateMapToolButtons` |
| `LOCATE_FLY_S` | 定数 | 16061 | 1：`locateFlyToMe` |
| `locateFlyToMe` 📝 | 関数 | 16063 | 2：`onGeoUpdate`、`setLocateMode` |
| `cycleLocate` 📝 | 関数 | 16069 | 1：（HTML） |
| `setLocateMode` 📝 | 関数 | 16075 | 7：`cycleLocate`、`gpxOnMapReady`、`gpxStartNav`、`panoToggleFollow`、`recStart`、`toggleMap3dFollow` ほか1 |
| `startTracking` 📝 | 関数 | 16093 | 1：`setLocateMode` |
| `releaseFollow` 📝 | 関数 | 16112 | 4：`gpxFit`、`pickMapPoint`、`pickPinPoint`、`selectFav` |
| `stopTracking` 📝 | 関数 | 16125 | 3：`closeMap`、`setLocateMode`、`startTracking` |
| `onGeoUpdate` 📝 | 関数 | 16143 | 1：`startTracking` |
| `drawMe` 📝 | 関数 | 16165 | 3：`applyMapRotation`、`onGeoUpdate`、`setHeading` |
| `HEADING_BAD_DEG` | 定数 | 16200 | 1：`headingAccStep` |
| `headingAccStep` 📝 | 関数 | 16202 | 1：`enableHeading` |
| `headingAccClear` 📝 | 関数 | 16212 | 2：`headingAccStep`、`setHeadingUp` |
| `enableHeading` 📝 | 関数 | 16219 | 3：`panoToggleFollow`、`toggleMap3dFollow`、`toggleOrientation` |
| `screenAngle` | 関数 | 16253 | 4：`applyNotchSide`、`enableHeading`、`panoCamOrient`、`showOrientDiag` |
| `screenTiltDeg` 📝 | 関数 | 16272 | 1：`showOrientDiag` |
| `showOrientDiag` 📝 | 関数 | 16278 | 2：`enableHeading`、`onGeoUpdate` |
| `applyNotchSide` | 関数 | 16295 | 1：（トップレベル） |
| `setHeading` 📝 | 関数 | 16303 | 2：`enableHeading`、`onGeoUpdate` |
| `updateMapDiag` | 関数 | 16312 | 2：`setHeadingUp`、（トップレベル） |
| `applyMapRotation` 📝 | 関数 | 16323 | 2：`setHeading`、`setHeadingUp` |
| `toggleOrientation` 📝 | 関数 | 16335 | 1：（HTML） |
| `setHeadingUp` 📝 | 関数 | 16345 | 5：`panoToggleFollow`、`releaseFollow`、`stopTracking`、`toggleMap3dFollow`、`toggleOrientation` |
| `ME_DOT_R` 📝 | 定数 | 16382 | 2：`SPOT_CLEAR_PX`、`SPOT_FADE_PX` |
| `SPOT_CLEAR_PX` | 定数 | 16383 | 1：`paintSpotlightPane` |
| `SPOT_FADE_PX` | 定数 | 16384 | 1：`paintSpotlightPane` |
| `updateMeSpotlight` 📝 | 関数 | 16387 | 3：`onGeoUpdate`、`openMap`、`stopTracking` |
| `SPOT_PANES` | 定数 | 16393 | 1：`paintMeSpotlight` |
| `paintMeSpotlight` 📝 | 関数 | 16394 | 1：`updateMeSpotlight` |
| `paintSpotlightPane` 📝 | 関数 | 16400 | 1：`paintMeSpotlight` |
| `DTAP_MS` 📝 | 定数 | 16442 | 2：`bindDoubleTapZoom`、`flashPinHint` |
| `DTAP_SLOP_PX` 📝 | 定数 | 16443 | 1：`bindDoubleTapZoom` |
| `DTAP_PX_PER_ZOOM` 📝 | 定数 | 16444 | 1：`bindDoubleTapZoom` |
| `zoomAnchor` 📝 | 関数 | 16450 | 1：`bindDoubleTapZoom` |
| `bindDoubleTapZoom` 📝 | 関数 | 16455 | 1：`openMap` |
| `PIN_HOLD_MS` 📝 | 定数 | 16529 | 2：`bindPinLongPress`、`showPinHold` |
| `PIN_HOLD_SLOP_PX` 📝 | 定数 | 16530 | 1：`bindPinLongPress` |
| `showPinHold` 📝 | 関数 | 16535 | 1：`bindPinLongPress` |
| `hidePinHold` 📝 | 関数 | 16547 | 2：`bindPinLongPress`、`cancelPinHold` |
| `cancelPinHold` 📝 | 関数 | 16551 | 2：`bindPinLongPress`、`closeMap` |
| `flashPinHint` 📝 | 関数 | 16559 | 1：`bindPinLongPress` |
| `MAP_HINT_MS` 📝 | 定数 | 16576 | 1：`showMapHint` |
| `showMapHint` 📝 | 関数 | 16577 | 1：`openMap` |
| `pickPinPoint` 📝 | 関数 | 16591 | 2：`bindPinLongPress`、`goCoordPoint` |
| `bindPinLongPress` 📝 | 関数 | 16610 | 1：`openMap` |
| `patchRotatedInput` 📝 | 関数 | 16662 | 1：`openMap` |
| `NAME_VARIANT_GROUPS` | 定数 | 16683 | 2：`nameSearchVariants`、`normalizeSearchName` |
| `SEARCH_VARIANT_MAX` | 定数 | 16687 | 1：`nameSearchVariants` |
| `nameSearchVariants` | 関数 | 16691 | 1：`doMapSearch` |
| `KANJI_VARIANT_PAIRS` | 定数 | 16710 | 2：`mtnKey`、`normalizeSearchName` |
| `normalizeSearchName` | 関数 | 16713 | 5：`doMapSearch`、`findHyakumeizan`、`isShownMtn`、`renderSearchHist`、`sameHistPlace` |
| `HYAKU_MATCH_KM` | 定数 | 16726 | 1：`findHyakumeizan` |
| `findHyakumeizan` | 関数 | 16727 | 1：`renderMapResults` |
| `gsiPlaceSearch` | 関数 | 16753 | 1：`doMapSearch` |
| `mapSearchItems` | 状態 | 16770 | 3：`doMapSearch`、`renderMapResults`、`renderSearchHist` |
| `setMapSearchSort` | 関数 | 16773 | 1：`renderMapResults` |
| `renderMapResults` | 関数 | 16779 | 2：`doMapSearch`、`setMapSearchSort` |
| `SEARCH_TIMEOUT_MS` 📝 | 定数 | 16840 | 1：`fetchJsonWithTimeout` |
| `fetchJsonWithTimeout` 📝 | 関数 | 16841 | 2：`doMapSearch`、`gsiPlaceSearch` |
| `doMapSearch` 📝 | 関数 | 16858 | 2：（HTML）、（トップレベル） |
| `COORD_GO_ZOOM` | 定数 | 16981 | 1：`goCoordPoint` |
| `COORD_OUT_MSG` | 定数 | 16982 | 1：`doMapSearch` |
| `goCoordPoint` 📝 | 関数 | 16983 | 3：`coordGoRow`、`doMapSearch`、`renderSearchHist` |
| `coordGoRow` 📝 | 関数 | 16990 | 1：`renderSearchHist` |

## 検索の履歴（選んだ地点）

行 17010〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `SEARCH_HIST_KEY` | 定数 | 17018 | 2：`loadSearchHist`、`saveSearchHist` |
| `SEARCH_HIST_MAX` | 定数 | 17019 | 1：`addSearchHist` |
| `loadSearchHist` | 関数 | 17021 | 3：`addSearchHist`、`removeSearchHist`、`renderSearchHist` |
| `saveSearchHist` | 関数 | 17028 | 3：`addSearchHist`、`mtnClearButton`、`removeSearchHist` |
| `sameHistPlace` | 関数 | 17032 | 1：`addSearchHist` |
| `addSearchHist` 📝 | 関数 | 17036 | 3：`goCoordPoint`、`renderMapResults`、`renderSearchHist` |
| `removeSearchHist` | 関数 | 17046 | 1：`renderSearchHist` |
| `renderSearchHist` 📝 | 関数 | 17055 | 3：`mtnClearButton`、`renderMtnSection`、（トップレベル） |

## 手元の山の検索（#171・第1段階）

行 17138〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MTN_SEARCH` 📝 | 定数 | 17146 | 7：`addMtnHist`、`mtnHistBoost`、`mtnMatchKey`、`mtnTagChip`、`mtnTierBoost`、`mtnTopTier` ほか1 |
| `MTN_HIST_KEY` | 定数 | 17156 | 2：`loadMtnHist`、`saveMtnHist` |
| `MTN_KA_GROUP` | 定数 | 17164 | 1：`mtnKey` |
| `mtnKey` 📝 | 関数 | 17165 | 2：`buildPeakIndex`、`mtnSearch` |
| `editDistance` | 関数 | 17175 | 1：`mtnMatchKey` |
| `mtnMatchKey` | 関数 | 17190 | 1：`mtnMatchScore` |
| `mtnMatchScore` | 関数 | 17205 | 1：`mtnSearch` |
| `mtnTopTier` | 関数 | 17212 | 3：`mtnTagChip`、`mtnTierBoost`、`renderMtnSection` |
| `mtnTierBoost` | 関数 | 17216 | 1：`mtnSearch` |
| `mtnHistBoost` | 関数 | 17222 | 1：`mtnSearch` |
| `mtnRoleInfo` | 関数 | 17233 | 1：`buildPeakIndex` |
| `buildPeakIndex` 📝 | 関数 | 17252 | 1：`ensureMtnIndex` |
| `loadPeakMeta` | 関数 | 17280 | 2：`ensureMtnIndex`、`panoCompute` |
| `ensureMtnIndex` | 関数 | 17287 | 2：`doMapSearch`、`renderSearchHist` |
| `mtnById` | 関数 | 17297 | 1：`renderMtnSection` |
| `loadMtnHist` | 関数 | 17302 | 4：`addMtnHist`、`mtnSearch`、`removeMtnHist`、`renderMtnSection` |
| `saveMtnHist` | 関数 | 17309 | 3：`addMtnHist`、`mtnClearButton`、`removeMtnHist` |
| `addMtnHist` 📝 | 関数 | 17312 | 1：`pickMtn` |
| `removeMtnHist` | 関数 | 17320 | 1：`renderMtnSection` |
| `mtnDistOrigin` | 関数 | 17326 | 1：`renderMtnSection` |
| `mtnSearch` 📝 | 関数 | 17335 | 1：`renderMtnSection` |
| `mtnNameCmp` | 関数 | 17350 | 2：`mtnSortList`、`renderMtnSection` |
| `mtnSortList` | 関数 | 17355 | 1：`renderMtnSection` |
| `mtnDisplayName` | 関数 | 17366 | 1：`mtnRowEl` |
| `pickMtn` 📝 | 関数 | 17372 | 1：`mtnRowEl` |
| `mtnTagChip` | 関数 | 17382 | 1：`mtnRowEl` |
| `mtnRowEl` | 関数 | 17399 | 1：`renderMtnSection` |
| `mtnHead` | 関数 | 17435 | 1：`renderMtnSection` |
| `mtnClearButton` | 関数 | 17445 | 2：`renderMtnSection`、`renderSearchHist` |
| `mtnShown` | 状態 | 17461 | 2：`isShownMtn`、`renderMtnSection` |
| `renderMtnSection` 📝 | 関数 | 17462 | 2：`doMapSearch`、`renderSearchHist` |
| `MTN_DUP_KM` | 定数 | 17538 | 1：`isShownMtn` |
| `isShownMtn` | 関数 | 17539 | 1：`doMapSearch` |

## 座標の表記（DD・DMS・DDM・度分秒）— v4.109.0

行 17548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `coordParts` | 関数 | 17553 | 3：`fmtDDM`、`fmtDMS`、`fmtJpDMS` |
| `fmtDMS` | 関数 | 17558 | 1：`coordFormats` |
| `fmtDDM` | 関数 | 17563 | 1：`coordFormats` |
| `fmtJpDMS` | 関数 | 17567 | 1：`coordFormats` |
| `UTM_BANDS` | 定数 | 17578 | 2：`toUTM`、`utmBandRange` |
| `utmZone` | 関数 | 17579 | 1：`toUTM` |
| `toUTM` 📝 | 関数 | 17591 | 2：`coordFormats`、`parseUtmMgrs` |
| `fmtUTM` | 関数 | 17612 | 1：`coordFormats` |
| `fmtMGRS` | 関数 | 17615 | 1：`coordFormats` |
| `fromUTM` 📝 | 関数 | 17629 | 2：`utmCellInBand`、`utmResult` |
| `coordFormats` | 関数 | 17650 | 1：`openCoordSheet` |

## 座標の入力を読む（v4.158.0・findings-09 の B・第1段）

行 17686〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `COORD_JP` | 定数 | 17696 | 1：`coordInJapan` |
| `COORD_NUM` | 定数 | 17699 | 2：`COORD_COMP_POST`、`COORD_COMP_PRE` |
| `COORD_LABEL` | 定数 | 17702 | 3：`COORD_COMP_POST`、`COORD_COMP_PRE`、`parseCoordInput` |
| `COORD_COMP_PRE` | 定数 | 17703 | 1：`parseCoordWith` |
| `COORD_COMP_POST` | 定数 | 17704 | 1：`parseCoordWith` |
| `COORD_SEP` | 定数 | 17705 | 1：`parseCoordWith` |
| `coordInJapan` | 関数 | 17706 | 2：`parseCoordWith`、`utmResult` |
| `parseCoordComp` | 関数 | 17709 | 1：`parseCoordWith` |
| `UTM_IN` | 定数 | 17735 | 1：`parseUtmMgrs` |
| `MGRS_IN` | 定数 | 17736 | 1：`parseUtmMgrs` |
| `MGRS_ROWS` | 定数 | 17737 | 1：`parseUtmMgrs` |
| `utmBandRange` | 関数 | 17738 | 2：`parseUtmMgrs`、`utmCellInBand` |
| `utmCellInBand` 📝 | 関数 | 17743 | 1：`utmResult` |
| `utmResult` | 関数 | 17748 | 1：`parseUtmMgrs` |
| `parseUtmMgrs` 📝 | 関数 | 17755 | 1：`parseCoordInput` |
| `parseCoordInput` 📝 | 関数 | 17779 | 2：`doMapSearch`、`renderSearchHist` |
| `parseCoordWith` | 関数 | 17791 | 1：`parseCoordInput` |
| `copyText` | 関数 | 17825 | 2：`copyBootLog`、`openCoordSheet` |
| `flashCopied` | 関数 | 17838 | 1：`openCoordSheet` |
| `openCoordSheet` | 関数 | 17846 | 2：`renderFavList`、`renderSearchHist` |
| `closeCoordSheet` | 関数 | 17888 | 1：（HTML） |

## FAVORITES

行 17900〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `loadFavs` 📝 | 関数 | 17903 | 10：`assignSpot`、`favPrefetchTargets`、`migrateSpotsOutOfFavs`、`renderAreaPanel`、`renderFavList`、`returnToFavs` ほか4 |
| `saveFavs` 📝 | 関数 | 17907 | 6：`assignSpot`、`migrateSpotsOutOfFavs`、`renderFavList`、`returnToFavs`、`saveCurrentAsFav`、`toggleFavStar` |
| `FAV_PREFETCH_DELAY_MS` | 定数 | 17920 | 1：（トップレベル） |
| `FAV_PREFETCH_GAP_MS` | 定数 | 17921 | 1：`prefetchFavs` |
| `FAV_PREFETCH_FRESH_MS` | 定数 | 17922 | 1：`prefetchFavs` |
| `FAV_WIND_RADIUS` | 定数 | 17923 | 1：`favWindPoints` |
| `favPrefetch` | 状態 | 17924 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `wxRecordExact` 📝 | 関数 | 17926 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favWindPoints` 📝 | 関数 | 17931 | 1：`prefetchFavs` |
| `favPrefetchTargets` | 関数 | 17940 | 2：`prefetchFavs`、`renderFavPrefetch` |
| `favPrefetchWait` | 関数 | 17943 | 1：`prefetchFavs` |
| `prefetchFavs` 📝 | 関数 | 17944 | 2：`renderFavPrefetch`、（トップレベル） |
| `renderFavPrefetch` 📝 | 関数 | 18005 | 2：`openFav`、`prefetchFavs` |
| `toggleFavSpots` | 関数 | 18037 | 1：（HTML） |
| `openFav` 📝 | 関数 | 18041 | 1：（HTML） |
| `closeFav` 📝 | 関数 | 18047 | 2：`renderFavList`、（HTML） |
| `renderFavList` 📝 | 関数 | 18051 | 3：`openFav`、`saveCurrentAsFav`、`toggleFavSpots` |
| `saveCurrentAsFav` 📝 | 関数 | 18200 | 1：（HTML） |

## RANKING（全国山域ランキング）

行 18211〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `RANK_WINDOW_START` 📝 | 定数 | 18217 | 1：`rankHourWindow` |
| `RANK_WINDOW_END` | 定数 | 18218 | 1：`rankHourWindow` |
| `RANK_MAX_AHEAD` | 定数 | 18219 | 1：`openRank` |
| `rankFetchCache` | 状態 | 18222 | 1：`fetchRankData` |
| `rankDates` | 状態 | 18223 | 4：`openRank`、`refreshRanking`、`setRankDate`、`updateMapWhen` |
| `loadAreas` 📝 | 関数 | 18226 | 9：`buildRanking`、`doMapSearch`、`drawAreas`、`ensureMtnIndex`、`fetchRankData`、`fillReliability` ほか3 |
| `fmtDateISO` | 関数 | 18235 | 7：`fillReliability`、`judgePeakDay`、`openRank`、`rankHourWindow`、`refreshRanking`、`resolveRankDates` ほか1 |
| `resolveRankDates` 📝 | 関数 | 18240 | 2：`openRank`、`setRankDate` |
| `fetchRankData` 📝 | 関数 | 18265 | 1：`buildRanking` |
| `rankHourWindow` 📝 | 関数 | 18308 | 3：`judgePeakDay`、`refreshRanking`、`updateMapWhen` |
| `judgePeakDay` 📝 | 関数 | 18317 | 1：`buildRanking` |
| `buildRanking` 📝 | 関数 | 18340 | 1：`refreshRanking` |
| `rankGradeChar` | 関数 | 18378 | 2：`refreshRanking`、`renderRankList` |
| `rankDowChar` | 関数 | 18379 | 2：`renderRankList`、`updateMapWhen` |
| `bestPeakOf` 📝 | 関数 | 18384 | 1：`renderRankList` |
| `renderRankList` 📝 | 関数 | 18394 | 1：`refreshRanking` |
| `gotoPeak` 📝 | 関数 | 18478 | 2：`renderRankList`、`renderSnowList` |
| `refreshRanking` 📝 | 関数 | 18487 | 2：`openRank`、`setRankDate` |
| `setRankDate` 📝 | 関数 | 18522 | 1：（HTML） |
| `openRank` 📝 | 関数 | 18532 | 1：（HTML） |
| `closeRank` 📝 | 関数 | 18544 | 2：`gotoPeak`、（HTML） |

## 新雪ランキング（直近24hの新雪＋今夜〜明朝12hの予想降雪）

行 18548〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `setRankTab` 📝 | 関数 | 18564 | 1：（HTML） |
| `setWindMode` | 関数 | 18573 | 1：`windModeChips` |
| `setAmedasElement` 📝 | 関数 | 18580 | 1：`amedasElementChips` |
| `setSatBand` 📝 | 関数 | 18588 | 1：`satBandChips` |
| `setSnowFilter` 📝 | 関数 | 18596 | 1：（HTML） |
| `loadSnowSpots` 📝 | 関数 | 18604 | 1：`refreshSnowRanking` |
| `refreshSnowRanking` 📝 | 関数 | 18613 | 1：`setRankTab` |
| `startSnowAnalysis` 📝 | 関数 | 18646 | 1：`refreshSnowRanking` |
| `snowAnalysisLine` 📝 | 関数 | 18658 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `snowAnalysisNote` 📝 | 関数 | 18671 | 2：`renderSnowAnalysisOnly`、`renderSnowList` |
| `renderSnowAnalysisOnly` 📝 | 関数 | 18679 | 3：`refreshSnowRanking`、`renderSnowList`、`startSnowAnalysis` |
| `renderSnowList` 📝 | 関数 | 18690 | 3：`refreshSnowRanking`、`setSnowFilter`、`startSnowAnalysis` |
| `degToDir` 📝 | 関数 | 18749 | 1：`renderSnowList` |

## LOCALSTORAGE – 最終地点

行 18756〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `saveLast` 📝 | 関数 | 18759 | 1：`applyWeatherJson` |
| `loadLast` 📝 | 関数 | 18762 | 1：（トップレベル） |

## LOADING OVERLAY

行 18767〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `showLoading` 📝 | 関数 | 18770 | 3：`fetchGPS`、`fetchWeather`、（トップレベル） |
| `hideLoading` 📝 | 関数 | 18776 | 4：`fetchGPS`、`fetchWeather`、`render`、（トップレベル） |

## GPX：計算だけの塊（#206・v4.207.0）

行 18821〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `gpxCore` 📝 | 関数 | 18828 | 15：`drawGpxRoutes`、`gpxImportFiles`、`gpxLineOf`、`gpxOnFix`、`gpxPaintAhead`、`gpxProfileHtml` ほか9 |

## GPX：ルートの保存・表示・案内（#206・v4.207.0）

行 19134〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `GPX_DB_NAME` | 定数 | 19140 | 1：`gpxDb` |
| `GPX_MAX_FILE` | 定数 | 19141 | 1：`gpxImportFiles` |
| `GPX_REC_COLOR` | 定数 | 19143 | 4：`gpxLoadRoutes`、`map3dRouteGeojson`、`recLayer`、`recPanelHtml` |
| `GPX_COLORS` | 定数 | 19144 | 2：`gpxImportFiles`、`gpxLoadRoutes` |
| `GPX_OFF_LIMITS` | 定数 | 19145 | 2：`gpxSettings`、`renderGpxPanel` |
| `GPX_SET_KEY` | 定数 | 19146 | 2：`gpxSaveSetting`、`gpxSettings` |
| `GPX_STALE_MS` | 定数 | 19147 | 2：`renderGpxBar`、`renderRecBar` |
| `GPX_RESUME_MS` | 定数 | 19148 | 1：`gpxReadSaved` |
| `gpxState` 📝 | 状態 | 19149 | 10：`drawGpxRoutes`、`gpxDelete`、`gpxDrawArrows`、`gpxFind`、`gpxImportFiles`、`gpxLoadRoutes` ほか4 |
| `gpxNav` 📝 | 状態 | 19150 | 28：`drawGpxRoutes`、`gpxAltTarget`、`gpxDelete`、`gpxDrawArrows`、`gpxImportFiles`、`gpxKeepsAwake` ほか22 |
| `gpxDbReset` 📝 | 関数 | 19153 | 5：`gpxDb`、`recFinish`、`recFlush`、`recLoadList`、`recResume` |
| `gpxDb` 📝 | 関数 | 19158 | 8：`gpxLoadRoutes`、`gpxWrite`、`recDelete`、`recFillEle`、`recGet`、`recLoadList` ほか2 |
| `gpxWrite` 📝 | 関数 | 19181 | 4：`gpxDelete`、`gpxImportFiles`、`gpxSaveRoute`、`recFinish` |
| `gpxSettings` | 関数 | 19189 | 4：`gpxOnFix`、`gpxSaveSetting`、`renderGpxBar`、`renderGpxPanel` |
| `gpxSaveSetting` | 関数 | 19194 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxLoadRoutes` 📝 | 関数 | 19198 | 3：`gpxImportFiles`、`gpxOnMapReady`、`openGpxPanel` |
| `gpxFind` | 関数 | 19208 | 8：`gpxDelete`、`gpxFit`、`gpxRename`、`gpxReverse`、`gpxStartNav`、`gpxToggleShow` ほか2 |
| `gpxSaveRoute` | 関数 | 19209 | 3：`gpxRename`、`gpxReverse`、`gpxToggleShow` |
| `gpxDecode` 📝 | 関数 | 19215 | 1：`gpxImportFiles` |
| `gpxImportFiles` 📝 | 関数 | 19222 | 2：`recToRoute`、`renderGpxPanel` |
| `gpxFit` | 関数 | 19248 | 2：`gpxImportFiles`、`renderGpxPanel` |
| `gpxToggleShow` | 関数 | 19256 | 1：`renderGpxPanel` |
| `gpxReverse` | 関数 | 19257 | 1：`renderGpxPanel` |
| `gpxRename` | 関数 | 19264 | 1：`renderGpxPanel` |
| `gpxDelete` | 関数 | 19271 | 1：`renderGpxPanel` |
| `gpxLineOf` | 関数 | 19282 | 4：`gpxDrawArrows`、`gpxStartNav`、`renderGpxPanel`、`tripRouteTap` |
| `gpxPane` | 関数 | 19289 | 2：`drawGpxRoutes`、`recLayer` |
| `gpxSegments` | 関数 | 19297 | 2：`drawGpxRoutes`、`map3dRouteGeojson` |
| `gpxDot` | 関数 | 19306 | 2：`drawGpxRoutes`、`gpxDrawArrows` |
| `drawGpxRoutes` 📝 | 関数 | 19307 | 8：`gpxDelete`、`gpxImportFiles`、`gpxOnMapReady`、`gpxReverse`、`gpxStartNav`、`gpxStopNav` ほか2 |
| `gpxDrawArrows` 📝 | 関数 | 19342 | 2：`drawGpxRoutes`、`gpxOnMapReady` |
| `gpxPaintAhead` 📝 | 関数 | 19377 | 3：`drawGpxRoutes`、`gpxOnFix`、`gpxSwitchLeg` |
| `gpxAudioUnlock` 📝 | 関数 | 19398 | 2：`gpxStartNav`、`gpxTestSound` |
| `gpxBeep` 📝 | 関数 | 19404 | 2：`gpxOnFix`、`gpxTestSound` |
| `gpxTestSound` | 関数 | 19419 | 1：`renderGpxPanel` |
| `gpxKeepsAwake` | 関数 | 19422 | 3：`setHeadingUp`、`syncWakeLock`、`wakeLockScene` |
| `gpxReadSaved` | 関数 | 19423 | 3：`gpxStartNav`、`mapViewSaved`、`renderGpxBar` |
| `gpxForgetNav` | 関数 | 19429 | 4：`gpxDelete`、`gpxReverse`、`gpxStopNav`、`renderGpxBar` |
| `gpxSaveNav` | 関数 | 19432 | 4：`gpxOnFix`、`gpxStartNav`、`gpxSwitchLeg`、（トップレベル） |
| `gpxWatchSync` 📝 | 関数 | 19439 | 6：`gpxStartNav`、`gpxStopNav`、`recFinish`、`recPause`、`recRun`、（トップレベル） |
| `gpxStartNav` 📝 | 関数 | 19444 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxSetBar` 📝 | 関数 | 19463 | 2：`renderGpxBar`、`renderRecBar` |
| `gpxStopNav` 📝 | 関数 | 19472 | 2：`gpxAskStop`、`gpxStartNav` |
| `gpxAskStop` | 関数 | 19481 | 2：`renderGpxBar`、`renderGpxPanel` |
| `gpxOnPosition` 📝 | 関数 | 19483 | 1：`gpxWatchSync` |
| `gpxOnFix` 📝 | 関数 | 19491 | 1：`gpxOnPosition` |
| `gpxOnFixError` | 関数 | 19505 | 1：`gpxWatchSync` |
| `gpxAltTarget` | 関数 | 19510 | 2：`gpxSwitchLeg`、`renderGpxBar` |
| `gpxSwitchLeg` | 関数 | 19516 | 1：`renderGpxBar` |
| `gpxDistText` | 関数 | 19523 | 4：`recPanelHtml`、`renderGpxBar`、`renderGpxPanel`、`renderRecBar` |
| `gpxProfileHtml` 📝 | 関数 | 19526 | 1：`renderGpxBar` |
| `renderGpxBar` 📝 | 関数 | 19541 | 9：`gpxOnFix`、`gpxOnFixError`、`gpxOnMapReady`、`gpxRename`、`gpxSaveSetting`、`gpxStartNav` ほか3 |
| `openGpxPanel` | 関数 | 19582 | 1：（HTML） |
| `closeGpxPanel` | 関数 | 19594 | 6：`closeMap`、`gpxStartNav`、`recStart`、`renderGpxPanel`、`toggleLayerPanel`、（HTML） |
| `renderGpxPanel` 📝 | 関数 | 19600 | 16：`gpxDelete`、`gpxImportFiles`、`gpxRename`、`gpxReverse`、`gpxSaveRoute`、`gpxSaveSetting` ほか10 |
| `gpxOnMapReady` | 関数 | 19629 | 1：`openMap` |

## GPX：軌跡の記録・試験版（#206・v4.208.0）

行 19638〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `REC_KEY` | 定数 | 19644 | 2：`recActiveId`、`recMark` |
| `REC_ACC_M` | 定数 | 19645 | 1：`recOnFix` |
| `REC_MOVE_M` | 定数 | 19646 | 1：`recTake` |
| `REC_GAP_MS` | 定数 | 19647 | 2：`recHoldJump`、`recTake` |
| `REC_JUMP_M` | 定数 | 19648 | 1：`recHoldJump` |
| `REC_JUMP_KEEP_MS` | 定数 | 19649 | 1：`recHoldJump` |
| `REC_HOLD_MS` | 定数 | 19650 | 1：`recPressStart` |
| `REC_STILL_MS` | 定数 | 19651 | 1：`renderRecBar` |
| `REC_WHY` | 定数 | 19652 | 2：`recCopyDiag`、`recTake` |
| `recState` 📝 | 状態 | 19653 | 36：`drawRecCur`、`drawRecs`、`gpxKeepsAwake`、`gpxLeaveOk`、`gpxOnPosition`、`gpxStopNav` ほか30 |
| `recActiveId` | 関数 | 19655 | 6：`mapViewSaved`、`recFinish`、`recPanelHtml`、`recResume`、`recStart`、`renderRecBar` |
| `recMark` | 関数 | 19656 | 3：`recFinish`、`recResume`、`recStart` |
| `recDiag` 📝 | 関数 | 19657 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`syncWakeLock`、（トップレベル） |
| `recWrite` | 関数 | 19665 | 1：`recFlush` |
| `recFlush` 📝 | 関数 | 19676 | 6：`recFinish`、`recPause`、`recRun`、`recTake`、`recTick`、（トップレベル） |
| `recTick` 📝 | 関数 | 19701 | 1：`recRun` |
| `gpxLeaveOk` 📝 | 関数 | 19708 | 1：（HTML） |
| `recReadPoints` 📝 | 関数 | 19711 | 5：`drawRecs`、`recExport`、`recFillEle`、`recResume`、`recToRoute` |
| `recLoadList` 📝 | 関数 | 19715 | 4：`openGpxPanel`、`recDelete`、`recFinish`、`recResume` |
| `recName` | 関数 | 19725 | 1：`recStart` |
| `recStart` 📝 | 関数 | 19728 | 1：`recPanelHtml` |
| `recRun` | 関数 | 19741 | 2：`recResume`、`recStart` |
| `recPause` 📝 | 関数 | 19747 | 3：`recFinish`、`recPressClick`、`recPressStart` |
| `recGet` | 関数 | 19754 | 2：`recFinish`、`recResume` |
| `recResume` 📝 | 関数 | 19756 | 2：`recPanelHtml`、`renderRecBar` |
| `recFinish` 📝 | 関数 | 19776 | 2：`recPanelHtml`、`renderRecBar` |
| `recOnFix` 📝 | 関数 | 19806 | 1：`gpxOnPosition` |
| `recHoldJump` 📝 | 関数 | 19824 | 1：`recOnFix` |
| `recDropHold` 📝 | 関数 | 19841 | 3：`recHoldJump`、`recPause`、（トップレベル） |
| `recTake` 📝 | 関数 | 19846 | 2：`recHoldJump`、`recOnFix` |
| `recLines` 📝 | 関数 | 19891 | 3：`drawRecs`、`map3dRouteGeojson`、`recLayer` |
| `recLayer` | 関数 | 19901 | 2：`drawRecCur`、`drawRecs` |
| `drawRecCur` 📝 | 関数 | 19906 | 3：`drawRecs`、`gpxOnMapReady`、`recTake` |
| `drawRecs` 📝 | 関数 | 19914 | 4：`recDelete`、`recFinish`、`recResume`、`recToggleShow` |
| `recLen` | 関数 | 19926 | 3：`recCopyDiag`、`recPanelHtml`、`renderRecBar` |
| `recGapText` | 関数 | 19927 | 2：`recPanelHtml`、`renderRecBar` |
| `renderRecBar` 📝 | 関数 | 19931 | 14：`closeMap`、`gpxOnFixError`、`gpxOnMapReady`、`recFinish`、`recFlush`、`recOnFix` ほか8 |
| `recPress` | 状態 | 19969 | 3：`recPressEnd`、`recPressStart`、（トップレベル） |
| `recPressStart` 📝 | 関数 | 19970 | 1：`renderRecBar` |
| `recPressEnd` 📝 | 関数 | 19980 | 1：（トップレベル） |
| `recPressClick` 📝 | 関数 | 19986 | 1：`renderRecBar` |
| `recEle` | 状態 | 20001 | 1：`recFillAll` |
| `recEleTile` 📝 | 関数 | 20002 | 1：`recFillEle` |
| `recFillEle` 📝 | 関数 | 20009 | 1：`recFillAll` |
| `recFillAll` 📝 | 関数 | 20045 | 2：`openGpxPanel`、`recFinish` |
| `recEleText` 📝 | 関数 | 20057 | 1：`recPanelHtml` |
| `recToGpx` 📝 | 関数 | 20065 | 2：`recExport`、`recToRoute` |
| `recExport` 📝 | 関数 | 20072 | 1：`recPanelHtml` |
| `recToRoute` 📝 | 関数 | 20087 | 1：`recPanelHtml` |
| `recToggleShow` | 関数 | 20095 | 1：`recPanelHtml` |
| `recDelete` 📝 | 関数 | 20096 | 1：`recPanelHtml` |
| `recCopyDiag` 📝 | 関数 | 20111 | 1：`recPanelHtml` |
| `recPanelHtml` 📝 | 関数 | 20119 | 1：`renderGpxPanel` |

## 3Dで見る（段1・ADR-0021）

行 20137〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `MAP3D_LIB` 📝 | 定数 | 20149 | 1：`map3dImport` |
| `MAP3D_CSS` 📝 | 定数 | 20150 | 1：`map3dLoadLib` |
| `MAP3D_LS` | 定数 | 20151 | 2：`map3dLoadPrefs`、`map3dSavePrefs` |
| `MAP3D_PITCH` | 定数 | 20152 | 3：`map3dState`、`openMap3d`、`resetMap3dView` |
| `MAP3D_DEM_MAXZOOM` | 定数 | 20153 | 1：`map3dStyle` |
| `MAP3D_BASES` 📝 | 定数 | 20155 | 9：`map3dApplyBase`、`map3dBaseTile`、`map3dOvCredit`、`map3dPaintControls`、`map3dStyle`、`map3dSyncOverlays` ほか3 |
| `map3dState` 📝 | 状態 | 20161 | 51：`closeMap3d`、`closePano`、`map3dAddPoiIcons`、`map3dApplyBase`、`map3dBackToHeading`、`map3dDemTile` ほか45 |
| `MAP3D_DEM_CACHE_MAX` | 定数 | 20165 | 2：`map3dDemTile`、`map3dParentFilled` |
| `map3dLoadPrefs` | 関数 | 20167 | 1：`openMap3d` |
| `map3dSavePrefs` | 関数 | 20171 | 5：`map3dPaintPanel`、`setMap3dBase`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `map3dMsg` | 関数 | 20172 | 10：`closeMap3d`、`map3dOnOsmFail`、`map3dOnTap`、`map3dOvFailed`、`map3dShowDemFail`、`map3dSyncPeaks` ほか4 |
| `gsiToTerrarium` 📝 | 関数 | 20175 | 1：`map3dDemTile` |
| `map3dCropElev` 📝 | 関数 | 20187 | 2：`map3dDemElevFilled`、`map3dTenAt` |
| `map3dFetch` | 関数 | 20200 | 4：`map3dDem10b`、`map3dDemElev`、`map3dOsmRead`、`map3dOvTile` |
| `map3dDecode` | 関数 | 20211 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dNetError` | 関数 | 20217 | 5：`map3dDem10b`、`map3dDemElev`、`map3dOsmGet`、`map3dOsmRead`、`map3dOvTile` |
| `map3dUrl` | 関数 | 20218 | 2：`map3dDem10b`、`map3dDemElev` |
| `map3dDem10b` 📝 | 関数 | 20220 | 2：`map3dTen`、`panoLoadTiles` |
| `map3dTen` 📝 | 関数 | 20228 | 2：`map3dParentFilled`、`map3dTenAt` |
| `map3dTenAt` 📝 | 関数 | 20239 | 3：`map3dDemElev`、`map3dDemElevFilled`、`recEleTile` |
| `map3dDemElev` 📝 | 関数 | 20246 | 2：`map3dDemElevFilled`、`recEleTile` |
| `MAP3D_BLEND` | 定数 | 20260 | 1：`map3dPatchGaps` |
| `map3dPatchGaps` 📝 | 関数 | 20261 | 1：`map3dDemElevFilled` |
| `map3dFillGaps` 📝 | 関数 | 20284 | 2：`map3dDemElevFilled`、`map3dParentFilled` |
| `MAP3D_GAP_UP` | 定数 | 20306 | 1：`map3dDemElevFilled` |
| `map3dDemElevFilled` 📝 | 関数 | 20308 | 1：`map3dDemTile` |
| `map3dParentFilled` 📝 | 関数 | 20330 | 1：`map3dDemElevFilled` |
| `map3dDemTile` 📝 | 関数 | 20343 | 1：`map3dLoadLib` |
| `map3dBaseTile` 📝 | 関数 | 20362 | 1：`map3dLoadLib` |
| `MAP3D_OV` 📝 | 定数 | 20376 | 6：`map3dOvClean`、`map3dOvCredit`、`map3dOvOpacity`、`map3dOvTile`、`map3dPaintPanel`、`map3dSyncOverlays` |
| `map3dOvClean` | 関数 | 20377 | 1：`map3dLoadPrefs` |
| `map3dOvOpacity` | 関数 | 20379 | 3：`map3dOvClean`、`map3dPaintPanel`、`toggleMap3dOv` |
| `map3dOvOn` | 関数 | 20380 | 6：`map3dOvCredit`、`map3dOvTile`、`map3dPaintPanel`、`map3dRoadsOver`、`map3dSyncOverlays`、`setMap3dOvOpacity` |
| `map3dRoadsOver` | 関数 | 20381 | 5：`map3dAddPoiIcons`、`map3dOnOsmFail`、`map3dPaintControls`、`map3dSyncOnsen`、`map3dSyncOverlays` |
| `map3dBlank` | 関数 | 20382 | 1：`map3dOvTile` |
| `map3dOvTile` 📝 | 関数 | 20383 | 1：`map3dLoadLib` |
| `map3dOvFailed` | 関数 | 20407 | 2：`map3dOnOsmFail`、`map3dOvTile` |
| `map3dRoadLayers` | 関数 | 20413 | 1：`map3dSyncOverlays` |
| `map3dSyncOverlays` 📝 | 関数 | 20418 | 2：`openMap3d`、`toggleMap3dOv` |
| `map3dRouteGeojson` 📝 | 関数 | 20453 | 1：`map3dPaintRoutes` |
| `MAP3D_ROUTE_LINES` | 定数 | 20480 | 1：`map3dPaintRoutes` |
| `map3dArrowIcon` | 関数 | 20481 | 1：`map3dPaintRoutes` |
| `map3dSyncRoutes` 📝 | 関数 | 20488 | 5：`drawGpxRoutes`、`drawRecCur`、`drawRecs`、`gpxPaintAhead`、`map3dSyncOverlays` |
| `map3dPaintRoutes` 📝 | 関数 | 20489 | 1：`map3dSyncRoutes` |
| `toggleMap3dOv` | 関数 | 20514 | 1：`map3dPaintPanel` |
| `setMap3dOvOpacity` | 関数 | 20520 | 1：`map3dPaintPanel` |
| `toggleMap3dPanel` | 関数 | 20526 | 3：`closeMap3d`、`toggleMap3dBare`、（HTML） |
| `map3dPaintPanel` 📝 | 関数 | 20532 | 2：`map3dPaintControls`、`toggleMap3dPanel` |
| `map3dOvCredit` 📝 | 関数 | 20545 | 1：`map3dPaintControls` |
| `OFM_BASE` | 定数 | 20559 | 2：`map3dOsmRead`、（トップレベル） |
| `MAP3D_OSM_CACHE_MAX` | 定数 | 20563 | 1：`map3dOsmTile` |
| `map3dOsmGet` 📝 | 関数 | 20564 | 2：`map3dOsmTile`、`panoTrails` |
| `map3dOsmRead` 📝 | 関数 | 20572 | 1：`map3dOsmGet` |
| `map3dOsmTile` 📝 | 関数 | 20585 | 1：`map3dLoadLib` |
| `MAP3D_OSM_FAIL_MS` | 定数 | 20605 | 1：`map3dOnOsmFail` |
| `map3dOsmCovers` 📝 | 関数 | 20607 | 1：`map3dOnOsmFail` |
| `map3dOnOsmFail` 📝 | 関数 | 20615 | 1：`map3dOsmTile` |
| `MAP3D_TONES` 📝 | 定数 | 20636 | 3：`map3dOsmLayers`、`map3dPoiIcon`、`map3dSyncOnsen` |
| `MAP3D_POI` 📝 | 定数 | 20637 | 3：`map3dAddPoiIcons`、`map3dOsmLayers`、`map3dPoiIcon` |
| `MAP3D_POI_SUB` | 定数 | 20647 | 1：`map3dOsmLayers` |
| `MAP3D_POI_DROP` 📝 | 定数 | 20648 | 1：`map3dOsmLayers` |
| `MAP3D_MEDICAL_WORDS` 📝 | 定数 | 20649 | 1：`map3dNotMedical` |
| `MAP3D_ICON_PATHS` 📝 | 定数 | 20652 | 1：`map3dPoiIcon` |
| `map3dPoiIcon` 📝 | 関数 | 20695 | 1：`map3dAddPoiIcons` |
| `map3dAddPoiIcons` 📝 | 関数 | 20707 | 2：`map3dSyncOverlays`、`openMap3d` |
| `MAP3D_NAME` | 定数 | 20711 | 2：`map3dLabel`、`map3dOsmLayers` |
| `map3dNotMedical` | 関数 | 20712 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `MAP3D_FADE` | 定数 | 20714 | 4：`MAP3D_HALO`、`map3dOsmLayers`、`map3dSyncOnsen`、`map3dSyncPeaks` |
| `MAP3D_HALO` | 定数 | 20715 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dLabel` | 関数 | 20716 | 2：`map3dOsmLayers`、`map3dPoiLayout` |
| `map3dPoiLayout` | 関数 | 20717 | 2：`map3dOsmLayers`、`map3dSyncOnsen` |
| `map3dOsmLayers` 📝 | 関数 | 20718 | 2：`map3dRoadLayers`、`map3dStyle` |
| `map3dSyncOnsen` 📝 | 関数 | 20767 | 2：`map3dSyncOverlays`、`openMap3d` |
| `map3dShowDemFail` | 関数 | 20780 | 1：`map3dDemTile` |
| `map3dWebGL` | 関数 | 20785 | 1：`openMap3d` |
| `MAP3D_FAR_M` | 定数 | 20791 | 1：`MAP3D_FAR_PATCH` |
| `MAP3D_FAR_PATCH` | 定数 | 20792 | 1：`map3dImport` |
| `map3dImport` | 関数 | 20796 | 1：`map3dLoadLib` |
| `map3dLoadLib` 📝 | 関数 | 20812 | 1：`openMap3d` |
| `map3dPaintControls` | 関数 | 20833 | 5：`map3dApplyBase`、`openMap3d`、`setMap3dExag`、`toggleMap3dOv`、`toggleMap3dPeaks` |
| `MAP3D_SKY` 📝 | 定数 | 20849 | 1：`map3dStyle` |
| `map3dStyle` | 関数 | 20850 | 2：`map3dApplyBase`、`openMap3d` |
| `isMap3dOpen` 📝 | 関数 | 20871 | 3：`openMap3d`、`toggleMap3dFollow`、（トップレベル） |
| `map3dFitScreen` | 関数 | 20873 | 3：`openMap3d`、`panoResume`、（トップレベル） |
| `map3dFitFoot` | 関数 | 20879 | 3：`map3dPaintControls`、`toggleMap3dBare`、（トップレベル） |
| `toggleMap3dBare` 📝 | 関数 | 20883 | 2：`closeMap3d`、（HTML） |
| `map3dDropMap` 📝 | 関数 | 20894 | 2：`closeMap3d`、`map3dPark` |
| `map3dPark` 📝 | 関数 | 20903 | 1：`panoCamToggle` |
| `openMap3d` 📝 | 関数 | 20910 | 2：`closePano`、（HTML） |
| `closeMap3d` 📝 | 関数 | 20971 | 1：（HTML） |
| `setMap3dBase` 📝 | 関数 | 20983 | 1：（HTML） |
| `map3dApplyBase` 📝 | 関数 | 20996 | 2：`map3dOnOsmFail`、`setMap3dBase` |
| `resetMap3dView` 📝 | 関数 | 21010 | 1：（HTML） |
| `MAP3D_PEAK_MIN_ZOOM` | 定数 | 21022 | 1：`map3dSyncPeaks` |
| `map3dPeakGeojson` 📝 | 関数 | 21023 | 1：`map3dSyncPeaks` |
| `map3dPeakIcon` 📝 | 関数 | 21029 | 1：`map3dSyncPeaks` |
| `map3dSyncPeaks` 📝 | 関数 | 21037 | 2：`openMap3d`、`toggleMap3dPeaks` |
| `toggleMap3dPeaks` 📝 | 関数 | 21060 | 1：（HTML） |
| `MAP3D_HOLD_MS` | 定数 | 21075 | 1：`map3dSyncCamera` |
| `MAP3D_CAM_MS` | 定数 | 21076 | 1：`map3dSyncCamera` |
| `map3dPaintFollow` 📝 | 関数 | 21077 | 6：`closeMap3d`、`map3dBackToHeading`、`map3dOnUserRotate`、`map3dPaintControls`、`map3dSetFollow`、`resetMap3dView` |
| `map3dGestureActive` 📝 | 関数 | 21087 | 1：`map3dSyncCamera` |
| `map3dOnUserMove` 📝 | 関数 | 21090 | 2：`openMap3d`、`resetMap3dView` |
| `map3dOnUserRotate` 📝 | 関数 | 21094 | 1：`openMap3d` |
| `map3dBackToHeading` 📝 | 関数 | 21104 | 1：（HTML） |
| `map3dDrawPin` 📝 | 関数 | 21110 | 3：`map3dOnTap`、`map3dSetFollow`、`openMap3d` |
| `MAP3D_TAP_PX` | 定数 | 21119 | 1：`map3dPeakAt` |
| `map3dPeakAt` 📝 | 関数 | 21120 | 1：`map3dOnTap` |
| `map3dOnTap` 📝 | 関数 | 21134 | 1：`openMap3d` |
| `map3dSetFollow` 📝 | 関数 | 21147 | 6：`map3dOnStopTracking`、`map3dOnTap`、`openMap3d`、`panoSetFollow`、`panoToggleFollow`、`toggleMap3dFollow` |
| `toggleMap3dFollow` 📝 | 関数 | 21161 | 1：（HTML） |
| `map3dDrawMe` 📝 | 関数 | 21177 | 3：`map3dOnGeo`、`map3dOnHeading`、`openMap3d` |
| `MAP3D_ME_TILT` | 定数 | 21198 | 1：`map3dTurnMe` |
| `map3dTurnMe` 📝 | 関数 | 21199 | 2：`map3dDrawMe`、`openMap3d` |
| `MAP3D_FADE_PX` | 定数 | 21209 | 1：`map3dFadeNow` |
| `map3dFade` 📝 | 関数 | 21212 | 3：`map3dDrawMe`、`map3dOnStopTracking`、`openMap3d` |
| `map3dFadeNow` 📝 | 関数 | 21216 | 1：`map3dFade` |
| `map3dSyncCamera` 📝 | 関数 | 21236 | 7：`closePano`、`map3dBackToHeading`、`map3dOnGeo`、`map3dOnHeading`、`map3dOnUserMove`、`map3dSetFollow` ほか1 |
| `map3dOnStopTracking` 📝 | 関数 | 21266 | 1：`stopTracking` |
| `map3dOnGeo` 📝 | 関数 | 21272 | 1：`onGeoUpdate` |
| `map3dOnHeading` 📝 | 関数 | 21273 | 1：`setHeading` |
| `setMap3dExag` 📝 | 関数 | 21282 | 1：（HTML） |

## 眺め（いまいる所から見える山・ADR-0025・v4.210.0）

行 21290〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `panoCore` 📝 | 関数 | 21298 | 5：`panoCompute`、`panoDrawNow`、`panoFame`、`panoOnGeo`、`panoTrails` |
| `PANO_N` | 定数 | 21468 | 1：`panoCompute` |
| `PANO_DIRS` | 定数 | 21469 | 1：`panoDrawNow` |
| `panoState` 📝 | 状態 | 21470 | 37：`closeMap3d`、`closePano`、`isPanoOpen`、`openPano`、`panoBack`、`panoCamStart` ほか31 |
| `isPanoOpen` | 関数 | 21472 | 1：`map3dSyncCamera` |
| `panoMsg` | 関数 | 21473 | 11：`openPano`、`panoCamHint`、`panoCamStart`、`panoCamToggle`、`panoCompute`、`panoEye` ほか5 |
| `panoHere` | 関数 | 21474 | 2：`panoCompute`、`panoGo` |
| `openPano` 📝 | 関数 | 21476 | 2：`panoResume`、（HTML） |
| `PANO_CAM_MARK` | 定数 | 21487 | 2：`panoCamMark`、`panoResume` |
| `panoCamMark` 📝 | 関数 | 21488 | 4：`panoCamStop`、`panoCamToggle`、`panoResume`、（トップレベル） |
| `panoResume` 📝 | 関数 | 21489 | 1：（トップレベル） |
| `closePano` 📝 | 関数 | 21500 | 2：`closeMap3d`、（HTML） |
| `panoLoadTiles` 📝 | 関数 | 21509 | 1：`panoCompute` |
| `panoCompute` 📝 | 関数 | 21525 | 5：`openPano`、`panoEye`、`panoOnGeo`、`panoRestart`、`panoToggleFollow` |
| `PANO_MIN_DEG` 📝 | 定数 | 21565 | 1：`panoFame` |
| `PANO_GROUPS` 📝 | 定数 | 21569 | 1：`panoGroups` |
| `panoGroups` 📝 | 関数 | 21570 | 1：`panoFame` |
| `panoFame` 📝 | 関数 | 21578 | 1：`panoCompute` |
| `panoRank` 📝 | 関数 | 21593 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoDraw` | 関数 | 21596 | 16：`openPano`、`panoCamOrient`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoDrawNow` ほか10 |
| `panoDrawNow` 📝 | 関数 | 21597 | 1：`panoDraw` |
| `PANO_TRAIL_FAR_M` | 定数 | 21654 | 2：`panoTrailFarKeys`、`panoTrails` |
| `PANO_TRAIL_PEAK_M` | 定数 | 21655 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_FAR_TILES` 📝 | 定数 | 21656 | 1：`panoTrailFarKeys` |
| `PANO_TRAIL_M` | 定数 | 21657 | 4：`panoDrawTrail`、`panoTrailFarKeys`、`panoTrailKeys`、`panoTrails` |
| `panoReadRoads` 📝 | 関数 | 21660 | 1：`panoTrails` |
| `panoTrailKeys` 📝 | 関数 | 21689 | 2：`panoTrailFarKeys`、`panoTrails` |
| `panoTrailFarKeys` 📝 | 関数 | 21695 | 1：`panoTrails` |
| `panoTrails` 📝 | 関数 | 21704 | 2：`panoCompute`、`panoTrailToggle` |
| `panoTrailToggle` 📝 | 関数 | 21743 | 1：（HTML） |
| `panoTrailTip` 📝 | 関数 | 21748 | 1：`panoPaint` |
| `panoDrawTrail` 📝 | 関数 | 21756 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoRidges` 📝 | 関数 | 21769 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoHidden` 📝 | 関数 | 21787 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoNames` 📝 | 関数 | 21798 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoXray` 📝 | 関数 | 21799 | 1：（HTML） |
| `panoName` | 関数 | 21800 | 3：`panoGo`、`panoLabel`、`panoPaint` |
| `panoSlot` 📝 | 関数 | 21802 | 2：`panoDrawCam`、`panoDrawNow` |
| `panoSame` | 関数 | 21806 | 1：`panoLabel` |
| `panoBadge` 📝 | 関数 | 21808 | 1：`panoLabel` |
| `panoLabel` 📝 | 関数 | 21816 | 2：`panoDrawCam`、`panoDrawNow` |
| `PANO_CAM_FOV` | 定数 | 21847 | 2：`panoCam`、`panoCamToggle` |
| `panoCam` 📝 | 状態 | 21848 | 18：`openMap3d`、`panoCamFocal`、`panoCamHint`、`panoCamOrient`、`panoCamRelease`、`panoCamStart` ほか12 |
| `panoCamPose` 📝 | 関数 | 21849 | 1：`panoCamOrient` |
| `panoWrap` | 関数 | 21854 | 4：`panoCamOrient`、`panoDrawCam`、`panoDrawNow`、（トップレベル） |
| `panoCamOrient` 📝 | 関数 | 21855 | 2：`panoCamStop`、`panoCamToggle` |
| `PANO_CAM_HINTS` | 定数 | 21872 | 1：`panoCamHint` |
| `panoCamHint` | 関数 | 21873 | 3：`panoCamOrient`、`panoCamStop`、`panoCamToggle` |
| `panoCamToggle` 📝 | 関数 | 21878 | 1：（HTML） |
| `panoCamStart` 📝 | 関数 | 21897 | 2：`panoCamToggle`、（トップレベル） |
| `panoCamRelease` | 関数 | 21911 | 3：`panoCamStart`、`panoCamStop`、（トップレベル） |
| `panoCamStop` 📝 | 関数 | 21915 | 5：`closePano`、`panoBack`、`panoCamToggle`、`panoGo`、（トップレベル） |
| `panoProject` 📝 | 関数 | 21929 | 1：`panoDrawCam` |
| `panoCamFocal` | 関数 | 21934 | 2：`panoDrawCam`、（トップレベル） |
| `panoDrawCam` 📝 | 関数 | 21938 | 1：`panoDrawNow` |
| `panoPaint` 📝 | 関数 | 21951 | 15：`openPano`、`panoCamStop`、`panoCamToggle`、`panoCompute`、`panoEye`、`panoOnHeading` ほか9 |
| `panoZoom` | 関数 | 21970 | 2：（HTML）、（トップレベル） |
| `panoEye` | 関数 | 21978 | 1：（HTML） |
| `panoTurnBack` | 関数 | 21979 | 1：（HTML） |
| `panoForget` 📝 | 関数 | 21982 | 3：`closePano`、`openPano`、`panoToggleFollow` |
| `panoTap` 📝 | 関数 | 21983 | 1：（トップレベル） |
| `panoRestart` 📝 | 関数 | 21990 | 2：`panoBack`、`panoGo` |
| `panoUndo` | 関数 | 21994 | 2：`panoBack`、`panoGo` |
| `panoSetFollow` | 関数 | 21995 | 3：`panoBack`、`panoGo`、`panoStay` |
| `panoGo` 📝 | 関数 | 21996 | 1：（HTML） |
| `panoBack` 📝 | 関数 | 22004 | 1：（HTML） |
| `panoStay` 📝 | 関数 | 22010 | 1：`panoCompute` |
| `panoToggleFollow` 📝 | 関数 | 22016 | 2：`panoCamToggle`、（HTML） |
| `panoOnGeo` 📝 | 関数 | 22034 | 1：`map3dOnGeo` |
| `panoOnHeading` 📝 | 関数 | 22040 | 1：`map3dOnHeading` |
| `panoOnStop` 📝 | 関数 | 22041 | 1：`map3dOnStopTracking` |

## 天気図（気象庁の速報天気図・予想天気図）

行 22070〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `WXMAP_LIST_URL` | 定数 | 22086 | 1：`loadWxMapList` |
| `WXMAP_PNG_BASE` | 定数 | 22087 | 1：`renderWxMap` |
| `isWxMapOpen` | 関数 | 22097 | 1：`renderWxMap` |
| `openWxMap` | 関数 | 22102 | 1：（HTML） |
| `closeWxMap` | 関数 | 22106 | 1：（HTML） |
| `setWxMapWhen` | 関数 | 22109 | 1：（HTML） |
| `setWxMapArea` | 関数 | 22115 | 1：（HTML） |
| `loadWxMapList` | 関数 | 22123 | 1：`renderWxMap` |
| `wxMapParseName` | 関数 | 22139 | 1：`wxMapPick` |
| `wxMapJst` | 関数 | 22149 | 1：`renderWxMap` |
| `wxMapPick` | 関数 | 22158 | 1：`renderWxMap` |
| `toggleWxMapZoom` | 関数 | 22173 | 2：`renderWxMap`、（HTML） |
| `renderWxMap` | 関数 | 22183 | 3：`openWxMap`、`setWxMapArea`、`setWxMapWhen` |

## AI全国概況（outlook.json を読むだけ。失敗・未生成時は非表示）

行 22212〜

| 名前 | 種類 | 行 | 参照元 |
|---|---|---|---|
| `toggleOutlook` 📝 | 関数 | 22215 | 1：（HTML） |
| `loadOutlook` 📝 | 関数 | 22218 | 1：（トップレベル） |
| `escapeHtml` 📝 | 関数 | 22239 | 25：`drawAmedas`、`drawAreas`、`drawGpxRoutes`、`drawOsmPeaks`、`drawPoi`、`layerEditRows` ほか19 |
| `BOOT_GEO_WAIT_MS` 📝 | 定数 | 22249 | 1：（トップレベル） |

