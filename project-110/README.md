# 第110回　指で書くと、1mの筆が同じ字を書く

資料「15 道具の組み合わせ」92番。小さな指のはねを、長さ1メートルの大筆が5倍の大きさで写します。
木の腕が動く仕組みと墨の太さの作り方を紹介し、最後に二つの「水」を重ねます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 22.60 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.94 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 大筆と指が連動する仕組み

[四画の原画](work/stroke-check.png) は [座標と筆圧](source/water.json) から作成しました。映像の座標は右がX、上がY、長さはミリメートルです。

- [計算](source/motion.py) では支点をO、指に対応する入力点をP、筆の位置をQとしています。Oから伸びる棒ODの5分の1の位置にAを置き、向かい合う辺が平行になるようにABQDを組みます。ABの5分の1の位置がPです。このとき、OからQへのベクトルがOからPへのベクトルの5倍になります。各点の座標と筆圧は [時刻表](work/arms.csv) に記録しました。
- [Blenderデータ](work/ink.blend) の Ink シーンは1コマから始まります。木の腕と金具、床と和紙、柄と穂先を収録。筆を浮かせた状態の全長は 1000 mmです。筆を下ろすと穂先が縮みます。腕は平面上の長さを保ち、筆の上下は別に指定しました。すべての部品の干渉や強度を検証した設計図ではありません。
- [墨](source/pigment.py) は2048×2048の紙の各位置に、墨が付く時刻と濃さを記録します。[入力窓](source/hands.py) の線はP、[立体の描画](source/stage.py) に重ねた墨はQから作りました。筆の濃淡、木目、照明、入力窓、字幕は合成工程で加えています。比較場面ではにじみを除いた図を使います。
- [音の制作](source/mix.py) では筆が紙に触れる四つの時刻に低い打音を置き、太鼓、弦、笛と筆の摩擦音を合成しました。確認後に二画目の開始が見えるようカットを前に移し、筆音と風の音を抑えました。

指、木の腕、筆、墨はCGです。指の動きは別画面で示し、あらかじめ決めた四画の軌跡を使っています。実機の動作や木材のたわみは未検証です。 字形、機構のモデル、音楽と効果音はこの映像用に制作しました。台本と制作コードに生成AIを、解説にIrodori-TTSの男性声Bを使用しています。 書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 付属のデータを使うときは次の項へ。作り直す場合は python source/motion.py で軌跡を作成します。専用の Blender 5.3.1 を --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py で起動します。確認用に source/proof.py で再読込し、python source/pigment.py と python source/hands.py で墨と軌跡の照合結果を保存します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜粋](../frames/comparison/compare.png) は上段左から順に [28, 176, 211, 279, 567, 635] コマです。検査は0始まり。720コマ分の座標から拡大率と穂先の高さを確認しました。[筆記した422コマの検査](work/registration.json) では、5倍にそろえた中心線のずれは最大で 8.83e-13 mmです。これはCGの計算誤差です。
- [照合結果](alignment.json) には、本編の635コマ目の紙を真上から見た座標に戻し、朱印を除いて、墨の黒い部分と設計上の範囲が重なる割合を記録しました。両者の共通部分を和集合で割った値は 97.02% です。
- [四つの着筆音](work/strokes.wav) は22、295、414、481コマ目に置きました。復号音声と元の合図、解説8行の相互相関を前後10ミリ秒の範囲で照合。ピークのずれは最大で着筆音 0 サンプル、解説 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.376（0〜255）、音の境界の差は 1.06e-09。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
