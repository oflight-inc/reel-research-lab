# 第03回　残り体力1からの大逆転をドット絵で作る

同じパンチを、止めずに流す場合と、人物だけを3コマ止める場合で比べます。
火花や体力ゲージ、打撃音を重ね、残り体力1からの逆転を描きます。

| 収録作品 | 尺 | フレーム数 | バイト数 | LUFS | dBTP | AI音声 | 有料プロモーション |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| [本編](../video.mp4) | 15秒 | 450 | 44,989,955 | -14.2 | -1.5 | なし | なし |
| [YouTube用の解説動画](making.mp4) | 56秒 | 1680 | 43,541,736 | -15.1 | -1.5 | あり・Irodori 男性声B | なし |

いずれも縦1080×1920、30 fps、H.264、BT.709、AACステレオ48 kHz。[検査結果](verification.json)は納品MP4の全編デコード、音量測定とSHA-256。[計測値](times.json)は秒単位で、映像の生成と圧縮、音声の合成を別々に記録した。映像の時間には音声の結合を含めていない。

## 映像と音の再現

[duel.py](source/duel.py) の events に接触する時刻、攻撃側、座標、ダメージ、種類をまとめた。left と right が姿勢と位置、cam がカメラの指定。接触後もステージと演出の時計は進め、人物の関節だけが接触した姿勢を保つ。解説は同じデータから図を描き直している。カバーは二人のポーズを組み直した専用構図。

source の作業用コピーを開き、次の順で実行。Windows の Fonts 内の NotoSansJP-VF.ttf、NotoSerifJP-VF.ttf、impact.ttf、FRAHVIT.TTF、consolab.ttf などを参照する。環境を変える場合は city.py の font で調整する。

```powershell
python -m pip install -r requirements.txt
python -B -X utf8 score.py
python -B -X utf8 encode.py
python -B -X utf8 encode.py mux video
python -B -X utf8 lesson.py
python -B -X utf8 poster.py
python -B -X utf8 exchange.py
```

output に2本のMP4、字幕、表紙、比較図、音声ができる。Music と Effects は本編の音楽と効果音、Irodori_B と LessonBed は解説の声と伴奏。声は最初の50秒まで。先頭でそろえて編集できる。完成音は合算後に整音している。本編の音楽は160 BPM、解説の前半は144 BPM。

### 別のアプリへ渡す素材

[通常](source/output/kohaku-play.png) と [3コマ停止](source/output/kohaku-hold.png) は透過PNG。5列×3行、1コマ320×224で左上から横に読み、30 fpsで本編52〜66コマを再現する。6番目を0始まりで指定すると接触する。[CSV](source/output/contacts.csv) と [JSON](source/output/contacts.json) はガードを含む全13接触。座標は1080×1920の画面左上が原点。

## 制作環境と音声

Windows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、FFmpeg 9.0.2（libx264、AAC、ebur128）、ffprobe を使用。フォントと音声モデルの本体は同梱していない。字幕は焼き込み済み。[別編集用のSRT](making.srt)を同時に表示すると二重になる。

音声は「地球一周」の解説で採用した合成話者 take89 を継続。特定人物の音声サンプルは使用していない。通常の再出力には同梱の voice/line*.wav を使用する。再収録する場合に限り、[Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を用意する。推論実装は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。

再収録時は source のひとつ上に cache/irodori を作り、配下に onnx_fp16 の text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx と tokenizer/llmjp_tok/tokenizer.json を配置。onnxruntime と tokenizers を使う。source で `python -B -X utf8 speak.py 2` を実行すると3区間目だけを再合成する。元の音声を残す場合は作業用コピーで行う。話者は take89、steps=20、weight=3.0、style=4.2。

登場人物、背景、画面表示、動き、音楽、効果音は本作のために制作。既存ゲームの映像や音源は使用していません。解説の日本語音声にはAratakoのIrodori-TTS-500M-v3（noguchisによるONNX版）を使用しました。
