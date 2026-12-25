# 第134回　本物と3Dを、1コマごと

資料「15 道具の組み合わせ」22番。しま模様のフェルト玉が、木琴の上を跳ねていきます。
12秒でぴたりと止め、隣り合う2コマを並べると、玉が入れ替わっていたことがわかります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.74 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.14 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 1枚の写真から同じ形の立体を作る

玉の写真　Danielle Keller「Felted balls.jpg」
Wikimedia Commons（Public domain (PD-self)）
https://commons.wikimedia.org/wiki/File:Felted_balls.jpg
実物を撮った写真1枚から右手前の玉を切り抜き、コマアニメにしました。3Dの縞の色にも同じ写真を使い、交互に映すときは輪郭と明るさを合わせています。木琴と背景はCGです。

[写真と出典の記録](source/photo.json) ／ [原本](work/Felted_balls.jpg) ／ [切り抜き](work/photo.png) ／ [Blenderファイル](work/felt.blend)

1. [輪郭の抽出](source/outline.py) では右手前の玉の中心を、写真の左上から右に683、下に485画素の位置に置きました。外周35点を曲線で結び、[半径の表](work/radii.npy) と [大まかな縞の色](work/dye.png) を作ります。解説冒頭は元の写真全体と選んだ位置を示しています。
2. [立体の作成](source/wool.py) は Blender 5.3.1 を使用。芯が36,480三角形、毛は27,000本。毛1本につき6点を結んだ幅のある帯で、先を細くしました。正面から縞の色を投影し、Cyclesで描画。[描画直後](work/lit.png) ／ [形と毛の座標](work/felt.npz) ／ [立体の記録](work/model.json)。立体の座標は中心が原点で、右、上、手前が各軸の正方向です。
3. [色の調整](source/balance.py) で、近くの画素を平均した色の差を補正します。[比較画像](work/comparison.png) は左から写真、明るさを合わせた立体、交互に出す立体です。最後は写真と同じ輪郭を使い、対応する画素の色差を各成分で18以内に抑えました。玉の内側の明るさの平均絶対差は、補正前 34.34、交互表示用 7.74 です（0〜255）。[記録](work/balance.json)
4. [姿勢を決める](source/motion.py) ／ [360コマの一覧](work/poses.csv)。玉の縁の1,024点から回転したときの下端を探し、鍵に着く高さを求めます。位置と回転は2コマごとに変え、その中で写真と3Dを1コマずつ出します。木琴の色、鍵の沈み、背景は [描画コード](source/toy.frag) で表現しました。台本と画面は1コマ目から、制作データは0から数えます。
5. 実物の玉を動かして撮る工程は、写真1枚から作るコマアニメに置き換えました。走行中の3D側は、Blenderから書き出した正面の絵を写真と同じ角度で回しています。種明かしと解説の網目や毛は、同じ立体から出した座標を [ModernGL](source/studio.py) で再描画しました。[画面の構成](source/film.py) ／ [木琴、風音、伴奏](source/mix.py)

構成、台本、立体や映像、音の制作コードに生成AIを使用。音楽と効果音はこの動画用に合成しました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体を除きます。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 写真、立体と調整後の素材を同梱しています。作り直す場合は python source/outline.py の後、Blender 5.3.1 に --background --factory-startup --python-exit-code 1 --python source/wool.py を渡します。続いて python source/balance.py、python source/motion.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [16, 120, 310, 419, 497, 611] コマ（0始まり）。最初の鍵、折り返し、最後の坂、停止、網目、内訳です。
- [追加検査](alignment.json) では、冒頭12秒を復号した540×960の映像で、写真と3Dの順番を全180組調べました。同じ姿勢を取る連続2枚で、玉の中央部の明暗差を元の連番と比較し、相関係数の最小値は 0.942 でした。
- 同じ姿勢の2枚で、画面平均の明るさの差は最大 0.118（0〜255）。25を超える明るさの差があった面積は最大 0.00058% でした。明るさを合わせるための制作上の目安です。
- [接触の計算結果](work/motion.json) では15鍵それぞれの最初の接触を確認。玉の縁と鍵の外接長方形を比較し、最大の食い込みは 0.0000（木琴の座標単位）でした。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音26か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.502（0〜255）、音の境界の差は 6.42e-11。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
