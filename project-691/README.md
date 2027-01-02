# 第691回　圏外でも、次の電車は何時？

プログラミング・制作ツールの解説　B020　Obsidian　旅のメモ２枚をつなぐ

ローカル実験・自作ビューア ／ 2027年1月3日
Obsidian の内部リンクの書き方に沿い、架空の「旅の予定」と「帰りの電車」を Markdown で同じフォルダーに保存しました。２枚を埋め込んだ自作の閲覧ページを通信オフのテスト用ブラウザーで開き、リンクの往復と表示内容を検証。Obsidian 本体の実機テストではありません。時刻は架空です。参照 https://help.obsidian.md/links

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。source の B020 内の２つの md は、同じフォルダーの中で相互リンクします。trip.html をローカルで開くと２枚の行き来を体験できます。source で node B020/local.cjs を実行するとテスト用ブラウザーだけをオフラインにしてリンクの往復を再検査します。OS のネットワーク設定や既存のノートには触れません。続いて node shoot.cjs B020 を使って実演の画面を作ります。B020/scene.js はこの回の映像、B020/test.json は検証値です。
3. python reel.py B020 で音と字幕を合わせ、B020 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB020/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
