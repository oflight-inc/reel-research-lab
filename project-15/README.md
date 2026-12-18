# After Hours　理想のデスクツアー

[本編](../video.mp4)　[作成手順と完成版](making.mp4)　[台本](../script.md)　[全840コマの編集表](source/edits.csv)

| 動画 | 内容 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| video.mp4 | 28秒のデスクツアー | あり。Irodori-TTS 男性声（B） | なし |
| project/making.mp4 | 30秒の解説と28秒の完成版 | あり。同じ男性声（B） | なし |

投稿用の原稿は解説動画に対応。実写素材を編集した理想の作業環境のイメージ。撮影場所や機材を制作者が所有しているという設定や、製品の推奨は含めていない。

## 実写と合成の区別

机の撮影はすべて Atahan Demir。Pexelsで公開されている横長２本、縦長２本を使用した。[Pexelsのライセンス](https://www.pexels.com/license/) と [YouTubeでの利用に関する案内](https://help.pexels.com/hc/en-us/articles/360042827333-Can-I-upload-Pexels-images-and-videos-to-YouTube) を参照。画面内と公開原稿に撮影者と配布元を表示。撮影者や機器のメーカーとの提携はない。

| 素材 | 配布ページ | 画素・fps | 作業先 |
|---|---|---|---|
| A | [Atahan Demir / Pexels](https://www.pexels.com/video/modern-home-office-desk-with-dual-monitors-29065071/) | 3840×2160 / 24 fps | raw/29065071.mp4 |
| B | [Atahan Demir / Pexels](https://www.pexels.com/video/laptop-setup-28399999/) | 3840×2160 / 25 fps | raw/28399999.mp4 |
| C | [Atahan Demir / Pexels](https://www.pexels.com/video/laptop-setup-28400001/) | 2160×3840 / 25 fps | raw/28400001.mp4 |
| D | [Atahan Demir / Pexels](https://www.pexels.com/video/laptop-setup-28400000/) | 2160×3840 / 25 fps | raw/28400000.mp4 |

元映像は再配布せず、配布ページと [ファイル情報・SHA-256](source/assets/sources.json) を収録。再出力には各ページのオリジナル解像度のMP4を使う。モニター用の映像はこのシリーズの第14回「PULSE DRIVER」の本編。delivery/ep14/video.mp4 のコピーを作業用 source/raw/pulse.mp4 に置く。キーボードや小物の違いは撮影素材に由来する。

- 撮影時に照明を操作する映像は含まない。20秒で暖色と青の撮影素材を切り替え、その瞬間に合成したスイッチ音を鳴らした。観葉植物や小物の位置に差があるので、切り替わる瞬間はモニターを大きく見せる。
- ノートPCには第14回のカット表と静止画を合成。夜の縦置きモニターには同作の冒頭８秒を無音で再生した。画面を合成したことは該当カットで示した。
- 左右のスピーカーを同じ撮影フレームから切り出し、上段に左、下段に右を置いた。実際の机の上では左右に離れている。
- 実写の元音声は使わず、エレピ、ベース、リズム、打鍵音、スイッチの音をPythonで合成した。[音楽](Music.wav)・[効果音](Foley.wav)・[本編の声](Tour_B.wav)・[解説の声](Lesson_B.wav) を収録。

## 再編集

Windows、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2を使用。文字はWindowsの游明朝、Noto Sans JP、Georgia Italic、Baskerville、Century Gothic Bold、Consolas Boldを参照する。フォントファイルは同梱していない。ffmpeg にパスを通し、source を複製した作業ディレクトリに raw を作り、上記５本を配置する。

```powershell
python -B -X utf8 cacheframes.py
python -B -X utf8 score.py
python -B -X utf8 desk.py
python -B -X utf8 lesson.py
```

1. [references.py](source/references.py) が素材の使用範囲を指定する。開始番号は含み、終端は含まない。[cacheframes.py](source/cacheframes.py) が作業用の連番とファイル一覧を作成。素材C・Dは1296×2304に縮小して作業する。
2. [desk.py](source/desk.py) の source 関数で30 fpsの各コマに原素材を割り当て、framing で切り出し枠の中心と幅を動かす。座標系は横素材が960×540、縦素材が432×768。[編集表](source/edits.csv) には拡大縮小前の指定値を記載し、実際の上下左右は元画像内に収める。暖色の短い素材を複数の画角で使い、ノートと照明の寄りでは再生方向を反転した。
3. laptop と screen 関数で、四隅の位置を数カ所で指定して中間を補間。透視変換した台本を暗い液晶に重ねる。縦置きモニター用のMVは左右にぼかした背景を補い、発光と映り込みのバランスを調整。作業用のモニターでは現物の反射が少し残る。
4. [score.py](source/score.py) が3.5秒を１小節として８小節を合成。解説の画面内の波形は各音源の振幅を区間ごとに二乗平均平方根で求め、個別に正規化した。音源間の絶対音量比較には使えない。
5. [lesson.py](source/lesson.py) が６工程の図解と完成映像を連結。字幕は焼き込み済み。[本編のSRT](video.srt) と [解説のSRT](making.srt) は再編集用。完成品は output、作業ファイルは work に生成される。

[時間の記録](times.json) は秒単位。合成とエンコードは音声の結合前まで。[検査記録](verification.json) に最終ファイルの音量、長さ、ハッシュを保存。

## ナレーション

再出力時は同梱の音声14本を使用。line00.wav ～ line05.wav が解説、line06.wav ～ line13.wav が本編。声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
