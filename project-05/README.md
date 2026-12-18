# 第05回　墨が立ち上がる　「風」を3D書道にする

和紙に書いた「風」の九画を立体にし、漆のような光沢をつけます。
金の線が文字の上を通る瞬間にカメラを下げ、奥行きと影の動きを見せます。

| 収録作品 | 尺 | フレーム数 | バイト数 | LUFS | dBTP | AI音声 | 有料プロモーション |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| [本編](../video.mp4) | 12秒 | 360 | 11,470,519 | -15.4 | -3.7 | なし | なし |
| [YouTube用の解説動画](making.mp4) | 51秒 | 1530 | 13,734,764 | -15.6 | -3.8 | あり・Irodori 男性声B | なし |

いずれも縦1080×1920、30 fps、H.264、BT.709、AACステレオ48 kHz。[検査結果](verification.json)は納品MP4の全編デコード、音量測定とSHA-256。[計測値](times.json)は秒単位で、映像の生成と圧縮、音声の合成を別々に記録した。映像の時間には音声の結合を含めていない。

## 立体と作業データ

[完成シーン](source/Kaze.blend)はBlender 5.3.1で作成。1〜360フレームを30 fpsで再生する。公開用の音はMP4で合成した。画面と照明は試作から作り直し、EEVEEのレンダーサンプルは12。再生時は1から始めると運筆を確認できる。259で金の線に寄り、304から全体へ戻る。

- [元の筆跡](source/original/brush.json) の knots が65個の制御点、samples が1コマを13分割した座標と半幅。九画とは別に風の弧を一つ収録。
- [元の試作](source/original/kaze-relief.blend)を[加工スクリプト](source/atelier.py)で読み替えた。平面の時刻を保つにはカーブの終点のマッピングを RESOLUTION にする。距離を基準にすると可変速の筆先がカーブと離れる箇所があったため、3〜257を修正して再描画した。
- 藍色の面は粗さ0.20、コートの重み0.32。面光源は0.83×8。金色の線は高さ0.45〜1.23で上下し、床へ影を落とす。
- [Godotの図解](source/paths.gd)は点と中心線の300コマを出力する。半径、姿勢と照明を扱う部分はBlenderとPythonで制作した。

### 再現

source をコピーして開き、BlenderとGodot 4.8のコンソール版をコマンド検索パスから利用できる環境で実行する。Windows の NotoSerifJP-VF.ttf、NotoSansJP-VF.ttf を使用した。Blenderの出力先は作業用コピーの work/frames。

```powershell
python -m pip install -r requirements.txt
blender -b Kaze.blend -a
godot --headless --script ./paths.gd -- (Get-Location).Path
python -B -X utf8 score.py
python -B -X utf8 encode.py
python -B -X utf8 encode.py mux video
python -B -X utf8 lesson.py
python -B -X utf8 art.py
```

シーンそのものから組み直す場合は、Kaze.blend がまだ存在しない別の作業用コピーで `blender -b original/kaze-relief.blend --python-exit-code 1 -P atelier.py` を先に実行する。完成版に必要な調整はすべて atelier.py に入っている。original/paper.png は前回本編6.7秒の静止画。

output に本編、解説、カバー、比較図ができる。同梱の Music と Effects は本編、Irodori_B と LessonBed は解説の素材。先頭をそろえて配置する。解説の声は45秒で終了する。

## 制作環境と音声

Windows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、FFmpeg 9.0.2（libx264、AAC、ebur128）、ffprobe を使用。フォントと音声モデルの本体は同梱していない。字幕は焼き込み済み。[別編集用のSRT](making.srt)を同時に表示すると二重になる。

音声は「地球一周」の解説で採用した合成話者 take89 を継続。特定人物の音声サンプルは使用していない。通常の再出力には同梱の voice/line*.wav を使用する。再収録する場合に限り、[Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を用意する。推論実装は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。

再収録時は source のひとつ上に cache/irodori を作り、配下に onnx_fp16 の text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx と tokenizer/llmjp_tok/tokenizer.json を配置。onnxruntime と tokenizers を使う。source で `python -B -X utf8 speak.py 2` を実行すると3区間目だけを再合成する。元の音声を残す場合は作業用コピーで行う。話者は take89、steps=20、weight=3.0、style=4.2。

第04回「墨から吹く風」の自作筆跡と本編からの静止画、同回の立体化試作を使用。立体、音楽、効果音は本シリーズで制作。解説の図にはGodotを使用。AI音声はAratakoのIrodori-TTS-500M-v3（noguchisによるONNX版）です。
