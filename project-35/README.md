# 第35回　花火のせいにして。 遊園地デート編　握り返す、指先の演技

最初は律から、２回目は澪から。会話に重ねて、手をつないだ二人が指に力を込める順番を入れ替えた。

## 映像と申告

| ファイル | 長さ・容量 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・32,114,669バイト | あり。澪と律の台詞、澪の笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・39,976,914バイト | あり。男性声Bの解説と本編の二人 | なし |

ともに縦1080×1920、30 fps、H.264 / AAC ステレオ48 kHz。解説前半は６工程を各５秒ずつ取り上げ、後半に本編を収録した。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とSHA-256](verification.json)

## 見どころ

[条件を切り替えて再生](inspect.html) ／ [静止画で比べる](../frames/comparison/hold.jpg) ／ [衝突の検査結果](measurements/contacts-qa.json)

確認用のHTMLは手元の絵を内蔵しており、保存したファイルをブラウザーで開けばオフラインでも再生できる。F540〜595の56コマを同じ倍率で描き直した。左を「衝突判定なし」または「握る力を10%に」に切り替え、右の本編設定と比較する。関節表示の水色は律、ピンクは澪。スライダーを左右キーで動かすと１コマずつ追える。

F は本編の冒頭を０としたコマ番号。解説動画では30秒を加算する。

| 本編 | 画面と演技 |
|---|---|
| F357〜398・11.90〜13.30秒 | 「今日は、袖じゃなくて……」の途中で、第33回の浴衣の袖に戻る。 |
| F462・15.40秒 | 視線が指先から律へ移る。「手、つないでもいい？」 |
| F530〜598・17.67〜19.97秒 | 律の「いいよ。」で手元に寄る。二人の指が初めて触れるのはF545。 |
| F578・19.27秒 → F584・19.47秒 | 最初の握りで、律の指示値が97%に達する。６コマ後に澪の指示値が79%に達する。 |
| F715〜749・23.83〜25.00秒 | 「帰り道も。」の余韻にもう一度手元を入れる。今度は澪が先に握り、律が応える。 |
| F750〜899・25.00〜30.00秒 | 「じゃあ、遠回りしよっか。」から、観覧車の前で手をつないだ全身へ引く。 |

## 手をつなぐ動きの設計

1. [腕と視線](source/motion.cjs) で手首の目標を決め、肩と手首からひじを逆算する。[原画と指の作画](source/hands.cjs) を手のひら、親指、人さし指、中指、薬指、小指に分ける。アップでは爪の照り、指の節、落ちる影を加える。
2. [動きの曲線](source/score.cjs) の ParamGrip を二人別々に指定する。０〜１の値で、指を曲げる駆動の強さを変える。狙った演技の順序は手で設定し、接触による指のずれと横滑りを計算で求めた。パーセントは各キャラクターの駆動の割合で、実測した握力やニュートン値には換算できない。
3. [指の計算](source/grasp.cjs) では各指の４点を３本のカプセルで結ぶ。画面の縦横に作画用の奥行きを加え、律の15本と澪の15本で225通りの最短距離を求める。１コマを６分割し、毎秒180回、ばねと減衰で位置を更新する。節の長さと反りを補正し、互いの指が食い込めば最近点の法線方向へ分配して押し戻す。横滑りの補正は法線方向の補正量の0.43倍まで。９回の反復後、接触だけを最大35回追加補正する。
4. [記録された動き](source/work/fingers.json) の位置を作画へ戻し、補正量に応じて指の腹の形や色を変える。画面上で指が重なって見える部分にも、モデル上の前後がある。判定の対象は二人の指の間だけ。同じ手の指同士、手のひら、袖には適用していない。
5. [手のレイヤー出力](source/keys.cjs) で [触れる](parts/hold-F545.psd) ／ [包む](parts/hold-F579.psd) ／ [握り返す](parts/hold-F735.psd) を書き出した。各1552×1060、透明背景、両手で12枚のラスターレイヤー。[一覧と描画位置](parts/index.json)。親指の上下関係や爪の描き込みを調べるための静止画で、動画の動きはソースと数値データで管理する。

## 表情と揺れ、カメラ、音声

