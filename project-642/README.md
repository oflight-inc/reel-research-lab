# 第642回　太鼓が動画を編集する

コードを変えたら、どうなる？　15 / 18　librosa　打音とカットの同期

太鼓の音を解析し、打った瞬間にイラストが変わる映像を作ります。
自作の打音28個を使用。音の末尾を拾った候補は振幅で除外しました。解説は打音の間隔を２倍にした別音源でも検出しています。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。librosa 0.11とNumPyの入った環境で python 15/onsets.py を実行してから node shoot.cjs 15 を使って実演の画面を作ります。scene15.js はこの回の映像、15/test.json は検証値です。
3. python reel.py 15 で音と字幕を合わせ、15 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第15組、声はvo.txtの第15組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
