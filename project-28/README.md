# 第28回　花火のせいにして。

花火に紛れて、幼なじみに告白した澪。聞き返されて、思わずうちわで口元を隠す。
第27回の二人を立体にして、振り向く目線と浴衣の襟をつかむ指先に、言葉にできない気持ちを込めました。

## 納品と申告

| 動画 | ファイル仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.61 MB | なし | なし |
| [解説・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 34.61 MB | あり・Irodori-TTS 男性声B | なし |

[公開原稿](../episode.json) のYouTube用項目は解説動画に合わせた。[台本](../script.md) は本編、解説、検証フレームの順に掲載。

## 作画と演出

1. **横顔を組み立てる**　原画から顎の角度、前髪の長さ、瞳の色を拾う。頬には頂点ごとに淡い紅をのせ、まぶたと口は別々に動くように作る。
2. **毛束にツヤを入れる**　前髪を何本もの曲面に分ける。光が細くつながるよう、反射に見える小さな面を毛束に沿わせて同じタイミングで揺らす。
3. **目線から振り向く**　澪の声に気づく瞬間、律の瞳が先に横へ動く。首と肩は遅れて向きを変える。固定カメラで見比べる。
4. **うちわで口元を隠す**　金魚を描いた紙面に竹の骨と持ち手を足す。持ち手に両手を合わせ、肩と手首の位置から肘を曲げる方向を求める。
5. **襟をつかむ**　澪の右手をうちわから律の胸元へ移す。指を閉じた後、襟の形を少し変えて布が引かれる様子を描く。
6. **花火を開く**　火花を球状に広げ、落下とともに軌跡を短くする。光のにじみを重ね、最初の大玉が開いてから11コマ後に破裂音を置く。

[原画と本編の比較](comparison.jpg) では、澪は本編の４コマ目、律は603コマ目を０始まりで抜き出した。再出力時は動画の生成後に python comparison.py を実行する。

### 立体の二人を開く

[Hanabi.blend](source/Hanabi.blend) をBlender 5.3.1で制作。EEVEEを使用。１〜900フレームを再生すると、カメラが12カットを順にたどる。Blenderの１フレーム目が下記の０コマ目に対応。保存時は終盤の二人のカットで、テクスチャはパック済み。レンダー表示で確認できる。音、字幕、打ち上がる光の尾、光のにじみは書き出し後の合成で加える。

[澪](source/assets/mio.png)、[律](source/assets/ritsu.png)、[二人の構図](source/assets/promise.png) は第27回の原画。解説冒頭の比較には澪の原画を使用。[画像台帳](source/assets/images.json) にファイル名と照合用のハッシュを記録した。

- [顔](source/face.py) と [毛束](source/locks.py) は曲面。頬の色は頂点で補間し、まぶた、口、髪はシェイプキーで動かす。[瞳](source/eyes.py) の画像を [マテリアル](source/ink.py) で曲面に貼り、座標のずれで視線を変える。
- [演技](source/acting.py) の gaze、yaw、pitch で視線と首の向きを分けて制御。[人物](source/cast.py) の arm は両手から肘の位置を求める。右手の行き先は、律の胸元を澪のローカル座標に変換して与えた。[衣装](source/cloth.py) の襟にある Tug キーで布を引く。手と肘の動きはオブジェクトのキーフレームに記録。
- [紙面と空](source/paper.py) で [金魚柄](source/assets/goldfish.png) と [夕暮れ](source/assets/twilight.png) を描き、[橋と提灯](source/festival.py) を配置。[花火](source/sparks.py) は放射状の軌跡を三次元で組み、時間とともに広がる半径と落下量を変えた。
- [本編カメラ](source/direct.py) の take が画角を制御。[3D描画](source/render.py) は270〜311、358〜409、756〜899を毎コマ、それ以外を２コマごとに描く。合計569枚から [合成](source/shots.py) で30fpsの映像を作る。最初の大玉は290コマで開き、300で字幕が現れ始め、301で音が届く。[解説用カメラ](source/passes.py) で撮影した場面を [解説画面](source/lesson.py) でスロー再生する。

モデルを生成し直す場合は、同梱の .blend を別名で保管した空の作業用コピーで python eyes.py、python paper.py、blender -b --factory-startup --python-exit-code 1 -P direct.py を順に実行する。既存の work/full にある連番は再利用されるため、設定を変えたら新しい作業用コピーを使う。下記は保存済みのシーンから出力する手順。blender を PATH に置く。

### 再出力

Windows、Blender 5.3.1、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2。WindowsのFontsディレクトリにある NotoSansJP-VF.ttf、yumindb.ttf、arialbd.ttf、GOTHICB.TTF、consolab.ttf を参照する。フォント本体は含めていない。

source を複製し、作業用のコピーの中で実行。ffmpeg は PATH に置く。work と output は自動作成。同梱の音声と素材で再出力できる。

~~~powershell
blender -b --factory-startup --python-exit-code 1 Hanabi.blend -P render.py
blender -b --factory-startup --python-exit-code 1 Hanabi.blend -P passes.py
python -B -X utf8 score.py
python -B -X utf8 timeline.py
~~~

[音の設計](source/score.py) は毎分96拍。音程、倍音、減衰を組み合わせたピアノ音と弦の音を使用。効果音は帯域を調整したノイズと音程の変化で作成。[編集](source/timeline.py) は本編900コマを描いてから、解説900コマに本編をつなぐ。映像は [H.264出力](source/film.py) で圧縮。字幕は映像に合成済み。編集用に [本編字幕](video.srt) と [手順編字幕](making.srt)、本編の [音楽](Music.wav)、[環境音と効果音](Foley.wav)、手順編の [ナレーション](Voice_B.wav) を収録した。

## 計測と検査

- 金魚の絵と夜景の描画　1.318秒
- Blenderのシーン構築と保存　5.910秒
- 本編の3D描画（569枚）　273.731秒
- 解説用に別カメラで描画（204枚）　74.094秒
- 解説６区間の音声合成　61.258秒
- 音楽・効果音の制作とミックス　12.513秒
- 本編900コマの合成・圧縮　73.194秒
- 手順編1,800コマの合成・圧縮　47.490秒

[処理時間](times.json) はそれぞれの工程内の実測で、映像の時間には音声の結合と検査を含めていない。3D描画と合成は一部並行で実行し、本編の合成時間から連番の待ち時間を差し引いた。[検査記録](verification.json) にフレーム数、音量、ピーク、形式、容量、SHA-256を保存した。

- 原画から立体に起こしたため、角度によって目の形、前髪の束や浴衣の陰影に違いがあります。
- 指と襟の接触や髪の揺れは動きを指定した演出です。布の衝突や風の力は計算していないため、別の角度では袖や指が重なることがあります。
- 遠景の街と水面は円筒に貼った一枚絵です。

## 出典と音声

物語と音楽は第27回から。比較用の澪の原画はComfyUIとIllustrious-XL-v0.1、律と二人の参考画はOpenAIの画像生成で制作。人物の3Dモデル、金魚の絵、舞台と花火は今回のために作りました。本編に声の出演はなく、解説のみ日本語のAI音声（Irodori-TTS 男性声B）を使っています。 [出典一覧](sources.json)。再出力には収録した音声を使用できる。

声を再合成する場合だけ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime と tokenizers を別途用意する。[合成処理](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[関連ライセンス](source/voice/LICENSES/NOTICE)。モデル本体は同梱していない。

作業用 source の親に cache/irodori を用意し、onnx_fp16 に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok に tokenizer.json を配置する。[読み原稿と設定](source/speak.py) は合成話者 take89、steps=20、weight=3.0、style=4.2。python -B -X utf8 speak.py の後にミックスと動画出力を行い、字幕の切り替えを確認する。
