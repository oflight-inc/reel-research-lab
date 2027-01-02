# 第692回　チェック５個で、ロケット発射！

プログラミング・制作ツールの解説　B021　Google Sheets　チェックの数で燃料計が伸びる

Google スプレッドシートの図解・Excel 16.0で検算 ／ 2027年1月3日
B2:B6 に標準のチェックボックスを挿入。C2 に =COUNTIF(B2:B6,TRUE) を入力します。E2:E6 は上から 5、4、3、2、1。D2 の =IF($C$2>=E2,"■","") を D6 までコピーします。Google スプレッドシートの手順を図解し、同じ式をローカルの Excel で全32通り検算しました。発射は映像の演出です。参考 https://support.google.com/docs/answer/7684717?hl=ja と https://support.google.com/docs/answer/3093480?hl=ja

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Windows のデスクトップ版 Excel と PowerShell 7 を使用。source で & ./B021/demo.ps1 を実行すると専用の新規ブックで再計算し、結果を data.json に記録してブックを閉じます。収録時の結果を使用する場合はこの手順を省けます。続いて node shoot.cjs B021 を使って実演の画面を作ります。B021/scene.js はこの回の映像、B021/test.json は検証値です。
3. python reel.py B021 で音と字幕を合わせ、B021 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB021/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
