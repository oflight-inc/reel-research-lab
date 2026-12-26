# 第174回　水彩が、動き出す

資料「15 道具の組み合わせ」9番。水が一滴、尾びれに落ちます。乾いたはずの赤がにじんで、金魚が泳ぎ出しました。
睡蓮の間を一周すると、紙の白が戻ります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.82 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.27 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 一滴の水から泳ぎ出す金魚

自作の水彩風CGです。金魚と睡蓮を曲線で描き、PythonとGLSLでにじみと動きを作りました。制作には生成AIを使い、絵の描画と動きはコードで制御しました。音楽と水や風の音もこの作品のために合成しています。

- [作画](source/pigment.py) ／ [素材と照合値](work/art.json)。原案の手描きの水彩と動画生成モデルを自作のプログラムで代替。Cairoで胴、胸びれ、尾びれ、睡蓮の花と葉を描画。紙の繊維、顔料のむら、輪郭の変化には大きさの違う乱数の模様を使っています。外部の写真、動画、イラストは使っていません。
- [動き](source/swim.py) ／ [全720コマの値](work/positions.csv)。紙の左上が原点。中心は（540, 956）、横半径282、縦半径390の楕円を使います。体は頭から尾へ少しずつ遅れて曲がり、胸びれの開きも変わります。
- [画面構成](source/film.py) ／ [にじみ](source/pond.frag)。水滴が着くと、輪郭の外に赤をにじませます。尾の後ろには、２コマごとに尾の座標を結んだ線をぼかして描きます。後半は古い色を薄くし、末尾では水と揺れをなくしました。
- [音](source/mix.py)。75コマ目の着水に合わせて、音程をすばやく変えた音を鳴らします。389、430、489コマ目にも音と波紋を追加しました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱素材を使うか、python source/pigment.py を実行して描画します。作画の再実行には追加で Pycairo が必要です。python source/swim.py で軌道を確認できます。音声を再生成した場合は source/voice.py の直後に source/trim.py で余分な間を整理します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 72, 160, 302, 470, 719] コマ（0始まり）。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。金魚の軌道は計算上 1.000 周。復号した本編720コマの頭の位置を調べ、赤と緑の平均値の差は最小で 112.1 でした。64コマ目と72コマ目の水滴、最初と途中と最後の青い面積も確認しました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.228（0〜255）、音の境界の差は 1.17e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
