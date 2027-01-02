# 第669回　赤い風船だけ、色を残せる？

プログラミング・制作ツールの解説　A22　DaVinci Resolve　付属のLuaで色と場所を指定

DaVinci Resolve 21.2.2 同梱の fuscript.exe ／ Lua 5.1 ／ 2027年1月2日実行
自作映像60コマの色選択と白黒化を、Resolve付属のスクリプト実行ツールで処理した図解です。カラー画面の録画ではありません。赤く見える部分を数値で選び、風船の通り道に範囲を絞ります。光や位置が変わる素材では調整が必要です。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。色処理を再現するには、Windows で python A22/balloons.py を実行してください。DaVinci Resolve 21.2.2 のインストール先を変更した場合、引数に fuscript.exe のフルパスを指定します。Python が自作の入力60コマを一時領域に描き、付属の DaVinci Resolve Script Interpreter が A22/red.lua を実行します。カラー画面やプロジェクトは開きません。マスク画像２系統と彩度を落とした画像２系統が返ります。上端から０〜269画素の領域に絞る前後で、看板を囲む x=300〜431, y=286〜379 の矩形を検査し、赤の画素数を actual.csv に記録します。判定は各チャンネルの値が０〜255のRGBです。出力画像からの検算は Python 側でも実行します。収録データのままならこの工程は省略できます。その後 node shoot.cjs A22 を使って実演の画面を作ります。A22/scene.js はこの回の映像、A22/test.json は検証値です。
3. python reel.py A22 で音と字幕を合わせ、A22 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA22/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
