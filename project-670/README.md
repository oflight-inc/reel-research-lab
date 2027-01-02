# 第670回　この「ピーッ」、音楽を残して消せる？

プログラミング・制作ツールの解説　A23　Audacity　ノッチフィルターで１つの音を狙う

Audacity 3.7.7 の libnyquist・notch.ny ／ 自作音源 48 kHz ／ 2027年1月2日実行
Audacity公式ソースからビルドした音声処理エンジンで、付属ノッチフィルターを実行した図解です。前後は共通の音量設定で比較。測定には２秒の音源全体にハン窓を掛け、1,200 Hzと440 Hzの成分を調べました。音楽にも同じ高さの音があれば一緒に弱まります。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。計測値・試聴音源は収録済みです。自分の音で試す方法と厳密な再計算の手順は A23/実験手順.txt にまとめました。データを使って再現する場合は node shoot.cjs A23 を使って実演の画面を作ります。A23/scene.js はこの回の映像、A23/test.json は検証値です。
3. python reel.py A23 で音と字幕を合わせ、A23 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA23/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
