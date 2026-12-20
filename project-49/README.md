# 第49回　朝をフライング

[15秒の本編](../video.mp4)　[作り方と完成CM](making.mp4)　[台本](../script.md)　[検査記録](verification.json)

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 縦1080×1920、15秒、450コマ、25.04 MB | Sunoの楽曲と歌唱 | なし |
| making.mp4 | 縦1080×1920、50秒、1500コマ、43.49 MB | Irodori-TTS男性声B、後半15秒は本編と同じ歌唱 | なし |

架空の5人組の自主制作CM。2本とも30 fps、H.264、AAC、48 kHzステレオ。歌詞は[本編字幕](video.srt)、解説文は[解説字幕](making.srt)に収録しました。

## 画と音

横長の原画を画面いっぱいに拡大すると、両端の顔が隠れます。ペアの原画を上下に、センターを中央に置いて5人を紹介しました。色の帯、曲名ロゴ、紙飛行機、紙吹雪、数字は[film.cjs](source/film.cjs)で描いています。振り向きと足元は9枚ずつの原画を順に表示します。ジャンプはイラストを移動する演出です。

原画は既存企画「朝をフライング」のためにOpenAIの画像生成機能で制作したものです。[art](source/art/)に素材と生成指示を収録。rooftop.pngの指示はkey-prompt.txtです。

Sunoで生成した楽曲「朝をフライング」のA案を使用。元楽曲のWAVは単独で同梱していません。再現には同じA案の使用許諾がある48 kHz、16 bit、ステレオのWAVを用意してください。59.40秒から始め、73.795秒で次の言葉が来る前に切り、残響で結びます。解説中の音楽はPythonで合成した別の音です。

## 再現

Windows、Node.js 22.14.0、Python 3.13、NumPy、FFmpeg、ffprobeを使用。フォントは游ゴシック、Arial、Impactです。制作データの複製を作り、sourceフォルダーで実行します。出力先はsourceの隣のworkフォルダーです。

~~~powershell
npm install
python -B sound.py "A.wav"
node film.cjs movie
python -B guide.py
node lesson.cjs
python -B mix.py
~~~

本編はclip.mp4、解説はmaking.mp4。既に同名の映像があると書き出しは停止します。完成後は納品と同じフォルダー構造に2本を置き、[verify.py](source/verify.py)を実行すると、全フレームの復号、各秒の音量、解説末尾15秒の画と音、SHA-256を検査できます。比較時は映像を90×160のグレーに縮小し、フレームごとの平均絶対誤差を算出します。

## 音声

解説はIrodori-TTS-500M-v3の男性声B。人物をもとにしない合成話者take89、steps 20、weight 3.0、style 4.2を使用しました。[voice](source/voice/)の生成済み7本を使用できるため、再合成は任意です。[音声に関する表記とライセンス](source/voice/LICENSES/NOTICE)を参照してください。モデルの重みとフォント本体は同梱していません。

声を再生成する場合は[read.py](source/read.py)を使用します。環境変数IRODORI_HOMEにローカルのモデル一式を指定し、onnx_fp16、tokenizer、libsの各ディレクトリーを配置してください。onnxruntimeとtokenizersが必要です。再生成元は[ONNX変換モデル](https://huggingface.co/noguchis/irodori-tts-onnx)と[原モデル](https://huggingface.co/Aratako/Irodori-TTS-500M-v3)です。
