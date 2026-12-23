# 第56回　ふたりの これから

雨の日の傘はひとつ。朝のカップはふたつ。指輪を重ねて夫婦になり、最後に大切なゲストへお礼を伝える。写真と実名を使わない、架空の新郎新婦による招待状風の短編。

| 納品物 | 長さ | 音声 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- | --- |
| [本編](../video.mp4) | 30秒・900コマ | オリジナルのワルツ、雨音、ベルなど | なし | なし |
| [制作解説・YouTube用](making.mp4) | 58秒・1,740コマ | 日本語ナレーションと伴奏 | あり。Irodori-TTS 男性B | なし |

両動画とも縦1080×1920、30 fps、H.264、ステレオAAC 48 kHz。完成ファイルの実測値とSHA-256は [検査記録](verification.json) にまとめた。会場で上映する場合は縦長の画面を想定。横長スクリーンに合わせて上下を切ると、メッセージが読めなくなる。

## 作り方と編集箇所

- `paper.js` で紙の色、花、葉、光を描く。バラの花びらは円の周りに9枚、8枚、7枚、6枚、5枚と小さく重ねる。紙の粒子の位置を固定して、動画でざらつきがちらつくのを抑えた。
- `people.js` では二人の横顔を一度描き、普段着と婚礼衣装に共用する。目を閉じる割合、顔を寄せる距離、髪やベールの形を時間で変えている。
- `scenes.js` の `stationery` で冒頭とお礼、`together` で雨の街、`morning` で食卓、`promise` で指輪、`chapel` で式場を描画。各関数内の `label`、`script`、`words` の文字列が実際に映る文言。個別の式に合わせるときは、冒頭の「ふたりの これから」を両名の名前に、結びを二人の言葉に置き換えられる。配布フォントは含めていない。
- `film.js` で5秒ごとに場面を切り替える。`timings` は記録用の台詞一覧。改稿時は描画用の文と記録用の文を両方更新する。場面の前後0.43秒を使って金色の輪を広げるか、紙の色でいったん画面を包んでつなぐ。
- `music.py` はヘ長調、72 BPM、4分の3拍子。1拍は60÷72秒で、2小節は5秒。ピアノ風の音、弦の持続音、ベル、雨、場面転換の効果音を数式とノイズから合成。`notes.js` が解説本文、花の組み立て図、雨の比較図、拍子の表示、カバーを担当する。

## 再制作

制作時の環境はWindows、Chrome、Node.js 22、Python 3.13、FFmpegとffprobe 9。フォントは游明朝、游ゴシック、Edwardian Script ITC、Georgia。フォントやブラウザーが変わると文字の幅、描画結果、出力容量が変わることがある。

新しい作業ディレクトリへ `source` フォルダーをコピーし、その親で以下を実行する。完成済みの動画と同じ場所へ出力しない。

```powershell
npm install --prefix source
python -m pip install -r source/requirements.txt
python source/assemble.py build exports
```

ローカルのChromeをPlaywright Coreから呼び出し、HTML Canvasで描画する。実行ファイルが標準の場所にないときは、環境変数 `CHROME` で指定する。HyperFramesの時間指定に対応したHTMLで、制作時はHyperFramesのlintも実行した。作業データは `work`、動画・カバー・検査記録は `exports` に保存。`node source/shoot.cjs proof 84 221 407 564 712 850` で本編の指定コマだけを出せる。

`source/measured` には実測した個別の処理時間と、解説のキューを収録。描画の秒数にはブラウザー起動から連番保存までを含む。H.264圧縮にかかった時間は含まない。

## 素材と音声

二人の造形、メッセージ、背景、花や小物、楽曲、環境音は本作のために制作。実在の人物の写真、配布イラスト、既成曲は使用していない。

解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
