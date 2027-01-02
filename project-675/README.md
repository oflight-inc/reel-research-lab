# 第675回　一度作った雪だるまを親子にする

プログラミング・制作ツールの解説　B004　Python Turtle　大きさを変えて同じ関数を呼ぶ

Python 3.13 ／ 2027年1月2日実行
Python標準のturtleで円や線の座標を計算し、Canvasで軌跡を描きました。１つの関数に３つの大きさを順番に渡し、輪郭も飾りも同じ比率で縮むことを確認しています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。python B004/experiment.py で標準の turtle.TNavigator を使って座標を記録します。Tk対応版のPythonが必要です。描画ウィンドウは開かず、正円に近づけるため体と頭は96辺に固定。続いて node shoot.cjs B004 を使って実演の画面を作ります。B004/scene.js はこの回の映像、B004/test.json は検証値です。
3. python reel.py B004 で音と字幕を合わせ、B004 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB004/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
