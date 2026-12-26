# 第169回　休みを1さじずつ。沈んだ人が、うく

資料「15 道具の組み合わせ」77番。伸びをする。窓を開ける。小さな休みを、塩に見立てて１さじずつ。
３さじ目でも底についたままの赤い靴を、もう少しだけ見ていてください。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.13 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.38 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 小さな休みを４さじ

人形の３Ｄプリント、塩を入れる様子と水中撮影は自作のCGで表現しました。４さじで浮くのは架空の演出です。塩水は飲まないでください。音楽や泡、粒の音も作品用に合成しました。

- [人形](work/diver.blend) ／ [造形](source/diver.py)。Blender 5.3.1 で44個のメッシュを作りました。黄色い潜水服、丸い窓、赤い靴と青緑の手袋。三角面42372枚に分け、頂点と法線、色、回転軸を diver.npz に保存しました。
- [振付](source/floaters.py) ／ [座標](work/float.csv)。毎コマ靴底の高さを補正。３さじ目のあとは６秒待ちます。４さじ目のあとにかかとを上げてから、両足が先に浮くように体を傾けます。泡に包まれる間に最初の向きに戻します。
- [撮影](source/film.py) ／ [水とガラス](source/tank.frag)。塩粒は光る点で描き、水槽の後ろ、人形の表面、手前の泡で光の当たり方を分けました。水の重さを量る工程は省き、姿勢と上昇の軌道を演出で決めています。
- [音](source/mix.py)。さじの音を3.7、6.7、9.7、15.7秒に置き、４回とも違う高さに。最初の沈む４音に対して、浮くところは音を８つにして上へ進みます。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の形状を使う場合は手順２へ。作り直す場合は blender --background --factory-startup --python-exit-code 1 --python source/diver.py のあとに python source/floaters.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。生成後は専用環境で source/trim.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 62, 121, 514, 620, 688] コマ（0始まり）。着底、さじ、靴の浮き始め、姿勢、泡の位置を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。底に触れるのは437コマ。512コマ目のかかとは靴先よりモデル座標で0.203高い位置です。４回の投入時に金色の領域を確認。復号映像の620コマ目では指定範囲の赤い靴の平均位置が顔の色の平均位置より約40画素上でした。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.596（0〜255）、音の境界の差は 5.12e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
