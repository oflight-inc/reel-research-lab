# 第40回　花火のせいにして。遊園地デート編　伝わるぬくもり。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.58 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 85秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.64 MB | あり。Irodori-TTS男性声Bと本編の声 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [衝突判定の有無](../frames/comparison/hand.jpg) ／ [解説9場面](../frames/comparison/making.jpg) ／ [形式とハッシュ](verification.json)

## [二人の手を動かす](touch-live.html)

操作版は、つなぐ側の手だけを切り出したオフラインのHTML。ファイルをブラウザーで開く。必要なプログラム、原画、手首の目標位置を埋め込んであり、通信は不要。上部の fps は描画の回数、steps/s は物理計算の回数。どちらも直近の実測値を表示する。

- 「手を離す」を押し、絵を左へドラッグして距離を縮める。縦に動かすと触れる位置が変わる。「関節を表示」で指の節と負荷の大きい点を確認できる。
- 「握り返す」で手をつなぐ。澪の握力を固定し、律の強さを変える。負荷は接触した結果で、握る強さの設定値とは区別して表示する。
- 「衝突判定」を外すと接触の補正が止まる。「反力を返す」を外すと指から手首に伝わる動きと指の負荷に応じた曲げの調整が止まる。値を戻すときは両方をオンにする。「本編の動きを試す」で自動再生に戻る。
- 「演技を記録する」を押すと、14.17秒地点から本編用の手首の軌道に沿って15.8秒分を再演する。この間は、操作した項目だけを上書きする。冒頭で両手が大きく離れ、途中から画面内に入る。「記録を保存」で操作がJSONになる。録画中にタブを隠すと進行が止まる場合がある。

## 本編の見どころ

| 本編 | 画面と演技 |
|---|---|
| 17.40秒、F522 | 律の「いいよ。」に合わせて手元に寄る。 |
| 18.53秒、F556 | [親指が初めて触れる](../frames/video_f0556.jpg)。いったん離れ、F562から接触が続く。 |
| 19.37秒、F581 | [律が手を包む](../frames/video_f0581.jpg)。握るときに相手の手首が少し引ける。 |
| 23.57秒、F707以降 | 「帰り道も。」の語尾で手に寄る。[澪が握り返す](../frames/video_f0732.jpg) と律が応える。 |

フレームは0始まり。解説の後半で見る場合は55秒を加える。[握る強さの比較](../frames/comparison/strength.jpg) は同一の手首目標と澪の入力59％に対し、律の強さを上で18％に固定し、下で18〜95％に変えている。[手首の比較](../frames/comparison/wrist.jpg) は握る入力を共通にし、上だけ負荷を手首や指に戻す処理を切った。手首の数値は横方向へ引けた距離。

## モデルと物理計算

[二人のシーン](models/Aftertouch.can3) は同じ場所にある [律](models/Ritsu40.cmo3) と [澪](models/Mio40.cmo3) を参照する。Windows版 Live2D Cubism Editor 5.3.00 FREEで、納品用フォルダーからシーン「伝わるぬくもり」を開き、[最初の握り](source/work/tracks40.jpg) と [握り返し](source/work/reply40.jpg) を確認した。Enterで再生と停止。各人18項目、配置と倍率も合わせて10,157キー。人物のみ、背景は透明、無音。音付きで編集する場合は [台詞と音楽](source/scene/Voices.wav) を先頭に置く。

- **入力**　[演技の元データ](source/acting.json) を [simulate.cjs](source/simulate.cjs) で補正。[手首の軌道](source/work/wrists.json) と [physics.cjs](source/physics.cjs) の score 関数が本編の入力。握る強さは演出用の0〜1。指の目標角、追従するばねの強さ、減衰を変え、指ごとに異なる応答を与える。
- **接触**　1/120秒ごとに30本のカプセル形状で10本の指を近似し、指同士405組と相手の手のひらとの90組を検査候補にする。節の長さ、接触の押し戻しと横滑りを反復して補正。摩擦係数は0.43。相手との接触で押し戻した量から負荷を求め、平滑化後に手首の水平・上下の変位、回転、指の曲がりへ戻す。ニュートンやキログラムの測定値には対応しない。
- **操作版**　[抽出処理](source/mesh.py) が本作のモデルから13パーツの三角形、UV、画像を取得する。[描画処理](source/draw.cjs) で指1本あたり34頂点の位置を更新する。本編と共通の計算をブラウザー内で実行。腕と背景は操作用に簡略化した。初期状態ではF520〜769の入力を繰り返す。
- **映像版**　入力は演出用に指定し、同じ計算を30fpsの時計に合わせ、1コマあたり4ステップ実行。F426〜899を記録し、F435からつなぐ側の手を分割パーツで表示する。計算した各指の変形と手首の動きはモデルとシーンに保存。[対応表](source/curves.json) の ParamIndexPose、ParamMiddlePose、ParamRingPose、ParamLittlePose、ParamThumbPose、ParamPalmPose は姿勢の番号。Editor内でキーだけを変更しても接触は自動更新されない。衝突形状が簡略化されているので、指の輪郭が画面で重なることがある。

