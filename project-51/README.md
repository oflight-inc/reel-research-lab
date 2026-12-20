# バーコードバトラー全出場者版

[本編](../video.mp4)　｜　[解説](making.mp4)　｜　[全組コメント検索](search.html)　｜　[検査記録](verification.json)

## 見たいコンビを探す

すぐ使える公開版は https://oflight-inc.github.io/reel-research-lab/search51.html です（GitHub上のファイル表示では動作しないため、こちらを使ってください）。ローカルでは、このフォルダーの search.html をブラウザーで開き、コンビ名かエントリー番号を入力して候補を選びます。該当する名前が画面中央を通る時刻へ移動して一時停止します。段の位置は黄色い枠で表示されます。例として「#2768」を選ぶと25.97秒付近の豪快キャプテンに移動します。動画は親フォルダーの video.mp4 を読み込みます。検索ページ単体には動画が含まれません。

## 制作と申告

| 用途 | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| 本編 | 128秒、42.60 MB、3,840フレーム | なし。コードで作曲したBGMと効果音 | なし |
| 制作手順・YouTube用 | 62秒、17.31 MB、1,860フレーム | あり。Irodoriの男性声B | なし |

両方とも1080×1920、30fps、H.264、AACステレオ。番組の映像、音声、ロゴ、人物の写真・映像は使っていません。舞台と金色のマイクは第50回の自作図形を継承。応援や祝福の言葉は動画内の演出です。

ニコニコ動画のコメント文化と、令和ロマンさんの「エントリーナンバーバトラー2026 THE FINAL」に敬意を込めて制作しました。令和ロマンさんのルールと異なる部分がありましたらご了承ください。
https://www.youtube.com/watch?v=qpvKQObNY2I&t=915s

前半のデータは、M-1グランプリ公式サイトの成績をもとにした提供資料 all_entries.csv（2026年12月21日取得分）です。エントリー番号のある全11,583件を使用しました。大会発表の延べ12,663組には再エントリーが含まれます。両者は集計の単位が異なります。
https://www.m-1gp.com/schedule/
https://www.m-1gp.com/combi/
https://abc-magazine.asahi.co.jp/post-90007/
後半の得点と票数には提供された2026年の決勝記録を使っています。

CSVは同名の組も別番号として保持し、0ptの1,022件を含む11,583件をすべて使用しました。提供元の集計では欠席・抽選漏れのみの出場に0ptが付きます。動画ではCSVに行がある番号を対象とし、公式発表の延べ件数との対応や差の内訳は推計していません。入力データから使用した番号・コンビ名・ptと、その番号から生成したバーコードを収録。個人名、画像パスや原本CSVは同梱していません。決勝の点数・票数は提供記録に従っており、公式の最終成績表との全件照合はしていません。

## 再現手順

Windows、Node.js 22以降、@napi-rs/canvas 0.1.80、Python 3.12以降、NumPy、SciPy、python-barcode 0.16.1、zxing-cpp 3.2.2、FFmpeg、ffprobeを使用。フォントはメイリオ、游ゴシック、Bahnschrift、Impact、Consolas。制作側は32段の座標をフレーム単位で固定するためにNode.jsのCanvasで描き、FFmpegで動画にしました。以下はprojectをコピーした作業用フォルダーで実行します。

```powershell
python source/prepare.py
node source/stream.cjs index
Copy-Item work/appearances.json source/appearances.json
python source/search.py
python source/sound.py
python source/render.py open
python source/render.py roll
python source/render.py end
python source/render.py make
python source/render.py main
python source/render.py making
python source/render.py video-delivery
python source/render.py making-delivery
```

- prepare.py の引数に原本CSVのパスを指定すると対象列を再抽出します。引数なしの場合は収録した entries.json を使います。ファーストラウンド得点、最終決戦得票は別配列に収めています。
- 通常は11,543件。行ごとに36、38、40ピクセルのいずれかを毎フレーム移動。文字幅から隙間を決めます。中央の別枠は40件を各72フレームずつ表示します。各組の登場は全組パートで1回。冒頭例や大会結果での再登場は含めません。
- appearances.json の各行は番号、名前、pt、中央フレーム、段番号、全体が見える最初と最後のフレーム、縦位置です。フレームは0始まり、段番号0は中央枠。search.py がこの情報を検索ページに組み込みます。
- work以下に高画質版と納品版を出力します。映像は既存ファイルへの上書きを止めるので、新規フォルダーで実行してください。検査には本編と手順を元の納品構成に配置して python source/verify.py を実行します。映像は全編復号し、各組の表示時刻に文字領域を検出し、バーコード28件をZXing-C++で読み戻します。全字形のOCR検証ではありません。
- 手順編は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の[ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と合成話者take89を使用。[ライセンスと表記](source/voice/LICENSES/NOTICE)を収録。生成済みWAV10本で再制作できます。声を作り直す場合のみ、IRODORI_HOMEにonnx_fp16、tokenizer、libsを含むローカルモデルの場所を指定し、onnxruntimeとtokenizersを用意して source/voiceover.py を実行します。
