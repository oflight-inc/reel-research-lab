# 第668回　色をちょんと置くだけで、どこまで塗れる？

プログラミング・制作ツールの解説　A21　Krita　自動彩色マスクの使い方

Krita 5.3.5 ／ KritaRunner・Colorize Mask ／ 2027年1月2日に実行
自作の線画に14本の色の目印を置きました。輪の上部を１か所だけ消し、同じ設定で再計算。中央から半径122画素未満の46,701画素のうち、RGBいずれかの差が16を超えたのは1,308画素（約2.8％）でした。線を消した部分は集計に含みません。変化は線や設定によって異なります。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Krita 5.3.5 と同梱の KritaRunner で着色を再計算するには、python A21/run.py "Kritaのbinフォルダーにあるkritarunner.exeの絶対パス" を実行します。Krita の起動中の絵は使いません。線画、目印、更新結果を３通りずつ保存し、compare.py で中央の円の内側を比較します。media6.png は差のある位置を示す図です。使用した機能は [Krita のマニュアル](https://docs.krita.org/en/reference_manual/tools/colorize_mask.html) と [ColorizeMask クラス](https://apidoc.krita.maou-maou.fr/kapi-class-ColorizeMask.html) を参照。収録済みの画像から始める場合は計算を省略できます。続いて node shoot.cjs A21 を使って実演の画面を作ります。A21/scene.js はこの回の映像、A21/test.json は検証値です。
3. python reel.py A21 で音と字幕を合わせ、A21 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA21/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
