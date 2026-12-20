# 第47回　漫才「セルフレジ」

| ファイル | 実測仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 27.77秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.30 MB | あり、漫才の2役 | なし |
| [YouTube用の解説](making.mp4) | 1080×1920 / 64.97秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.46 MB | あり、男性声Bの解説と漫才 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [検証記録](verification.json)

## 作画と音

タヌキとキツネを図形と曲線で描き、声の大きさから口の開きを決めました。音声は48 kHz、映像は30 fpsなので、1コマ分は1,600サンプルです。セリフごとに実効値を求め、前後のコマでならして使います。耳や視線、手のポーズは台本に沿って変えます。本編の先頭を0と数えて327コマ目と482コマ目に両手を合わせ、打音と星の演出を重ねました。解説では8場面の後、37.20秒で本編につなぎます。

## 再現手順

Windows、Node.js 22.14.0、@napi-rs/canvas 0.1.80、Python 3.13.17、NumPy 2.5.4、FFmpeg、ffprobe、游ゴシックとメイリオを使用。環境とフォント本体は同梱していません。source を新しい作業場所にコピーし、source の中で次を実行します。生成先は source と同じ階層の work です。動画が存在する場合は新しい場所で実行してください。

~~~powershell
npm install
python -B sound.py
node --expose-gc render.cjs main
node --expose-gc render.cjs guide
node render.cjs cover
python -B finish.py
~~~

## 音声とライセンス

声は Irodori-TTS-500M-v3 の合成音声です。キツネに take404、タヌキと解説に take89（男性声B）を使用。キャラクター、台本、効果音、伴奏は本作用のオリジナルです。
[読み原稿と乱数シード](source/voice/lines.json)、音声断片、合成音声由来の話者データを収録しました。音声を再生成しなくても動画を書き出せます。再合成には [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。研究環境の cache/irodori を source の隣に配置し、source 内で python -B voice/record.py を実行します。steps 20、weight 3.0、style 4.2。モデルの重みは同梱せず、[ライセンス表記](source/voice/LICENSES/NOTICE) とライセンス文を収録しています。
