# 第682回　写真100枚に連番を付ける前に完成形を見る

プログラミング・制作ツールの解説　B011　PowerRename　変更前に名前を見比べる

PowerToys・連番部分を単体実行 ／ 2027年1月2日
自作の風景画像100枚の複製を使用しました。PowerRenameの連番処理を公式ソースから切り出し、変更予定を出力。名前の変更と照合はPythonで行いました。画面は結果に基づく図解です。操作例は「ファイル名のみ」「正規表現」「項目の列挙」を有効にし、検索に ^.+$、置換に 海旅_${start=1,padding=3} を指定します。参照 https://learn.microsoft.com/ja-jp/windows/powertoys/powerrename ／ 連番処理 https://github.com/microsoft/PowerToys/tree/main/src/modules/powerrename/lib （Microsoft、MITライセンス）

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Visual Studio 2022 の x64 Native Tools コマンドプロンプトで B011 に移動し、cl /std:c++20 /utf-8 /EHsc /O2 preview.cpp でビルド。python experiment.py を実行してから source に戻ります。PowerRename の Enumerating.h と Enumerating.cpp を結合して使用し、アプリに依存するヘッダーを標準ヘッダーと数値部分用の文字変換に変更。出典とMIT許諾文は preview.cpp 冒頭にも収録。実際のアプリで試す場合は練習用の複製を選んで右クリックし、PowerRenameで開きます。続いて node shoot.cjs B011 を使って実演の画面を作ります。B011/scene.js はこの回の映像、B011/test.json は検証値です。
3. python reel.py B011 で音と字幕を合わせ、B011 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB011/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
