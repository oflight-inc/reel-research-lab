# 第661回　夜景をモノクロにする時、１点ずつ計算する？

プログラミング・制作ツールの解説　A14　NumPy　配列で画像を計算する

NumPy 2.5.4・Python 3.13.17 ／ 2027年1月2日に実行
自作の320×240画素の夜景を、赤・緑・青の単純平均でグレーにしました。入力画像は共通。出力先にはそれぞれ同じ大きさの配列を用意しました。データの読み書きや正解の照合を除き、計算部分を交互に９回ずつ測った中央値です。この環境、この実装での例です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`python A14/night.py`（NumPyとPillow。320×240画素の自作画像を使い、uint16の配列で加算の桁あふれを防ぎます。ウォームアップ後の９回の結果はdata.json。計測値は負荷や環境で変わります）。次に `node shoot.cjs A14` を使って実演の画面を作ります。A14/scene.js はこの回の映像、A14/test.json は検証値です。
3. python reel.py A14 で音と字幕を合わせ、A14 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA14/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
