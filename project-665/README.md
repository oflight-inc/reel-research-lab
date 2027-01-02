# 第665回　同じアプリが、別の環境で動かない？

プログラミング・制作ツールの解説　A18　Docker　アプリと部品をひとまとめ

Docker Engine 27.5.1 ／ Alpine Linux・QEMU ／ 2027年1月2日実行
自作の計算アプリを同じLinuxで動かし、読み込む部品だけを切り替えました。続いて、動いた版を含む同じイメージからコンテナを２回起動し、実際の出力を図解。別々のパソコンで動作を保証する試験ではありません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。実測値は A18/data.json に記録済みです。計算から試す場合は A18/再現.txt に従ってから、記録済みの値で図解だけを試す場合はそのまま node shoot.cjs A18 を使って実演の画面を作ります。A18/scene.js はこの回の映像、A18/test.json は検証値です。
3. python reel.py A18 で音と字幕を合わせ、A18 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA18/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
