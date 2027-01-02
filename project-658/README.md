# 第658回　押す長さで、小鳥の表情が変わる？

プログラミング・制作ツールの解説　A11　Rive　３つの動きの切り替え

Rive Canvas Advanced 2.61.0・Node.js ／ 2027年1月2日に実行
小鳥と動きは自作。押した長さはコードで数え、押し始め、長押し、解除をRiveに渡しました。長押しの基準はこの例で定めた18コマです。図は実際の状態名を読み取り表示。操作を追いやすいように解説の再生速度を調整しています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、@napi-rs/canvas@1.2.1、@rive-app/canvas-advanced@2.61.0、Yu Gothic、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。`node A11/scene.js`（Node.js 22.14で実行。bird.mjs、pack.mjsからbird.rivを組み立て、Riveの状態名と全480コマを保存します） を使って実演の画面を作ります。A11/scene.js はこの回の映像、A11/test.json は検証値です。
3. python reel.py A11 で音と字幕を合わせ、A11 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA11/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
