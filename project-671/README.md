# 第671回　二乗の式に、なぜ「２」が入る？

プログラミング・制作ツールの解説　A24　Manim　正方形を４つに分ける

Manim Community 0.22.1 ／ Cairo・Python ／ 2027年1月2日実行
辺の２つの長さを a と b に分け、正方形と長方形の面積を足して確かめます。３と２、４と１を含む正の長さで、描画に使った４つの図形の面積と合計を照合しました。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Manim 0.22.1、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。
2. source に移動。Manim Community 0.22.1 が利用可能な Python で python A24/area.py を実行します。ManimのCairoカメラが図形を描画し、回転後の長方形の幅・高さ・中心が一致することを検査します。１辺５の正方形を２本の長さに分け、全480コマで面積の和が25になることも照合します。試し描きには python A24/area.py --preview を使って実演の画面を作ります。A24/area.py はこの回の映像、A24/test.json は検証値です。
3. python reel.py A24 で音と字幕を合わせ、A24 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA24/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