## 計測と検証

[本編](source/work/contact.json) ／ [判定なし](source/work/free.json) ／ [手首への反力なし](source/work/fixed.json) ／ [測定結果](source/work/physics.json)

本編の入力で474コマ、1,896ステップを記録。Node.jsでの物理計算時間は描画とリグの生成を除き平均2.058ミリ秒、最大6.234ミリ秒。1コマ33.33ミリ秒を超えた回数は0。ブラウザーでの描画性能は端末による。出力コマに残った計算形状の最大の食い込みは判定ありで0.000027 px（F850）、判定なしで12.457021 px（F732）。それぞれ別の時刻の最大値で、pxは撮影前の幅1080の空間の単位。

[操作テスト](source/test-live.cjs) はHTMLに埋め込んだ実装をNode.jsとCanvasのテスト環境で動かす。ドラッグ、接触、手を離す動き、反力の切替、記録を確認。[別テイク](source/work/sample-take.json) の全474コマで記録時と再計算時の40関節が一致し、律の手首の引きが本編と0.01 px以上違うコマは339。[検証結果](source/work/test-live.json)。この別テイクからモデルとシーンを再生成できることも確認した。ブラウザーでの実機表示は未確認。

## 再現手順

作業コピーを使う。Windows、Node.js、npm、Python 3.11以降、NumPy、FFmpeg、ffprobe、游明朝、游ゴシックを使用。各コマンドは project/source で実行する。

1. `npm ci` で [依存関係](source/package-lock.json) を用意する。収録済みのモデルを使う場合は手順3へ。
2. `node rebuild.cjs --rig --live` で本編と同じ入力を実時間で再計算し、[原稿とモデル](base/) から [追加原画](source/art.cjs)、[手の変形](source/contact.py)、[リグ](source/rigging.py)、[タイムライン](source/scene.py) を再構成する。待ち時間なしで同じ動きを作る場合は --live を外す。[ひな形](source/scene/Stage.can3) はEditorで作成。自作ファイルのコピーにキーを格納する処理は今回の素材に限定して検証した。操作版は [組み立て処理](source/pack.cjs) で work/touch-live.html に出力する。
3. models/Aftertouch.can3 または手順2の source/rev2/Aftertouch.can3 を開き、ファイルの「画像/動画書き出し」から「静止画（連番）」を選択。全範囲、720×1280、高品質PNG、3桁、フレーム番号に合わせる。source/ink に pair.png の名前で pair_000.png〜pair_899.png を出力する。連番は再出力可能なので納品には含めていない。
4. `node rebuild.cjs` で [本編](source/compose.cjs)、[解説](source/lesson.cjs)、[音の接続](source/mix.cjs)、[検証](source/verify_sync.py) を順に実行する。人物を1080×1920に拡大し、夜景と観覧車、光、影、字幕、音を合成。動画は out に保存する。解説は55秒の作成手順の後に30秒の本編をつないだ。
5. 別の動きを作るには、手順2で `node rebuild.cjs --rig --tape work/sample-take.json` を実行する。手順3で連番を再出力し、手順4も `node rebuild.cjs --tape work/sample-take.json` を使う。自分の記録を使う場合は両方のJSONのパスを変更する。解説の原稿、表示数値、Editor画像は本編の決定稿向けのため、別テイクを解説するときはこれらも調整する。

[検査結果](measurements/sync-verification.json) はシーンのキーを直線補間して元の開口量と比較し、音声は書き出したAACを48 kHzに戻して原音と相互相関を取ったもの。各セリフと笑い声、解説9本の音声の遅れは検査上0サンプル。口の自然さ自体を測った値ではない。[本編の合成時間](measurements/film.txt) と [解説の合成時間](measurements/making.txt) は秒単位。Editorの連番出力時間は含まない。

## 素材と出典

- 第27回の澪と律の原画、第34回の私服、遊園地、ワルツと台詞、第37回のPSD、モデル、動作データ、音のミックスを使用。澪の初期設定画はComfyUIとIllustrious-XL-v0.1、人物原画と背景はOpenAIの画像生成を使用。第38回の演技データと第39回の手の原画を継承。各指の作画、観覧車の回転、効果音、音楽はシリーズ用の自作。2本とも有料プロモーションなし。
- [Live2D公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) と [Beyond Creation](https://www.live2d.jp/news/beyondcreation/) を参考にした。制作ファイルの格納形式は [StretchyStudioのCAFF出力コード](https://github.com/MangoLion/stretchystudio/blob/master/docs/live2d-export/scripts/caff_packer.py) を参照し、今回の自作ファイル用に [読み書き処理](source/project.py) を作成。Editor本体、SDK、外部のキャラクターモデルは同梱していない。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。音声合成処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[ライセンスとクレジット](source/voice/LICENSES/NOTICE)。本編の声は澪 cast122、律 cast269。解説は新たに合成した男性声B、take89、steps 20、weight 3.0、style 4.2。収録済み音声を使用すれば再合成は不要。再合成時は source の親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。
