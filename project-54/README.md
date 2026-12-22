# 第54回　SUNBREAK 雲断つ翼

本編は架空の峡谷を飛ぶ07番機の30秒。解説では、同じカットから手前の岩と遠景の動きの差を取り出し、追尾カメラと音の仕組みを見せる。

| ファイル | 形式 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 30 fps / 30秒 / H.264 + AAC / 42.50 MB | あり。僚機の無線4本。Irodori-TTS 男性B | なし |
| [解説・YouTube用](making.mp4) | 1080×1920 / 30 fps / 58秒 / H.264 + AAC / 34.10 MB | あり。日本語ナレーション10本。Irodori-TTS 男性B | なし |

## 画作りと音

- `actor.mjs` で機体を成形し、`city.mjs` と `stage.mjs` で海、岩、崖、雲、光を描く。機体の形状と色は[同じ4視点の比較](../frames/comparison/airframe.jpg)で確認できる。
- `move.mjs` は飛行曲線とカットごとの視点を制御する。峡谷へ向かう背面ショットでは機体より0.22秒前の傾きを47％、フレアのショットでは0.28秒前の傾きを32％カメラに反映。水面すれすれのロール中は地平線を追いすぎないようにした。
- `fx.cjs` で画面に投影した光と軌跡、計器、警告、無線字幕を合成する。計器と飛行挙動はフィクション。`guide.cjs` で視差の模式図、スロー再生、音声の通過帯域のイメージを描く。帯域の図は解説用の模式図。
- `sound.py` で144 BPMの楽曲、噴射音、風、警告音、通信ノイズなどを合成。無線の声は385〜3450 Hzを通し、短く遅らせた声を薄く重ねた。声が入るときは音楽と環境音を下げる。`voice/n00.wav` から `n09.wav` が解説、`n10.wav` から `n13.wav` が無線。音声は48 kHz。
- `measured` 内のJSONには描画、音声生成、合成の個別実測とキューを保存。再撮影分は初回の計測と分けた。初回の試行過程を含む実測値で、最終コードを新規実行する場合は修正済みの状態で全カットを描画する。

## 再制作

Windows、Radeon 780M、ChromeのWebGL 2、Node.js 22.14.0、Python 3.13.17、FFmpeg / ffprobe 9.0.2 で制作。フォントはWindowsの游ゴシック、游明朝、Bahnschrift、Consolas、Arial Black等を使用。フォントと実行環境、巨大な中間画像は同梱していない。使用環境やフォントにより再描画結果に差が出る。

`source` フォルダーを空の作業ディレクトリへコピーし、その親で以下を実行する。納品済みファイルから離れた作業先を使う。Chromeの場所を変更する場合は環境変数 `CHROME` を指定する。描画ページとモジュールはローカルで供給する。

```powershell
npm install --prefix source
python -m pip install -r source/requirements.txt
node source/shoot.cjs test
node source/shoot.cjs film
node source/shoot.cjs study
python source/sound.py
node --expose-gc source/render.cjs main
New-Item -ItemType Directory -Force -Path work/clips
ffmpeg -v error -y -i work/main-raw.mp4 -vf crop=1080:1100:0:280 -threads 4 -q:v 2 -start_number 0 work/clips/%d.jpg
node --expose-gc source/render.cjs making
node source/cover.cjs 287
python source/mux.py exports
python source/verify.py exports
Copy-Item -LiteralPath work/cover287.jpg -Destination exports/cover.jpg
```

`film` は既存の連番とメタデータが揃ったフレームをスキップする。3Dを変更した場合は新しい作業ディレクトリで実行。`study` は解説に使う機体の4視点を線画・塗装済みで各1枚描画。`mux.py` は映像を再圧縮せず音声を追加し、同名の完成動画があると終了する。

## 出典・ライセンス

機体・架空の地形・紋章・計器・題字の構成・音楽・効果音は今回のために制作。既存ゲームの映像、機体データ、効果音、楽曲、ロゴは使用していない。描画ライブラリはThree.js、@napi-rs/canvas。ブラウザー制御はPlaywright Core。依存関係は `source/package.json` と `source/requirements.txt` に記載。

両動画に使用した男性Bの話者データは、シリーズで生成した合成話者 `take89.npy`。実在人物の音声の複製は行っていない。合成済みWAVを使う場合は追加の音声モデル不要。台詞から再合成する場合のみ、[Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX変換版](https://huggingface.co/noguchis/irodori-tts-onnx) を環境変数 `IRODORI_HOME` の下に用意する。`onnx_fp16` 内の text_encoder、dacvae_decoder、dit と付随データ、`tokenizer/llmjp_tok/tokenizer.json` を利用。制作環境は onnxruntime 1.32.0、tokenizers 1.0.0。作業コピーで `python source/voiceover.py` を音の合成前に実行する。話者は take89、steps 20、weight 3.0、style 4.2。モデル重みは同梱せず、[関連する通知とライセンス](source/voice/LICENSES/NOTICE)を収録。

## 検証

[検査記録](verification.json)に納品用2本の実バイト数、SHA-256、フレーム数、時刻、音量を記録。900枚と1,740枚の全フレームを復号。音声は1秒ごとの信号レベルと全体のラウドネスを確認。本編 −14.5 LUFS、解説 −14.3 LUFS。カバーは本編の287フレーム目（0始まり）の3D背景に専用の題字とコピーを合成した。
