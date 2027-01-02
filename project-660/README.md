# 第660回　写真を撮った日ごとに仕分けられる？

プログラミング・制作ツールの解説　A13　Python　写真の日付を読み取る

Python 3.13.17・Pillow 13.0.0 ／ 2027年1月2日に実行
自作イラスト６枚を試験用の写真に見立て、架空の撮影日時を付けて実行。１枚は日時なし、別の２枚はファイル名が同じです。元ファイルを変更せず、複製先で同名になる場合だけ枝番を付けました。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`python A13/photos.py`（Pillow 13.0.0で自作テスト画像を用意し、一時フォルダーで複製前後のSHA-256を照合します。結果はdata.json）。次に `node shoot.cjs A13` を使って実演の画面を作ります。A13/scene.js はこの回の映像、A13/test.json は検証値です。
3. python reel.py A13 で音と字幕を合わせ、A13 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA13/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
