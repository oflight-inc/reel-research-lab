# IMPOSSIBLE → I'M POSSIBLE ｜ ひとつの区切り・3D版　制作メモ

不可能という言葉に、隙間を入れます。小さな記号を、上から落として仕上げます。 文字の輪郭に厚みを付け、斜めに回り込む視点から光と奥行きを見せます。

| 納品物 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 12秒 | なし | なし |
| project/making.mp4 | 26秒 | Irodori-TTS 男性B | なし |

1080×1920、30 fps。音量とチェックサムは verification.json、解説の字幕は making.srt（日本語）と making.en.srt（英語）に保存しました。両言語の字幕が映像に入っています。
relief.glb は本編のフレーム 249（0始まり）の形状です。頂点色を含み、Blender などで開けます。動き、カメラ、影と背景は描画コードで再現します。

## 再出力

source を作業フォルダーにコピーし、Windowsで Python 3.13、NumPy、Pillow、opencv-python、ModernGL、glcontext、FFmpeg と OpenGL 3.3 以上の描画環境を用意します。使用フォントは Windows の NotoSansJP-VF.ttf です。

コピー内で「python rebuild.py」を実行すると work/16/1/ に本編と解説を書き出します。再実行には新しい作業コピーを使います。完成音声は手元の WAV を再利用するため、AI音声モデルの起動は不要です。

- settings.json は文字の中心と倍率、色、音声の参照先をまとめた確認用データです。
- alphabet.py で英字を作図し、shift.py と acts.py で動きを計算します。この回の章のモジュールを収録しています。動きは映像向けに調整したものです。
- canvas.py と sculpt.py は描画、movie.py は本編の符号化、edit.py は音声結合と解説の編集を担当します。
- sound.py に作曲、効果音、声と音楽の合成処理があります。book.py に原稿、language.py に英訳、voice に採用した声のテイクがあります。

## 音と権利

英字の造形、背景、効果音と曲はこの作品用に制作しました。見出しと字幕にNoto Sans JPを使用。解説の声はIrodori-TTS 男性Bです。 本編は music.wav と effects.wav の2系統、film.wav は合成後の音声です。解説は voice.wav が語り、lesson.wav が作品の音を含むミックスです。voice に採用テイクと合成話者データを収録しました。

作画コードと原稿の作成・検証にCodexを利用。個人の実声を複製していません。日本語音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）で、地球一周の take89 を使用。steps 20、weight 3.0、style 4.2。合成に使用したモデルの通知は licenses/Irodori を参照してください。文字と音楽は外部作品からの引用を含みません。再出力では同梱のWAVを利用します。フォントと音声モデルの本体は同梱していません。
