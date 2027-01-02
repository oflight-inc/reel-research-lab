# 第688回　同じ案内文を３文字で呼び出す

プログラミング・制作ツールの解説　B017　Espanso　会場案内を３文字で入力

espanso-match 単体実行 ／ 2027年1月3日
Espanso の公開コードで３文字の一致を検出し、自作の入力欄に架空の案内を展開しました。登録前と登録後で同じ入力を比較し、別の語も確認。置換処理と表示は自作です。常駐アプリの起動や実際のキーボードの監視、メール送信はしていません。設定例 https://espanso.org/docs/matches/basics/ 検出部 https://github.com/espanso/espanso/tree/dev/espanso-match

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（16秒）|なし|なし|
|project/making.mp4（40秒）|Irodori-TTS 男性B|なし|

## 制作と検証

映像は自作のCGと図解です。解説の声はIrodori-TTS 男性B、音楽・効果音は自作です。
人物の実写や外部の楽曲は使っていません。AIを構成・台本・プログラム制作補助と音声合成に使用。Irodori の利用条件は licenses/Irodori に収録。生成設定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。コード表示は説明のため抜粋・簡略化し、映像用の編集画面や図は自作しています。

1. source を作業用フォルダーに複製。Windowsで Node.js、Chrome、playwright-core、Python 3.13、NumPy、Pillow、opencv-python、FFmpegとffprobe、Noto Sans JP可変フォント・Consolas・Arial を用意します。Nodeモジュールは複製したsourceのnode_modulesに置きます。
2. source に移動。Windows、Rust 1.85.1 と Cargo を使用。source の B017 に移動して python setup.py で Espanso の指定版を GitHub から取得し、cargo build --manifest-path sandbox/Cargo.toml で検出部をビルドします。python experiment.py で同じ３文字を再生し、設定例の notice.yml と実行結果を作ってから１階層戻ります。キーボードの監視や実際の設定ファイルの変更は不要です。続いて node shoot.cjs B017 を使って実演の画面を作ります。B017/scene.js はこの回の映像、B017/test.json は検証値です。
3. python reel.py B017 で音と字幕を合わせ、B017 の下に２本を出力します。声のWAV８つは同梱済みです。シーンの順序と読み原稿はB017/plan.txtを参照。
4. verification.json に全編復号、尺、音量、ファイルのSHA-256、実演時のテスト結果を収録。代表画像の番号は0始まりのフレームです。
