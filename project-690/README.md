# 第690回　ファイル名をまとめて表にする

プログラミング・制作ツールの解説　B019　PowerShell　５枚の名前とサイズを一覧に

PowerShell 7.7.0 ／ 2027年1月3日実行
自作の天気アイコン５点を専用の art フォルダーに用意。Get-ChildItem で直下のファイルを読み、Name と Length を選んで Export-Csv で list.csv に保存しました。Length はファイルのバイト数です。Import-Csv で読み戻し、名前とバイト数を元ファイルと照合しました。例では出力先を素材フォルダーの外に置き、同名の表があれば上書きしない設定にしています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。PowerShell 7 で、source から & ./B019/list-tiles.ps1 を実行します。自作の SVG を生成し、添付の list.csv と照合します。新規に書き出す場合は空の作業フォルダーにこの ps1 だけをコピーして実行してください。出力は素材フォルダーの外です。続いて node shoot.cjs B019 を使って実演の画面を作ります。B019/scene.js はこの回の映像、B019/test.json は検証値です。
3. python reel.py B019 で音と字幕を合わせ、B019 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB019/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
