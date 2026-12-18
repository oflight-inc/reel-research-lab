# 第21回　Blenderで『零時投票』を3Dに。トゥーンアニメの作り方

前回の推理アニメ『零時投票』の３人を、Blenderで立体にしました。
カメラが横顔に回り込んでも、アニメらしい線と影を保つには？

## 納品ファイルと申告

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 40秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 30.25 MB | あり・男性声B | なし |
| [解説動画・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 21.11 MB | あり・男性声B | なし |

日本語ナレーションはAI音声のIrodori-TTS（男性声B）です。 [公開原稿](../episode.json) の投稿用項目は解説動画に対応。[台本](../script.md) には両方のカットと読み上げを収録。

本物の首輪は１秒ごとに残り時間が減ります。偽物をつけているのは、ゲームを仕掛けた犯人だけ。投票は劇中の演出です。動画の後半に結末を含みます。

## 制作手順

1. **平面と立体を比べる**　前回の白瀬ユイと、今回の３Dモデルを同じ大きさの画面に配置し、ワイプで切り替える。
2. **輪郭を作る**　あごから頭頂まで頂点の輪を重ねる。横顔で鼻先が前に出るように、顔の中心付近の奥行きを変える。
3. **髪を重ねる**　頭の丸みに沿って髪の土台を作る。根元から先端に向かって細くなる束を前髪と両脇に置く。
4. **影と輪郭線を入れる**　面の向きと光の方向から明るい色と影の色を選ぶ。外側に少し膨らませた面の裏側を使い、輪郭を暗い線で縁取る。
5. **表情をつける**　シェイプキーで目を開いた形と閉じた形をつなぐ。カメラを動かしながら目線や口元の変化を確かめる。
6. **タイマーを動かす**　首輪の数字１桁に７本の発光パーツを使い、１秒ごとに点灯する組み合わせを変える。
7. **投票の間を作る**　３人の目元とタイマーを縦に並べる。投票の締め切りで１秒音を止め、記録を巻き戻してから首輪の接写に切り替える。

### 編集用のシーン

[MidnightVote.blend](source/MidnightVote.blend) を Blender 5.3.1 で開く。カメラビューで Z キーから「レンダー」を選ぶと、EEVEEの色と輪郭を確認できる。最初は230フレーム目。タイムラインの範囲は1〜1200で、30 fpsの40秒。カメラ位置と焦点距離、頭と目の動き、首輪の表示を記録した。４枚の瞳の画像はファイル内に格納した。

| フレーム | 見どころ |
| --- | --- |
| 73〜150 | 投票台と背景が視点の移動でどう重なるか |
| 151〜300 | ３人の顔を各50コマで回り込むカメラ |
| 301〜450 | 顔から首輪へのカメラ移動 |
| 451〜600 | 監視記録の合成に使う３人分の素材 |
| 912、927、946 | 手順編で比較したまぶたの形 |

- [トゥーン材質](source/ink.py) の paint で面の法線と光の方向の内積を取り、一定補間のカラーランプに通す。outline はソリッド化モディファイアの法線を反転して、背面を非表示にした暗色の材質を外側に割り当てる。
- [本編用の描画](source/render.py) は [コマ割り](source/exposure.py) を参照。先頭を０とした72〜299、600〜719、792〜899、1118〜1199は毎コマ描画し、ほかは１枚を２コマ使う。869枚のPNGから1200コマを組む。字幕と画面効果は毎秒30コマで合成する。
- [手順用の描画](source/passes.py) はモデルの表示や材質を切り替え、透過PNGを13枚作る。頭部の頂点をカメラから見た位置に変換し、[輪郭の座標](source/assets/loops.json) に記録。[手順編](source/lesson.py) はその座標と [第20回の比較用カット](source/assets/flat.jpg) を使う。
- [本編の合成](source/art.py) の monitor で、別々に撮った３人の目元を並べ、首輪と同じデザインの数字を加える。答え合わせの接写はモデルに組み込んだ発光部を撮影したもの。

### モデルをコードから組み直す場合だけ

通常の再出力では同梱のシーンを使う。モデルをゼロから作る場合は、作業コピーで既存の MidnightVote.blend を別名にしてから次の２行を実行する。生成処理は同名のファイルを上書きしない。

~~~powershell
python -B -X utf8 eyes.py
blender -b --factory-startup --python-exit-code 1 -P direct.py
~~~

[瞳](source/eyes.py)、[顔](source/face.py)、[髪](source/locks.py)、[人物と首輪](source/actors.py)、[投票室](source/arena3d.py)、[カメラ](source/direct.py) を変更できる。描画済みのPNGはスキップされる。シーン変更後は以前の work/full を含まない新しい作業コピーから書き出す。

### 再出力

使用環境はWindows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2、Blender 5.3.1（EEVEE）。文字はWindowsのFontsフォルダーからNotoSansJP-VF.ttf、GOTHICB.TTF、consolab.ttf、yumindb.ttfを参照。フォント本体は含めていない。作業用に source ディレクトリを丸ごと複製し、コピー側へ移動する。ffmpeg と blender にパスを通して実行する。

~~~powershell
blender -b --factory-startup --python-exit-code 1 MidnightVote.blend -P render.py
blender -b --factory-startup --python-exit-code 1 MidnightVote.blend -P passes.py
python -B -X utf8 score.py
python -B -X utf8 timeline.py
~~~

[音楽とミックス](source/score.py) が作業用の字幕タイミングを作る。[映像の組み立て](source/timeline.py) で本編を先に作り、解説の最初の35秒に続けて本編の00:15〜00:40を収録する。[設定](source/settings.py) の CUT は引用開始秒、SEG は秒数。出力先は output。work は中間生成物の置き場で、音声結合前の映像がある。

字幕は画面に合成済み。再編集用に [本編字幕](video.srt) と [手順編字幕](making.srt) を同梱。[音楽](Music.wav) と [効果音](Foley.wav) は本編用の分離音源。[ナレーション](Voice_B.wav) は冒頭35秒が手順編、続きが本編全体。

## 計測と確認

- Blenderでのシーン構築と保存　0.991秒
- 手順用の13枚と輪郭の座標を出力　16.796秒
- 本編用の869枚を描画　348.704秒
- 手順編の新規ナレーション7本　73.915秒
- 作曲・効果音・音声ミックス　8.732秒
- 本編の映像合成と圧縮（描画の待ち時間を含む）　82.610秒
- 手順編の映像合成と圧縮　36.171秒

[実測値](times.json) は各工程の秒数。音声合成の計測は手順編の新規7本のみ。本編は第20回の収録音声を再利用。映像合成の時間は音声結合前まで。工程が重なるため合計を制作時間とはしていない。[検査記録](verification.json) に音量、最大ピーク、映像・音声の形式、フレーム数、SHA-256を保存。

- 登場人物は投票台から上を見せる胸像です。全身のモデルや歩行用のリグはありません。
- 監視画面の３分割、字幕、タイトル、音声はレンダリング後に合成しています。Blender単体では合成前の映像を確認できます。

## 出典と素材

物語、キャラクター、舞台、ロゴはこのシリーズのオリジナルです。第20回『零時投票』の映像を冒頭の比較に使用。本編の語りと曲の主題を引き継ぎ、解説音声とカメラ移動に合わせた効果音を新たに作りました。 音楽と効果音は自作。[資料一覧](sources.json) も参照。

- [日本語音声合成 / Aratako Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3)

## ナレーションを再収録する場合

再出力には同梱の音声を利用できる。source/voice の line00.wav〜line06.wav は手順、line07.wav〜line14.wav は本編。[読みとシード](source/speak.py) は漢字や数字の発音に合わせ、字幕と個別に管理した。

声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行すると手順編の7本が生成される。本編も再合成する場合は python -B -X utf8 speak.py 7 8 9 10 11 12 13 14 を追加する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
