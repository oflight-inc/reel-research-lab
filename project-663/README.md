# 第663回　100点に50点足したら、10050点？

プログラミング・制作ツールの解説　A16　TypeScript　数と文字の見分け方

TypeScript 5.9.3・Node.js 22.14.0 ／ 2027年1月2日に実行
架空の得点板を使用。文字を連結する例はJavaScriptで実行しました。TypeScriptでは数字を受け取る関数に文字列を渡し、型検査の指摘を確認。修正版では１〜３桁の半角数字だけを受け付け、変換後に加算しています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、typescript@5.9.3、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`node A16/judge.cjs`（mixed.ts の型の不一致 TS2345 を確認し、points.ts を変換。実行時の入力例10件も検査します）。続いて `node shoot.cjs A16` を使って実演の画面を作ります。A16/scene.js はこの回の映像、A16/test.json は検証値です。
3. python reel.py A16 で音と字幕を合わせ、A16 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA16/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
