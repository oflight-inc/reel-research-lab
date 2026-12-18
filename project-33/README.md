# 第33回　花火のせいにして。 澪が律の袖をつまむまで

律の「最初から。」を聞いた澪が、つまんだ袖を自分の方へそっと引く。二人の全身を入れたまま、このしぐさを描いた。

## 映像と申告

| ファイル | 長さ・容量 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・35,042,624バイト | あり。澪と律の台詞、心の声、笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・45,410,935バイト | あり。男性声Bの解説と本編の二人 | なし |

ともに縦1080×1920、30 fps、H.264 / AAC ステレオ48 kHz。解説前半は６工程を各５秒ずつ取り上げ、後半に本編を収録した。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とSHA-256](verification.json)

## 動きと作画の見どころ

[同じ動きを比較する](../frames/comparison/pinch-and-contact.jpg)　上段はつまむ力、中段は袖同士の衝突判定を変えた同じコマ。下段は本編の指の動き。F は先頭を０としたコマ番号。距離は律の肩を基準にし、カメラで拡大する前の座標で表す。指の力は演出用の相対値で、実測した握力には換算できない。

| 本編 | 見どころ |
|---|---|
| F762・25.40秒 | 澪が手を伸ばし、人さし指から順に曲げ始める。 |
| F780・26.00秒 | 袖の縁が最も深く重なる。布の厚みを含めて約21.0 pxの補正が必要。 |
| F802・26.73秒 | 指を右へ43 px、下へ16 px動かした。布の横移動は本編で43.0 px、軽くつまんだ場合は4.5 px。 |
| F832・27.73秒 | 力が約62%に下がり、袖が少し戻る。 |
| F854・28.47秒 | もう一度小さく引く。ラストでは約56%の力で袖を持ったまま微笑む。 |

## 指と袖を動かす手順

1. [指の関節](source/hands.cjs) は人さし指、中指、薬指、小指の順に F762、767、770、774から曲げる。各指の根元と先でも開始をずらす。親指と人さし指の腹の中点から手首を逆算し、[腕の姿勢](source/motion.cjs) を決めた。
2. [指の閉じ方](source/jaw.cjs) は指を閉じようとするばねと、厚さ7.2 pxの布を挟んだときの反力、速度に応じた抵抗で求めた。１コマを６分割し毎秒180回更新する。反力を作画用の基準値3100で割った値が解説の「挟む力」。力の向きは指が閉じる方向の１軸で扱う。
3. [布の計算](source/contact.cjs) は律の袖に15 px間隔で11×13の点を置き、上・下・左端を基準形に固定する。中央の点が指の移動についていくための力を計算し、押す力の0.80倍以内なら滑らずについていく。滑るときは0.56倍を上限に布を引き、指と布のずれを記録する。比較映像の２条件では指を引く軌道をそろえて、閉じる強さを変えた。
4. F720〜899で律の手前の袖と澪の奥側の袖を線分列として取り出す。左右の縁の各頂点と同じ高さの相手側の線分を探す。間隔が3.6 pxに足りなければ左右に分けて戻し、近所の点にも補正を分散する。10回繰り返して最後にもう一度不足分を戻す。しわを作る格子と縁を戻す処理は別々に計算し、袖の縁から指への逆向きの力や、奥行き方向の接触は扱わない。
5. [しわと輪郭](source/fold.cjs) を布の点から描き、[人物の作画](source/puppet.cjs) に重ねた。接触判定に使った縁と作画の線をそろえている。第32回の[髪や浴衣の揺れ](source/wind.cjs) と[髪の作画](source/hair.cjs)、第31回の[足運び](source/steps.json) と[橋の背景](source/assets/night.png)、第30回の[声と音楽](source/assets/film.wav) と[表情](source/cel.cjs) を引き継いだ。[背景の制作記録](source/background.md)
6. [音響](source/foley.py) では袖の端の速さ、つまんだ布の移動と衝突補正量の変化に合わせて[衣擦れ](rustle.wav) を調整し、[下駄](geta.wav) とともに合成した。[本編](source/compose.cjs) は全身を収めて最後に少し寄る。[解説](source/lesson.cjs) は手元を３倍で描き直した素材を使い、動きをゆっくり見せる。[読み上げ原稿](source/voice/lines.json) ／ [音声の配置と結合](source/mix.cjs)

## 検査と測定値

- [指先と接触の検査](measurements/contact-qa.json) ／ [全180コマ・２条件](measurements/contact.csv)。本編では42コマで補正が必要だった。補正後に保存した２本の輪郭を線分ごとに再検査し、最小間隔は3.59993 px。小数４桁で保存した座標の丸めを含む。映像内の「補正に必要な距離」は間隔が3.6 pxに足りない分の最大値で、補正後の0.0 pxは隙間が確保できたことを示す。
- [髪・浴衣・指の検査](measurements/physics-qa.json) ／ [各コマの変位と指の値](measurements/physics.csv) ／ [検査コード](source/metrics.cjs)。全900コマで固定点を確認し、F773以降は澪の指の腹の中点と軌道の差を調べた。これは作画の制御点の検査で、画素上の隙間を測った値とは異なる。R は律、M は澪。
- [接地の確認](measurements/motion-qa.json) では全900コマの足の基準点を調べ、接地中の設定座標との差が両者とも０ピクセルだった。実際に描いた画面は代表コマでも確認した。[律の関節座標](measurements/Ritsu-joints.csv) ／ [澪の関節座標](measurements/Mio-joints.csv)。左上原点のピクセル単位で足の傾きはラジアン。１コマにつき奥の足と手前の足の２行。
- [音声同期の確認](measurements/sync-verification.json) では、書き出し後の音声と圧縮前のPCMをコマ位置に合わせ、前後100ミリ秒の相互相関で音ずれを調べた。本編と解説後半の各12区間、解説前半の６区間でずれは０サンプル。口の開き・幅・丸みも[口形の時系列](source/work/lips.json)と照合した。これは書き出し時の同期を調べた結果で、合成音声の自然さや口形の印象は別に試聴・目視した。
- 制作時間は [episode.json](../episode.json) の timings に工程別に記録。両方とも再圧縮せず48 MB以内に収まった。

## 再出力

source を作業用フォルダーへコピーし、その中で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 を作る。解説が48 MBを超えた場合のみ転送用の out/making-delivery.mp4 も作る。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。物語と音楽は第27回、声付き音声とリップシンクは第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、第27回で使用した２枚のシーン原画と第31回の背景にはOpenAIの画像生成を使用した。
- 第30回の顔のパラメーターは [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) のCubismMotionで計算した。全身の基礎は第31回で制作し、第32回で髪と浴衣の揺れを加えた。今回は指先の力と摩擦による布の変形、袖の接触を計算した。Cubism Editorの.cmo3や.moc3形式ではない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/narrate.py を実行する。男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/narrate.py)
