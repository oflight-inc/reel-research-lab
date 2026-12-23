# 第58回　ふたりの これから　実写篇

|ファイル|仕様|AI音声|有料プロモーション|
|---|---|---|---|
|[本編](../video.mp4)|1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.26 MB|なし。自作曲と効果音のみ|なし|
|[解説・YouTube用](making.mp4)|1080×1920 / 58秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 40.33 MB|あり。Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [映像・音声とハッシュの検査](verification.json)

## 素材と編集

FFmpegでカットを選んで無音の連番に変換。HTML Canvasで構図、分割、文字と紙飾りを合成。終幕は元の映像の8.45秒から4秒分を5秒に伸ばし、二人が枠の中に収まる部分を使った。

映像素材はMixkitのStock Video Free License対象10本。複数の撮影素材を編集したイメージ映像です。原素材の音声は使用していません。

[Mixkit 利用条件](https://mixkit.co/license/)

- [Bridal bouquet of white flowers in a close up shot](https://mixkit.co/free-stock-video/bridal-bouquet-of-white-flowers-in-a-close-up-shot-18204/)　18204.mp4
- [Hands of a bride with the ring and her bouquet](https://mixkit.co/free-stock-video/hands-of-a-bride-with-the-ring-and-her-bouquet-5223/)　5223.mp4
- [Traffic on a rainy night](https://mixkit.co/free-stock-video/traffic-on-a-rainy-night-4331/)　4331.mp4
- [Couple walking in the street using an umbrella](https://mixkit.co/free-stock-video/couple-walking-in-the-street-using-an-umbrella-1322/)　1322.mp4
- [Serving a sparkling cappuccino in a cup](https://mixkit.co/free-stock-video/serving-a-sparkling-cappuccino-in-a-cup-41859/)　41859.mp4
- [Demonstration video of a steaming cup of coffee](https://mixkit.co/free-stock-video/demonstration-video-of-a-steaming-cup-of-coffee-43935/)　43935.mp4
- [Engagement jewelry](https://mixkit.co/free-stock-video/engagement-jewelry-5218/)　5218.mp4
- [Lovely spouses in their wedding garden](https://mixkit.co/free-stock-video/lovely-spouses-in-their-wedding-garden-40590/)　40590.mp4
- [Just married couple](https://mixkit.co/free-stock-video/just-married-couple-40599/)　40599.mp4
- [Happy newlywed couple walk hand in hand](https://mixkit.co/free-stock-video/happy-newlywed-couple-walk-hand-in-hand-40596/)　40596.mp4

素材ページ、保存名、取得時のSHA-256は [sources.json](source/sources.json) に記録。元のファイルは再配布しない。再編集には各ページで利用条件を確認のうえ、対象の動画を上記のファイル名で作業コピーの footage フォルダーに置く。元データと異なる場合は長さと画角を確認する。カットの開始位置と速度は source/edit.py にある。

## 作業コピーで再制作

Windows 11、Python 3.13、Node.js、Chrome、FFmpeg と ffprobe、游明朝、游ゴシック、Edwardian Script ITC を使用。下記は project の作業コピーから実行する。作品ごとに空の exports 出力先を使う。Chrome の場所が異なる場合は環境変数 CHROME で指定する。

```powershell
npm install --prefix source
python -m pip install -r source/requirements.txt
python source/assemble.py build exports
```

source/measured は工程別の実測値。描画時間は動画の圧縮時間を含まない。作業用の連番画像は work 以下に作る。再制作の際は端末のフォントやグラフィックス環境によって映像に違いが出る。

## 音楽と音声

第56回の自作曲と効果音を source/music.py で合成。解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
