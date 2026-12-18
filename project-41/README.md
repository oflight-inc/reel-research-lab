# 第41回　花火のせいにして。遊園地デート編　手と手の合図。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.59 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 85秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.42 MB | あり。Irodori-TTS男性声Bと本編の声 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [中指の曲げとしなり](../frames/comparison/hand.jpg) ／ [解説9場面](../frames/comparison/making.jpg) ／ [形式とハッシュ](verification.json)

## まず、二人の手を動かす

1. [GripPair41.cmo3](models/GripPair41.cmo3) を Live2D Cubism Editor のモデリング画面で開く。手元用のこのファイルは一つだけ開き、選択したままにする。同名の制作版をすでに開いている場合はそのタブを選ぶ。全身用のシーンは下記を参照。
2. Editor の「ファイル」→「外部アプリケーション連携設定」でポート 22033 の横をオンにする。「リモート接続を許可」はオフのまま。[設定位置](../frames/comparison/settings.jpg)
3. このPCで [操作版](GripLink41.html) をブラウザーで開き「Cubism に接続」を押す。Editor の設定一覧に現れる「Mio Ritsu Grip 41」の「許可」にチェックを入れる。設定を閉じ、両画面を並べて「接続中」と応答件数を確認する。
4. 「手を離す」から「そっと触れる」「握り返す」の順に試す。終わったら「切断」を押す。ほかのアプリで使っていない場合は、Editorの連携スイッチもオフに戻せる。

通信先は同じPCの `ws://127.0.0.1:22033` のみ。接続ボタンを押すまで通信しない。アプリは認証トークンを保存しないので、再接続時には許可を確認する。APIへの書き込み対象を、選択した GripPair41 の専用パラメータに限定した。操作中に対象モデルを切り替えるときは先に切断する。自動保存やシーンへの自動キー打ちは行わない。

### キーボードで動かす方法

ブラウザーのローカル接続が制限される場合はこの方法を使う。上記の1、2を済ませ、Node.js 22.14.0 で `project/source` を作業場所にして `node direct.cjs` を実行。3と同じ名前を許可する。操作版と同時に起動しない。手元の再演では準備計算の約3秒後に送信が始まる。以下はターミナルに入力するキー。

| キー | 操作 |
|---|---|
| 1〜5 | 離す、近づく、そっと、強く、澪が握り返す |
| A と S ／ J と K | 律 ／ 澪の握る強さを5ポイントずつ下げる、上げる |
| 左右の矢印 | 二人の手を近づける、離す |
| 0 ／ Q | 再演に戻る ／ 切断して終了 |

[キーボード版](source/direct.cjs) は追加パッケージ不要。`node direct.cjs --check` は接続せずに380コマの送信値を [実測ログ](source/work/ws-film.json) と比較する。入力表の丸めによる差は最大約0.00001。キーボード版の入力計算と操作用HTMLはオフライン試験、実機連携は共通の [APIクライアント](source/editor.cjs) と [送受信テスト](source/probe.cjs) で確認した。ブラウザーでの実表示と接続、キー操作中の実機表示は未確認。

### ブラウザーの操作と記録

[操作版](GripLink41.html) は単体でも動作する。fps は描画の回数、steps/s は物理計算の回数を示す。

- 「手を離す」を押し、絵を左へドラッグして距離を縮める。縦に動かすと触れる位置が変わる。「関節を表示」で指の節と負荷の大きい点を確認できる。
- 「握り返す」で手をつなぐ。澪の握力を固定し、律の強さを変える。負荷は接触した結果で、握る強さの設定値とは区別して表示する。
- 「衝突判定」を外すと接触の補正が止まる。「反力を返す」を外すと指から手首に伝わる動きと指の負荷に応じた曲げの調整が止まる。値を戻すときは両方をオンにする。「本編の動きを試す」で自動再生に戻る。
- 「演技を記録する」を押すと、14.17秒地点から本編用の手首の軌道に沿って15.8秒分を再演する。この間は、操作した項目だけを上書きする。冒頭で両手が大きく離れ、途中から画面内に入る。「記録を保存」で操作がJSONになる。録画中にタブを隠すと進行が止まる場合がある。

## 本編の見どころ

| 本編 | 画面と演技 |
|---|---|
| 17.40秒、F522 | 律の「いいよ。」に合わせて手元に寄る。 |
| 18.57秒、F557 | [最初の接触を検出](../frames/video_f0557.jpg)。いったん離れ、F561から接触が続く。 |
| 19.37秒、F581 | [律が手を包む](../frames/video_f0581.jpg)。握るときに相手の手首が少し引ける。 |
| 23.57秒、F707以降 | 「帰り道も。」の語尾で手に寄る。[澪が握り返す](../frames/video_f0732.jpg) と律が応える。 |

フレームは0始まり。解説の後半で見る場合は55秒を加える。手首の値は水平に引けた距離を表し、単位は撮影前の幅1080の空間での px。

## 手元モデルと全身モデル

