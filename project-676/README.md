# 第676回　くじ引きで同じ当番を２回引かない方法

プログラミング・制作ツールの解説　B005　Python　リストから１枚ずつ取り出す

Python 3.13 ／ 2027年1月2日実行
係の名前が異なる６枚を用意。乱数の初期値を22でそろえ、候補を残す場合と、選んだ札を取り出す場合を比べました。３枚の取り出し方は順序を含め全120通り。元のリストに同じ名前が複数ある場合は、別の札として扱います。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。python B005/experiment.py で６つの係から３つ引きます。Random(22) で比較し、５枚、４枚、３枚と減っていく候補の一覧を data.json に出力します。続いて node shoot.cjs B005 を使って実演の画面を作ります。B005/scene.js はこの回の映像、B005/test.json は検証値です。
3. python reel.py B005 で音と字幕を合わせ、B005 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB005/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
