# 第159回　1本の毛糸が、自分で編まれる

資料「15 道具の組み合わせ」49番。毛糸が描くのは、夜空に浮かぶ金色の星。
19×19マスの図案を１本の立体の糸にして、端からほどける仕掛けを作ります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 28.38 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 14.27 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 糸と図案

星の図案はオリジナルです。実物の毛糸とコマ撮りをCGで表現しました。編み目の造形にはBlender、毛糸玉と編む動きの描画にはPythonとGLSLを使用。実際の編み方を解説する動画ではありません。音楽と効果音も作品用に合成しました。

- [方眼と糸の比較](work/chart.png) ／ [19×19マス](work/grid.csv) ／ [１本の曲線](work/path.csv)。方眼は上の段から順に記録し、編み地は左下から１段ずつ進めました。１目40区間、折り返し20区間で14801点を通ります。隣り合う段で糸が近づきすぎないよう輪の幅と奥行きを調整しました。
- [中心線を作る](source/stitches.py) ／ [形状を作る](source/spool.py) ／ [Blenderの完成形](work/Star.blend)。中心線を囲む18点を１周とし、断面の３か所に盛り上がりをつけて回転させ、１本の毛糸を造形しました。[描画用データ](work/tube.npz) はBlenderから取り出した頂点・法線・三角形と目の色番号、中心と弧長です。
- [毎コマの計算](source/film.py) ／ [動きの記録](work/positions.csv)。上記の三角形を順に描き、その時点の編み目から糸玉まで曲線を渡します。本編は２コマごと、解説は３コマごとに動かしました。[糸の光沢](source/wool.frag)、[玉、木目と影](source/table.frag) は描画時に加えます。玉の見かけの大きさ、巻き方や自由な糸のふくらみは演出です。
- [音](source/mix.py)。星に短い高音を添え、編み地が折り返す時点から小さな打音の位置を決めました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱メッシュを使う場合は手順２へ。作り直す場合は python source/stitches.py のあと、Blender 5.3.1 の専用バックグラウンドで blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/spool.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 122, 265, 476, 610, 719] コマ（0始まり）。糸玉、ひと目、折り返し、完成、ほどける途中、最後の糸玉です。
- [検査](source/validate.py) ／ [結果](alignment.json)。全361目の色番号と図案を照合。本編476コマ目に各目の位置を投影し、金色の 87 目のうち 87 目が映像で金色になり、ほかの色から金色と判定した目は 0 目でした。
- 中心線の弧長差が0.64を超える点を対象に、標本点間の最小距離は 0.267、外径は最大0.252です。全ての面の接触や糸の張力を検証する値ではありません。
- WAVと復号音声は本編10点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.579（0〜255）、音の境界の差は 9.15e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
