# 第641回　録画したあとゲーム音だけ消せる？

コードを変えたら、どうなる？　14 / 18　OBS Studio　複数の音声トラック

実況とゲーム音の録音先を分け、どの音が残るかを聴き比べます。
OBS Studio 33.0.3のlibobsで自作音２つを別々に処理し、FFmpegで２トラックのファイルにしました。画面は模式図です。実況は「ジャンプ！ 星を取りました。」です。参考 https://obsproject.com/kb/multiple-audio-track-recording-guide

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（15秒）|実況あり|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。本編の実況と解説の声はIrodori-TTS 男性B、効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。libobs 33.0.3の64bit DLLフォルダーを環境変数 OBS_LIB に指定。WindowsのPythonで python 14/mixer.py を実行し、別々に録った２音源を作ります。入力は同梱の自作音のみです。録音用画面は開きません。続けて node shoot.cjs 14 を使って実演の画面を作ります。scene14.js はこの回の映像、14/test.json は検証値です。
3. python reel.py 14 で音と字幕を合わせ、14 の下に２本を出力します。声のWAV６つは同梱済みです。シーンの順序はbook.txtの第14組、声はvo.txtの第14組を参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
