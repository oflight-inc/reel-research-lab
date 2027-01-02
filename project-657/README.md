# 第657回　ゼリーのジャンプ、重力を半分にしたら？

プログラミング・制作ツールの解説　A10　Godot　ジャンプの仕組み

Godot 4.8 stable・GDScript ／ 2027年1月2日に実行
下向きを正とし、上向きの初速はどちらも毎秒600ピクセル。重力加速度は1200 px/s²と600 px/s²の２通りです。Godotでボタン入力を再現し、自作の式で60分の１秒ずつ計算しました。離陸と着地は同じ高さで、空気抵抗はなし。実演は観察用に時間を調整しており、表示は計算上の秒数です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Godot 4.8（実行ファイルを godot として利用）で `godot --headless --script A10/jump.gd -- A10/data.json` を行い、初速と重力から床までの位置と速度を記録します。続いて `node shoot.cjs A10` を使って実演の画面を作ります。A10/scene.js はこの回の映像、A10/test.json は検証値です。
3. python reel.py A10 で音と字幕を合わせ、A10 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA10/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
