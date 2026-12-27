# 第398回　コンセントに住む生き物

部屋が暗くなると、プラグがそっと動き出しました。今夜の寝床は意外と近くにあります。

| ファイル | 劇中音声 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 音楽・効果音・語り、16秒 | Irodori-TTS 男性B | なし |
| project/making.mp4 | 日本語解説と本編の抜粋、28秒 | Irodori-TTS 男性B | なし |

縦1080×1920、30 fps、H.264 と AAC。解説冒頭の2秒は別の陰影処理で形を見せています。尺、音量、バイト数、チェックサムなどを verification.json に収録。解説には日本語字幕を焼き込み、再編集用の making.srt も付けています。

## 制作

手前へ抜く動きと横移動を分け、金属の脚を交互に振ります。着地の直前に向きを戻します。

1. 部屋が暗くなると、動き始めます。
2. プラグの足を、交互に動かします。
3. 体を回して、隣の穴に合わせます。
4. 短い機械音を合わせ、映像と音を書き出しました。本編には架空生物図鑑と表示しています。

登場物の動きや光は、物語に合わせて設計したCG表現です。 実写の人物、人物写真、実在する人物の演技データは使用していません。

## 再出力

source を新しい作業フォルダーに複製し、Windows に FFmpeg、Python、NumPy、Pillow、ModernGL と OpenGL 3.3 対応ドライバーを用意します。NotoSansJP-VF.ttf は Windows の Fonts フォルダーを参照します。複製先で「python rebuild.py」を実行すると work/28 に本編と解説を作成します。「python posters.py 28」で表紙を作成できます。変更後は中間ファイルを含まない新しいコピーから実行してください。

- parts.blend は Blender 5.3 で作った共通形状19点のライブラリです。アニメーションは chapter4.py の scene 関数にあり、対象番号は j=28 です。forms.py は Blender 上で形状と法線を forms.npz に書き出す構築用スクリプトです。再生用データは同梱しています。
- cast.py と objects.py に共通のオブジェクト、stage.py に描画と照明、render.py に FFmpeg への転送、tales.py に原稿、edit.py に解説の編集区間、score.py に作曲処理を収録しました。音源の再合成は不要です。制作時の全話共通コードを含むため、再構築は rebuild.py からこの回だけを指定して行います。
- work/28 の music.wav は伴奏、effects.wav は効果音、film.wav は本編のミックスです。voice.wav はナレーション、lesson.wav は解説のミックスです。再出力には収録済みのWAVを使います。

## 素材・音声

オリジナルCGと合成音。使用書体は Noto Sans JP。作成手順のナレーションに Irodori-TTS 男性Bを使用しています。本編も合成音声で語る架空の生態ドキュメンタリーです。 作画コードと原稿の作成にCodexを使用しました。音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）とプロジェクトの合成話者 take89 で生成。steps 20、weight 3.0、style 4.2。採用音声と話者データは source/voice、通知文は licenses/Irodori にあります。音声モデル本体とフォントは同梱していません。
