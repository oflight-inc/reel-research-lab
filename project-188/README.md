# 第188回　1拍で1個、サイトが組み上がる　／　P155

| ファイル | 実測 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 1080×1920 / 16秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.38 MB | なし | なし |
| making.mp4 | 1080×1920 / 16秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 5.85 MB | あり・Irodori-TTS 男性B | なし |
| textless.mp4 | 1080×1920 / 16秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.16 MB | なし | なし |

## 画面と音

枠を先に置いて、花の絵とボタンを、音に合わせてはめ込みます。指が触れた瞬間に色を変え、花びらを順に開きます。画面の横幅を縮めてスマホの形にし、円の中から最初の枠を見せます。

題名や画面内の文字を除いた版は textless.mp4 です。文字が動きの主役になる場面では、動きの意味を残すため図形に置き換えます。解説では元の場面を拡大し、読み上げ中は効果音と伴奏を下げて拍の位置を表示します。

## 制作データと再現方法

Windows上で project/source を作業場所にします。ffmpeg と ffprobe をPATHに設定します。出力は build に作り、納品ファイルは変更しません。

1. beats.csv と score.json に拍ごとの設計、master.wav に動画用音声を収録しました。audio/materials/index.csv に音色と曲名、audio/tracks/P155 に効果音3トラックと伴奏、attacks.json に発音位置を収録しています。
2. Node.js、playwright-core、Google Chromeで `node render.cjs` を実行すると、本編・文字なし版と表紙を再生成します。scene 内にシリーズ共通の描画関数があり、対象はP155です。フォントや実行環境によって仕上がりに微差が出ます。
3. 音を作り直す場合は作業用コピーで `python audio/source/render.py 155` と `python audio/source/master.py` を順に実行します。NumPy、SciPyを使用します。AAC圧縮後にも無音が残るように、休止前は短くフェードし、復帰の頭は6ミリ秒遅らせ、次の裏拍までに元の時刻に戻しました。
4. 解説の再生成は `python make.py build/making.mp4` です。NumPy、Pillow、OpenCV、Noto Sans JPを使用します。making.json は原稿と設定、narration は3つの合成音声です。男性Bの話者は take89、20ステップ、weight 3.0、style 4.2 です。
5. verification.json は本編と解説の記録です。source/textless-verification.json は文字なし版の検査値です。check-video.json と check-clean.json に本編の同期検査を収録しました。各音の立ち上がりは音素材と配置データからの推定値です。

## 出典と利用条件

本編はCanvas 2Dのオリジナルアニメーション。効果音と伴奏「白から咲く」はプログラムで合成しました。解説はIrodori-TTSの男性声Bです。 AI（Codex）を設計、コード作成、音の設計、編集と検査に使いました。外部の写真や楽曲、実在の人物の声の複製は使っていません。書体はNoto Sans JP、Noto Serif JP、代替の游ゴシックです。フォント、音声モデルや話者データは同梱していません。各ツールの利用条件は [Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3)、[ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を参照してください。
