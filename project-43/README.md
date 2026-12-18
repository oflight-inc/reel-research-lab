# 第43回　花火のせいにして。遊園地デート編　肩が寄るまで。

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 27.24 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 85秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 36.88 MB | あり。Irodori-TTS男性声Bと本編の声 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [指先の接触](../frames/comparison/hand.jpg) ／ [解説9場面](../frames/comparison/making.jpg) ／ [形式とハッシュ](verification.json)

## まず、二人の手を動かす

1. [DuetFull43.cmo3](models/DuetFull43.cmo3) を Live2D Cubism Editor のモデリング画面で開く。連携用のこのファイルは一つだけ開き、選択したままにする。同名の制作版をすでに開いている場合はそのタブを選ぶ。歩行・口パクを含む本編用のシーンは下記を参照。
2. Editor の「ファイル」→「外部アプリケーション連携設定」でポート 22033 の横をオンにする。「リモート接続を許可」はオフのまま。[握力を変えた例](../frames/comparison/link.jpg)
3. このPCで [操作版](DuetLink43.html) をブラウザーで開き「Cubism に接続」を押す。Editor の設定一覧に現れる「Mio Ritsu Duet 43」の「許可」にチェックを入れる。設定を閉じ、両画面を並べて「接続中」と応答件数を確認する。
4. 「関節を表示」を選び、「手を離す」から「そっと触れる」「握り返す」の順に試す。終わったら「切断」を押す。ほかのアプリで使っていない場合は、Editorの連携スイッチもオフに戻せる。

通信先は同じPCの `ws://127.0.0.1:22033` のみ。接続ボタンを押すまで通信しない。アプリは認証トークンを保存しないので、再接続時には許可を確認する。APIへの書き込み対象を、選択した DuetFull43 の専用パラメータに限定した。操作中に対象モデルを切り替えるときは先に切断する。自動保存やシーンへの自動キー打ちは行わない。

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

[操作版](DuetLink43.html) は単体でも動作する。fps は描画の回数、steps/s は物理計算の回数を示す。

- 「手を離す」を押し、絵を左へドラッグして距離を縮める。縦に動かすと触れる位置が変わる。「関節を表示」では肩・肘・手首の位置を表示する。「手元を拡大」に切り替えると、指の節と負荷の大きい点を確認できる。
- 「握り返す」で手をつなぐ。澪の握力を固定し、律の強さを変える。負荷は接触した結果で、握る強さの設定値とは区別して表示する。
- 「衝突判定」を外すと接触の補正が止まる。「反力を返す」を外すと手を引き上げる動きや体の傾き、指の負荷に応じた曲げの調整が止まる。値を戻すときは両方をオンにする。「本編の動きを試す」で自動再生に戻る。
- 「演技を記録する」を押すと、14.17秒地点から本編用の手首の軌道に沿って15.8秒分を再演する。この間は、操作した項目だけを上書きする。冒頭で両手が大きく離れ、途中から画面内に入る。「記録を保存」で操作がJSONになる。録画中にタブを隠すと進行が止まる場合がある。

## 本編の見どころ

| 本編 | 画面と演技 |
|---|---|
| 17.40秒、F522 | 律の「いいよ。」に合わせて手元に寄る。 |
| 18.57秒、F557 | [最初の接触を検出](../frames/video_f0557.jpg)。いったん離れ、F561から接触が続く。 |
| 19.83秒、F595 | [握ってから肩が寄る](../frames/video_f0595.jpg)。二人の表情まで見せる。 |
| 24.70秒、F741 | [澪が握り返す](../frames/video_f0741.jpg)。全身に引いて足元と肩の動きを同時に見せる。 |

時刻は0始まりのフレームから求めた。解説の後半では55秒を加える。台詞と音楽、前半の会話は同じシリーズの素材を再使用した。手をつなぐ後半の演技とカメラを作り直した。

## 全身の直接連携と本編の作り分け

[連携用のモデル](models/DuetFull43.cmo3) は、二人の腰、肩、腕、手、服、顔を同じ画面に収めた。[素材の取り込み](source/wardrobe.py) と [組み立て](source/pair.py) で、左右の人物の表示用メッシュ69枚を設定。旧パーツ1枚は非表示。手をつなぐ演技に合わせ、連携中の足と靴は固定している。