- [公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) の [表情](https://docs.live2d.com/cubism-editor-tutorials/expression/) と [ターゲットの追従](https://docs.live2d.com/cubism-editor-tutorials/target-tracking-settings/) を参考にした。[顔の描画](source/cel.cjs) は目の輪郭で瞳を切り抜き、眉の位置をまぶたにも反映する。手と相手の顔を追う目線の計算は独自に実装した。
- [物理演算設定](https://docs.live2d.com/cubism-editor-tutorials/physical-calculation-settings/) を参考に、[２段の振り子](source/chains.cjs) を設定。CubismPhysicsに頭と胴の動きを渡し、毎秒60回計算した根元側・先端側の出力を前髪や衣装などの動きに加える。[髪と布の計算](source/wind.cjs) ／ [全身の描画](source/puppet.cjs)。[澪のモーション](source/Mio.motion3.json) ／ [律のモーション](source/Ritsu.motion3.json) ／ [澪の物理設定](source/Mio.physics3.json) ／ [律の物理設定](source/Ritsu.physics3.json)
- [Live2D『Beyond Creation』の紹介](https://www.live2d.jp/news/beyondcreation/) と [制作陣のインタビュー](https://www.inside-games.jp/article/2019/02/20/120604.html) を参考に、全身と手元のアップで描き込みを変えた。[カメラと合成](source/compose.cjs) では観覧車の光をぼかし、手を包む瞬間に腕時計の縁に光を入れた。[背景の制作記録](source/background.md) ／ [観覧車](source/wheel.cjs) ／ [回想](source/assets/memory.mp4)
- [台詞と母音](source/dialogue.json) を基に [口の開き・幅・丸み](source/sync.py) を求める。[三拍子の曲](source/assets/Music.wav) ／ [足音・衣擦れ・チャイム](foley.wav) ／ [声](voices-only.wav) ／ [音楽と効果音の生成](source/music.py) ／ [本編の音量調整](source/sound.py)
- [解説動画](source/lesson.cjs) は６つの場面で構成した。衝突と握りのグラフは記録値、振り子は揺れの方向を見せる模式図。[ナレーションの編集](source/mix.cjs) では６本目を再合成し、先頭を整えた。48 kHzで前半を1,440,000サンプルにそろえ、本編をつないだ。[比較ページの生成](source/inspect.cjs) ／ [比較画像の生成](source/compare.cjs)

## 検査と実測

- [指の記録](measurements/digits.csv) と [検査処理](source/qa.cjs)。F507〜899の393コマについて、各コマ末のカプセル間距離を別の計算法で検証した。補正を切った free では食い込みが最大8.0513 px、補正を入れた on では最大0.00001 px未満。weak は手首の軌道を保ったまま指の駆動だけを10%にした条件。どの距離もカメラで拡大する前の座標で、絵の輪郭同士の距離とは異なる。raw_load は反復中の補正量から得た指標。
- [全身の検査](measurements/motion-tests.json) ／ [衣装](measurements/wardrobe.csv) ／ [足の接地](measurements/motion-qa.json) ／ [律の関節](measurements/Ritsu-joints.csv) ／ [澪の関節](measurements/Mio-joints.csv)。900コマの固定点とF574以降の手首を検査した。
- [声と口形の照合](measurements/sync-verification.json)。元の音声に対してAAC復号後の時間差を調べ、本編と解説後半の各11区間、前半の６区間で０サンプルだった。澪47区間と律36区間の口形の設定も照合した。これは書き出しやパラメータの検査で、演技の自然さを数値化したものではない。
- [工程別の所要時間](../episode.json) はこの環境での実測。各動画は再圧縮せず48 MB以内に収まった。

## 再出力

source を作業用フォルダーへコピーし、その中で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 を作る。比較用の静止画とHTMLは work/hold.jpg と work/inspect.html、手のPSDは parts に出力する。比較用の手元は指定の順番で一括描画する。解説が48 MBを超えた場合のみ転送用の out/making-delivery.mp4 も作る。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。台詞10本と音楽は第34回から引き継いだ。日本語の解説６本は新規制作。澪の笑い声と合成話者は第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、第27回で使用した２枚のシーン原画と第34回の遊園地の背景にはOpenAIの画像生成を使用した。
- Live2D Cubism SDK for Webの [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5)  に含まれるCubismMotionとCubismPhysicsに、Node.jsでパラメータ配列を渡して計算した。描画は独自のCanvas処理。Cubism EditorとCoreレンダラーは使用していないため、.cmo3や.moc3は含まない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。台詞のタイミングを変更した場合は node rebuild.cjs --resample で口形とモーションを再計算する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/narrate.py を実行する。本編の台詞の再合成は空の作業コピーで [話者と設定](source/voice/duo.json) を使い、voice に同名の WAV がない状態で python -B -X utf8 voice/record.py duo を実行する。澪は cast122、律は cast269。解説の男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/narrate.py)
