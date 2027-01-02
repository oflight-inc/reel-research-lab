# 第662回　10万枚の中から、金のカードを探せる？

プログラミング・制作ツールの解説　A15　SQLite　索引と検索の仕組み

SQLite 3.50.4・Python 3.13.17 ／ 2027年1月2日に実行
10万枚はメモリー上の架空のデータです。探す番号は既知で、色を確認する設定です。同じ検索を索引の作成前後に各101回繰り返し、Pythonで結果を受け取るまでの中央値を測りました。準備と索引作成は含みません。図は検索方法の模式図で、時間はこの環境での一例です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`python A15/query.py`（標準ライブラリ。最初の１回はウォームアップとして除外。乱数の種を固定して番号を並べ替え、検索結果と実行計画を照合します。計測値は環境によって変わります）。続いて `node shoot.cjs A15` を使って実演の画面を作ります。A15/scene.js はこの回の映像、A15/test.json は検証値です。
3. python reel.py A15 で音と字幕を合わせ、A15 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA15/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
