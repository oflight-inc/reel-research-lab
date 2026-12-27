# 第411回　タコのボクシング、六本がセコンド

二本の腕が試合を続けたくても、白いタオルが六枚飛べば試合終了です。

| ファイル | 劇中音声 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 音楽・効果音・語り、16秒 | Irodori-TTS 男性B | なし |
| project/making.mp4 | 日本語解説と本編の抜粋、28秒 | Irodori-TTS 男性B | なし |

縦1080×1920、30 fps、H.264 と AAC。解説冒頭の2秒は別の陰影処理で形を見せています。尺、音量、バイト数、チェックサムなどを verification.json に収録。解説には日本語字幕を焼き込み、再編集用の making.srt も付けています。

## 制作

腕の根元と手先の間を曲線でつなぎ、投げたタオルは放物線に沿わせます。

1. タコの腕を、曲線でつなぎます。
2. 二本の腕で、パンチを出します。
3. 残りの六本で、タオルを投げます。
4. 空振りのあとに、間を取ります。
5. ベル、グローブの風切り音と布の音を合わせ、映像と音を書き出しました。本編にフィクションと表示しています。

八本の腕に選手とセコンドの役を分けたコメディです。 実写の人物、人物写真、実在する人物の演技データは使用していません。

## 再出力

source を新しい作業フォルダーに複製し、Windows に FFmpeg、Python、NumPy、Pillow、ModernGL と OpenGL 3.3 対応ドライバーを用意します。NotoSansJP-VF.ttf は Windows の Fonts フォルダーを参照します。複製先で「python rebuild.py」を実行すると work/5 に本編と解説を作成します。「python posters.py 5」で表紙を作成できます。変更後は中間ファイルを含まない新しいコピーから実行してください。

- parts.blend は Blender 5.3 で作った共通形状27点のライブラリです。アニメーションは chapter1.py の scene 関数にあり、対象番号は j=5 です。forms.py は Blender 上で形状と法線を forms.npz に書き出す構築用スクリプトです。再生用データは同梱しています。
- cast.py と objects.py に共通のオブジェクト、stage.py に描画と照明、render.py に FFmpeg への転送、tales.py に原稿、edit.py に解説の編集区間、score.py に作曲処理を収録しました。音源の再合成は不要です。制作時の全話共通コードを含むため、再構築は rebuild.py からこの回だけを指定して行います。
- work/5 の music.wav は伴奏、effects.wav は効果音、film.wav は本編のミックスです。voice.wav はナレーション、lesson.wav は解説のミックスです。再出力には収録済みのWAVを使います。

## 素材・音声

オリジナルCGと合成音。使用書体は Noto Sans JP。作成手順のナレーションに Irodori-TTS 男性Bを使用しています。本編の架空競技も、同じAI音声で実況しています。 作画コードと原稿の作成にCodexを使用しました。音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）とプロジェクトの合成話者 take89 で生成。steps 20、weight 3.0、style 4.2。採用音声と話者データは source/voice、通知文は licenses/Irodori にあります。音声モデル本体とフォントは同梱していません。
