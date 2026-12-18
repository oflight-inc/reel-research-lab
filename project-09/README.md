# REDLINE　横滑りの物理

[Blenderシーン](source/SlipAngle.blend)を開くと、月を背に赤い08が黒い01の前へ出る場面から確認できる。先頭の１コマ目に戻すと追走の始まり。タイムラインの４つ目のマーカーで前輪を逆に切る動き、８つ目で２台の位置関係、９つ目で追い越しを確認できる。走行は15秒・450コマ。アニメーションは記録済みで、再生時にPythonを実行する必要はない。

| 出力 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 16.8秒・504コマ | なし | なし |
| [作成手順・YouTube用](making.mp4) | 56.8秒・1,704コマ | Irodori-TTS 男性声（B） | なし |

２本とも縦1080×1920、30 fps、H.264、AAC 48 kHzステレオ。[検査値とハッシュ](verification.json)・[制作工程別の秒数](times.json)・[字幕](making.srt)を添付した。色調整、光のにじみ、音、最後の1.8秒のタイトルと出典はレンダリング後に追加した。

## 比較を再現する

[解説の比較フレーム](../frames/comparison/making_f1310_torque_10s.jpg)では、左右とも同じ赤い車の進行方向を上に固定した。黄色が車体の前方、水色が重心の速度方向。比べている角度はその差で、前輪の切れ角とは区別している。

| 赤い08の条件 | ９秒の横滑り角 | 10秒の横滑り角 | 10秒の横滑り角を480 Hzで再計算 |
| --- | --- | --- | --- |
| [本編](source/study/red.csv) | 17.22° | 26.73° | 26.71° |
| [９秒から１秒間だけトルク指令を15％に変更](source/study/reduced.csv) | 17.22° | 16.01° | 15.99° |

左右とも同じ状態で９秒に到達する。通常の制御器が出す後輪トルク指令にだけ、右側では９秒以上10秒未満の間に0.15を掛ける。両方で同じ操舵制御を続けるため、結果として舵角や速度にも差が生じる。変更したのは駆動トルクの指令倍率で、車速や横滑り角の倍率を指定していない。上の２行の差は同じ時点での比較。時間刻みを半分にする検査は数値の安定性をみるために行った。実車での効果や運転操作を示す資料ではない。

Pythonの標準ライブラリだけでも、source 内で次の２行を実行すると、計算結果を確かめられる。

~~~powershell
python -B physics.py
python -B validation.py
~~~

[validation.py](source/validation.py) は、接地荷重、後輪の合力の上限、損失動力の符号を確認し、[比較の数値](source/study/results.json)と上表の２ファイル、[黒い01の記録](source/study/black.csv)を生成する。CSVの t は秒、x と y はメートル、speed は m/s。角度はラジアンで、heading は車体の向き、beta は車体の向きから速度方向を引いた値、steer は車体に対する前輪の向き。左を正とした。slip_kW は後輪全体の滑りで失う動力を kW で示す。時刻０を含む451行のうち、１コマ目には1/30秒時点を記録した。

## 物理計算から映像へ

