# 第637回　ピンポン球が壁をすり抜けた

コードを変えたら、どうなる？　10 / 18　JavaScript　移動区間の衝突判定

２コマの間に通った場所を調べ、球が壁に最初に触れる位置を求めます。
横１軸の等速移動です。図中のpxは900角の計算画面上の座標。コマ間の動きを引き伸ばした模式図です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs 10 を使って実演の画面を作ります。scene10.js はこの回の映像、10/test.json は検証値です。
3. python reel.py 10 で音と字幕を合わせ、10 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第10組、声はvo.txtの第10組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
