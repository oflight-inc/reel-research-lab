# 第44回　あと１本だけ。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 22秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 26.81 MB | あり。澪の台詞 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 77秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 38.08 MB | あり。男性声Bの解説と本編の台詞 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [解説９場面](../frames/comparison/making.jpg) ／ [仕様とSHA-256](verification.json)

## 見どころと編集のしかた

16秒で手袋が消え、澪が「今度は、私の番。」と声を掛ける。観覧車の前で澪が指を上に運ぶと、次に現れるのは、この動画自体。冒頭と末尾を続けて再生すると格闘の動きがつながる。FLiCK は架空のアプリ。画面内の数字とタップは演出で、再生中の操作には反応しない。

- [切り出し表](source/sources.json) の配列は「回番号、開始位置を秒に直す前の30 fps換算値、使用コマ数」。開始秒は２番目の値を30で割る。例として fight は第03回の7.5秒から158コマ。各素材には音声を入れていない。[素材](source/input) は30 fpsに変換済み。
- [編集表](source/cuts.json) の centers が送り動作の中心フレーム、span が所要フレーム数。中心は105、195、270、330、375、405、428、450、465、480、588。clips は動画の順番、start は画面内での再生基準、offset は素材の頭からのずらし量。別の曲に合わせるなら、まず centers を調整し、隣り合う span が重ならないかを確かめる。末尾の再帰描画と澪の動作には別途下記の調整が必要。
- [画面の合成](source/feed.cjs) の swipe は中央の942×1696 pxの枠内で２本を同時に1722 px送る。最大約1.9％行きすぎて元の位置に戻る。F548で全身の reach に切り替わる。fingertip の座標表は第43回の手の動きに合わせて設定し、指先の光をF563から描画した。澪の口の動きは元の演技を流用しており、今回の台詞に一音ずつ合わせたものではない。
- F571以降に入ってくる入れ子の画面は、１階層だけ別のキャンバスに描く。lead を第03回のF136からF224に合わせて、F659の次が同じ作品のF225になるようにした。フレームは０始まり。冒頭のテロップは再生開始後に現れる。
- [音楽と効果音](source/score.py) は120 BPM、44拍。キック、ベース、ベル、車の音、指が触れる音、画面を送る風の音、着地の低音を数式と乱数で生成。16秒からキックを抜いた。解説は [９区間の尺](source/timing.json) と [原稿](source/voice/rehearsal.json) に沿って [図とスロー再生](source/guide.cjs) を作る。音の形は説明用の模式図。実際の効果音を順に鳴らす。[ミックスと連結](source/mix.cjs) では本編の映像を再圧縮せずに追加する。

## 書き出し

Windows、Node.js 22.14.0、@napi-rs/canvas 0.1.80、Python 3.13.17、NumPy 2.5.4、FFmpeg 9.0.2。フォントは Noto Sans JP、Franklin Gothic Heavy、Arial Black。フォントと実行環境は別途用意する。source を作業用にコピーし、その中で以下を実行する。音声は同梱分を使用。work と out の同名ファイルは上書きされる。

```powershell
npm ci
New-Item -ItemType Directory -Path work,out -Force
node trim.cjs
python -B -X utf8 score.py
node --expose-gc feed.cjs
ffmpeg -v error -y -i out/video.mp4 -vf scale=540:960 -q:v 2 -start_number 0 work/f%03d.jpg
node --expose-gc guide.cjs
```

出力は out/video.mp4、out/cover.jpg、out/making.mp4。[切り出し処理](source/trim.cjs) の通常実行は同梱の input を静止画に展開する。シリーズ全体を持つ場合に限り、作業用コピーの１つ上の階層に delivery を置き、node trim.cjs --source で抜粋を作り直せる。これは input も更新する。

## 検査

- 本編660コマ、解説2310コマ。解説中のF1650以降と本編をFFmpegでそれぞれデコードし、映像全体のSHA-256が一致した。共通値は `e82ccb24debfa17518478e39bc5e67348023dc8654d8fd9711b07b88358ba85a`。音声はそれぞれAACに変換している。
- FFmpeg の ebur128 で、全体のラウドネスは両方とも −15.0 LUFS。トゥルーピークは本編 −1.3 dBTP、解説 −1.2 dBTP。
- 実測は解説音声９本の合成が125.43秒、本編の描画と出力が76.818秒、解説の初回描画と連結が46.021秒。試作や素材切り出し、風切り音の再調整と再連結、検査は計測外。

## 出典

- 画面内には第03回のオリジナル格闘、第14回のロボットドラマー、第12回の追走、第42回の浮世絵、第43回の遊園地の本編映像を使用。元の音源は使用していない。第43回の澪の設定画にはComfyUIとIllustrious-XL-v0.1、人物原画と背景にはOpenAIの画像生成を使用した。
- 葛飾北斎（春朗）「四代目岩井半四郎 かしく」[Wikimedia Commons 掲載画像](https://commons.wikimedia.org/wiki/File:Kashiku_Iwai_Hanshiro_-_Shunro_%28Hokusai%29.jpg)（Public Domain、提供元表記 Musubi.it）を第42回で加工。動画にも作者・出典を表示。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)。[音声モデルのクレジット](source/voice/LICENSES/NOTICE)。音声合成は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。録音した実在話者の声は使わず、シリーズ用に合成した澪 cast122 と解説の男性声B take89 を使用。steps 20、weight 3.0、style 4.2。
- 再合成する場合は source の親にある cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して source から `python -B -X utf8 voice/preview.py` と `python -B -X utf8 voice/mio.py` を実行する。
