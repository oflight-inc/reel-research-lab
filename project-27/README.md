# 第27回　花火のせいにして。

花火が上がったら、幼なじみに「好き」と言う。聞こえなければ、きっと今のまま。
青緑の髪の女性を描いた一枚から相手役を作り、二人の視線と花火の音で夏祭りの恋を描きます。

## 納品と申告

| 動画 | ファイル仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.06 MB | なし | なし |
| [解説・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 37.40 MB | あり・Irodori-TTS 男性声B | なし |

[公開原稿](../episode.json) のYouTube用項目は解説動画に合わせた。[台本](../script.md) は本編、解説、検証フレームの順に掲載。

## 作画と演出

1. **原画から物語を考える**　青緑のボブとピンクの浴衣を手がかりに、夏祭りの橋を舞台に決める。冒頭と告白の返事を聞いた直後に同じ絵を使う。
2. **男性を描く**　細い輪郭線、前髪の細かな束、瞳の光と頬の色をそろえる。藍色の浴衣と琥珀色の目を選び、彼女と向かい合う向きにする。
3. **交互に映す**　画面左を見つめる澪と右を向く律を切り返す。「なんでもない！」の直前に斜めの境界を引いて、二人の目元を同時に見せる。
4. **花火を描く**　球の表面へ向けて火花を放つ。重力と空気抵抗で軌道を曲げ、奥行きに合わせて投影する。川に映る光は水面の揺れで崩す。
5. **音を遅らせる**　最初の大玉は本編290コマ目に開く。11コマ後の301コマ目に破裂音を置き、反響と小さな火花の音を重ねる。
6. **一言を置く**　音楽を引き、破裂音が鳴る直前から「……好き。」の字幕を出す。一呼吸置いて、彼の表情に切り替える。

### 絵と編集ファイル

[澪の原画](source/assets/mio.png) は指定の Windows780M-test_00003_.png と同一のPNG。832×1216。埋め込みの生成設定を [ComfyUI API用JSON](source/mio_comfy_api.json) に抽出した。通常のキャンバス保存形式とは異なる。モデルは Illustrious-XL-v0.1、シードは700532740765672、25ステップ、CFG 5.5。モデル本体は含まない。EmptyLatentImage から始める記録で外部画像の入力はない。

[律の原画](source/assets/ritsu.png) は髪や頬の陰影と線の細さをそろえた。追加の４枚は [橋の上](source/assets/bridge.png)、[澪の告白](source/assets/whisper.png)、[律の返事](source/assets/answer.png)、[二人の笑顔](source/assets/promise.png)。[原画台帳](source/artwork.json) に各PNGのサイズと照合用ハッシュを記録。

[Illustrator用ポスター](source/Pair.ai) と [書き出し見本](source/Pair.png) は、今回新規に制作した別レイアウト。Illustrator 31.0.1 で２枚の原画をそれぞれ別レイヤーに埋め込んだ。全５レイヤーに背景、律、澪、花火、文字を収録。花火と罫線はパス、７か所の文字は編集可能。人物は各１枚のラスター画像で、髪や目の独立したパスはない。[作成用JSX](source/pair.jsx) を再実行する場合は、空の作業先にスクリプトと assets を複製する。動画はポスターと同じ原画から個別に合成した。

### 本編と解説

[編集](source/shots.py) の camera で画角を指定し、panels で境界を移動。人物の絵は固定し、シーンを切り替えて気持ちの変化を描いた。[花火](source/hanabi.py) の draw は三次元の初速度を与え、重力と速度に比例する抵抗を加えた位置を投影する。フレーム０から数えて290で開花し、300で告白の字幕が現れ始め、301で効果音を鳴らす。[解説](source/lesson.py) のグラフは本編266〜340コマの効果音を１コマにつき10区間に分け、各区間の実効値を最大値に合わせて表示した。

### 再出力

Windows、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2。WindowsのFontsディレクトリにある NotoSansJP-VF.ttf、yumindb.ttf、arialbd.ttf、GOTHICB.TTF、consolab.ttf を参照する。フォント本体は含めていない。

source を複製し、作業用のコピーの中で実行。ffmpeg は PATH に置く。work と output は自動作成。同梱の音声と素材で再出力できる。

~~~powershell
python -B -X utf8 score.py
python -B -X utf8 timeline.py
~~~

[音の設計](source/score.py) は毎分96拍。音程、倍音、減衰を組み合わせたピアノ音と弦の音を使用。効果音は帯域を調整したノイズと音程の変化で作成。[編集](source/timeline.py) は本編900コマを描いてから、解説900コマに本編をつなぐ。映像は [H.264出力](source/film.py) で圧縮。字幕は映像に合成済み。編集用に [本編字幕](video.srt) と [手順編字幕](making.srt)、本編の [音楽](Music.wav)、[環境音と効果音](Foley.wav)、手順編の [ナレーション](Voice_B.wav) を収録した。

## 計測と検査

- 解説６区間の音声合成　65.973秒
- 音楽・効果音の制作とミックス　9.998秒
- 本編900コマの合成・圧縮　46.250秒
- 手順編1,800コマの合成・圧縮　46.155秒

[処理時間](times.json) はそれぞれの工程内の実測で、映像の時間には音声の結合と検査を含めていない。[検査記録](verification.json) にフレーム数、音量、ピーク、形式、容量、SHA-256を保存した。

- 人物の演技は６枚の静止画の切り替えで表現しています。口や髪はコマごとには動きません。
- 原画ごとに前髪の束や襟元の形に差が残ります。
- 音の遅れと花火の位置は物語に合わせた演出で、実際の打ち上げ場所を再現したものではありません。

## 出典と音声

主人公の原画はComfyUIとIllustrious-XL-v0.1による生成画像。男性と追加場面の原画にはOpenAIの画像生成を使用しました。物語、音楽、効果音、川と夜空の花火CGは本作のために制作しました。本編に声の出演はなく、解説のみ日本語のAI音声（Irodori-TTS 男性声B）を使っています。 [出典一覧](sources.json)。再出力には収録した音声を使用できる。

声を再合成する場合だけ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime と tokenizers を別途用意する。[合成処理](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[関連ライセンス](source/voice/LICENSES/NOTICE)。モデル本体は同梱していない。

作業用 source の親に cache/irodori を用意し、onnx_fp16 に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok に tokenizer.json を配置する。[読み原稿と設定](source/speak.py) は合成話者 take89、steps=20、weight=3.0、style=4.2。python -B -X utf8 speak.py の後にミックスと動画出力を行い、字幕の切り替えを確認する。
