# 第38回　花火のせいにして。遊園地デート編　手をつなぐまで

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.36 MB | あり。澪と律の台詞、笑い声 | なし |
| [作成手順・投稿用](making.mp4) | 1080×1920 / 79秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 34.46 MB | あり。Irodori-TTS男性声Bと本編の声 | なし |

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [修正前後](../frames/comparison/hand.jpg) ／ [解説9場面](../frames/comparison/making.jpg) ／ [形式とハッシュ](verification.json)

## Editorで演技を見る

1. [Festival.can3](models/Festival.can3) を Windows版 Live2D Cubism Editor 5.3.00 FREEで開く。[澪](models/Mio38.cmo3) と [律](models/Ritsu38.cmo3) はシーンと同じフォルダーに置く。プロジェクトを別の場所に複製してから開き直し、二人の再生を確認済み。アニメーションのシーン名は「手をつなぐまで」。Enterで再生と停止。初期表示が小さい場合はビュー下の虫眼鏡で拡大する。
2. 0〜899フレーム、30 fps、720×1280の人物アニメーション。各トラックを展開し「Live2D パラメータ」を開く。[編集画面](source/work/timeline.jpg) ／ [澪の表情](source/work/look.jpg) ／ [手のアップ](source/work/clasp.jpg)。モデルに保持している27パラメータのうち、各12項目を動かした。位置・倍率を含むシーン内のキーは計6,988点。カットの切り替えは隣接するフレーム間で位置と倍率を変更した。
3. 人物を透過で出力するため、シーンは無音、背景は透明。音を聴きながら編集する場合は、シーンの先頭に戻り [Voices.wav](source/scene/Voices.wav) をタイムラインの先頭にドラッグする。台詞・音楽・効果音を含む30秒のミックス。再度リップシンクを生成すると別の人物や音楽にも反応するため、口のキーはそのまま使う。
4. 背景、動く観覧車、足元の影、光、字幕、最後の題名、音は後工程で合成した。598〜724フレームは相手のシルエットが端に残らないよう寄りの画角を調整した。人物の描画は全編Editorの連番を使用。決定稿の人物は720×1280から拡大している。

## 修正する場所

| 場面 | モデルとキー |
|---|---|
| まばたき | 左右の ParamEyeLOpen / ParamEyeROpen に 0、0.12、0.32、0.72、1 の5点。白目、瞳、まぶたを縮め、閉じた目の線を出す。澪の253、255、257フレームで比較。目玉Yと顔の角度Zは別に調整。 |
| 口パク | ParamMouthOpenY に6点。閉じた口と開いた口を短く重ね、開口量で縦横比を変える。澪の690〜692と701〜702は閉じる。[話者のタイミング](source/work/lines.json) と [口形のデータ](source/work/lips.json)。 |
| 腕と脚 | ParamReach は手前の腕と手首、ParamSwing は奥の腕、ParamStride は両脚と靴。未使用だった3項目を変更した。パラメータ値は姿勢の通し番号。ひとつの動作の速度を変える場合は隣り合うキーの間隔を調整する。[姿勢番号から元フレームへの対応](source/curves.json) は旧IDの ParamAngleX、ParamAngleY、ParamBodyAngleX ごとに新IDとフレーム列を記載。 |
| 手をつなぐ | 565までは各自の手。566から律の追加パーツ「つなぐ手」に切り替え、二人の手首の中間に合わせて傾き、横幅、握り込みを調整。手を離す動作を追加する場合は両トラックの手前腕のキーをそろえる。指の一本ごとの物理再計算は行っていない。 |
| ほかの表情 | ParamAngleZ、ParamEyeBallY、ParamBreath、ParamCheek、ParamHairFront、ParamHairBack で顔、視線、呼吸、赤み、髪の遅れを調整。横向きの会話専用で、背面原画はない。 |

## 再現手順

