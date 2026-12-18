# 第16回　あの机を3Dに。Blenderで作る夜のデスクツアー

前回のデスクを、今度はキーの高さから眺めます。
Blenderで机と道具を組み立て、暖色の編集机を青い試写室に変えました。

## 納品ファイルと申告

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 21.76 MB | あり・男性声B | なし |
| [解説動画・YouTube用](making.mp4) | 1080×1920 / 59秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 26.89 MB | あり・男性声B | なし |

日本語ナレーションはAI音声のIrodori-TTS（男性声B）です。 [公開原稿](../episode.json) の投稿用項目は解説動画に対応。[台本](../script.md) には両方のカットと読み上げを収録。

モニターを基準に寸法を推定し、机や小物の形をアレンジしています。

## 制作手順

1. **実写と比べる**　前回の映像を止め、縦置きのモニターを基準に机の幅と小物の位置を見積もる。
2. **机と道具を作る**　BlenderのPythonで板の角を丸め、キーボード、時計、スピーカー、ヘッドホン、鉢植えを配置。
3. **質感を分ける**　木目は引き伸ばしたノイズで作り、金属は反射の粗さを調整。単色のレンダーと同じ位置から比較。
4. **カメラを動かす**　3秒ずつ8カット。キーから奥のモニターへピントを送り、最後に全景へ戻す。
5. **夜に切り替える**　間接光を青く変え、画面の画像を第14回のMVに切り替える。EEVEEで720フレームを描画。

### Blenderファイルを開く

[AfterHours.blend](source/AfterHours.blend) は1〜720フレーム、毎秒30コマ。縦モニターの動画は [Encore.mp4](source/assets/Encore.mp4) を相対パスで読む。assets を含めてディレクトリごとコピーし、マテリアルと照明を確認するときはレンダープレビューにする。ナレーションと文字は書き出し後に合成した。

机は幅1.80 m、奥行き0.795 mの想定。天板の上面を原点とした。[モデリング](source/studio.py)、[カメラ軌道](source/camera.py)、[光とアニメーション](source/make.py) を独立させた。91〜180フレームは接写、451〜540は俯瞰。571から第14回の冒頭156フレームを使った動画テクスチャを再生する。比較用の4枚は assets/views に収録。

実写のオリジナルは同梱していない。手順編を再生成する場合は下記のPexels配布ページから3840×2160、24 fpsの素材を入手し、作業用 source の raw/29065071.mp4 に置く。比較用に先頭を0とした26フレーム目を読む。3Dツアー本編には実写は不要。音楽は前回のモチーフを24秒に合わせて組み直した。

モデル自体を組み立て直す場合のみ、作業用コピーの既存の AfterHours.blend を別名で保管し、python -B -X utf8 walls.py に続けて blender -b --factory-startup --python-exit-code 1 -P make.py を実行する。既存ファイルへの上書きは停止する。

### 再出力

使用環境はWindows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2、Blender 5.3.1（EEVEE）。文字はWindowsのFontsフォルダーからNotoSansJP-VF.ttf、GOTHICB.TTF、consolab.ttf、georgiai.ttf、yumindb.ttfを参照。フォント本体は含めていない。作業用に source ディレクトリを丸ごと複製し、コピー側へ移動する。ffmpeg と blender にパスを通して実行する。

~~~powershell
blender -b AfterHours.blend --python-exit-code 1 -P render.py
blender -b AfterHours.blend --python-exit-code 1 -P inspect_set.py
python -B -X utf8 score.py
python -B -X utf8 program.py
~~~

[音楽とミックス](source/score.py) が作業用の字幕タイミングを作る。[映像の組み立て](source/program.py) で本編を先に作り、解説の最初の35秒に続けて本編の00:00〜00:24を収録する。[設定](source/settings.py) の CUT は引用開始秒、SEG は秒数。出力先は output。work は中間生成物の置き場で、音声結合前の映像がある。

字幕は画面に合成済み。再編集用に [本編字幕](video.srt) と [手順編字幕](making.srt) を同梱。[音楽](Music.wav) と [効果音](Foley.wav) は本編用の分離音源。[ツアーの声](Tour_B.wav) と [手順の声](Lesson_B.wav) も個別に収録。

## 計測と確認

- Blenderでのシーン構築と保存　0.380秒
- 比較用の4枚を描画　17.102秒
- 本編720フレームの描画　497.195秒
- ナレーション初回一括合成　111.555秒
- 作曲・効果音・音声ミックス　9.546秒
- 本編の映像合成と圧縮（描画の待ち時間を含む）　127.409秒
- 手順編の映像合成と圧縮　97.203秒

[実測値](times.json) は各工程の秒数。初回の発声時間には個別の録り直しを含めていない。映像合成の時間は音声結合前まで。工程が重なるため合計を制作時間とはしていない。[検査記録](verification.json) に音量、最大ピーク、映像・音声の形式、フレーム数、SHA-256を保存。

- 寸法や奥行きは映像からの推定です。実物と小物の形や配置が異なります。
- 画面内の動画は外部参照です。編集時はBlenderファイルと一緒にassetsフォルダーを移動してください。

## 出典と素材

実写参考と比較映像はAtahan Demir（Pexels）。モニター内のMVは本シリーズ第14回「PULSE DRIVER」。3Dシーン、壁紙、カット表は今回制作しました。 音楽と効果音は自作。[資料一覧](sources.json) も参照。

- [実写参考・比較カット　Atahan Demir / Pexels（29065071）](https://www.pexels.com/video/modern-home-office-desk-with-dual-monitors-29065071/)
- [Pexels License](https://www.pexels.com/license/)

## ナレーションを再収録する場合

再出力には同梱の音声を利用できる。source/voice の line00.wav〜line06.wav は手順、line07.wav〜line14.wav は本編。[読みとシード](source/speak.py) は漢字や数字の発音に合わせ、字幕と個別に管理した。

声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
