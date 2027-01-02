# 第659回　イカ１匹から、水族館を作れる？

プログラミング・制作ツールの解説　A12　Scratch　クローンと変数

Scratch VM 5.0.300 ／ Chrome 159 ／ 2027年1月2日に実行
１つのスプライトから３つのクローンを生成。Scratch VMで変数の読み書きと移動を実行しました。表示はイカを自作して記録値を図にしたものです。移動量の単位は１回あたりの横座標の変化です。比較はいずれも同じ位置から60回動かしています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、scratch-vm@5.0.300、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`node shoot.cjs A12`（scratch-vmの配布物にあるdist/web/scratch-vm.jsを使用。vm.jsでクローン作成、変数、横移動の各ブロックの処理を呼び、結果をscene.jsで描画。イカの形、大きさ、上下の動きは解説用に描いています） を使って実演の画面を作ります。A12/scene.js はこの回の映像、A12/test.json は検証値です。
3. python reel.py A12 で音と字幕を合わせ、A12 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA12/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
