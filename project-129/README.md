# 第129回　折り紙が、泳ぐ

資料「15 道具の組み合わせ」11番。赤い紙がひとりでに折れ、金魚になって泳ぎ出します。
尾びれが残した波紋を追うと、金魚はそっと手のひらへ。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.81 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 44.77 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 紙の切り方と折り方

[展開図（SVG）](work/goldfish.svg) ／ [Blenderの折り動作](work/goldfish.blend) ／ [面と時刻のデータ](work/folds.npz)

A4の展開図は原寸で、外枠が横154 mm、縦100 mmです。左から101.5 mmの位置で、上と下の辺から各39 mmの切れ目を入れ、中央の22 mmを尾びれの付け根にします。左の２つの角が奥へ折れ、次に背中とお腹、最後に右の尾びれが手前に起き上がります。今回は映像用に考えた形で、実際の紙での折りやすさや水に浮くかどうかは未検証です。

切り折り紙の形と模様は今回のために考案しました。作図はコードで、折る動きはBlenderで制作。紙と水面、手のひらはすべてCGです。実物を使った撮影はしていません。 Illustratorでの清書に相当する作業は、SVGファイルを生成するコードで行いました。

## 金魚が泳ぎ出すまで

1. [展開図とモデル](source/fish.py)。Blender 5.3.1で８面に分け、共有する辺を軸に回転。上の角を先に、少し遅れて下の角を動かしました。Blenderの1〜720フレームを、映像側で0〜719コマとして読みます。[作図寸法と折りの時刻、形の検査](work/folds.json)
2. [表と裏の模様](source/paper.frag) と [カメラ](source/studio.py)。Blenderのデータには折り動作と簡単な色分けを収録しました。模様、目、質感、画面内を泳ぐ軌道と傾きは、書き出した頂点を使いModernGLで描いています。
3. [水面](source/pool.frag) と [手のひら](source/palm.py)。尾の先の中点を記録して、その座標を中心に波紋を描きます。金魚が進んでも、輪の中心をその場に残します。開いた手に近づくにつれて振り幅を小さくしました。
4. [編集](source/film.py) と [音楽、効果音](source/mix.py)。紙のすれる音には短い雑音を重ね、しずくは音の高さを素早く変えて合成。笛と弦の旋律を添えました。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 形状と展開図は同梱しています。作り直す場合は Blender 5.3.1 に --background --factory-startup --python-exit-code 1 --python source/fish.py を指定します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [106, 223, 291, 318, 397, 590] コマ。切り込み、胴の折り、尾びれの折り、金魚の姿、泳ぐ様子、手に乗るところです。
- [追加検査](alignment.json) の goldfish に、折り目と頂点の位置から求めた寸法、終端と始点、波紋の発生点と瞳の位置を記録。全720コマで辺の長さの差は最大 5.96e-07、折り軸上の点のずれは最大 5.34e-07（１単位は50 mm）です。
- 波紋の中心を 20 か所で尾の先と照合。180×320に縮小した映像の 312 コマで、瞳の暗い部分の中心と立体上の瞳の中心を比較すると、最大のずれは 0.68 画素でした。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音27か所が最大 1 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.453（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
