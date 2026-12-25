# さっきの席は、どれ　制作ノート

提供資料「15 道具の組み合わせ」62番。3択の正解をBとし、先に触れたAにも手の跡が残っていたという架空の場面です。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 11.10 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 8.75 MB|あり・Irodori-TTS 男性B|なし|

公開用のメタデータは解説に合わせています。[台本](../script.md)、[カット表](shots.csv)、[読み上げ](voice.csv)、[字幕](making.srt)を収めました。

## 素材と方法

椅子も熱の跡も、このクイズのために作ったCGです。人や実際の部屋を撮影していません。色は架空の設定で、温度の実測はしていません。

- 原案の熱を写すカメラを、Blenderの[椅子と部屋](room.blend)に[座った跡](work/seat.png)と[手の跡](work/hand.png)を重ねるCGに置き換えました。実写、赤外線画像、既存の3D素材は使っていません。
- [部屋の画像](work/room.png)を基準に、[四隅の座標](work/corners.json)は縦1920、横1080の画面内の位置で記録します。Bの座面とAの背もたれの各4点から射影変換を求め、画面の位置をマスクの座標へ戻して色を決めます。手形を遅れて見せるのはクイズの演出です。色の凡例に温度の数値や単位を付けていません。
- 構成・台本と制作コードに生成AIを使いました。解説の声はIrodori-TTS 男性Bです。本編は声なし。音楽と効果音はこの作品のために合成しました。 [音の合成](source/mix.py)には短い正弦波の重なりと帯域を絞ったノイズを使いました。書体は Noto Sans JP（SIL Open Font License 1.1）。フォント、話者データ、モデルの重みは含みません。

## 再制作

納品先の外にコピーし、project を作業場所にします。Windows、Blender 5.3.1、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobeと上記の書体を使用。REEL_ROOT は制作リポジトリの絶対パス。描画・検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 同梱の画像を使う場合は room.blend を work にもコピーします。部屋から作り直すときは専用プロセスで blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/chairs.py を実行します。work にモデル、画像、四隅の情報が出ます。
2. python source/film.py all で熱の跡を計算し、連番画像と表紙を作ります。マスクの生成条件を変える場合は先に python source/stage.py maps を実行してキャッシュを更新します。
3. python source/mix.py で音を合成します。声は work/voice の8本を使います。再生成するときだけ、空の作業先にソースを置いて既定のPythonから source/voice.py を実行します。Irodoriの設定は take89、steps 20、weight 3.0、style 4.2 です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行します。容量調整はリポジトリの delivery/fit_video.py を使います。source/pack.py は検査後、納品形を output に用意します。

## 検査

- [比較画像](../frames/comparison/chairs.png)は0、120、233、333、535、641コマ目（0始まり）。[位置合わせ](registration.json)のうち B_offset は解説用にずらしたものです。四隅を変換したときの計算上の最大誤差は0.000001画素未満です。
- [完成動画での検査](alignment.json)では270コマ目の座面の赤がBだけにあること、641コマ目にはAの背にも現れたことを確認しました。この時点で、椅子の対象範囲外に検出した赤は 0 画素（画面の上から700〜1039行を検査）。手の寄りでは親指の上に並ぶ指の分かれ方を確認しました。
- 冒頭と末尾の平均絶対差は180×320で 0.211（0〜255）。[復号の検査](checks.json) と [実測](verification.json) には両動画の全フレームの時刻確認、映像・音声の仕様、容量、ハッシュを記録。[描画記録](composite.json)は最終描画のみで、試作や声の生成時間を含みません。
