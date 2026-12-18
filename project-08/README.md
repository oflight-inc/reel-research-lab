# REDLINE　赤い追撃 3D

[Blenderシーン](source/Redline.blend)を開き、先頭の１コマ目から再生すると２台の動きとカメラを確認できる。Blender 5.3.1、EEVEE、1080×1920、30 fps。走行は432コマ、14.4秒。冒頭の黒い車、並走、夕日、最後の引きまでカメラは９カット。タイムラインに各開始位置のマーカーがある。車体・コース・街・煙を収録し、煙の画像もファイルに格納した。

| 出力 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 16.4秒・492コマ | なし | なし |
| [作成手順・YouTube用](making.mp4) | 46.4秒・1,392コマ | Irodori-TTS 男性声（B） | なし |

完成版はH.264とAAC 48 kHzステレオ。[実測値・ハッシュ](verification.json)と[処理別の秒数](times.json)を添付した。Blenderで出した走行映像に色補正と光のにじみを加え、末尾に題字と出典を２秒置いた。音楽、効果音、字幕と題字は後工程のため、Blenderのシーン内には入っていない。

## 制作の中身

- [garage.py](source/garage.py) で車の横断面を作り、前後方向に並べる。１断面15点、全167断面で、ホイールアーチに沿って下端を持ち上げる。窓、ミラー、ウイング、グリル、ライトやホイールは別に組んだ。車体色、ライン、ゼッケンを切り替えて２台を作る。
- [ring.py](source/ring.py) が中心線半径76 mの円形コース、街灯、ガードレール、街並みと夕空を作る。[drive.py](source/drive.py) の move は車の位置と向き、steer は車体に対する前輪の向き、camera はカメラの位置と注視点、焦点距離、傾きを返す。
- [build.py](source/build.py) でタイヤの回転、前輪の向き、車とカメラの位置をキーに記録。車両中心の移動距離をタイヤ半径0.36 mで割って回転量を決めた。左右の車輪の内輪差や空転は省略した。コース上の前後差は中心線に投影した弧の長さの差で、車体間の最短距離とは異なる。
- [smoke.py](source/smoke.py) は後輪ごとに11枚、合計44枚の板を配置する。過去の後輪位置を基準に板を動かし、時間とともに大きく、薄くした。板は撮影時のカメラに合わせて向きを記録している。カメラを大きく変える場合は向きを再計算する。
- [study.py](source/study.py) は実際のメッシュから[断面と窓の座標](source/study/geometry.json)、煙の透明度を抽出する。[lesson.py](source/lesson.py) はこのデータで解説図を描く。冒頭の実写は第07回と共通の空撮素材から比較用に切り出した。
- [check_scene.py](source/check_scene.py) で保存済みのシーンを開き、全432コマで車とカメラの位置を照合。幅2.4 m、長さ4.8 mの判定枠をそれぞれの車体に合わせ、長方形の各辺に垂直な軸に投影した。各コマで２台を分離できる軸があり、その軸上の余裕の最小値は約0.29 m。[結果](source/study/inspection.json)と[毎コマの値](source/study/animation.csv)に記録した。これは画面演出用の離散的な確認で、実車の挙動を検証するものではない。

## 素材とクレジット

本編の映像はオリジナルの３Ｄアニメーション。車の走行音は下記B・R・Mの音声を加工して重ねた。解説冒頭でAの映像を比較に使用した。撮影者名を動画内と説明文に掲載。掲載用フォルダーに元の映像・走行音単体は含めていない。再制作時は下表のリンクから入手し、source 内に raw を作って指定の名前で置く。[使用素材のSHA-256](source/sources.json)と[Pexelsの利用条件](https://www.pexels.com/license/)を参照。

| Pexelsの配布ページ | 使用箇所 | 解像度 | fps | ファイル |
| --- | --- | --- | --- | --- |
| [A　Ivan Chumak](https://www.pexels.com/video/drone-video-of-two-cars-speeding-and-drifting-on-a-race-track-15774006/) | 解説冒頭の実写比較 | 1920×1080 | 60/1 | raw/15774006.mp4 |
| [B　Jaxon Matthew Willis](https://www.pexels.com/video/a-black-car-drifting-on-the-road-14854563/) | 黒い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854563.mp4 |
| [R　Jaxon Matthew Willis](https://www.pexels.com/video/a-red-and-black-drifting-cars-racing-on-the-road-14854556/) | 赤い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854556.mp4 |
| [M　Erik Mclean](https://www.pexels.com/video/video-of-a-tachometer-revving-9174928/) | 回転計の映像からエンジン音のみ | 3840×2160 | 24/1 | raw/9174928.mp4 |

## 再出力

編集用に source を複製し、複製先で作業する。次はBlenderとFFmpeg、ffprobeがコマンドで実行できる環境での例。制作時はWindows、Blender 5.3.1、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2を使用した。WindowsのNoto Sans JP可変フォント、Impact、Arial Bold、Arial Narrow Bold、Consolas Boldを参照する。

~~~powershell
blender -b Redline.blend --python-exit-code 1 -P render.py
blender -b Redline.blend --python-exit-code 1 -P study.py
blender -b Redline.blend --python-exit-code 1 -P check_scene.py
python -B score.py
python -B film.py
python -B lesson.py
~~~

1. render.py が work/full に連番画像を生成し、８つの切り替えの直前と直後、計16コマをモーションブラーなしで再描画する。モデルを変更しない場合は同梱の study を使えるので、２行目と３行目は任意。
2. score.py が曲と風切り音を合成し、録音素材の音程や左右位置を変えてミックスする。[Music.wav](Music.wav) は本編用のオリジナル曲。[Irodori_B.wav](Irodori_B.wav) は40秒の解説ナレーション。それぞれ該当動画の先頭にそろえる。
3. film.py で本編、lesson.py で解説、表紙、字幕を生成する。完成版は output に入る。解説の最後は本編10秒以降を再生する。[SRT](making.srt)は再編集用で、解説の完成版は字幕焼き込み済み。

モデル生成からやり直すには、Redline.blend がない別の作業用コピーで次を実行する。既存のシーンがあると停止する。Pythonスクリプトを自動実行しなくても、同梱のシーンはキーだけで再生できる。

~~~powershell
blender -b --factory-startup --python-exit-code 1 -P build.py
~~~

## ナレーション

通常の再出力には source/voice の８本の音声を使う。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。

地球一周の手順編で採用した男性声（B）を継続し、take89、steps=20、weight=3.0、style=4.2 を使用。作業先に work を用意して python -B -X utf8 speak.py で再合成する。変更後は score.py の無音区間と字幕の切り替え位置を見直す。推論処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。
