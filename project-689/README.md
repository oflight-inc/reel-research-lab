# 第689回　メモの３行、操作ごと再生

プログラミング・制作ツールの解説　B018　Power Automate　レコーダーの仕組みを再現

手順図解・Playwright で再現 ／ 2027年1月3日
Power Automate for desktop のレコーダーの流れを図解します。実演は自作の練習メモに限定し、Playwright と JavaScript でクリックと入力を記録して再生しました。３行の内容と改行を比較。Power Automate 本体の操作や性能の計測は行っていません。画面の記録項目は練習用で、実際のフローに生成されるアクションは対象や環境によって異なります。参考 https://learn.microsoft.com/ja-jp/power-automate/desktop-flows/recording-flow

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。source から node B018/record.cjs でオフラインの練習用 HTML にだけ入力し、別の空のページで操作を再生します。記録内容は data.json、各段階の画面は media0.png から media5.png です。Power Automate 自体は必要ありません。続いて node shoot.cjs B018 を使って実演の画面を作ります。B018/scene.js はこの回の映像、B018/test.json は検証値です。
3. python reel.py B018 で音と字幕を合わせ、B018 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB018/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
