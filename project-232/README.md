# 海 ｜ 波の裏側・墨絵編　制作メモ

さんずいのそばで青い線が重なり、大きな波が白い泡を巻き込みます。 筆の通り道と太さを決め、和紙の上にかすれた線を描きます。

| 納品物 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 12秒 | なし | なし |
| project/making.mp4 | 26秒 | Irodori-TTS 男性B | なし |

動画は1080×1920、30 fps。音量とチェックサムは verification.json に収録しました。making.srt は別編集用です。解説映像には同じ字幕を焼き込んであります。
平面版は正面から描き、紙の上にかすれた筆の形を重ねています。

## 動かし方

source を作業用フォルダーへ複製し、Windowsで Python 3.13、NumPy、Pillow、ModernGL 5.13、glcontext、FFmpeg と OpenGL 3.3 以上の描画環境を用意します。フォントは Windows の NotoSerifJP-VF.ttf と NotoSansJP-VF.ttf です。

そのコピー内で「python rebuild.py」を実行すると、work/11/0/ に本編と解説が出力されます。再実行には新しい作業コピーを使います。settings.json は中心線の座標と半径、フレームを含む確認用の書き出しです。変更は letters.py の座標か effects.py の動作から行います。描画は canvas.py と sculpt.py、書き出しは movie.py と edit.py が担当します。

## 音と権利

字の軌跡、背景、音楽と効果音は本シリーズ用の自作です。見出しと印はNoto Serif JP、字幕はNoto Sans JP。解説にはIrodori-TTS 男性Bの合成音声を使っています。 本編は music.wav と effects.wav の2系統、film.wav は合成後の音声です。解説は voice.wav が語り、lesson.wav が作品の音を含むミックスです。voice に採用テイクと合成話者データを収録しました。

作画コードと原稿の作成・検証にCodexを利用。個人の実声を複製していません。日本語音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）で、地球一周の take89 を使用。steps 20、weight 3.0、style 4.2。合成に使用したモデルの通知は licenses/Irodori を参照してください。文字と音楽は外部作品からの引用を含みません。再出力では同梱のWAVを利用します。フォントと音声モデルの本体は同梱していません。
