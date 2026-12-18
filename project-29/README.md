# 第29回　花火のせいにして。

「今、なんて？」と律が聞く前に、少しだけ目を見開く。澪が先に視線をそらす。原画６枚を使って、こんなやりとりが表情だけで読めるかを試した。

## 完成映像

| ファイル | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・37,248,619バイト | なし | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・47,605,279バイト | 前半の解説のみ。Irodori-TTS 男性声B | なし |

共通仕様は縦1080×1920、30 fps、H.264、AAC 48 kHzステレオ。解説の後半30秒は本編を等速で収録した。出演者の台詞は字幕で表現した。[台本](../script.md) ／ [本編の字幕](video.srt) ／ [解説の字幕](making.srt) ／ [実測値とSHA-256](verification.json)

## 映像を動かす仕組み

[澪のモーション](source/Mio.motion3.json) は19項目、[律のモーション](source/Ritsu.motion3.json) は17項目。どちらも30秒。手で決めた時点と数値を [score.cjs](source/score.cjs) でベジェ曲線に変換した。[sampler.ts](source/sampler.ts) が Live2D Cubism Web Framework 5-r.5 の CubismMotion で毎秒30回値を計算する。読み取り結果は [澪](source/poses/Mio.json) と [律](source/poses/Ritsu.json) の各900コマ。

原画のパーツの描画と合成は独自実装。Cubism Editor と Cubism Core は使っていない。モーションのJSONだけでは人物を再生できない。Cubism Editor で再構築する場合は、PSDをもとにメッシュ、デフォーマ、各値とパーツの対応を作る必要がある。.cmo3 と .moc3 は含まない。

- **目元**　[澪の原画用の処理](source/rig.cjs) を基に、[各場面の輪郭](source/details.cjs) と [作画処理](source/cel.cjs) を作った。上まぶたと下まぶたで作る範囲に瞳を収め、まつ毛の筆跡を閉じる線に沿って移動する。元絵で隠れていた肌と口の中は描き足した。
- **視線**　澪は39〜44コマで視線を左へ移す。顔は56コマ付近で左を向く。律は359コマから澪に視線を戻し、369コマ付近で目を見開く。解説のグラフでは各値を個別に見やすい高さへ換算した。
- **口元**　律の４音は608、619、631、643コマが目安。開きと丸みを別々に調整した。音声の自動解析は使っていない。解説は各口形をいったん止め、４枚の下の線で注目する音を示す。
- **身体**　[stage.cjs](source/stage.cjs) で顔、眉、髪、肩、手首、うちわ、袖に動きを加えた。手と袖の動きは平面上の局所的な変形。指の関節や布の物理計算は含まない。
- **花火**　[花火と水面の計算](source/hanabi.py) は第27回から再利用した。290コマで花火が開き、300コマで「……好き。」の字幕、301コマで破裂音が入る。今回は空の下に動く澪を重ねた。橋と最後の上空の火花は [compose.cjs](source/compose.cjs) で加えた。

## パーツと検証

[澪](source/parts/mio.psd) ／ [律](source/parts/ritsu.psd) ／ [橋](source/parts/bridge.psd) ／ [澪の告白](source/parts/whisper.psd) ／ [律の返事](source/parts/answer.psd) ／ [笑顔の二人](source/parts/promise.psd)

各PSDは [psd.cjs](source/psd.cjs) が同じ作画定義から出力した表情の見本。Photoshop 28.0.1 で６ファイルを開き、元の画素数と12〜17枚のレイヤーを確認した。[レイヤー一覧](source/parts/index.json) の initial、blink、speech は抽出コマ。Blink は閉じ目、Voice は口形の比較用で、デフォルトでは非表示。顔と髪の一部や衣装、背景は一枚のベースに含まれる。動画にはコードで生成したパーツを使う。PSDの修正は自動では反映されない。

[５場面の比較](../frames/comparison/sequence.jpg) ／ [まばたき](../frames/comparison/making_f0226.jpg) ／ [律の返事](../frames/comparison/making_f0478.jpg) ／ [４音の口形](../frames/comparison/making_f0698.jpg)

## 再現手順

納品したフォルダーはそのまま保管し、作業用に source 一式をコピーする。実行時の配置は作業フォルダーと video-tools が同じ親の下に並ぶ構成。Node.js 22.14.0、Python 3.13.17、FFmpeg / ffprobe 9.0.2、Windows の游明朝と游ゴシックを使った。

1. [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) を親の video-tools/CubismWebFramework-5-r5 に用意する。参照したコミットは 198a3769c26ca3d7b600e932590433badd392edd。video-tools/remotion に esbuild 0.28.1 を用意する。SDK本体は同梱していない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)
2. Python で NumPy、Pillow、OpenCV が使えるようにする。動画の再出力には同梱の音声ファイルを使える。作業用コピーの中で次を実行する。

```powershell
npm ci
npm run build
```

[rebuild.cjs](source/rebuild.cjs) がモーション読取、PSD出力、花火生成、本編、解説、容量調整の順に実行する。出力先は out/video.mp4、out/making.mp4、out/making-delivery.mp4。中間フレームは work 内。容量調整版が既にある場合はそのファイルを保持する。CPUやエンコーダの版により出力サイズと処理時間が変わる。

## 出典と音声

- [原画一覧とハッシュ値](source/assets/artwork.json) は第27回の６枚と照合した。澪は指定された Windows780M-test_00003_.png と同じ原画で、ComfyUI と Illustrious-XL-v0.1 による生成。[元の生成設定](source/assets/mio_comfy_api.json)。律の原画と追加場面４枚にはOpenAIの画像生成を使用した。絵によって髪の束や浴衣の襟の形に小さな違いがある。
- 物語、音楽と効果音は第27回用のオリジナル。[本編の音](source/assets/film.wav) と [音楽](source/assets/Music.wav) を再使用した。
- [声の合成設定](source/voice/narrate.py) は take89、steps=20、weight=3.0、style=4.2。[読み原稿と乱数シード](source/voice/lines.json) と合成した６本のWAVを収録した。同じ声を再合成する場合は、親の cache/irodori に [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と tokenizer を用意する。onnxruntime と tokenizers を導入し、作業用フォルダーから `python -B -X utf8 voice/narrate.py` を実行する。[実装](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[モデルのクレジットと利用条件](source/voice/LICENSES/NOTICE)。モデル本体は同梱していない。

