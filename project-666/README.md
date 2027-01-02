# 第666回　６秒の動画、１秒おきに写真を抜くと何枚？

プログラミング・制作ツールの解説　A19　FFmpeg　決まった間隔で写真を取り出す

FFmpeg 9.0.2 ／ FFV1・30fps固定 ／ 2027年1月2日実行
自作の６秒動画を０秒から30コマごとに抽出。PNG６枚の全画素を生成時の絵と比較し、元の動画の時刻も確認しました。可変フレームレートの動画では30コマが１秒とは限りません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。python A19/sample.py で入力動画を生成し、０秒から30コマごとに取り出して元の絵と照合します。入力は固定30fpsで、PNG保存は ffmpeg -i flight.mkv -vf "select=not(mod(n\,30))" -fps_mode vfr shot%02d.png です。出力先は一時フォルダーで、照合済みの画像６枚と一覧、再生用の画像シートを A19 に保存します。続いて node shoot.cjs A19 を使って実演の画面を作ります。A19/scene.js はこの回の映像、A19/test.json は検証値です。
3. python reel.py A19 で音と字幕を合わせ、A19 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はA19/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
