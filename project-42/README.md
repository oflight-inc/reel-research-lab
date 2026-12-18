# かしく、春の袖

| 対象 | 実測 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920、20.000秒、24 fps、H.264＋AAC（48 kHz・ステレオ）、33,005,694バイト | なし | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920、79.375秒、24 fps、H.264＋AAC（48 kHz・ステレオ）、40,659,786バイト | あり。解説はIrodori-TTS男性声B | なし |

[台本と時刻](../script.md) ／ [代表フレーム](../frames/)

## 原画と演出

[葛飾北斎（春朗）「四代目岩井半四郎 かしく」](https://commons.wikimedia.org/wiki/File:Kashiku_Iwai_Hanshiro_-_Shunro_%28Hokusai%29.jpg) はWikimedia CommonsでPublic Domainと表示されている。掲載元の記載はMusubi.it。作品名は[日本語版「葛飾北斎」春朗時代の図版](https://ja.wikipedia.org/wiki/葛飾北斎#春朗時代)に合わせた。画像は[取得時のJPEG](source/art/Kashiku.jpg)を収録。275×572ピクセル、SHA-256 は a17fed494016be968ee693c9ccea3cf1a852028eeda4e0ef78cd6bb82b07b027。

映像では原画を拡大し、縦画面に切り抜いた。解説の「原画を見る」で全図を表示する。背景の補筆、輪郭、まぶた、桜、夕方の灯りと着物の色は動画のための創作。芝居の所作もこの映像に合わせて付けた。拡大すると元画像の柔らかい輪郭と描き足した線に差がある。

## 再現する

Windows、Node.js 22.14.0、@napi-rs/canvas 0.1.80、FFmpeg・ffprobe 9.0.2、游明朝・游ゴシック・Georgiaを使用。フォント、実行環境、学習済みモデルは含まない。フォントやエンコーダーによって見た目や容量が変わる。

1. [source](source/) を作業場所にコピーする。FFmpegとffprobeがPATHにあることを確認し、コピーしたフォルダーで `npm ci` を実行する。
2. `npm run build` で本編、解説、表紙、音源、代表フレームを out フォルダーに書き出す。out は再実行時に同名ファイルを更新する。完成品は out/video.mp4 と out/making.mp4。
3. 変更時は [print.cjs](source/print.cjs) の parts と times で墨線の切り分けと各部の動きを調整する。腰を基点に頭・両袖を回転し、手元の布は縦方向に5ピクセルごとに分ける。各帯は手元から先へ最大約0.55秒分の角度差を参照する。仕上げ用の輪郭は本編だけに重ねている。
4. [play.cjs](source/play.cjs) で花びらと灯り、[lesson.cjs](source/lesson.cjs) で図解・字幕と表紙、[render.cjs](source/render.cjs) で24 fpsの映像を調整する。[music.cjs](source/music.cjs) は弦、打音、風を合成してナレーションとミックスする。楽曲、効果音とも外部録音は不使用。
5. [build.cjs](source/build.cjs) が解説と本編の映像を再圧縮せず連結し、音声をAACで収録する。差し替え時は1本48,000,000バイト以下か確認する。

## 日本語音声

[voice](source/voice/) の act0.wav から act8.wav を使うため、再合成は不要。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) の onnx_fp16 と tokenizer を、作業用 source の親の cache/irodori に置く。Python 3.13 に numpy、onnxruntime、tokenizers を用意し、source で `python -B -X utf8 voice/preview.py` を実行する。モデルは同梱していない。処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[クレジットとライセンス](source/voice/LICENSES/NOTICE) を参照。

[合成用原稿と長さ・シード値](source/voice/rehearsal.json) の固有名詞などは読みをひらがなに指定。男性声Bの take89.npy を再利用し、steps 20、weight 3.0、style 4.2 で合成した。
