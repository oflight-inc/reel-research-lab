# 第684回　名前を忘れたファイルを探す

プログラミング・制作ツールの解説　B013　Everything　拡張子と覚えている言葉で絞る

Everything 1.5.0.1427b x64 ／ 2027年1月3日実行
実在のファイルを使わず、６種類の名前と４種類の拡張子で空の練習用ファイルを24個作りました。Everythingのファイルリスト作成用フィルターに５つの条件を渡し、Pythonが数えた結果とも照合しています。アプリの操作画面は撮影せず、結果を図解しました。参照 https://www.voidtools.com/support/everything/command_line_options/

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Everything 1.5.0.1427b x64 のポータブル版を別途用意。python B013/experiment.py "Everything.exeの絶対パス" で練習ファイルを生成し -create-file-list-include-only-files と -create-file-list で一時フォルダー内だけを集計します。アプリの常駐・ドライブの索引は不要です。ファイルには中身がなく、サムネイルは名称から描いたイメージです。続いて node shoot.cjs B013 を使って実演の画面を作ります。B013/scene.js はこの回の映像、B013/test.json は検証値です。
3. python reel.py B013 で音と字幕を合わせ、B013 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB013/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
