# 第37回　花火のせいにして。遊園地デート編　目が合う、その少し前。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.38 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 75秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 41.80 MB | あり。Irodori-TTS 男性声Bの解説と本編の音声 | なし |

[台本](../script.md) ／ [解説の抜粋](../frames/comparison/making.jpg) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [検証結果](verification.json)

## Cubism Editorでモデルを動かす

WindowsのLive2D Cubism Editor 5.3.00 FREE版で作成。現在の横向きの立ち姿を基準に、２人とも３つのパラメータに絞った試作モデルです。

| 人物 | 編集用モデル | レイヤー原稿 | 30秒の試演用モーション | チケットに使った出力 |
|---|---|---|---|---|
| 澪 | [Mio.cmo3](models/Mio.cmo3) | [30枚](models/Mio.psd) | [Mio_study](models/Mio_study.motion3.json) | [澪](models/Mio_pose.png) |
| 律 | [Ritsu.cmo3](models/Ritsu.cmo3) | [28枚](models/Ritsu.psd) | [Ritsu_study](models/Ritsu_study.motion3.json) | [律](models/Ritsu_pose.png) |

1. Editorのモデリング画面で一人ずつ .cmo3 を開く。角度Ｚを −30、0、＋30 にすると、澪の顔の回転は −9°、0°、＋8°、律は −10°、0°、＋7° に変わる。視線は「目玉Ｙ」を −1〜1 で動かす。目の変化は小さいので顔を拡大する。「呼吸」は０〜１。足元を残して肩と頭を持ち上げる。
2. 試演する場合はアニメーションビューでモデルを配置し、30 fpsのシーンのモデルトラックに同じ名前の _study.motion3.json を読み込む。[公式の読み込み方法](https://docs.live2d.com/cubism-editor-manual/load-model-and-motion/)。[生成コード](source/pose-motion.cjs) で本編の頭の角度を可動範囲に収め、視線と呼吸を付けた。SDKで900コマずつ読み戻して値を点検した。[澪の範囲](measurements/Mio_study_check.json) ／ [律の範囲](measurements/Ritsu_study_check.json)。Editor上では各スライダーを手動で確認。モーションファイル自体のEditorへの読み戻しは未検証。
3. モデル内の目閉じと口開きは非表示の素材。まばたき、口パク、歩行、手つなぎ、布の動きは本編のプログラムで制御する。試演用モーションは３項目のみ。シーン全体の .can3 や組み込み用 .moc3 は含まない。

## モデルの制作記録

- [レイヤー作成](source/model.cjs) で横向きの私服姿を1120×2880 pxの透過PSDに分けた。[澪の配置](models/Mio.json) と [律の配置](models/Ritsu.json) はピクセル座標。PSDは各キャラクターの原稿で、原画の重なりを確認できる。
- [メッシュ自動生成](https://docs.live2d.com/cubism-editor-manual/mesh-edit/) で表示中のパーツに標準プリセットを適用。[律のメッシュ](source/work/mesh.jpg)。[デフォーマ自動生成](https://docs.live2d.com/cubism-editor-manual/auto-generation-of-deformer/) で全身を分けたあと、顔を傾けて髪や瞳がついてくるかを点検した。律の後ろ髪は左腕から顔へ移し、腕と靴も再分類した。[角度Ｚの左端](source/work/ritsuleft.jpg) ／ [右端](source/work/ritsuright.jpg)
- [澪の顔](source/work/mio.jpg) ／ [視線](source/work/gaze.jpg) ／ [澪の呼吸](source/work/breath.jpg) ／ [律の呼吸](source/work/ritsu.jpg)。Editorの画像書き出しで２人のポーズを53%の透過PNGにした。最後に現れるペアチケットの絵はこの２枚を合成した。解説の10〜25秒は操作画面の静止画を拡大・編集している。

## 本編の演技と撮影

本編の連続した芝居は、モデルと共通の絵を使い、SDKの計算結果と独自の関節・作画処理を組み合わせたもの。source直下の .motion3.json は本編の制御用で、独自のパラメータを含む。Editor用の試演データは models 内に分けた。

- [追加した動き](source/performance.cjs) は重心、肩、うなずき、顔の向き、目元の笑み、手のためらいの６項目。[体の動き](source/motion.cjs) で足を動かす８コマ前から腰を横へ移す。手を引く軌道に対し、手首を返す補正は４コマ遅れて入る。
- 本編のF249〜271で澪の左まぶたの開きが０に下がってから戻る。F357〜398は浴衣の回想。F402〜434で手を引き、F465付近で視線を律に戻す。F534で指が初めて触れる。F715〜749で握り返す様子をクローズアップし、F834から全身と題名を映す。解説では45秒を足す。

## 手をつなぐ動きの設計

1. [腕と視線](source/motion.cjs) で手首の目標を決め、肩と手首からひじを逆算する。[原画と指の作画](source/hands.cjs) を手のひら、親指、人さし指、中指、薬指、小指に分ける。アップでは爪の照り、指の節、落ちる影を加える。
2. [動きの曲線](source/score.cjs) の ParamGrip を二人別々に指定する。０〜１の値で、指を曲げる駆動の強さを変える。狙った演技の順序は手で設定し、接触による指のずれと横滑りを計算で求めた。指示値は各キャラクターの駆動の割合で、実測した握力やニュートン値には換算できない。
3. [指の計算](source/grasp.cjs) では各指の４点を３本のカプセルで結ぶ。画面の縦横に作画用の奥行きを加え、律の15本と澪の15本で225通りの最短距離を求める。１コマを６分割し、毎秒180回、ばねと減衰で位置を更新する。節の長さと反りを補正し、互いの指が食い込めば最近点の法線方向へ分配して押し戻す。横滑りの補正は法線方向の補正量の0.43倍まで。９回の反復後、接触だけを最大35回追加補正する。
4. [記録された動き](source/work/fingers.json) の位置を作画へ戻し、補正量に応じて指の腹の形や色を変える。画面上で指が重なって見える部分にも、モデル上の前後がある。判定の対象は二人の指の間だけ。同じ手の指同士、手のひら、袖には適用していない。

## 表情と揺れ、カメラ、音声

- [公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) の [表情](https://docs.live2d.com/cubism-editor-tutorials/expression/) と [ターゲットの追従](https://docs.live2d.com/cubism-editor-tutorials/target-tracking-settings/) を参考にした。[顔の描画](source/cel.cjs) は目の輪郭で瞳を切り抜き、眉の位置をまぶたにも反映する。手と相手の顔を追う目線の計算は独自に実装した。
- [物理演算設定](https://docs.live2d.com/cubism-editor-tutorials/physical-calculation-settings/) を参考に、[２段の振り子](source/chains.cjs) を設定。CubismPhysicsに頭と胴の動きを渡し、毎秒60回計算した根元側・先端側の出力を前髪や衣装などの動きに加える。[髪と布の計算](source/wind.cjs) ／ [全身の描画](source/puppet.cjs)。[澪のモーション](source/Mio.motion3.json) ／ [律のモーション](source/Ritsu.motion3.json) ／ [澪の物理設定](source/Mio.physics3.json) ／ [律の物理設定](source/Ritsu.physics3.json)
- [Live2D『Beyond Creation』の紹介](https://www.live2d.jp/news/beyondcreation/) と [制作陣のインタビュー](https://www.inside-games.jp/article/2019/02/20/120604.html) を参考に、全身と手元のアップで描き込みを変えた。[カメラと合成](source/compose.cjs) では観覧車の光をぼかし、手を包む瞬間に腕時計の縁に光を入れた。[背景の制作記録](source/background.md) ／ [観覧車](source/wheel.cjs) ／ [回想](source/assets/memory.mp4)
- [台詞と母音](source/dialogue.json) を基に [口の開き・幅・丸み](source/sync.py) を求める。[三拍子の曲](source/assets/Music.wav) ／ [足音・衣擦れ・チャイム](foley.wav) ／ [声](voices-only.wav) ／ [音楽と効果音の生成](source/music.py) ／ [本編の音量調整](source/sound.py)
- [解説動画](source/lesson.cjs) は９場面。グラフは本編の動きの制御値で、表情を画像から測定したものではない。笑顔の左右の映像は別々のカットから抜粋し、グラフのみ共通の時間軸で表示した。[ナレーション編集](source/mix.cjs) では48 kHzで前半を2,160,000サンプルにそろえ、本編をつないだ。

## 検査と実測

- [指の記録](measurements/digits.csv) と [検査処理](source/qa.cjs)。F507〜899の393コマについて、各コマ末のカプセル間距離を別の計算法で検証した。補正を切った free では食い込みが最大8.0513 px、補正を入れた on では最大0.00001 px未満。weak は手首の軌道を保ったまま指の駆動だけを10%にした条件。どの距離もカメラで拡大する前の座標で、絵の輪郭同士の距離とは異なる。raw_load は反復中の補正量から得た指標。
- [全身の検査](measurements/motion-tests.json) ／ [衣装](measurements/wardrobe.csv) ／ [足の接地](measurements/motion-qa.json) ／ [律の関節](measurements/Ritsu-joints.csv) ／ [澪の関節](measurements/Mio-joints.csv)。900コマの固定点とF574以降の手首を検査した。
- [声と口形の照合](measurements/sync-verification.json)。元の音声に対してAAC復号後の時間差を調べ、本編と解説後半の各11区間、前半の９区間で０サンプルだった。澪47区間と律36区間の口形の設定も照合した。これは書き出しやパラメータの検査で、演技の自然さを数値化したものではない。
- [工程別の所要時間](../episode.json) はこの環境での実測。各動画は再圧縮せず48 MB以内に収まった。

## 再出力

source と models を並べて作業用フォルダーへコピーし、source 内で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 を作る。本編では隣の models に書き出した２枚のポーズを参照する。試演モーションを作り直す場合は node pose-motion.cjs を別途実行する。解説が48 MBを超えた場合のみ転送用の out/making-delivery.mp4 も作る。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。台詞10本と音楽は第34回から引き継いだ。日本語の解説９本は新規制作。澪の笑い声と合成話者は第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、第27回で使用した２枚のシーン原画と第34回の遊園地の背景にはOpenAIの画像生成を使用した。
- Live2D Cubism SDK for Webの [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5)  に含まれるCubismMotionとCubismPhysicsに、Node.jsでパラメータ配列を渡して計算した。連続動作の描画は独自のCanvas処理。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。台詞のタイミングを変更した場合は node rebuild.cjs --resample で口形とモーションを再計算する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。本編の台詞の再合成は空の作業コピーで [話者と設定](source/voice/duo.json) を使い、voice に同名の WAV がない状態で python -B -X utf8 voice/record.py duo を実行する。澪は cast122、律は cast269。解説の男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/preview.py)