- [物理計算](source/physics.cjs) は毎秒120回、指10本の30節と手のひらの接触を検査する。接触負荷を平滑化し、二人の負荷で両手を持ち上げ、相手側の負荷に強く反応するばねで上体を傾ける。腰を支点とし、さらに遅れをつけて髪と衣装の揺れに伝える。入力の％は演出用の相対値。
- [送信値](source/reduce.cjs) は各人12項目。手首の横位置、縦位置、角度、指5本の曲げ、上体の傾き、髪と衣装の遅れ、まばたき、微笑み。画面左の律が GripR、右の澪が GripM。腕の各パーツは上体と手首のキーに連動し、肩・肘・手首をつなぐ。手首の高さで肘の位置を近似するため、腕の長さは動作中に多少変化する。指は曲がり方の主成分を1本につき1つ使う。まばたきは時間、微笑みは負荷に連動。
- [表示データ](source/atlas.py) をモデルから抽出し、[操作版](source/stage-view.cjs) でキーの間を補間。指だけ拡大したときは[詳細な関節計算](source/draw.cjs)を表示する。全身時の指には近似による差がある。
- [本編用シーン](models/Lean.can3) は同じ場所の [律](models/Ritsu43.cmo3) と [澪](models/Mio43.cmo3) を参照する。Windows 版 Live2D Cubism Editor 5.3.00 FREEから人物を出力した。[編集画面](source/work/scene43.jpg)。各人19項目、配置と倍率を含め10,362キー。手首の位置と傾きは同じ計算から得た値を使い、本編では腕の長さを考慮した二節の逆運動学で肘を補正。歩行、視線、口パクも追加した。連携中の画面をそのまま録画した映像ではない。
- 全身シーンは人物のみ、背景は透明、無音。[台詞と音楽](source/scene/Voices.wav) を先頭に置くと音と合わせられる。参照切れの場合は作業コピーの source で `python -B -X utf8 relocate.py --local` を実行して開き直す。

## Editor 実機テスト

[検証コード](source/verify-link.cjs) ／ [記録](source/work/results.json) ／ [連続送信中](source/work/film43.jpg) ／ [肩と肘のガイド](../frames/comparison/arm.jpg)

許可済みの接続で SetParameterValues を使い、F581の手首の目標位置を基準に各条件を42回送った。最後の応答から約160ミリ秒待って GetParameterValues で確認。5条件とも24項目の送信値との差は最大0.00007。角度は相手側への前傾を正とする。

| 姿勢と受信画面 | 入力　律・澪 | 手を離す距離 | 律の傾き | 澪の傾き | 記録 |
|---|---|---|---|---|---|
| [手を離す](source/work/apart43.jpg) | 0%、0% | 89 px | 0° | 0° | [値](source/work/ws-apart.json) |
| [そっと](source/work/soft43.jpg) | 22%、30% | 0 px | 0.35° | 0.44° | [値](source/work/ws-soft.json) |
| [強く](source/work/firm43.jpg) | 91%、73% | 0 px | 4.86° | 3.33° | [値](source/work/ws-firm.json) |
| [反応なし](source/work/still43.jpg) | 91%、73% | 0 px | 0° | 0° | [値](source/work/ws-still.json) |
| [澪が握り返す](source/work/reply43.jpg) | 51%、99% | 0 px | 5.59° | 4.06° | [値](source/work/ws-reply.json) |

[同じ入力で比較](../frames/comparison/feedback.jpg) では、左だけ手首や体に接触の負荷を返す動作をオフにした。脚と靴の計8パーツで全キーの位置が同一であることを確認した。

[連続試験](source/work/ws-film.json) はF520〜899の380回を送信。初回応答から最後の応答まで12.628秒、APIの平均応答は2.361ミリ秒。画面の表示遅延は含まない。6か所で約25ミリ秒後に読み戻した24項目の差は最大0.00006。握り返す場面では F718 で澪の入力が50％、F728で律の上体が3度を超えた。これは異なる2つの目安を通過した時刻で、通信の遅れではない。

再測定は作業コピーの source で `npm ci` 後に `node probe.cjs film`。各姿勢は film を apart、soft、firm、still、reply のいずれかに変える。該当ログは再測定で更新される。`node verify-link.cjs` は収録時の数値と比較条件を確かめるための回帰試験。

## 動きの検証

[本編](source/work/contact.json) ／ [衝突判定なし](source/work/free.json) ／ [反応なし](source/work/fixed.json) ／ [計算時間](source/work/physics.json)

本編用に474コマ、1,896ステップを記録した。物理計算は1コマ平均2.138ミリ秒、最大19.919ミリ秒。描画、キー生成、通信を除く。人物の絵と衝突形状は完全には一致しない。

[操作テスト](source/test-live.cjs) はHTMLに埋め込んだ実装をNode.jsとCanvasで実行。ドラッグ、接触、手を離す動き、反力の切り替え、送信値の計算、記録を確認した。[別テイク](source/work/sample-take.json) の全474コマで記録時と再計算時の関節位置が一致した。律の手首の引きが本編と0.01 px以上違うコマは340。[検証結果](source/work/test-live.json)

