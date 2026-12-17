# 20秒で地球一周　制作ノート

[手順編を再生](making.mp4)　60秒 ／ Irodori-TTS 男性声（B）による日本語AIナレーションと字幕付き

カメラを一人称の飛行に見立て、地球全体と地上の風景を20秒でつないで冒頭へ戻せるか。

## 記録

本編は 1080×1920 / 20秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ。本編は全編ナレーションなしです。どちらにも有料プロモーションはありません。

| 工程 | 作業内容 |
| --- | --- |
| 地球を組み立てる | NASA Earth Observatoryの地表、雲、夜景を分けて配置します。雲は地球より少し大きな球に重ねます。 |
| カメラを設計する | Blenderで地球、谷、海、街の構図を決め、位置と向き、画角を600フレーム分保存します。雲で画面が白くなる約4.57秒に谷へ切り替えます。 |
| 地上を描く | PythonとOpenGLで木々、水面、高層ビルを描きます。手前の物が速く流れる視差を使い、カーブでカメラを傾けます。 |
| 音とループを仕上げる | 加速に合わせて風と低い衝撃音を足し、最後は地球の向きと大きさを先頭に合わせます。解説動画では冒頭と末尾の地球を並べて確認します。 |

## 出典と制作素材

地球画像提供　NASA Earth Observatory。地表はBlue Marble Next Generation（2004年7月） https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/ 、雲と夜景はThe Blue Marble（2002年） https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/ 。地上の景観は架空の3DCGです。音楽と効果音は本作のために制作しました。解説動画の日本語ナレーションにAratako / Irodori-TTS-500M-v3の男性声（B）を使用しています。

## 制作ファイルの使い方

[source](source/) 以下に元のフォルダー構成を残しています。作り直すときは source のコピーを用意し、その中でPowerShellを開いてください。同名の作業ファイルが更新されます。制作環境はWindows、Python 3.13、NumPy、Pillow、FFmpeg、ffprobeです。アプリ本体とフォントは同梱していません。

## 地球画像と飛行シーン

[BlueArc.blend](source/art/BlueArc.blend) には地球と雲、簡略化した谷・海・街、カメラの動きが入っています。Blenderは構図の確認とカメラの設定に使いました。[poses.json](source/art/poses.json) の位置や向きを読み込み、PythonとOpenGLで木々、水面、ビルの窓などを描いています。地上は架空の風景です。

| 使用箇所 | 素材 | 提供元 |
| --- | --- | --- |
| 地球の表面 | [earth.jpg](source/sources/earth.jpg) | [NASA Earth Observatory ／ Blue Marble Next Generation, July 2004, with topography](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/) |
| 雲と夜景 | [clouds.jpg](source/sources/clouds.jpg) ・ [night.jpg](source/sources/night.jpg) | [NASA Earth Observatory ／ The Blue Marble, 2002](https://science.nasa.gov/earth/earth-observatory/the-blue-marble-true-color-global-imagery-at-1km-resolution/) |

[注記を入れる前の本編](source/output/BlueArc_20s.mp4) を残しています。納品版の冒頭には [字幕設定](source/credits.ass) で画像の出典と地上風景の注記を加えました。音声は元のAACを引き継いでいます。

### 本編の再生成

Windows、Blender 5.3、ModernGL 5.13.0、glcontext 3.2.0 と OpenGL が動く環境を使います。PythonにはNumPyとPillowも必要です。経路の調整箇所は [flight.py](source/flight.py) の view と orbit です。art に地形、樹木、都市とカメラのデータがあるので、同じ構図なら最初の2行を省けます。credit.py は同名ファイルの上書きを防ぎます。

~~~powershell
python build.py
& 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe' -b --factory-startup --python-exit-code 1 -P studio.py
python remake_sound.py
python shoot.py
python credit.py
~~~

完成ファイルは output/BlueArc_Credit.mp4 です。音楽と風を変えるときは [sound.py](source/sound.py) の soundtrack を編集します。remake_sound.py は本編と手順編の伴奏だけを作る入口です。

### 採用した手順編の再編集

- **AI音声あり**。Irodori-TTS 男性声（B）。[字幕](source/output/BlueArc_Irodori_JA.srt) ・ [原稿](source/intonation/read.py) ・ [ナレーション単体](source/audio/BlueArc_Irodori_M_Voice.wav) ・ [伴奏](source/audio/Guide_Bed.wav)
- edit/Making_NoCaptions.mp4 と、冒頭の take89.wav および m1.wav から m11.wav を使えます。モデルを入れずに次のコマンドで間と音量を整え、字幕と合わせて output/BlueArc_Irodori_M_60s.mp4 を書き出せます。文字にはWindowsの Noto Sans JP、Arial、Consolas を使用しています。

~~~powershell
python intonation/rebuild_male.py
~~~

- 音だけの再生成は末尾に --mix-only を付けます。映像を作り直す場合は本編を生成してから、python guide.py clean で共通の手順映像を更新します。lesson/lines.json は章の見出し、natural/lines.json と intonation/film.py は採用字幕です。女性声や他のエンジンの比較用素材は省きました。
- 文章を変更して音声を新規生成する場合のみ、[Aratako / Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3)、[noguchis / ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) とトークナイザーの準備が必要です。[実装の参考資料](https://github.com/ngc-shj/irodori-tts-webgpu) ・ [制作時のライセンス文書](source/intonation/LICENSES/)。
- モデル本体と実行環境は同梱していません。[studio.py](source/intonation/studio.py) の D は source の隣にある cache/irodori を参照します。onnx_fp16 に text_encoder、speaker_encoder、dit、dacvae_decoder のONNX一式を置き、tokenizer/llmjp_tok/tokenizer.json を用意します。制作時は onnxruntime 1.32.0 と tokenizers 1.0.0 を使用しました。
- [話者データ](source/intonation/take89.npy) はテキストから新規生成した声に由来します。男性声の条件は voice="take89", steps=20, weight=3.0, style=4.2 です。例えばビルの章を読み直すには python -X utf8 intonation/read.py m7 を実行します。字幕と読みのタイミングも確認してください。

## 検証結果

| 対象 | 映像フレーム数 | 音量（LUFS） | トゥルーピーク（dBTP） |
| --- | --- | --- | --- |
| 本編 | 600 | -15.1 | -3.4 |
| 手順編 | 1800 | -15.0 | -1.7 |

| 計測対象 | 時間 |
| --- | --- |
| Blender起動から手順編の解説用画像4枚目の保存まで | 15.266秒 |
| 納品時の本編全編デコード検査 | 0.865秒 |
| 納品時の手順編全編デコード検査 | 1.506秒 |
| 納品時の代表フレーム5枚の抽出 | 1.232秒 |

制作全体の作業時間は計測していません。納品時の秒数は今回の検査に要した実測値です。[検査記録とSHA-256](verification.json) には本編と手順編の音声の申告を分けて保存しています。

## 次に検証する点

山、海、都市は別々に構成した架空の風景です。実際の地形や飛行経路に対応する地理シミュレーションには使えません。