[手元モデル](models/GripPair41.cmo3) は [二人の手のパーツ](source/joint.py) をまとめて新たに構成した。指10本の各メッシュの動きを手首に対する局所座標へ移し、[サンプル](source/reduce.cjs) から [主成分を2個ずつ抽出](source/pair.py) した。第1成分を曲げ、第2成分をしなりと呼んでいる。これらは形の近似で、関節の角度そのものではない。指の20項目と、左右の間隔、上下の差、手首ごとの角度の4項目で操作する。手元の中心は固定。前腕は操作用に描き足している。

[全身シーン](models/Signal.can3) は同じ場所にある [律](models/Ritsu41.cmo3) と [澪](models/Mio41.cmo3) を参照する。Windows版 Live2D Cubism Editor 5.3.00 FREEで、納品用のシーン「手と手の合図」を開いて人物を出力した。[開いた画面](source/work/scene41.jpg)。各人18項目、配置と倍率も合わせて10,154キー。人物のみ、背景は透明、無音。音付きで編集する場合は [台詞と音楽](source/scene/Voices.wav) を先頭に置く。参照が切れた場合は作業コピーの source で `python -B -X utf8 relocate.py --local` を実行し、シーンの参照先を現在の配置に直して開く。

- **入力**　[演技の元データ](source/acting.json) を [simulate.cjs](source/simulate.cjs) で補正。[手首の軌道](source/work/wrists.json) と [physics.cjs](source/physics.cjs) の score 関数が本編の入力。握る強さは演出用の0〜1。指の目標角、追従するばねの強さ、減衰を変え、指ごとに異なる応答を与える。
- **接触**　1/120秒ごとに30本のカプセル形状で10本の指を近似し、指同士405組と相手の手のひらとの90組を検査候補にする。節の長さ、接触の押し戻しと横滑りを反復して補正。摩擦係数は0.43。相手との接触で押し戻した量から負荷を求め、平滑化後に手首の水平・上下の変位、回転、指の曲がりへ戻す。ニュートンやキログラムの測定値には対応しない。
- **操作版**　[抽出処理](source/mesh.py) が本作のモデルから13パーツの三角形、UV、画像を取得する。[描画処理](source/draw.cjs) で指1本あたり34頂点の位置を更新する。本編と共通の計算をブラウザー内で実行。腕と背景は操作用に簡略化した。初期状態ではF520〜769の入力を繰り返す。
- **映像版**　入力は演出用に指定し、同じ計算を30fpsの時計に合わせ、1コマあたり4ステップ実行。F426〜899を記録し、F435からつなぐ側の手を分割パーツで表示する。計算した各指の変形と手首の動きはモデルとシーンに保存。[対応表](source/curves.json) の ParamIndexPose、ParamMiddlePose、ParamRingPose、ParamLittlePose、ParamThumbPose、ParamPalmPose は姿勢の番号。Editor内でキーだけを変更しても接触は自動更新されない。衝突形状が簡略化されているので、指の輪郭が画面で重なることがある。

## 直接連携の実測

Node.js 22.14.0から、実際に起動したCubism Editorへ接続した。連携設定で許可を受けたあと、モデルとパラメータIDを照合。SetParameterValuesを使い、各姿勢を27回送って最後に140ミリ秒待ち、GetParameterValuesで読み戻した。下の5姿勢すべて、24項目が送信値と一致した。表の数値は律、澪の順。

| 状態 | 握力入力 | 手を離す距離 | 受信画面 | 数値 |
|---|---|---|---|---|
| 離す | 0%、0% | 89 px | [画面](source/work/apart.jpg) | [ログ](source/work/ws-apart.json) |
| 近づく | 20%、25% | 14 px | [画面](source/work/touch.jpg) | [ログ](source/work/ws-touch.json) |
| そっと | 22%、30% | 0 px | [画面](source/work/soft.jpg) | [ログ](source/work/ws-soft.json) |
| 強く | 91%、73% | 0 px | [画面](source/work/firm.jpg) | [ログ](source/work/ws-firm.json) |
| 澪が握り返す | 51%、99% | 0 px | [画面](source/work/reply.jpg) | [ログ](source/work/ws-reply.json) |

[連続送信](source/work/ws-film.json) ではF520〜899の380回を送った。[再生中の手元](source/work/playing41.jpg)。初回応答から最終応答まで12.648秒。1回の平均応答は2.481ミリ秒。これは送信からAPI応答までで、画面が描き替わるまでの時間は含まない。

各送信の応答から約18ミリ秒後に読み戻す検査を6か所で行った。F529、557、583、735、899 は全項目一致。F708 の読み戻しは F707 と全項目一致し、F708 との差の最大値は0.07095。全コマの表示を保証する測定ではない。実機で再測定する場合は作業コピーの source で `npm ci` を済ませて `node probe.cjs film` を実行。モデルと許可は上記と共通。再測定時は作業コピー内の該当ログが置き換わる。

## 動きの検証

[本編](source/work/contact.json) ／ [判定なし](source/work/free.json) ／ [反力なし](source/work/fixed.json) ／ [計算時間](source/work/physics.json)

