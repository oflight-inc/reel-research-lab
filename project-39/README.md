# 第39回　花火のせいにして。遊園地デート編　指先の返事。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.49 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 85秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.03 MB | あり。Irodori-TTS男性声Bと本編の声 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [衝突判定の有無](../frames/comparison/hand.jpg) ／ [解説9場面](../frames/comparison/making.jpg) ／ [形式とハッシュ](verification.json)

## 手元の見どころ

[比較画面を開く](hand-study.html) と、指の動きを同じ時刻で比較できる。通信は不要。上下にドラッグして角度を変える。フレームは0始まり。解説の本編部分は以下の時刻に55秒を加える。

| 本編 | 動作 |
|---|---|
| 17.40秒、F522 | 「いいよ。」で手元に寄る。手首の速度を落としてから近づける。 |
| 18.50秒、F555 | 律の中指と澪の薬指が初めて触れる。親指は中指より約0.26秒遅れて曲がり始める。 |
| 19.37秒、F581 | 指が手のひらに沿う。第38回の一枚絵を差し替える方式から、指ごとに変形させる方式へ変更。 |
| 23.80秒、F714から | 「帰り道も。」の語尾で二度目の手元のカット。律がゆるめた手を澪が握り返す。 |

## Cubismで動きを確認する

1. Windows版 Live2D Cubism Editor 5.3.00 FREEで [Fingertips.can3](models/Fingertips.can3) を開く。[澪](models/Mio39.cmo3) と [律](models/Ritsu39.cmo3) は同じフォルダーに置く。シーン名は「握り返すとき」。Enterで再生・停止。参照先を聞かれた場合は同じフォルダーの同名のモデルを指定する。
2. [編集画面](source/work/tracks39.jpg) のようにトラックを展開。「Live2D パラメータ」の人差し指〜親指と手のひらを確認する。[接触](source/work/first39.jpg) ／ [握り返し](source/work/reply39.jpg)。各人の18項目を動かし、位置と倍率を含むシーン全体で9,433点のキーを使用。
3. 720×1280、30 fps、0〜899フレーム。人物を透過で出力するため、背景と音は後で合成した。音付きで編集するときは先頭に [Voices.wav](source/scene/Voices.wav) を置く。台詞、効果音、音楽を含む。口のキーは話者別に作成済み。
4. つなぐ側の手のみF435から分割パーツが見える。ParamIndexPose、ParamMiddlePose、ParamRingPose、ParamLittlePose、ParamThumbPose、ParamPalmPose は姿勢の連番。[対応表](source/curves.json) の各配列から出力フレームが分かる。物理計算は事前に行い、34頂点ずつの各指と手のひらに変形を記録した。Editor上でキーを変更しても、相手の指は自動で反応しない。

## 衝突と握り方を検証する

[シミュレーション](source/simulate.cjs) はF426〜899。30 fpsの1コマを6分割し、180 Hzで動かす。指の節は両端が丸いカプセル形状で近似。親指の付け根を含めて各指3節、計30本。手のひらは片手3本。指同士405組と相手の手のひらとの90組が検査候補。目標の曲げ方へ近づけるばね、速度の減衰、節の長さ、接触時の押し戻し、摩擦係数0.45を使う。位置の拘束を反復して解く。握りの入力は演出用の相対値で、実測した力には対応しない。

| 条件 | 各出力フレームのうち、計算形状の最大の食い込み | 発生フレーム |
|---|---:|---:|
| [衝突判定なし](source/work/free.json) | 12.448537 px | 727 |
| [本編と同じ衝突判定あり](source/work/contact.json) | 0.054643 px | 824 |
| [指を同時に曲げる条件](source/work/together.json) | 0.054394 px | 824 |

[集計](source/work/physics.json)。上の最大値はそれぞれの条件で全区間を調べた値。pxはカメラで寄る前の幅1080の仮想空間における単位。立体を画面に投影すると、前後に離れた指が重なって見えることがある。衝突形状と作画の縁にも差がある。初期の動きは [acting.json](source/acting.json)、手首の補正後は [stage.json](source/stage.json)、撮影位置は [camera.json](source/camera.json)。

## 再現手順

作業コピーの project/source で実行する。Windows、Node.js、npm、Python 3.11以降、NumPy、FFmpeg、ffprobe、游明朝、游ゴシックを使用。

1. `npm ci` で [依存関係](source/package-lock.json) を用意する。同梱のモデルから書き出す場合は手順3へ。
2. 動作を再計算するには `node rebuild.cjs --rig`。[前段階の原稿とモデル](base/) から [各指の作画](source/art.cjs)、[パーツの追加](source/contact.py)、[変形](source/rigging.py)、[タイムライン](source/scene.py) を構築する。手の軌道と握りは simulate.cjs の shape 関数とその直前で調整できる。[ひな形](source/scene/Stage.can3) はEditorで作成。自作ファイルのコピーにキーを格納する処理は5.3.00で今回の素材に限って検証した実験用。比較画面の再生成は `node study.cjs` で work/hand-study.html に出力する。
3. models/Fingertips.can3 または手順2の source/rev2/Fingertips.can3 を開く。ファイルの「画像/動画書き出し」から「静止画（連番）」を選択。全範囲、高品質PNG、3桁、フレーム番号に合わせる。source/ink に pair.png の名前で pair_000.png〜pair_899.png を出力する。連番は納品対象から省いた。
4. `node rebuild.cjs` で [本編](source/compose.cjs)、[解説](source/lesson.cjs)、[音の接続](source/mix.cjs)、[検証](source/verify_sync.py) を実行する。人物を1080×1920に拡大し、観覧車、光、影、字幕、タイトル、音を合成。完成ファイルは out に保存する。解説の前半55秒にはEditorの作業画面と計算データから作った図を使用。後半30秒は本編。

[検査結果](measurements/sync-verification.json) はシーンのキーを直線補間して元の開口量と比較し、音声は書き出したAACを48 kHzに戻して原音と相互相関を取ったもの。各セリフと笑い声、解説9本の音声の遅れは検査上0サンプル。口の自然さ自体を測った値ではない。[本編の合成時間](measurements/film.txt) と [解説の合成時間](measurements/making.txt) は秒単位。Editorの連番出力時間は含まない。

## 素材と出典

- 第27回の澪と律の原画、第34回の私服、遊園地、ワルツと台詞、第37回のPSD、モデル、動作データ、音のミックスを使用。澪の初期設定画はComfyUIとIllustrious-XL-v0.1、人物原画と背景はOpenAIの画像生成を使用。第38回の演技と比較用フレームも使用。各指の作画、観覧車の回転、効果音、音楽はシリーズ用の自作。2本とも有料プロモーションなし。
- [Live2D公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) と [Beyond Creation](https://www.live2d.jp/news/beyondcreation/) を参考にした。制作ファイルの格納形式は [StretchyStudioのCAFF出力コード](https://github.com/MangoLion/stretchystudio/blob/master/docs/live2d-export/scripts/caff_packer.py) を参照し、今回の自作ファイル用に [読み書き処理](source/project.py) を作成。Editor本体、SDK、外部のキャラクターモデルは同梱していない。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。音声合成処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[ライセンスとクレジット](source/voice/LICENSES/NOTICE)。本編の声は澪 cast122、律 cast269。解説は新たに合成した男性声B、take89、steps 20、weight 3.0、style 4.2。収録済み音声を使用すれば再合成は不要。再合成時は source の親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。
