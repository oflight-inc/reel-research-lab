# 第46回　雪の音を、聴きにゆく。

| ファイル | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 20秒、21.12 MB | なし | なし |
| [解説・YouTube用](making.mp4) | 67秒、39.27 MB | Irodori-TTS 男性声B | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [検査記録](verification.json)

「澄ノ瀬（すみのせ）」は架空の温泉宿です。4場面とも生成画像をもとにした演出で、本編には「架空の宿のCM / AI生成映像」と表示します。解説には47秒から20秒の本編が入ります。

## 4枚の絵からつくる

[元画像](source/art/) はOpenAIの内蔵画像生成ツールで生成した静止画です。[プロンプト全文](source/prompts.json) は拡張子を除いたファイル名ごとに収録しました。雪の青と行灯の橙を繰り返して、露天風呂から料理、客室、宿の外観へつなぎます。

[film.cjs](source/film.cjs) では、雪を距離に応じて3層に分け、粒の大きさと速度を変えます。窓の範囲だけに雪を描くカットでは近景の層を外しました。湯気の濃さは移動するノイズから求めます。反射は高さ3ピクセルの帯に分けて、振幅や周期が異なる3種類の波でずらしました。水と湯気は2Dの演出です。

[score.py](source/score.py) は弦のような音色と残響、水滴の音を合成します。外部の楽曲や水音の録音は使っていません。[guide.cjs](source/guide.cjs) の帯と波形は動かし方を示す模式図です。音声と絵の切り替えは [mix.py](source/mix.py) で決めています。

## 再現手順

制作環境はWindows、Node.js 22.14.0、Python 3.13.17、NumPy 2.5.4、FFmpeg 9.0.2。游明朝、游ゴシック、Georgiaを使用しました。フォント本体と実行環境は同梱していません。

作業用に source フォルダをコピーし、そのフォルダで次の順に実行します。既存の収録音声で再現でき、画像や声を再生成する必要はありません。出力は source と同じ階層の work に保存されます。

~~~powershell
npm install
python -B score.py
python -B mix.py
node --expose-gc render.cjs main
node --expose-gc render.cjs guide
python -B finish.py
~~~

描画に使った @napi-rs/canvas は [package.json](source/package.json) で1.2.1を指定しています。FFmpegで縦1080×1920、30 fps、H.264、AAC 48 kHzステレオに書き出します。最後の結合では本編の映像を再圧縮せずに使います。検査時の統合ラウドネスは本編が −15.4 LUFS、解説が −14.8 LUFS でした。

## ナレーション

[読み原稿](source/voice/rehearsal.json) の9区間を [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) と [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) で合成しました。話者は合成音声に由来する take89、steps 20、weight 3.0、style 4.2 です。音声断片、合成用コード、[モデルの表記](source/voice/LICENSES/NOTICE) と同じフォルダのライセンス文を収録しました。モデルの重みは同梱していません。既存の研究環境で声を再合成する場合は、source と同じ階層に cache/irodori を配置して python -B voice/preview.py を実行します。
