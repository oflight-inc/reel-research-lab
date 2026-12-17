# city.json 出典・ライセンス・取得記録

取得日: 2026-12-17（Asia/Tokyo）。手続き生成は一切なし。取得できなかったものは使っていない。

## 使ったデータ

### 1. 建物（形状・高さ）: 国土交通省 Project PLATEAU

- データセット: 3D都市モデル（Project PLATEAU）東京都23区、2020年度、CityGML（v2）
  - データセットページ: https://www.geospatial.jp/ckan/dataset/plateau-tokyo23ku
  - CKAN API（実取得）: https://www.geospatial.jp/ckan/api/3/action/package_show?id=plateau-tokyo23ku
  - ファイル: `13100_tokyo23-ku_2020_citygml_4_2_op.zip`
    https://assets.cms.plateau.reearth.io/assets/ec/d51c64-a47f-4a56-aa64-340d1d3c720b/13100_tokyo23-ku_2020_citygml_4_2_op.zip
  - 座標系 EPSG:6697（緯度・経度・標高）。建物は `bldg:lod0RoofEdge` の外周
    （この12メッシュでは全16,919棟が lod0RoofEdge。lod0FootPrint は無し）と
    `bldg:measuredHeight` を使用。LOD1立体・テクスチャは使っていない。
- ライセンス確認URL: https://www.mlit.go.jp/plateau/site-policy/
  （PLATEAU Site Policy「3．著作権について」。国土交通省の標準製品仕様書側の記載でも、
  政府標準利用規約（第2.0版）／CC BY 4.0／ODC BY／ODbL のいずれかを選択し、
  **商用利用も含め無償で自由に利用可**と確認。CKAN の使用許諾欄も
  「Project PLATEAUのサイトポリシーに従って、どなたでも複製・公衆送信・翻訳・変形等の
  翻案等、自由に利用できます。商用利用も可能です」）
- 義務: 出典表示と、加工した場合は加工した旨の表示。加工物を国土交通省が作成したかのように見せない。
- 注意: **2020年度整備**なので、その後の再開発（品川駅周辺の工事・新築・解体）は反映されていない。
  「現在の品川をそのまま再現」とは言わないこと。原典資料の時期の違いで現状を正確に
  反映していない場合がある、という公式の留意事項もある。

### 2. 道路・鉄道・水面・駅: OpenStreetMap

- 取得: Overpass API https://overpass-api.de/api/interpreter に1クエリ
  （初回は HTTP 502 だったため、建物をキャッシュする形に直して再実行し、同一エンドポイントで成功。
  429 は出ていない。スクリプトは 429 のとき再試行せず停止し、5xx のときだけミラーへ切り替える）。
  クエリ全文は同ディレクトリの `overpass_query.txt`。返却 2,836,438 バイト / 3,654 要素、
  OSM データ時点 `2026-12-17T14:25:01Z`。
- ライセンス確認URL: https://www.openstreetmap.org/copyright
  （Open Data Commons Open Database License = **ODbL 1.0**。商用利用可。
  「© OpenStreetMap contributors」の表示と、ODbL で提供されていることの明示が必要）
- 注意: 動画のような制作物では出典表示が中心だが、**city.json 自体（OSM由来の派生データベース）を
  公開配布する場合は ODbL の条件（同条件での提供等）が掛かる**。配布するなら要確認。

### 3. 国土地理院（確認のみ・未使用）

- https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html
  （国土地理院コンテンツ利用規約。公共データ利用規約 第1.0版、出典記載と加工の明示が必要）
- 今回は PLATEAU + OSM で足りたため、地理院タイル・基盤地図情報は**使っていない**。
  出典表示に国土地理院を入れないこと。

## 動画・説明欄に入れる出典表示文（このまま使える形）

```
建物：国土交通省 Project PLATEAU 3D都市モデル（東京都23区・2020年度）を加工して作成 https://www.mlit.go.jp/plateau/
道路・鉄道・水面・駅：© OpenStreetMap contributors https://www.openstreetmap.org/copyright
```

