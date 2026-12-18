# 第36回　夕暮れのふたりを描く

[台本](../script.md) ／ [完成絵](Date.png) ／ [52レイヤーのPSD](Date.psd) ／ [作画の６段階](../frames/comparison/process.jpg)

| 映像 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 20.54 MB | なし。音楽と合成効果音 | なし |
| [解説・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 31.06 MB | あり。前半30秒のIrodori男性声B | なし |

## 作画の順序

### 1　手をつないだ一瞬を選ぶ

第35回の793コマ目をもとに、二人の目の開きや口元を変え、顔と手の間に観覧車が収まる構図にしました。

### 2　ラフを描く

頭、肩、ひじに丸を置きます。右下がりの線で二人の目をつなぎ、手首の向きは短い線で確かめます。

### 3　輪郭を清書する

髪、目元、服、指先を描く順に線の開始・終了を指定。下描きを薄くしながら211本の線を引きます。

### 4　色を置く

服や肌を７組に分け、斜めに何度も筆を往復させて色を重ねます。袖の奥に隠れる肌は塗りの対象から除きました。

### 5　表情を仕上げる

頬に赤みを差し、白目、瞳、まぶたを重ねます。瞳には観覧車の灯りを映しました。

### 6　日暮れを描く

空を紫から橙へ塗り、24台のゴンドラを描いた観覧車を重ねます。最後に時計や空に小さな光を加えます。

[筆順の記録](paths.json) にはラフの26本と線画の211本をSVGのパス表記で保存した。aとbは30fpsでの開始と終了、wは線幅。１本は複数の線分や曲線を含む。線の生成は [pen.cjs](source/pen.cjs)、着色、光、カメラは [time.cjs](source/time.cjs)。色はあらかじめ分けた領域に筆の軌道を重ねて見せている。描画ソフトの操作記録ではなく、プログラムが描く順番を映像にした作品。

[PSDの構成](layers.json) は空、観覧車、人物47層、光、非表示の下描きと線画。上の２枚は１枚ずつ表示して比較できる。動画で動く光と紙の質感は映像側で加えた。顔の原画は第27回の２枚、服と手は第35回の作画処理とポーズを再利用。空と灯りは今回のポスター用に描いた。人物の配置は [print.cjs](source/print.cjs)、パーツ出力は [model.cjs](source/model.cjs)、完成絵の出力は [poster.cjs](source/poster.cjs) に収録した。

## 作業コピーで再現する

source をコピーし、コピーの中で npm ci と npm run build を順に実行する。[実行順](source/inkbuild.cjs)。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游ゴシック・游明朝を使用した。ink に video.mp4、making.mp4、cover.jpg、Date.psd、Date.png を出力する。音声を合成し直す必要はない。

- [本編の効果音](source/paper.py) はPythonとNumPyでノイズを加工し、鉛筆や筆の音を作った。第34回の [自作曲](source/assets/Music.wav) と合わせた。[編曲](source/music.py)
- [解説の作画](source/inkguide.cjs) ／ [音声編集](source/inkmix.cjs) ／ [字幕](making.srt)。４本目と６本目の冒頭の余分な音をカットし、短い台詞ごとに間を調整した。
- [映像と音声の検査](verified.json) ／ [仕様とSHA-256](verification.json)。解説後半の全900コマを本編と復号後に比較し、音声は５秒ごとに圧縮前の波形と照合した。

## 出典・ライセンス

澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、顔の原画にはOpenAIの画像生成を使用した。第35回の [モーション処理のライブラリ](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) から計算済みの値を使用。この回の制作はNode.jsとCanvasで行った。Live2D Cubism Editorの操作映像は含まない。

解説音声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[ライセンス一覧](source/voice/LICENSES/NOTICE)。音声モデルは同梱していない。[音声生成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。再合成する場合のみ作業コピーの親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入する。python -B -X utf8 voice/recordink.py で take89、steps 20、weight 3.0、style 4.2 を使って [原稿](source/voice/ink.json) を読む。