作業コピーを使う。映像制作に使ったWindows、Node.js、npm、Python 3.11以降、NumPy、FFmpeg、ffprobe、游明朝、游ゴシックが前提。各コマンドの作業場所は project/source。生成先 out、work、ink、final は作業用。連番900枚の代わりに再出力可能なモデルとシーンを同梱し、比較に必要な初稿の31枚だけを passes に保存した。

1. npm ci で [固定した依存関係](source/package-lock.json) を用意する。通常は同梱した models/Festival.can3 から手順3へ進む。
2. リグから再構成する場合のみ node rebuild.cjs --rig。第37回の [原稿とモデル](base/) から [手の原画](source/clasp.cjs)、[キーフォーム](source/rigging.py)、[握りのレイヤー](source/contact.py)、[シーンのキー](source/scene.py) を再生成する。Editorで作った [試験シーン](source/scene/Stage.can3) がひな形。自作スクリプトで制作ファイルのコピーにキーを格納する実験的な方法で、公式の編集用APIではない。5.3.00で検証した今回のファイルに限定している。PSDは第37回の原稿。握りの追加原画は [clasp.png](source/clasp.png)。
3. シーンを開き、ファイルの「画像/動画書き出し」から「静止画（連番）」を選択。[設定](source/work/settings.jpg) は全範囲、高品質PNG、3桁、フレーム番号に合わせる。出力先を source/ink とし、ファイル名 pair.png で pair_000.png〜pair_899.png を作る。再生成したモデルを使う場合は source/final/Festival.can3 から出力する。
4. node rebuild.cjs で [本編](source/compose.cjs)、[解説](source/lesson.cjs)、[音の接続](source/mix.cjs)、[同期確認](source/verify_sync.py) を順に実行する。完成ファイルは out 内。冒頭49秒が手順解説、続く30秒は本編。解説のEditor画面は実際の作業画面を切り出して拡大。グラフと関節マーカーは入力データから生成した説明用の表示。
5. [acting.json](source/acting.json) は第37回の900フレームの動作計算から取り出した各関節の位置、顔の傾き、口形など。[block.cjs](source/block.cjs) は制作時に隣の40-dateflowからこの表を作った取込処理。表は収録済みのため再実行は不要。[camera.json](source/camera.json) は各フレームの倍率と中心座標。

[検査結果](measurements/sync-verification.json) はシーンのキーを直線補間して元の開口量と比較し、音声は書き出したAACを48 kHzに戻して原音と相互相関を取ったもの。各セリフと笑い声、解説9本の音声の遅れは検査上0サンプル。口の自然さ自体を測った値ではない。[本編の合成時間](measurements/film.txt) と [解説の合成時間](measurements/making.txt) は秒単位。Editorの連番出力時間は含まない。

## 素材と出典

- 第27回の澪と律の原画、第34回の私服、遊園地、ワルツと台詞、第37回のPSD、モデル、動作データ、音のミックスを使用。澪の初期設定画はComfyUIとIllustrious-XL-v0.1、人物原画と背景はOpenAIの画像生成を使用。手を握る作画、観覧車の回転、効果音、音楽はシリーズ用の自作。2本とも有料プロモーションなし。
- [Live2D公式チュートリアル](https://docs.live2d.com/cubism-editor-tutorials/top/) と [Beyond Creation](https://www.live2d.jp/news/beyondcreation/) を参考にした。制作ファイルの格納形式は [StretchyStudioのCAFF出力コード](https://github.com/MangoLion/stretchystudio/blob/master/docs/live2d-export/scripts/caff_packer.py) を参照し、今回の自作ファイル用に [読み書き処理](source/project.py) を作成。Editor本体、SDK、外部のキャラクターモデルは同梱していない。
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。音声合成処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[ライセンスとクレジット](source/voice/LICENSES/NOTICE)。本編の声は澪 cast122、律 cast269。解説は新たに合成した男性声B、take89、steps 20、weight 3.0、style 4.2。収録済み音声を使用すれば再合成は不要。再合成時は source の親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/preview.py を実行する。
