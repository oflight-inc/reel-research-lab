# REDLINE　雨夜の追撃

[Blenderシーン](source/NightRain.blend)を開くと、雨の夜の高架で赤と黒の車が並ぶ。１コマ目に戻るとヘッドライトと反射、46コマ目では右後輪、250コマ目では赤い車の側面、343コマ目からは追い越しの様子を確認できる。**反射には[相対パスの連番画像](source/study/mirror)を使うため、編集するときは source フォルダーごと複製する。** 反射はレンダー表示で確認する。

| 出力 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 16.8秒・504コマ | なし | なし |
| [作成手順・YouTube用](making.mp4) | 56.8秒・1,704コマ | Irodori-TTS 男性声（B） | なし |

２本とも縦1080×1920、30 fps、H.264、AAC 48 kHzステレオ。[検査値とハッシュ](verification.json)・[制作工程別の秒数](times.json)・[字幕](making.srt)を添付した。Blenderには走行15秒の車体、照明、路面、反射、細かい霧を収録した。降雨、水の粒、レンズの水滴、光のにじみ、色、音、末尾1.8秒の題字と出典は後工程で追加した。

## 比較して見る

| 解説の位置 | 比較するもの | 注目点 |
| --- | --- | --- |
| 10秒 | [通常のカメラと路面下のカメラ](../frames/comparison/making_f0392_camera.jpg) | 同じ高さの絶対値で路面を挟む。 |
| 15秒 | [上下反転した素材と合成結果](../frames/comparison/making_f0583_reflection.jpg) | 車の下にヘッドライトと赤い車体の色が伸びる。 |
| 20秒 | [水たまりの分布と映り込み](../frames/comparison/making_f0686_puddles.jpg) | 反射の強さを強調した図を実際の路面と同じ位置で比較。 |
| 25秒 | [右後輪の接地点](../frames/comparison/making_f0865_contact.jpg) | 接地点をカメラに投影し、タイヤを追う。 |
| 35秒 | [霧を外した状態と足した状態](../frames/comparison/making_f1170_mist.jpg) | 後ろに残ったしぶきが赤く照らされる。 |

## 制作の流れ

1. **夜の追走**　[physics.py](source/physics.py) で第09回と同じ車両モデルを毎秒240回進める。車体の前後・横方向と回転、後輪の空転、タイヤの摩擦限界を計算し、８回ごとに１コマ記録。摩擦係数は演出用に1.0から0.78へ変更し、初速や目標速度にも反映した。赤い車は約80〜85 km/hで走り、中心線に投影した位置で12.7秒に黒い車に追いついた。雨量と摩擦の関係を実測した値ではない。[時系列](source/study/telemetry.csv)・[集計](source/study/rain.json)を収録した。
2. **車体と光**　[garage.py](source/garage.py) が２台の形状、[ring.py](source/ring.py) が街並みと高架を生成。内側のオレンジと外側の青、両側各28灯の面光源で照らす。[drive.py](source/drive.py) が10カット分のカメラ位置を返し、[build.py](source/build.py) が車体、各輪、カメラにキーフレームを入れる。
3. **映り込み**　[mirror.py](source/mirror.py) で路面を非表示にして視点を路面の反対側へ移し、540×960で450枚を描画。[polish.py](source/polish.py) が上下を反転し、縦長のぼかしを加える。[wet.py](source/wet.py) で反射素材を画面座標に重ね、大きなノイズで濡れ具合、細かいノイズで反射の歪みと路面の凹凸をつけた。浅い角度ほど像を強め、車体の下は暗くした。車体の塗装には水滴の凹凸も加えた。照明や視点が変わる場合は反射素材を撮り直す。
4. **霧**　[mist.py](source/mist.py) が車輪の過去の接地点を補間。１台につき左右の後輪に各19枚、前輪に各９枚、２台で112枚の半透明の板を配置して、走行後に広がる霧を表現した。カメラに向くように記録し、後輪の近くはテールランプに合わせて赤く染めた。
5. **水しぶきと雨筋**　[weather.py](source/weather.py) が車輪ごとに毎コマ224個の粒を発生させる。速度、進行方向と車体のずれ、タイヤの滑りに応じて初速を変えた。重力加速度9.81 m/s²と速度に比例する抵抗を使い、着地した粒を除外する。46〜81コマ目は右後輪の巻き上げを別に追加。雨はカメラ周辺の空間に粒を置き、各粒を連続するカメラの座標に投影して短い線で描く。車体は簡略化した箱で遮蔽判定し、画面端のレンズの水滴は背景を局所的に屈折させて表現した。タイヤ溝内の水や水膜の厚さを解く流体計算は行っていない。
6. **画面の検査**　[check_scene.py](source/check_scene.py) で車体、車輪、カメラの位置・動きを照合し、[投影行列](source/study/camera.json)を保存。試写で７カット目のカメラが防護壁を横切ったため、250〜294コマ目の視点と焦点距離を変更して反射と本編を再描画した。修正後は全450コマでカメラからコース端まで半径方向に最小約0.91 mを確保。幅2.4 m、長さ4.8 mの判定枠による２台の分離軸上の余裕は最小約2.36 mだった。[判定結果](source/study/inspection.json)・[毎コマの記録](source/study/animation.csv)を参照。

