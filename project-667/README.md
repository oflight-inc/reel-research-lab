# 第667回　１軒から、街を作るのに何行？

プログラミング・制作ツールの解説　A20　Blender Python　家を並べる６行のルール

Blender 5.3.1 ／ Python・Cycles ／ 2027年1月2日実行
６行は配置用の関数だけを数えています。家・道路の造形、照明、カメラ、検証などは別のコードです。手で１軒ずつ複製するなら、最初の１軒を除く15軒分の複製が必要です。操作時間の比較ではありません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。再描画は Blender 5.3.1 を別プロセスで起動します。PowerShell で $env:BLENDER_USER_RESOURCES=(Join-Path (Get-Location) 'temp-user') と設定し、blender -b --factory-startup --python-exit-code 1 -P A20/town.py を実行。開いている作業シーンには読み込まないでください。結果は６枚のPNGと data.json です。造形済みの家を配置する town 関数の６行を数え、Blender内の実体数と座標重複の有無、中央道路の空きを調べます。表示用にコードを一部簡略化しています。続いて node shoot.cjs A20 を使って実演の画面を作ります。A20/scene.js はこの回の映像、A20/test.json は検証値です。
3. python reel.py A20 で音と字幕を合わせ、A20 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA20/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
