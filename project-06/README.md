# 第06回　一閃　百人を相手にした侍の勝利

百人に囲まれた一人の侍が、抜刀の一閃で勝負を決めます。
五つの輪に人を配置し、歩き出しと剣が弾かれる時刻をずらして、衝撃が外へ広がる様子を描きました。

| 収録作品 | 尺 | フレーム数 | バイト数 | LUFS | dBTP | AI音声 | 有料プロモーション |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| [本編](../video.mp4) | 14秒 | 420 | 30,900,147 | -14.8 | -3.4 | なし | なし |
| [YouTube用の解説動画](making.mp4) | 46秒 | 1380 | 34,249,461 | -15.7 | -3.9 | あり・Irodori 男性声B | なし |

いずれも縦1080×1920、30 fps、H.264、BT.709、AACステレオ48 kHz。[検査結果](verification.json)は納品MP4の全編デコード、音量測定とSHA-256。[計測値](times.json)は秒単位で、映像の生成と圧縮、音声の合成を別々に記録した。映像の時間には音声の結合を含めていない。

## 制作データ

[百人の配置と動き](source/output/formation.json)は一人につき一つのIDを持つ。row は中心から何番目の輪かを0〜4で示す。angle は角度、r は半径、phase と speed は歩調、strike は剣が弾かれるコマ。lean は剣が飛ぶ方向の符号。実際の当たり判定を行わずに、輪の番号と角度から反応する時刻を決めた。

[検証結果](source/output/check_cast.json)では、0始まりの226〜285コマで100本が離れ、301で周囲の全員が倒れ、315で最後の剣が着地する。侍はこの100人の外に一人。正面と俯瞰では同じIDを使い、正面では横長の隊列に並べ替えた。最後の正面では93人と手前の7人を分けて描画した。

[抜刀の編集用データ](source/output/Draw.aseprite)は本編198〜226コマから2コマおきに侍だけを取り出したもの。15枚の透過画像を[Aseprite用のLua](source/sprites.lua)で読み込み、横5列、縦3行の[連番画像](source/output/Draw.png)に出した。解説はこの連番を1枚10コマずつ見せている。[検査スクリプト](source/check_cast.py)で15枚すべての画素が元の描画と一致することも確認した。

### 再現手順

作業用に source をコピーし、そのフォルダーで実行。Windows の NotoSerifJP-VF.ttf と NotoSansJP-VF.ttf を使用。通常は同梱の連番を読み込めばよい。

```powershell
python -m pip install -r requirements.txt
python -B -X utf8 art.py
python -B -X utf8 check_cast.py
python -B -X utf8 score.py
python -B -X utf8 encode.py
python -B -X utf8 encode.py mux video
python -B -X utf8 lesson.py
```

姿勢を変更するときは、art.py の実行後、検査の前に次の手順で連番も再作成する。使用したAsepriteは公式ソース v1.3.18.7 のローカルビルド。下記はアプリが検索パスにある場合の例。実行ファイルは同梱していない。

```powershell
aseprite -b --script (Resolve-Path -LiteralPath sprites.lua).Path
aseprite -b output/Draw.aseprite --sheet-type rows --sheet-columns 5 --sheet output/Draw.png --data output/Draw.json
```

output に本編、解説、表紙、比較図を生成する。Music と Effects は本編、Irodori_B と LessonBed は解説用の音声。各組を先頭でそろえる。声の長さは40秒で、最後の6秒は本編の音を使う。

## 制作環境と音声

Windows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、FFmpeg 9.0.2（libx264、AAC、ebur128）、ffprobe を使用。フォントと音声モデルの本体は同梱していない。字幕は焼き込み済み。[別編集用のSRT](making.srt)を同時に表示すると二重になる。

音声は「地球一周」の解説で採用した合成話者 take89 を継続。特定人物の音声サンプルは使用していない。通常の再出力には同梱の voice/line*.wav を使用する。再収録する場合に限り、[Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を用意する。推論実装は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。

再収録時は source のひとつ上に cache/irodori を作り、配下に onnx_fp16 の text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx と tokenizer/llmjp_tok/tokenizer.json を配置。onnxruntime と tokenizers を使う。source で `python -B -X utf8 speak.py 2` を実行すると3区間目だけを再合成する。元の音声を残す場合は作業用コピーで行う。話者は take89、steps=20、weight=3.0、style=4.2。

登場人物、夕景、旗、武器、動き、音楽、効果音は本作用に制作したフィクションです。解説の抜刀素材はAsepriteで編集用ファイルに変換。AI音声はAratakoのIrodori-TTS-500M-v3（noguchisによるONNX版）です。
