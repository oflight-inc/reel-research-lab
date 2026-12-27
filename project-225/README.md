# 森 ｜ 三本の木・立体編　制作メモ

木立の列をずらして並べ、正面に戻ったとき三つの木が「森」に収まる構図にしました。 筆の中心線に沿って断面を並べ、光を映す立体の筆跡を作ります。

| 納品物 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 12秒 | なし | なし |
| project/making.mp4 | 26秒 | Irodori-TTS 男性B | なし |

動画は1080×1920、30 fps。音量とチェックサムは verification.json に収録しました。making.srt は別編集用です。解説映像には同じ字幕を焼き込んであります。
relief.glb は本編の220コマ目（0始まり）の立体形状です。頂点の色を含みます。カメラ・背景・動きは描画コードにあります。Blenderの glTF インポートで形状を確認できます。

## 動かし方

source を作業用フォルダーへ複製し、Windowsで Python 3.13、NumPy、Pillow、ModernGL 5.13、glcontext、FFmpeg と OpenGL 3.3 以上の描画環境を用意します。フォントは Windows の NotoSerifJP-VF.ttf と NotoSansJP-VF.ttf です。

そのコピー内で「python rebuild.py」を実行すると、work/7/1/ に本編と解説が出力されます。再実行には新しい作業コピーを使います。settings.json は中心線の座標と半径、フレームを含む確認用の書き出しです。変更は letters.py の座標か effects.py の動作から行います。描画は canvas.py と sculpt.py、書き出しは movie.py と edit.py が担当します。

## 音と権利

字の軌跡、背景、音楽と効果音は本シリーズ用の自作です。見出しと印はNoto Serif JP、字幕はNoto Sans JP。解説にはIrodori-TTS 男性Bの合成音声を使っています。 本編は music.wav と effects.wav の2系統、film.wav は合成後の音声です。解説は voice.wav が語り、lesson.wav が作品の音を含むミックスです。voice に採用テイクと合成話者データを収録しました。

作画コードと原稿の作成・検証にCodexを利用。個人の実声を複製していません。日本語音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）で、地球一周の take89 を使用。steps 20、weight 3.0、style 4.2。合成に使用したモデルの通知は licenses/Irodori を参照してください。文字と音楽は外部作品からの引用を含みません。再出力では同梱のWAVを利用します。フォントと音声モデルの本体は同梱していません。
