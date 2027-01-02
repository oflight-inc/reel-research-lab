# 第687回　小さな設定を拡大して矢印で示す

プログラミング・制作ツールの解説　B016　ZoomIt　自動保存のスイッチに寄る

PowerToys 公開コードの計算を図解 ／ 2027年1月3日
ZoomIt の既定キーを例に、架空の設定画面を拡大して赤い矢印を引く手順です。PowerToys の ZoomAnimation と DrawArrow の座標計算を抜き出して単体で実行しました。倍率は例として１倍から３倍を指定。キー操作は図解で、アプリの画面録画や実機の速度測定ではありません。参照 https://learn.microsoft.com/en-us/sysinternals/downloads/zoomit 及び https://github.com/microsoft/PowerToys/tree/main/src/modules/ZoomIt/ZoomIt （Microsoft、MITライセンス）

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Windows で Visual Studio 2022 の x64 Native Tools コマンドプロンプトから B016 に移動。cl /std:c++20 /utf-8 /EHsc /O2 demo.cpp を実行し、python experiment.py で倍率と矢印の頂点を検査してから１階層戻ります。Microsoft の公開コードの版と MIT ライセンスは demo.cpp の冒頭にあります。続いて node shoot.cjs B016 を使って実演の画面を作ります。B016/scene.js はこの回の映像、B016/test.json は検証値です。
3. python reel.py B016 で音と字幕を合わせ、B016 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB016/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
