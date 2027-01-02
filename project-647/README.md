# 第647回　紙吹雪を40倍に。描く時間も40倍？

プログラミング・制作ツールの解説　A02　PixiJS　紙吹雪の描画時間

PixiJS 8.9.2 ／ Chrome・Canvas 2D ／ 2027年1月2日実測
自作の同じ絵と移動データを使用。Canvas 2Dは読み戻し向けの設定（willReadFrequently）を有効にし、PixiJSはWebGLで描画しました。通常設定では計測途中で大きな遅延が見られたため、この条件にそろえて全件を再計測しました。左右とも900×900。各条件を予備描画後に交互に31回計測し、1画面の中央値を表示。絵の配置、描画、1画素の読み戻しまでを含みます。録画は固定30fps。100枚から4,000枚に増やすと、Canvas 2Dは1.8msから74.0ms、PixiJSは0.7msから2.0msになりました。特定の端末・処理での結果です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、pixi.js@8.9.2、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs A02 を使って実演の画面を作ります。A02/scene.js はこの回の映像、A02/test.json は検証値です。
3. python reel.py A02 で音と字幕を合わせ、A02 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA02/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
