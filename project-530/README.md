# 第530回　渡し賃は、どんぐり一粒

リスが舟に乗り、ビーバーにどんぐりを一つ渡す。
渡し守は毎回両岸に植える。年月が過ぎ、両側から枝がつながり、リスたちは歩いて渡る。空いた赤い舟は、枝から下がるブランコに。

| ファイル | 劇中音声 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 音楽・効果音、16秒 | なし | なし |
| project/making.mp4 | 日本語解説と本編の抜粋、28秒 | Irodori-TTS 男性B | なし |

縦1080×1920、30 fps、H.264 と AAC。解説冒頭の2秒は別の陰影処理で形を見せています。尺、音量、バイト数、チェックサムなどを verification.json に収録。解説には日本語字幕を焼き込み、再編集用の making.srt も付けています。

## 制作

年月に合わせて枝の長さを補間。両岸の枝を、少しずつ伸ばします。赤い舟を、ブランコに変えます。

1. 同じ場所で、変化を見せます。
2. 両岸の枝を、少しずつ伸ばします。
3. 赤い舟を、ブランコに変えます。
4. 音のきっかけを、動きに合わせます。
5. 木の実が転がる音と水音を合わせ、映像と音を書き出しました。

創作の短編アニメです。動物の行動や物の動きは演出です。 実写の人物、人物写真、実在する人物の演技データは使用していません。

## 再出力

source を新しい作業フォルダーに複製し、Windows に h264_amf 対応の FFmpeg と AMD ドライバー、Python、NumPy、Pillow、ModernGL と OpenGL 3.3 対応ドライバーを用意します。NotoSansJP-VF.ttf は Windows の Fonts フォルダーを参照します。このPCではリポジトリ内の 133-moji/runtime を PYTHONPATH に追加し、video-tools/vision/Scripts/python.exe を使えます。複製先で「python rebuild.py」を実行すると work/16 に本編と解説を作成します。「python posters.py 16」で表紙を作成できます。変更後は中間ファイルを含まない新しいコピーから実行してください。

- parts.blend は Blender 5.3 で作った共通形状38点のライブラリです。アニメーションは chapter4.py の scene 関数にあり、対象番号は j=16 です。forms.py は Blender 上で形状と法線を forms.npz に書き出す構築用スクリプトです。再生用データは同梱しています。
- cast.py と objects.py に共通のオブジェクト、stage.py に描画と照明、render.py に FFmpeg への転送、tales.py に原稿、edit.py に解説の編集区間、score.py に作曲処理を収録しました。音源の再合成は不要です。制作時の全話共通コードを含むため、再構築は rebuild.py からこの回だけを指定して行います。
- work/16 の music.wav は伴奏、effects.wav は効果音、film.wav は本編のミックスです。voice.wav はナレーション、lesson.wav は解説のミックスです。再出力には収録済みのWAVを使います。

## 素材・音声

オリジナルの3DCG、プログラムによる作曲と効果音。使用書体は Noto Sans JP。作り方の解説のみ Irodori-TTS 男性B。 作画コードと原稿の作成にCodexを使用しました。音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）とプロジェクトの合成話者 take89 で生成。steps 20、weight 3.0、style 4.2。採用音声と話者データは source/voice、通知文は licenses/Irodori にあります。音声モデル本体とフォントは同梱していません。
