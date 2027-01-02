# 第651回　同じロゴ、どうして止まり方が違う？

プログラミング・制作ツールの解説　A04　GSAP　動きの加減速

GSAP 3.13.0 ／ Chrome 159 ／ 2027年1月2日に実行
同じ飛行船を同じ区間で動かし、時間に対する位置をGSAPで算出しました。印は進行時間を８等分した位置です。本編と解説は観察のため再生速度を調整しています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、gsap@3.13.0、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。node shoot.cjs A04 を使って実演の画面を作ります。A04/scene.js はこの回の映像、A04/test.json は検証値です。
3. python reel.py A04 で音と字幕を合わせ、A04 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA04/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
