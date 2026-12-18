# 第32回　花火のせいにして。 髪と浴衣に、夏の風を

風を受ける毛先、腕が止まってから戻る袖、最後の一歩でふわりと広がる裾を、橋の上のワンカットで描いた。

## 映像と申告

| ファイル | 長さ・容量 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・34,605,322バイト | あり。澪と律の台詞、心の声、笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・45,781,894バイト | あり。男性声Bの解説と本編の二人 | なし |

ともに縦1080×1920、30 fps、H.264 / AAC ステレオ48 kHz。解説前半は６工程を各５秒ずつ取り上げ、後半に本編を収録した。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とSHA-256](verification.json)

## 動きと作画の見どころ

[物理計算の有無と指の比較](../frames/comparison/physics-and-grip.jpg) の上２段は同じコマで物理計算だけを切り替えたもの。下段では手を伸ばしてから布を引くまでを４コマに分けた。F は本編の先頭を０とするコマ番号。

| 本編 | 動き |
|---|---|
| F136・4.53秒 | 澪の髪の外側の毛束が風を受ける。最も外側の制御点の横ずれは基準形から約47 px。 |
| F490・16.33秒 | 律が手を下ろした後、手前の袖の下端が右に流れる。 |
| F770〜787・25.67〜26.23秒 | 澪の指が順に曲がる。親指を人さし指の内側に合わせる。 |
| F798・26.60秒 | 指先が袖を引く。布のしわをつまんだ点に寄せる。 |

## 髪と浴衣の物理計算

- [風と揺れの計算](source/wind.cjs) は画面上のピクセルと秒を単位にした２次元の質点モデル。30 fpsの各コマを６分割し、１秒あたり180回、重力・風・速度に応じた抵抗・基準形へ戻る力を加える。各小ステップで隣接点や斜めの点の距離を３回補正し、最後に位置から速度を再計算する。最初の45コマ分を助走に使う。
- [髪の作画](source/hair.cjs) では澪と律に８本ずつ毛束を加えた。根元は毎コマ頭と一緒に動かす。先端は独立させ、シミュレーション結果を頭の座標に戻し、曲線で輪郭と光沢を描く。顔や髪のベースは第27回の２枚の原画を使用。
- 袖は左右それぞれ４×６点、帯から裾は５×７点、帯の結び目は２×４点。帯や腕側の点を固定し、残りを動かす。[全身の作画](source/puppet.cjs) では格子のずれを輪郭や折り目の制御点に反映した。布の伸びや変形量に上限を設けている。髪と肩、布同士の３次元の衝突は扱っていない。
- [手の作画](source/hands.cjs) は手首を基準に指の関節を回転させる。人さし指、中指、薬指、小指の曲げ始めは順に F770、771.5、774.5、777。奥の親指も曲げ、つまんだ点から手首とひじの位置を決める。指先と袖のしわは演出用の制御で、握力や摩擦の物理計算は行わない。
- 第30回の[音声](source/assets/film.wav)と表情、第31回の[足運び](source/steps.json)と[背景](source/assets/night.png)を継承。[背景を生成したときの指示](source/background.md) ／ [顔の作画](source/cel.cjs) ／ [本編合成](source/compose.cjs)。[音響](source/foley.py) では [下駄](geta.wav) に [衣擦れ](rustle.wav) を加えた。袖の端の変位の変化と布をつまむタイミングで音量を変える。
- [解説](source/lesson.cjs) の５〜10秒は同じ姿勢の左右比較。10〜15秒は律の袖の制御点の横ずれ。いずれも右を正、単位は本編のピクセル。20〜25秒の棒は４本の指の曲げ具合を示す制御値。前半は見やすい速さに調整し、30秒から本編を等速で再生する。[解説の読み上げ](source/voice/lines.json)

## 検査と測定値

- [物理の検査](measurements/physics-qa.json) ／ [各コマの変位と指の値](measurements/physics.csv) ／ [検査コード](source/metrics.cjs)。全900コマの固定点と、F781以降の指先の制御位置を照合。座標の一致を調べる検査で、画像中の接触や奥行きの精度を表すものではない。R は律、M は澪。横ずれは演出用の上限を含む。
- [接地の確認](measurements/motion-qa.json) では全900コマの足の基準点を調べ、接地中の設定座標との差が両者とも０ピクセルだった。実際に描いた画面は代表コマでも確認した。[律の関節座標](measurements/Ritsu-joints.csv) ／ [澪の関節座標](measurements/Mio-joints.csv)。左上原点のピクセル単位で足の傾きはラジアン。１コマにつき奥の足と手前の足の２行。
- [音声同期の確認](measurements/sync-verification.json) では、書き出し後の音声と圧縮前のPCMをコマ位置に合わせ、前後100ミリ秒の相互相関で音ずれを調べた。本編と解説後半の各12区間、解説前半の６区間でずれは０サンプル。口の開き・幅・丸みも[口形の時系列](source/work/lips.json)と照合した。これは書き出し時の同期を調べた結果で、合成音声の自然さや口形の印象は別に試聴・目視した。
- 制作時間は [episode.json](../episode.json) の timings に工程別に記録。両方とも再圧縮せず48 MB以内に収まった。

## 再出力

source を作業用フォルダーへコピーし、その中で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 と転送用の out/making-delivery.mp4 を作る。既に転送用のコピーがある場合はそちらを保持する。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。物語と音楽は第27回、声付き音声とリップシンクは第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、第27回で使用した２枚のシーン原画と第31回の背景にはOpenAIの画像生成を使用した。
- 第30回の顔のパラメーターは [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) のCubismMotionで計算した。全身の基礎は第31回で制作し、髪と浴衣の物理計算と指の演技を今回加えた。Cubism Editorの.cmo3や.moc3形式ではない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/narrate.py を実行する。男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/narrate.py)
