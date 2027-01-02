# 第683回　フォルダーのどこが重い？

プログラミング・制作ツールの解説　B012　WizTree　容量マップの読み方を図解

Python・FFmpeg 実測 ／ 2027年1月2日
WizTreeで容量マップを読む練習です。WizTree本体は使用せず、Pythonで実測して面積に変換し、自作の図で解説しています。動画３本と音声５本をFFmpegで自作。ファイルサイズで比較し、空き領域は含めていません。画面のMBは100万バイト、比率は丸めています。参照 https://diskanalyzer.com/guide#cmdline

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。python B012/experiment.py で自作のMP4とWAVを生成しサイズと尺を確認します。ffmpeg と ffprobe が必要です。動画の容量はエンコーダーの版で変わることがあります。収録時と同じ数値を表示する場合は同梱の data.json を使用してください。手元のWizTreeで確認する場合は --keep を付けて一度実行し、B012/practice だけをスキャンし、空き領域を除いたファイルサイズ表示で見比べます。自作図は同じ拡張子を同じ色、面積をファイルサイズに比例させています。続いて node shoot.cjs B012 を使って実演の画面を作ります。B012/scene.js はこの回の映像、B012/test.json は検証値です。
3. python reel.py B012 で音と字幕を合わせ、B012 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB012/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