1. [physics.py](source/physics.py) の simulate が、前後方向と横方向の速度、車体の回転速度、後輪の角速度から次の位置と姿勢を求める。毎秒240回の固定刻みで、８回ごとに１コマ分を取り出す。前輪と後輪の左右をそれぞれ１輪にまとめた。前後荷重の変化、タイヤの滑りに応じて飽和する力、後輪の駆動力と横力を合わせて制限する摩擦円を組み込んだ。考え方の参考は[車両の平面３自由度モデル](https://uk.mathworks.com/help/vdynblks/ref/vehiclebody3dof.html)と[Stanford Dynamic Design Labのドリフト制御研究](https://ddl.stanford.edu/sites/g/files/sbiybj25996/files/media/file/marty_avec2018_fullpaper_0.pdf#page=2)。タイヤの力の近似と制御則はこの映像用に実装した。
2. 質量1,320 kg、ヨー慣性モーメント2,130 kg·m²、前後の車軸間2.70 m、タイヤ半径0.36 m、後輪の等価慣性モーメント5.8 kg·m²、摩擦係数1.0を仮定。ドライバー役の制御器には目標の横滑り角と走行半径を与えた。実際の横滑り角と走路のずれから操舵と駆動を調整する。車体のロールとピッチは加速度に遅れて追従する減衰振動で表現。左右別の荷重、路面の凹凸、四輪ごとのサスペンションや衝突は省略した。
3. [garage.py](source/garage.py) が車体とホイール、[ring.py](source/ring.py) が半径76 mのコースや街を構築する。[drive.py](source/drive.py) が２台の位置を読み、10カットのカメラを動かす。[build.py](source/build.py) が走行位置、車体回転、傾き、前輪の操舵、タイヤの回転を別々のオブジェクトに記録する。
4. [smoke.py](source/smoke.py) が左右の後輪ごとに22枚、合計88枚の半透明の板で白煙を作る。滑りの損失動力に応じて出始めの濃さを決め、後輪が通った位置から煙を広げる。カメラに近すぎる板と黒い車の寄りでは濃さを抑えた。カメラ変更時は向きも更新する。[skids.py](source/skids.py) が同じ損失動力からタイヤ痕の太さを決める。
5. [check_scene.py](source/check_scene.py) で、保存した全450コマの位置・姿勢・舵角・車輪回転・傾きとカメラ位置を照合。幅2.4 m、長さ4.8 mの長方形を各車の向きに合わせ、各辺に垂直な軸で重なりを調べた。２台を分ける軸上の余裕の最小値は約1.84 m、四隅からコース端までの半径方向の余裕は最小約1.91 m。各コマの判定枠による確認であり、実際のメッシュ同士の最短距離ではない。[結果](source/study/inspection.json)と[毎コマの記録](source/study/animation.csv)を収録した。

## 素材とクレジット

映像はオリジナルの３Ｄアニメーション。解説冒頭に第08回「REDLINE　赤い追撃 3D」の本編から切り出した比較用画像を使用。走行音は下表の３本の音声を加工した。撮影者名を２本の動画内と説明文に掲載。外部素材の元動画や録音単体は同梱していない。再制作の際はリンクから入手し、source の中に raw を作って下表の相対パスに置く。[素材のSHA-256](source/sources.json)・[Pexelsの利用条件](https://www.pexels.com/license/)も参照。

| Pexelsの配布ページ | 使用箇所 | 解像度 | fps | ファイル |
| --- | --- | --- | --- | --- |
| [B　Jaxon Matthew Willis](https://www.pexels.com/video/a-black-car-drifting-on-the-road-14854563/) | 黒い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854563.mp4 |
| [R　Jaxon Matthew Willis](https://www.pexels.com/video/a-red-and-black-drifting-cars-racing-on-the-road-14854556/) | 赤い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854556.mp4 |
| [M　Erik Mclean](https://www.pexels.com/video/video-of-a-tachometer-revving-9174928/) | 回転計の映像からエンジン音のみ | 3840×2160 | 24/1 | raw/9174928.mp4 |

## 再出力

編集用に source を複製し、複製先で作業する。次はBlenderとFFmpeg、ffprobeがコマンドで実行できる環境での例。制作時はWindows、Blender 5.3.1、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2を使用した。WindowsのNoto Sans JP可変フォント、Impact、Arial Bold、Arial Narrow Bold、Consolas Boldを参照する。

~~~powershell
blender -b SlipAngle.blend --python-exit-code 1 -P render.py
blender -b SlipAngle.blend --python-exit-code 1 -P compare.py
blender -b SlipAngle.blend --python-exit-code 1 -P wire.py
blender -b SlipAngle.blend --python-exit-code 1 -P check_scene.py
python -B score.py
python -B film.py
python -B lesson.py
~~~

- [render.py](source/render.py) が work/full に450枚の連番を生成し、カット境界の前後18コマはモーションブラーを切って再描画する。
- [compare.py](source/compare.py) が９秒から10秒までの比較用の俯瞰画像31枚を、[wire.py](source/wire.py) が赤い車のメッシュをカメラに投影した線画用データを生成する。モデル変更がなければ同梱データが使えるため、コマンドの２〜４行目は省略できる。以前の映像の抜き出しは study/previous に収録済み。再抽出は validation.py の引数に第08回の video.mp4 を渡す。
- [score.py](source/score.py) が150 BPMの曲、風切り音、滑りに連動するきしみ音を合成して走行音と重ねる。[Music.wav](Music.wav) は本編の曲、[Irodori_B.wav](Irodori_B.wav) は解説のナレーション。どちらも対応する動画の開始位置に合わせる。
- [film.py](source/film.py) で本編、[lesson.py](source/lesson.py) で解説、表紙、字幕を生成。解説の最後に本編10秒以降を収録した。完成ファイルは output に書き出す。

物理設定を変える場合は、SlipAngle.blend を含めずに作業用コピーを作り、physics.py を変更して次のコマンドでシーンを再構築する。既存のシーンがあると停止する。比較の倍率を変える際は compare.py と validation.py の power_axis を一致させ、解説の表示と読み上げも更新する。

~~~powershell
blender -b --factory-startup --python-exit-code 1 -P build.py
~~~

## ナレーション

通常の再出力には source/voice の10本の音声を使う。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。

地球一周の手順編で採用した男性声（B）を継続し、take89、steps=20、weight=3.0、style=4.2 を使用。作業先に work を用意して python -B -X utf8 speak.py で再合成する。変更後は score.py の無音区間と字幕の切り替え位置を見直す。推論処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。
