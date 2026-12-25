# 第160回　歩くと、絵になる

資料「15 道具の組み合わせ」10番。白黒の石畳を踏むと、一歩ずつ港町が水彩画に変わります。
赤い傘と一緒に色を動かす仕組みと、にじみの付け方を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 40.28 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.29 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 絵の中に足を踏み入れる

人物と港町は架空のものです。撮影と手塗りはオリジナルのCGで表現しました。着色の引き継ぎと水彩の描画にはPythonとGLSLを使っています。音楽、波や足音、鳥の声は作品用に合成しました。

- [港の作画](source/port.py) ／ [背景の色見本](work/port.png)。石畳、木、波止場、帆船、パン屋、鉢植えを図形と曲線で描画。固定した乱数で樹木の葉や波のきらめきを配置しました。人物や店の撮影素材は使っていません。実写・手塗り・EbSynthでの転写は自作の背景と人物、描画プログラムで置き換えました。
- [歩行](source/walk.py) ／ [毎コマの数値](work/positions.csv)。１歩は24コマ。支持足を着けたまま、足首と腰からひざの位置を求めます。上着、傘、バッグはそれぞれに色を指定し、動きと一緒に描きます。
- [撮影と編集](source/film.py) ／ [にじみ](source/wash.frag)。背景からカメラの向いている場所の色を取り出し、人物を重ねます。白黒から色に変わる境目を着地に合わせて広げ、細かいゆらぎ、紙の粒、鮮やかなふちを加えます。背景だけを見せる解説の２工程目では人物を外します。
- [音の編集](source/mix.py)。最初の着地は３秒、その後0.8秒ごとに足音を置きました。水しぶきの音は短い音程変化を重ねて作りました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の背景を使う場合は手順２へ。描き直す場合は python source/port.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 101, 217, 294, 491, 693] コマ（0始まり）。白黒の足元、１歩目の色、傘、海、港町、波紋を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。左右８歩ずつの支持中に、足首の計算座標がずれていないことを照合。１歩目の前後で、復号した映像の足元付近のRGB最大値と最小値の差は平均 6.23 から 42.50 へ変化しました。240コマ目から 370 コマ続けて、歩く人の頭上の傘が赤いことを確認しました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.382（0〜255）、音の境界の差は 1.34e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
