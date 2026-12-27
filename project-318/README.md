# 第318回　落としたビー玉から宇宙誕生

一粒のビー玉が床に触れ、無数の粒が光の渦を描きます。小さな銀河の始まりです。

| ファイル | 劇中音声 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 音楽・効果音、20秒 | なし | なし |
| project/making.mp4 | 日本語解説と本編の抜粋、28秒 | Irodori-TTS 男性B | なし |

縦1080×1920、30 fps、H.264 と AAC。尺、音量、バイト数、チェックサムなどを verification.json に収録。解説には日本語字幕を焼き込み、再編集用の making.srt も付けています。

## 制作

1. ビー玉を、加速させて落とします。
2. 床に当たる瞬間に、光を散らします。
3. 粒の回転に差をつけ、銀河を作ります。
4. 衝突音と高い余韻を合わせ、図形と音をフレーム単位で書き出しました。

波や粒の動きは、見せ場に合わせた数式による演出です。 実写の人物、人物写真、実在する人物の演技データは使用していません。

## 再出力

source を新しい作業フォルダーに複製し、Windowsで Node.js、Chrome、FFmpeg、Python 3.13、NumPy、Pillow を用意します。NotoSansJP-VF.ttf は Windows の Fonts フォルダーを参照します。複製先で「npm install --ignore-scripts」により playwright-core を用意し、「python rebuild.py」で作成します。出力先は work/14/ です。書き出し済みのフォルダーを再実行すると途中結果を再利用するため、変更後は新しいコピーで実行してください。

- forces.js の scenes[14] が本編の演出です。atelier.js は共通の画材とキャラクター、render.cjs はローカルの Canvas 描画と FFmpeg への受け渡しを担当します。複数の話で画材を共有するため同じシリーズの図形関数を同梱しています。
- list.json に題名と最後の一言、tales.py に原稿、edit.py に解説のレイアウトと編集区間、score.py に作曲と効果音の合成処理があります。
- work/14 の music.wav は伴奏、effects.wav は効果音、film.wav は本編のミックスです。voice.wav はナレーション、lesson.wav は解説のミックスです。再出力には収録済みのWAVを使います。

## 素材・音声

オリジナルの脚本、図形アニメーションと合成音。文字はNoto Sans JP、英数字の一部はArial。作成手順のナレーションにIrodori-TTS 男性Bを使用しています。 作画コードと原稿の作成にCodexを使用しました。音声は Aratako/Irodori-TTS-500M-v3 の ONNX 版（noguchis）とプロジェクトの合成話者 take89 で生成。steps 20、weight 3.0、style 4.2。採用音声と話者データは source/voice、通知文は licenses/Irodori にあります。音声モデル本体とフォントは同梱していません。
