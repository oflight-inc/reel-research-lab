# 第685回　毎回ずれる３つの窓をぴたりと並べる

プログラミング・制作ツールの解説　B014　FancyZones　３列の区画で窓を整える

PowerToys・列の計算を単体実行 ／ 2027年1月3日
FancyZonesの列配置と区画内の判定を公式ソースから抜粋。非表示のテスト用ウィンドウ３枚をWindowsの機能で動かし、位置と幅を計測して図解にしました。Shift操作は既定設定での説明です。PowerToys本体の設定や実際の作業画面は変更していません。参照 https://learn.microsoft.com/ja-jp/windows/powertoys/fancyzones ／ https://github.com/microsoft/PowerToys/tree/main/src/modules/fancyzones/FancyZonesLib （Microsoft、MITライセンス）

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Visual Studio 2022 の x64 Native Tools コマンドプロンプトで B014 に移動。cl /std:c++20 /utf-8 /EHsc /O2 columns.cpp でビルドし、python experiment.py の実行後に source に戻ります。Microsoft PowerToys の Zone、AddZone と Columns、重なりのない区画の判定を抜粋。Rectとログ用の依存部分を作例向けに用意しました。MIT許諾文・参照元は columns.cpp 冒頭に収録。作例の親窓は非表示で、その中に生成した子窓だけを動かします。続いて node shoot.cjs B014 を使って実演の画面を作ります。B014/scene.js はこの回の映像、B014/test.json は検証値です。
3. python reel.py B014 で音と字幕を合わせ、B014 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB014/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
