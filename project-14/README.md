# PULSE DRIVER　制作ノート

| ファイル | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [MV](../video.mp4) | 28秒 | なし。オリジナルのインスト曲 | なし |
| [作成手順](making.mp4) | 58秒 | あり。Irodori-TTS 男性声（B） | なし |

両方とも縦1080×1920、30 fps、H.264とAAC 48 kHzステレオ。投稿対象は作成手順。字幕は映像内に表示。[字幕データ](making.srt)は再編集用。

## 譜面と動き

[chart.py](source/chart.py) の１行16文字が１小節。各組の上から右手、左手、キックの順。R・L は演奏者から見た左右。S はスネア、s は弱打、T・M・F は高・中・低のタム、C・X は左右のクラッシュ、D はライド、H はハイハット、x はキック。150 BPMの４拍子なので１小節は1.6秒。16分音符の間隔は0.1秒、３コマ。

[297打の一覧](source/assets/hits.json) は0始まりのコマ、担当、楽器、強さ、目標点の順。各打の音は先頭からコマ番号×1,600サンプルの位置に置いた。Blenderは１始まり。[soloist.py](source/soloist.py) がスティックの跳ね返りを補間し、肩とグリップの距離からひじの位置を計算する。[kit.py](source/kit.py) はキックのビーターを回転させ、シンバルに減衰する振動を加える。打面や金属の変形、足首の屈伸、指の細かな動きは省略した。

[関節の座標](source/assets/rig.json) は肩、ひじ、手首、スティック先端の順。[スクリーン座標](source/assets/track.json) はこれらをカメラで投影したもの。[同期検査](sync.json) は手の198打について目標点と先端の中心座標の差を調べた。実際の打面への物理接触や再生機器の遅延は扱わない。9秒付近のカットでは、カメラ直前の照明の支柱を描画範囲から外した。

## 音とカメラ

[track.py](source/track.py) で減衰正弦波と帯域を絞ったノイズから楽器を作り、音高、音の強さ、定位を変えた。19.2秒から25.6秒は伴奏を止め、最後の同時打ちで和音を戻す。個別に聴ける [キック](Kick.wav)、[スネア](Snare.wav)、[タム](Toms.wav)、[シンバル](Cymbals.wav)、[ドラム全体](Drums.wav)、[伴奏](Band.wav)、[解説の声](Voice_B.wav) を収録。各素材で音量を調整済みのため、単純に重ねた音量は完成版と異なる。作曲、音作り、キャラクター、舞台、演奏は今回のオリジナル。

[ステージ](source/stage.py) の照明を打音に合わせる。[台本](../script.md) の17カットをシーン上のマーカーと対応させ、[finish.py](source/finish.py) で光のにじみ、打点の光、タイトルを重ねた。演奏中は手元を優先し、タイトルは冒頭と終わりだけに出す。解説は [lesson.py](source/lesson.py) で譜面と腕の線を表示。最後の８秒はMVの19.2秒から27.2秒を収録した。

## 再出力

[PulseDriver.blend](source/PulseDriver.blend) は3D部分の編集用。音、光の軌跡、タイトルは後工程で追加。Windows、Blender 5.3.1 EEVEE、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2。Impact、Consolas Bold、Noto Sans JPをシステムから参照する。フォントは含めない。

source を複製し、その中で順に実行。blender と ffmpeg にパスを通す。連番は work、完成品は output にできる。シーンから作り直す場合のみ、別の作業用コピーで既存のblendを別名にし、最初に python -B chart.py と blender -b --factory-startup --python-exit-code 1 -P show.py を実行する。

```powershell
blender -b PulseDriver.blend --python-exit-code 1 -P render.py
blender -b PulseDriver.blend --python-exit-code 1 -P detail.py
python -B -X utf8 track.py
python -B -X utf8 mix.py
python -B -X utf8 finish.py
python -B -X utf8 lesson.py
```

[処理時間](times.json) は秒単位。各処理は一部並行。映像圧縮時間は音声結合を含まない。[最終検査](verification.json) は納品するMP4の値。

## 音声

解説は同梱の line00.wav ～ line09.wav で再出力できる。声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は mix.py の間の調整と字幕の切り替えを再確認する。
