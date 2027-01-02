# 第631回　落書きしたコースに乗ってみた

コードを変えたら、どうなる？　04 / 18　Three.js　カーブと乗車視点

紙の上で描いた曲線に起伏を付け、レールの少し先を追うカメラで走ります。
手描き風の線は用意した10点の補間です。走行はカメラの演出で、実際の乗り物の加速度計算はしていません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、three@0.187.0、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs 4 を使って実演の画面を作ります。scene4.js はこの回の映像、4/test.json は検証値です。
3. python reel.py 4 で音と字幕を合わせ、4 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第4組、声はvo.txtの第4組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
