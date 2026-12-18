# 第31回　花火のせいにして。 全身版

律が返事をする前に一歩、澪がその袖をつまむ前にもう一歩。二人の距離が縮む様子を橋の上のワンカットで描いた。

## 映像と申告

| ファイル | 長さ・容量 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・31,713,145バイト | あり。澪と律の台詞、心の声、笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・44,703,778バイト | あり。男性声Bの解説と本編の二人 | なし |

ともに縦1080×1920、30 fps、H.264 / AAC ステレオ48 kHz。解説前半は６工程を各５秒ずつ取り上げ、後半に本編を収録した。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とSHA-256](verification.json)

## 澪の一歩を追う

[指先と足元の比較](../frames/comparison/hand-and-feet.jpg) は本編から抜き出した４コマ。黄色の印は手前の下駄が着く高さ。コマ番号は０始まり。

| コマ | 本編での秒数 | 動き |
|---|---|---|
| 744 | 24.80 | 澪が踏み出す |
| 759 | 25.30 | 律の袖に向かって指を伸ばす |
| 770 | 25.67 | 手前の下駄が着く |
| 788 | 26.27 | 指を閉じ、袖をつまんでいる |

## 作画・音響の仕組み

1. [歩幅の指定](source/steps.json) の各行には、奥の足を０、手前の足を１とした番号、離地と着地のコマ、着地点の横座標を並べた。[動きの計算](source/motion.cjs) で左右の足を交互に運び、接地中は床に固定する。腕は肩と手首の座標を先に決め、上腕と前腕の長さ、見かけの短縮を使ってひじの位置を求める。
2. [全身の作画](source/puppet.cjs) で足、袖、浴衣、帯、首、顔、手元を奥から重ねる。頭は第27回の [橋の上の澪](source/assets/bridge.png) と [律の横顔](source/assets/promise.png) から切り出した。花柄や帯、足元を新たに描き、歩幅で裾の形が変わるようにした。風や腕の動きに応じて袖の曲線を変える。指を閉じるときは原画の手の絵に切り替える。布の物理シミュレーションは行っていない。
3. [表情の作画](source/cel.cjs) は第30回の [澪](source/work/Mio.json) と [律](source/work/Ritsu.json) の表情データを使う。全身でも見えるように口の開く幅を縦に広げた。冒頭の心の声は閉口のまま。今回の[背景](source/assets/night.png)は内蔵の画像生成ツールで作った。[生成時の指示](source/background.md) ／ [花火と画面合成](source/compose.cjs)
4. 第30回の [ミックス済み音声](source/assets/film.wav) に、[下駄の音と衣擦れ](geta.wav) を加えた。[音の生成](source/foley.py) で短い減衰音とノイズを重ね、接地位置に合わせて左右に振った。本編の声は第30回に収録した澪と律の合成音声。解説は[ナレーションの台本](source/voice/lines.json)から新たに合成した。
5. [解説](source/lesson.cjs) では本編を切り出し、実際の動きの値を重ねた。腕の線は投影した関節位置、腰のグラフは上下の動きを拡大したもの。前半の映像は各工程を見やすい速さに調整した。[音声編集](source/mix.cjs) で30秒から本編に切り替えた。

## 検査と測定値

- [接地の確認](measurements/motion-qa.json) では全900コマの足の基準点を調べ、接地中の設定座標との差が両者とも０ピクセルだった。実際に描いた画面は代表コマでも確認した。[律の関節座標](measurements/Ritsu-joints.csv) ／ [澪の関節座標](measurements/Mio-joints.csv)。左上原点のピクセル単位で足の傾きはラジアン。１コマにつき奥の足と手前の足の２行。
- [音声同期の確認](measurements/sync-verification.json) では、書き出し後の音声と合成前のPCMをコマ位置に合わせ、前後100ミリ秒の相互相関で音ずれを調べた。本編と解説後半の各12区間、解説前半の６区間でずれは０サンプル。口の開き・幅・丸みも[口形の時系列](source/work/lips.json)と照合した。これは書き出し時の同期を調べた結果で、合成音声の自然さや口形の印象は別に試聴・目視した。
- 制作時間は [episode.json](../episode.json) の timings に工程別に記録。両方とも再圧縮せず48 MB以内に収まった。

## 再出力

source を作業用フォルダーへコピーし、その中で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 と転送用の out/making-delivery.mp4 を作る。既に転送用のコピーがある場合はそちらを保持する。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。物語と音楽は第27回、声付き音声とリップシンクは第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、今回使用した２枚のシーン原画と新しい背景にはOpenAIの画像生成を使用した。
- 第30回の顔のパラメーターは [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) のCubismMotionで計算した。肩から下は今回の独自作画。Cubism Editorの.cmo3や.moc3形式ではない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/narrate.py を実行する。男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/narrate.py)
