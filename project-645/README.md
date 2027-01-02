# 第645回　昨日まで飛べたペンギン。どこで壊れた？

コードを変えたら、どうなる？　18 / 18　Git　git bisect

９つの練習用の変更履歴から、ジャンプできなくなった最初の変更を探します。
専用のローカル履歴でgit bisectを実行。データ上のジャンプ初速の有無を試験しました。ペンギンは試験結果を図解する自作CGです。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Gitの入った環境で python 18/demo.py（専用の新規ローカルリポジトリを生成）、続けて node shoot.cjs 18 を使って実演の画面を作ります。scene18.js はこの回の映像、18/test.json は検証値です。
3. python reel.py 18 で音と字幕を合わせ、18 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第18組、声はvo.txtの第18組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