画面内クレジットを短くするなら「建物: 国土交通省 PLATEAU（2020年度）を加工／地図: © OpenStreetMap contributors」
とし、URL は説明欄に置く。

## PLATEAU を実際に試した結果（実測）

CKAN API で実ファイル一覧を取り、HEAD でサイズを実測した。

| 形式 | 実測サイズ |
|---|---|
| CityGML（v2） | 5,333,703,547 バイト（約5.33GB） |
| 3D Tiles / GeoJson / MVT / Shape | 4,285,192,584 バイト（約4.29GB） |
| OBJ | 2,235,238,258 バイト（約2.24GB） |

23区一括配布で、区・メッシュ単位の公式ダウンロードは無かった。認証は不要。
全体ダウンロードは避け、サーバが `Accept-Ranges: bytes` を返すことを確認したうえで、
HTTP Range で ZIP（Zip64）の中央ディレクトリ（6,896,780 バイト / 40,429 エントリ）だけを読み、
対象範囲の建物12メッシュだけを Range 取得した。圧縮合計 10,995,453 バイト、
展開後 GML は合計約186MB（メモリ内で処理し、元データとしては保持していない）。
結論: **PLATEAU は現実的で、実際に採用した**。OSM の建物へ切り替える必要はなかった。

使用メッシュ（3次メッシュ）: 53393547, 53393548, 53393549, 53393557, 53393558, 53393559,
53393567, 53393568, 53393569, 53393640, 53393650, 53393660

## 範囲と件数

- 地域: 品川駅周辺（港区・品川区）。第一候補のまま。中心 35.6285, 139.7388
- bbox: 南 35.6170 / 西 139.7245 / 北 35.6400 / 東 139.7531（約2.6km × 2.6km）
- 座標: 中心を原点とするメートル、x=東+、z=南+（北が -z）、小数1桁、等距円筒近似

| 種別 | 件数 | 座標範囲 |
|---|---|---|
| buildings | 8,802 | x -1322.1..1302.3 / z -1342.1..1330.1（重心が範囲内の棟なので縁は少しはみ出す） |
| roads | 3,159（major 464 / minor 949 / path 1,746） | bbox でクリップ |
| rails | 388 | bbox でクリップ。地下・トンネル45本は地上シーンのため除外 |
| water | 38 | bbox 矩形でクリップ。50m²未満・不閉合7件を除外 |
| stations | 8 | 品川・高輪ゲートウェイ・泉岳寺・北品川・天王洲アイル・大崎・白金台・高輪台（同名近接3件を重複として除外） |

道路の construction / proposed 等22本は除外。建物は12メッシュ内16,919棟のうち、
重心が範囲外8,072棟、4m²未満・退化45棟を除いて8,802棟。外周のみ、複数外周の棟は0件。

## 高さの内訳（正直な記録）

| hs | 件数 | 方法 |
|---|---|---|
| measured | 8,791 | PLATEAU `bldg:measuredHeight`（実測高さ） |
| levels | 0 | `storeysAboveGround × 3.2m`（該当なし） |
| estimated | 11 | 高さ欠落のため一律 6.0m（推定。実測ではない） |

高さ範囲 2.0〜167.2m、平均13.5m、100m以上58棟、50m以上162棟。

## 再取得・検証

- `../scripts/fetch_and_convert.py` — PLATEAU の Range 取得＋Overpass 1クエリ＋変換。
  `cache_buildings.json` / `cache_osm.json` があれば再利用し、`--refresh` で取り直す。
- `../scripts/verify_city.py` — city.json をパースし件数・範囲・高さ・スキーマを検証（2026-12-17 実行で OK、
  city.json 1,656,784 バイト）。
- 保持している元データは cache 2点（計約4.3MB）とクエリのみ。PLATEAU の GML 原本は保持していない。