## 素材とクレジット

映像はオリジナルの３Ｄアニメーション。解説の冒頭で第09回「REDLINE　横滑りの物理」の本編を比較に使用した。走行音は下表の３本の音声を加工した。撮影者名を２本の動画内と説明文に掲載。外部素材の元動画や未加工の録音は同梱していない。再制作の際はリンクから入手し、source の中に raw を作って下表の相対パスに置く。[素材のSHA-256](source/sources.json)・[Pexelsの利用条件](https://www.pexels.com/license/)を参照。

| Pexelsの配布ページ | 使用箇所 | 解像度 | fps | ファイル |
| --- | --- | --- | --- | --- |
| [B　Jaxon Matthew Willis](https://www.pexels.com/video/a-black-car-drifting-on-the-road-14854563/) | 黒い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854563.mp4 |
| [R　Jaxon Matthew Willis](https://www.pexels.com/video/a-red-and-black-drifting-cars-racing-on-the-road-14854556/) | 赤い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854556.mp4 |
| [M　Erik Mclean](https://www.pexels.com/video/video-of-a-tachometer-revving-9174928/) | 回転計の映像からエンジン音のみ | 3840×2160 | 24/1 | raw/9174928.mp4 |

## 再出力

編集用に source を複製し、複製先で作業する。次はBlenderとFFmpeg、ffprobeがコマンドで実行できる環境での例。制作時はWindows、Blender 5.3.1、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2を使用した。WindowsのNoto Sans JP可変フォント、Impact、Arial Bold、Arial Narrow Bold、Consolas Boldを参照する。

~~~powershell
blender -b NightRain.blend --python-exit-code 1 -P check_scene.py
blender -b NightRain.blend --python-exit-code 1 -P render.py
blender -b NightRain.blend --python-exit-code 1 -P layers.py
python -B study.py
python -B score.py
python -B film.py
python -B lesson.py
~~~

- [render.py](source/render.py) が work/full に連番画像を生成。カット切り替えの前後18コマはモーションブラーなしで再描画する。[layers.py](source/layers.py) は解説の比較用に路面の材質と霧の有無を切り替えた画像を作る。収録済みの study を使う場合、１、３、４行目は省略できる。
- [study.py](source/study.py) が走行データと接地点を出力する。第09回の比較用画像は study/previous に収録済み。再抽出は第09回の video.mp4 のパスを引数に渡す。
- [score.py](source/score.py) で150 BPMの曲、雨音、水を切る音、タイヤ音を合成し、３本の録音とミックスする。[曲](Music.wav)・[雨](Rain.wav)・[水切り音](Wake.wav) は本編の先頭、[日本語ナレーション](Irodori_B.wav) は解説の先頭にそろえる。
- [film.py](source/film.py) が本編、[lesson.py](source/lesson.py) が解説と表紙、字幕を生成する。完成ファイルは output に入る。解説の最後は本編10秒以降を音付きで収録した。

## シーンの再構築

車の軌道やカメラを変更する場合は、NightRain.blend を含めずに source の作業用コピーを作り、Pythonファイルを編集する。以下を実行して新しい反射素材とシーンを作ってから、上記の再出力を行う。既存のシーンがある場合、build.py は保存前に停止する。

~~~powershell
blender -b --factory-startup --python-exit-code 1 -P build.py -- mirror
python -B polish.py
blender -b --factory-startup --python-exit-code 1 -P build.py
~~~

## ナレーション

通常の再出力には source/voice の10本の音声を使う。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。

地球一周の手順編で採用した男性声（B）を継続し、take89、steps=20、weight=3.0、style=4.2 を使用。作業先に work を用意して python -B -X utf8 speak.py で再合成する。変更後は score.py の無音区間と字幕の切り替え位置を見直す。推論処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。
