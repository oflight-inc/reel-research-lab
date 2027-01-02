# 第664回　100枚の切符から、座席番号だけ抜ける？

プログラミング・制作ツールの解説　A17　RegExp　正規表現の使い方

JavaScript 正規表現・Chrome 159 ／ 2027年1月2日に実行
架空の切符100枚のうち、座席付き80枚、対象外20枚です。この例で有効な席は、AからFの英字１つと半角数字２つ。小文字も受け付けます。正解は位置と文字で照合し、余計に拾った件数と見逃した件数を別々に集計しました。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs A17 を使って実演の画面を作ります。A17/scene.js はこの回の映像、A17/test.json は検証値です。
3. python reel.py A17 で音と字幕を合わせ、A17 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA17/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
