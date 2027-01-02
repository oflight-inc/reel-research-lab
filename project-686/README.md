# 第686回　スクショの文字を打ち直さず拾う

プログラミング・制作ツールの解説　B015　Snipping Tool　日時を読み取って原本と比べる

Windows 日本語OCR ／ 2027年1月3日実行
Snipping Toolのテキストアクションを使う手順を図解しました。実演は自作HTMLのスクリーンショットをWindows標準の日本語OCRで処理。アプリ本体は操作していません。認識結果の空白を詰め、原本と照らし合わせて終了時刻の英字Ｏ２つを数字の０に訂正しました。環境で認識結果は変わります。参照 https://support.microsoft.com/ja-jp/windows/apps/use-snipping-tool-to-capture-screenshots

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Windows の日本語OCRが使える環境で node B015/screenshot.cjs を実行すると、自作の架空の案内全体と日時部分が保存されます。python B015/experiment.py から Windows PowerShell の Windows.Media.Ocr を使い、日時部分だけをローカルで認識します。結果が異なる場合は実行時の文字列と元画像を見比べてください。収録時の結果を再生するには同梱の data.json と画像をそのまま使います。続いて node shoot.cjs B015 を使って実演の画面を作ります。B015/scene.js はこの回の映像、B015/test.json は検証値です。
3. python reel.py B015 で音と字幕を合わせ、B015 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB015/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
