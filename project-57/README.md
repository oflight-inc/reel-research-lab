# 第57回　ふたりの これから　立体切り絵篇

|ファイル|仕様|AI音声|有料プロモーション|
|---|---|---|---|
|[本編](../video.mp4)|1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 39.07 MB|なし。自作曲と効果音のみ|なし|
|[解説・YouTube用](making.mp4)|1080×1920 / 58秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 40.46 MB|あり。Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [映像・音声とハッシュの検査](verification.json)

## 素材と編集

[Blenderシーン](Vows.blend) は画像をパック済み。1コマ目から900コマ目までを30fpsで収録。Blender 5.3.1で立体形状、カメラと親子関係を設定。シーン構築スクリプトで評価した各コマの変換、面とUVをThree.jsに渡し、WebGL2で影をつけて描画した。最後にHTML Canvasで文字、雨、湯気を重ねた。Blenderの単体レンダーは [682コマ目の参考画像](source/measured/cycles.jpg) を参照。

新郎新婦は架空の人物です。第56回で制作したオリジナルの切り絵をBlenderで立体化しました。

第56回で制作した元絵を収録。紙の原画と輪郭は source/art に用意済み。作り直す場合のみ、OpenCVとNumPyのある環境で python source/slice.py を使う。

## 作業コピーで再制作

Windows 11、Python 3.13、Node.js、Chrome、FFmpeg と ffprobe、游明朝、游ゴシック、Edwardian Script ITC を使用。下記は project の作業コピーから実行する。作品ごとに空の exports 出力先を使う。Chrome の場所が異なる場合は環境変数 CHROME で指定する。

```powershell
npm install --prefix source
python -m pip install -r source/requirements.txt
blender --background --factory-startup -noaudio --python-exit-code 7 --python source/stage.py -- --proof
python source/assemble.py build exports
```

source/measured は工程別の実測値。描画時間は動画の圧縮時間を含まない。作業用の連番画像は work 以下に作る。再制作の際は端末のフォントやグラフィックス環境によって映像に違いが出る。

## 音楽と音声

第56回の自作曲と効果音を source/music.py で合成。解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
