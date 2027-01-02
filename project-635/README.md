# 第635回　この旗、１文字？　２文字？　４文字？

コードを変えたら、どうなる？　08 / 18　JavaScript　文字の区切り方

日本の旗を表す同じ絵文字を３通りに数えます。
旗は絵文字の代わりに自作の図を表示。JとPの地域指示記号を組み合わせた文字列で実測しました。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs 8 を使って実演の画面を作ります。scene8.js はこの回の映像、8/test.json は検証値です。
3. python reel.py 8 で音と字幕を合わせ、8 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第8組、声はvo.txtの第8組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
