# 第680回　暗号みたいなエラー、どこから読む？

プログラミング・制作ツールの解説　B009　Python　エラーの末尾から原因をたどる

Python 3.13 ／ 2027年1月2日実行
整数の120に、文字列の「30」を足すと起きるTypeErrorを実行して記録。表示は見やすいように抜粋・改行しています。今回は整数として読める文字だけを扱いました。自由入力を受ける場合は、変換できない値の処理も必要です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。python B009/experiment.py で修正前後のコードを実行し、失敗した種類・式・行番号と修正後の結果を記録します。単体の例も order.py と fixed.py に書き出します。続いて node shoot.cjs B009 を使って実演の画面を作ります。B009/scene.js はこの回の映像、B009/test.json は検証値です。
3. python reel.py B009 で音と字幕を合わせ、B009 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB009/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
