# 第102回　等高線が、木の山になる

提供資料「15 道具の組み合わせ」42番。米国地質調査所の[標高データ](work/location.json)を使用。

[3DEP](https://www.usgs.gov/3dep-product-news) ／ [セントヘレンズ山](https://www.usgs.gov/volcanoes/mount-st.-helens) ／ [元のGeoTIFF](https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1/TIFF/current/n47w123/USGS_1_n47w123.tif)

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.41 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 43.26 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [読み上げ](voice.csv) ／ [解説字幕](making.srt)

## 地図から山へ

1. [地形の処理](source/terrain.py) は、提供資料の国土地理院の地形とQGISの工程をUSGS 3DEPとPythonで置き換えています。[切り出し](work/crop.npy) はNAD83で北が上の標高値です。西経122.183度、北緯46.199度を中心に平面近似し、東西と南北それぞれ約9kmを30m間隔で補間。0.74サンプルのガウス平滑化を行った [起伏](work/surface.npy) は301×301で、配列の最初の行が南です。画面に表示した標高の範囲はこの処理後の値です。
2. [等高線](work/layers.json) は1000〜2500mの各高さ以上をContourPyで囲んだものです。面積2500平方メートルに満たない小さな区画は省略。台座の幅を120mmにすると標高差100mに対応する厚さは約1.33mmです。起伏を見やすくするため本編の板の厚さは約2.67mmにしました。最下段は1000mを境とし、900m相当を台の上面にしています。100m刻みで表せない起伏は再現していません。
3. [Blenderのデータ](work/summit.blend) のシーン Summit in sixteen layers には、板の形、輪郭線、台、カメラとキーフレームが入っています。表示は確認用の単色です。[組み立て](source/model.py) は各部品の辺が閉じているか調べ、上面の面積と体積を記録し、輪郭線や台も含め 74,488 枚の三角形を [描画用](work/mesh.npz) に保存します。頂点のデータはXYZ、面法線XYZ、段番号、種類の順です。
4. [カメラと板](source/motion.py) は本編とBlenderで共通です。画面の段数は板の厚さが完成時の58%を超えた時に増やします。[木材](source/ply.frag) に上の段の影と断面の濃淡を加えています。[机](source/desk.frag) と [手袋](source/stage.py) は描画時に追加したCGです。レーザー加工や実写撮影は行っていません。[編集](source/film.py) で解説用に標高図、1900mの板と縮尺の比較も描画します。
5. [音](source/mix.py) は木の音と弦が板の立ち上がりと重なるようにしています。構成、台本と制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。音楽と効果音はこの作品のために合成しました。 本編に声はありません。書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。フォント本体、話者データと音声モデルは含みません。外部の音楽、画像や動画は使用していません。

## 再制作

納品先の外の新しい作業コピーで project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、Windowsの上記可変書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 地形と立体は収録済みです。再計算する場合に限り、ContourPyを使える環境で python source/terrain.py の後、別の作業コピーで Blender 5.3.1 を --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py で実行。元のGeoTIFFがなくても収録範囲から作り直せます。
2. python source/film.py all で本編、解説、表紙を描画します。python source/mix.py で音を合成。解説を再合成する場合だけ、空の作業先でリポジトリ既定のPythonから source/voice.py を実行します。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量調整には制作リポジトリの delivery/fit_video.py を使用。source/pack.py は検査後の納品形を output に作成します。

## 検査記録

- [板の形](../frames/comparison/slices.png) は左上から右へ低い順。各段の面積は [標高の処理](work/terrain.json) と [立体の検査](work/geometry.json) を参照。16段すべてで平面の面積と立体の上面を照合しました。
- [本編の抜き出し](../frames/comparison/compare.png) は左上から [0, 192, 272, 362, 439, 569] コマ目です（0始まり）。[照合記録](alignment.json) には20コマの立体の投影と復号後の木の色の領域の比較を収録。画面中央の高さ378〜1429画素を対象とし、両方が重なる面積を合わせた領域の面積で割った値は最小 0.977。段の目盛りが見える 15 コマは点灯した目盛りの数も照合しました。
- 解説8か所の採用音声と復号後の音を前後10ミリ秒の範囲で照合し、相互相関のピークのずれは最大 0 サンプル。本編の冒頭と末尾の画面の平均絶対差は180×320で 0.650（0〜255）、音の境界の差は 5.61e-08。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に試作や音声合成は含みません。