本編用に474コマ、1,896ステップを記録。Node.jsの物理計算は1コマあたり平均2.452ミリ秒、最大18.049ミリ秒。描画、キー生成、通信は除く。出力コマで計測した形状の重なりは判定あり最大0.000057 px（F726）、なし最大12.380075 px（F742）。簡略化した衝突形状に対する数値であり、絵の輪郭とは差がある。

[操作テスト](source/test-live.cjs) はHTMLに埋め込んだ実装をNode.jsとCanvasで実行。ドラッグ、接触、手を離す動き、反力の切り替え、送信値の計算、記録を確認した。[別テイク](source/work/sample-take.json) の全474コマで記録時と再計算時の関節位置が一致した。律の手首の引きが本編と0.01 px以上違うコマは340。[検証結果](source/work/test-live.json)

## 再現手順

作業コピーを使う。Windows、Node.js 22.14.0、npm、Python 3.11以降、NumPy、FFmpeg、ffprobe、游明朝、游ゴシックを使用。各コマンドは project/source で実行する。

1. `npm ci` で [依存関係](source/package-lock.json) を用意する。収録済みのモデルを使う場合は手順3へ。
2. `node rebuild.cjs --rig --live` で本編と同じ入力を実時間で再計算し、[原稿とモデル](base/) から [追加原画](source/art.cjs)、[手の変形](source/contact.py)、[リグ](source/rigging.py)、[タイムライン](source/scene.py) を再構成する。待ち時間なしで同じ動きを作る場合は --live を外す。[ひな形](source/scene/Stage.can3) はEditorで作成。自作ファイルのコピーにキーを格納する処理は今回の素材に限定して検証した。操作版は [組み立て処理](source/pack.cjs) で work/GripLink41.html に出力する。手元用の新しいモデルは live/GripPair41.cmo3 に出力する。操作版とモデルは同時に更新する。納品データの作業コピーを使ってモデルと全身シーンを再生成し、24項目と10,154キーを確認済み。
3. models/Signal.can3 または手順2の source/rev2/Signal.can3 を開き、ファイルの「画像/動画書き出し」から「静止画（連番）」を選択。全範囲、720×1280、高品質PNG、3桁、フレーム番号に合わせる。source/ink に pair.png の名前で pair_000.png〜pair_899.png を出力する。連番は再出力可能なので納品には含めていない。
4. `node rebuild.cjs` で [本編](source/compose.cjs)、[解説](source/lesson.cjs)、[音の接続](source/mix.cjs)、[検証](source/verify_sync.py) を順に実行する。人物を1080×1920に拡大し、夜景と観覧車、光、影、字幕、音を合成。動画は out に保存する。解説は55秒の作成手順の後に30秒の本編をつないだ。
5. 別の動きを作るには、手順2で `node rebuild.cjs --rig --tape work/sample-take.json` を実行する。手順3で連番を再出力し、手順4も `node rebuild.cjs --tape work/sample-take.json` を使う。自分の記録を使う場合は両方のJSONのパスを変更する。解説の原稿、表示数値、Editor画像は本編の決定稿向けのため、別テイクを解説するときはこれらも調整する。

[検査結果](measurements/sync-verification.json) はシーンのキーを直線補間して元の開口量と比較し、音声は書き出したAACを48 kHzに戻して原音と相互相関を取ったもの。各セリフと笑い声、解説9本の音声の遅れは検査上0サンプル。口の自然さ自体を測った値ではない。[本編の合成時間](measurements/film.txt) と [解説の合成時間](measurements/making.txt) は秒単位。Editorの連番出力時間は含まない。

## 素材と出典

- [外部アプリケーション連携](https://docs.live2d.com/cubism-editor-manual/external-application-integration/) ／ [外部連携API一覧](https://docs.live2d.com/cubism-editor-manual/external-application-integration-api-list/)。解説中のEditorの画像は今回の設定画面や受信した姿勢を自分で記録した。個人用のファイルパスがある部分は伏せた。
- 第27回の澪と律の原画、第34回の私服、遊園地、ワルツと台詞、第37回のPSD、モデル、動作データ、音のミックスを使用。澪の初期設定画はComfyUIとIllustrious-XL-v0.1、人物原画と背景はOpenAIの画像生成を使用。第38回の演技データと第39回の手の原画、第40回の接触計算を継承。各指の作画、観覧車の回転、効果音、音楽はシリーズ用の自作。2本とも有料プロモーションなし。
- [Live2D公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) と [Beyond Creation](https://www.live2d.jp/news/beyondcreation/) を参考にした。制作ファイルの格納形式は [StretchyStudioのCAFF出力コード](https://github.com/MangoLion/stretchystudio/blob/master/docs/live2d-export/scripts/caff_packer.py) を参照し、今回の自作ファイル用に [読み書き処理](source/project.py) を作成。Editor本体、SDK、外部のキャラクターモデルは同梱していない。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。音声合成処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[ライセンスとクレジット](source/voice/LICENSES/NOTICE)。本編の声は澪 cast122、律 cast269。解説は新たに合成した男性声B、take89、steps 20、weight 3.0、style 4.2。収録済み音声を使用すれば再合成は不要。再合成時は source の親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。
