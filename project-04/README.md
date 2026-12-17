# 第04回　墨から吹く風　書道アニメの作り方

「風」の一字を書き終えると、墨の飛沫が弧を描き、紅葉が舞います。
一画目を拡大し、筆圧による線の太さと、毛先の間に残るかすれの作り方を見ていきます。

| 収録作品 | 尺 | フレーム数 | バイト数 | LUFS | dBTP | AI音声 | 有料プロモーション |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| [本編](../video.mp4) | 12秒 | 360 | 20,112,971 | -16.0 | -3.8 | なし | なし |
| [YouTube用の解説動画](making.mp4) | 46秒 | 1380 | 34,064,848 | -15.8 | -3.7 | あり・Irodori 男性声B | なし |

いずれも縦1080×1920、30 fps、H.264、BT.709、AACステレオ48 kHz。[検査結果](verification.json)は納品MP4の全編デコード、音量測定とSHA-256。[計測値](times.json)は秒単位で、映像の生成と圧縮、音声の合成を別々に記録した。映像の時間には音声の結合を含めていない。

## 描画データと再現手順

[ink.py](source/ink.py) の strokes に、九画それぞれの開始コマ、終了コマ、通過する点を記録した。各点の x と y は左上を原点とするピクセル座標。r は筆先の半幅に対応する描画値、d は乾き具合を表す。どちらも演出用の値。中心線を補間し、幅に合わせて97本の毛筋をずらしながら描く。線の縁には紙の濃淡を使った薄いにじみを重ねた。

[scene.py](source/scene.py) が風景、朱印、鳥、墨の飛沫、紅葉、カメラを担当する。風の軌跡 gust は二画目の先端を起点とする別の曲線。飛沫は弧の接線方向に飛んでから少しずつ落ち、葉は向きと見かけの幅を変えて舞う。解説の筆圧と紙の繊維は見やすく描き直した図。文字の画数は[漢字ペディアの「風」](https://www.kanjipedia.jp/kanji/0006088400)で確認した。

source の作業用コピーを開き、次の順で実行。文字組みと朱印は Windows の Fonts 内の NotoSansJP-VF.ttf、NotoSerifJP-VF.ttf を参照。環境を変えるときは scene.py の font を調整する。

```powershell
python -m pip install -r requirements.txt
python -B -X utf8 score.py
python -B -X utf8 encode.py
python -B -X utf8 encode.py mux video
python -B -X utf8 lesson.py
python -B -X utf8 poster.py
```

output に本編と解説、字幕、カバー、比較図、音ができる。音は本編の Strings と PaperWind、解説の Irodori_B と LessonBed に分けて収録した。各組を先頭で合わせる。解説の声は最初の40秒。合算後の音には整音処理を加えた。

### ほかのソフトへ渡す場合

[筆跡データ](source/output/brush.json) の paths には九画と風の弧が順番に入っている。start と end は0始まりのコマ番号。knots が元の制御点、samples は1コマの間を13分割した補間点。立体化では x と y をカーブの座標、radius を線の半径に使える。

## 制作環境と音声

Windows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、FFmpeg 9.0.2（libx264、AAC、ebur128）、ffprobe を使用。フォントと音声モデルの本体は同梱していない。字幕は焼き込み済み。[別編集用のSRT](making.srt)を同時に表示すると二重になる。

音声は「地球一周」の解説で採用した合成話者 take89 を継続。特定人物の音声サンプルは使用していない。通常の再出力には同梱の voice/line*.wav を使用する。再収録する場合に限り、[Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を用意する。推論実装は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。

再収録時は source のひとつ上に cache/irodori を作り、配下に onnx_fp16 の text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx と tokenizer/llmjp_tok/tokenizer.json を配置。onnxruntime と tokenizers を使う。source で `python -B -X utf8 speak.py 2` を実行すると3区間目だけを再合成する。元の音声を残す場合は作業用コピーで行う。話者は take89、steps=20、weight=3.0、style=4.2。

中央の「風」は本作用に設計した筆跡です。和紙、風景、紅葉、音楽、効果音もプログラムで制作。朱印と見出しにはNoto Serif JP、字幕などにはNoto Sans JPを使用。解説音声はAratakoのIrodori-TTS-500M-v3（noguchisによるONNX版）で合成しました。
