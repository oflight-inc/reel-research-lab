# 第646回　光を当てて回すだけ。何行いる？

プログラミング・制作ツールの解説　A01　Three.js　WebGLとの比較

Three.js r187 ／ Chrome・WebGL 2
正投影の立方体に環境光と平行光を当てる自作例。共通の呼び出し側、ライブラリ本体、空行は数えず、シェーダーを含む２ファイルをPrettierの同じ設定で整形しました。今回はWebGL 2が86行、Three.jsが25行。書き方で行数は変わります。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、three@0.187.0、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs A01 を使って実演の画面を作ります。A01/scene.js はこの回の映像、A01/test.json は検証値です。
3. python reel.py A01 で音と字幕を合わせ、A01 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA01/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