## 再現手順

作業コピーを使う。Windows、Node.js 22.14.0、npm、Python 3.11以降、NumPy、FFmpeg、ffprobe、游明朝、游ゴシックを使用。各コマンドは project/source で実行する。

1. `npm ci` で [依存関係](source/package-lock.json) を用意する。収録済みのモデルを使う場合は手順3へ。
2. `node rebuild.cjs --rig --live` で本編と同じ入力を実時間で再計算し、[原稿とモデル](base/) から [追加原画](source/art.cjs)、[手の変形](source/contact.py)、[リグ](source/rigging.py)、[タイムライン](source/scene.py) を再構成する。待ち時間なしで同じ動きを作る場合は --live を外す。[ひな形](source/scene/Stage.can3) はEditorで作成。自作ファイルのコピーにキーを格納する処理は今回の素材に限定して検証した。操作版は [組み立て処理](source/pack.cjs) で work/DuetLink43.html に出力する。連携用の全身モデルは live/DuetFull43.cmo3 に出力する。操作版とモデルは同時に更新する。納品データの作業コピーを使ってモデルと全身シーンを再生成し、24項目と10,154キーを確認済み。
3. models/Lean.can3 または手順2の source/rev2/Lean.can3 を開き、ファイルの「画像/動画書き出し」から「静止画（連番）」を選択。全範囲、720×1280、高品質PNG、3桁、フレーム番号に合わせる。source/ink に pair.png の名前で pair_000.png〜pair_899.png を出力する。連番は再出力可能なので納品には含めていない。
4. `node rebuild.cjs` で [本編](source/compose.cjs)、[解説](source/lesson.cjs)、[音の接続](source/mix.cjs)、[検証](source/verify_sync.py) を順に実行する。人物を1080×1920に拡大し、夜景と観覧車、光、影、字幕、音を合成。動画は out に保存する。解説は55秒の作成手順の後に30秒の本編をつないだ。
5. 別の動きを作るには、手順2で `node rebuild.cjs --rig --tape work/sample-take.json` を実行する。手順3で連番を再出力し、手順4も `node rebuild.cjs --tape work/sample-take.json` を使う。自分の記録を使う場合は両方のJSONのパスを変更する。解説の原稿、表示数値、Editor画像は本編の決定稿向けのため、別テイクを解説するときはこれらも調整する。

[検査結果](measurements/sync-verification.json) はシーンのキーを直線補間して元の開口量と比較し、音声は書き出したAACを48 kHzに戻して原音と相互相関を取ったもの。各セリフと笑い声、解説9本の音声の遅れは検査上0サンプル。口の自然さ自体を測った値ではない。[本編の合成時間](measurements/film.txt) と [解説の合成時間](measurements/making.txt) は秒単位。Editorの連番出力時間は含まない。

## 素材と出典

- [外部アプリケーション連携](https://docs.live2d.com/cubism-editor-manual/external-application-integration/) ／ [外部連携API一覧](https://docs.live2d.com/cubism-editor-manual/external-application-integration-api-list/)。解説中のEditorの画像は今回の設定画面や受信した姿勢を自分で記録した。個人用のファイルパスがある部分は伏せた。
- 第27回の澪と律の原画、第34回の私服、遊園地、ワルツと台詞、第37回のPSD、モデル、動作データ、音のミックスを使用。澪の初期設定画はComfyUIとIllustrious-XL-v0.1、人物原画と背景はOpenAIの画像生成を使用。第38回の演技データと第39回の手の原画、第40回の接触計算と第41回の外部連携を継承。設定画面の例は第41回の接続前のもの。各指の作画、観覧車の回転、効果音、音楽はシリーズ用の自作。2本とも有料プロモーションなし。
- [Live2D公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) と [Beyond Creation](https://www.live2d.jp/news/beyondcreation/) を参考にした。制作ファイルの格納形式は [StretchyStudioのCAFF出力コード](https://github.com/MangoLion/stretchystudio/blob/master/docs/live2d-export/scripts/caff_packer.py) を参照し、今回の自作ファイル用に [読み書き処理](source/project.py) を作成。Editor本体、SDK、外部のキャラクターモデルは同梱していない。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。音声合成処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[ライセンスとクレジット](source/voice/LICENSES/NOTICE)。本編の声は澪 cast122、律 cast269。解説は新たに合成した男性声B、take89、steps 20、weight 3.0、style 4.2。収録済み音声を使用すれば再合成は不要。再合成時は source の親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。
