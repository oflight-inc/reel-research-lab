# REDLINE　水を裂く

[本編の2.8秒](../frames/video_f0084_plume.jpg)で、タイヤの前に盛り上がった水が左へ伸び、縁から粒が離れていく。同じ瞬間を [Blenderの検証シーン](source/Puddle.blend) の49コマ目と [水深の比較画像](../frames/comparison/depth.jpg) で確認できる。

| 納品物 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 16.8秒・504コマ | なし | なし |
| [作成手順・YouTube用](making.mp4) | 56.8秒・1,704コマ | Irodori-TTS 男性声（B） | なし |

両方とも縦1080×1920、30 fps、H.264、AAC 48 kHzステレオ。[検査値とSHA-256](verification.json)・[工程ごとの実測秒数](times.json)・[解説字幕](making.srt)を収録した。解説では読み取れる長さを確保するため、図表とスロー再生の前後で静止する。

## Blenderで観察する

- **[Puddle.blend](source/Puddle.blend)** は、右後輪のカットを検証するための96コマ。水色の粒は、9万3,597個の計算点を半径4.8 mmの球で表示したもの。タイムラインの印がある25コマは、粒の座標をそのままシェイプキーに保存した。間のコマは線形補間。テンキーの0でカメラから抜け、マウスの中ボタンで回転すると、車輪との位置関係を見られる。重い場合は「Water」オブジェクトのモディファイア「Display particles」のモニターアイコンをオフにする。計算のやり直しや外部の粒子キャッシュは不要。
- **[Surge.blend](source/Surge.blend)** はスロー用の車、路面、光、反射、霧。1〜96コマは右後輪、97〜168コマは車体の左側面。[NightRain.blend](source/NightRain.blend) は第10回から引き継いだ通常速度のシーン。両方とも本編の合成前の素材で、流体、雨筋、色調整と音は後工程で加えた。反射は相対パスの画像を使うため、編集時は **source をフォルダーごと複製** する。
- [検証用ファイルの生成](source/inspect_water.py)では本編のスロー用カメラを使う。[検算](source/validate_cloud.py)では25組すべての形状、時刻、座標変換を調べ、手元に全粒子のキャッシュがあれば各組を照合する。49コマ目は同梱データでも照合できる。

## 同じ時刻で水深を比較する

[30秒からの比較](../frames/comparison/making_f1029_depth.jpg)は、初期配置の層数を変えて計算し直したもの。両条件で同じ車輪軌道、底面の配置規則、カメラ、時間刻み、描画方法を使った。水深は中央での粒間隔9.5 mm × 層数という初期設定。縁は上層ほど狭い。実際の水たまりを測った値ではない。

| 設定 | 粒の総数 | 路面から8 cm超 | 全体に占める割合 | 計算時間 |
| --- | ---: | ---: | ---: | ---: |
| [19 mm・2層](source/study/solver/control/metrics.csv) | 43,890 | 9,074 | 20.67％ | 45.571秒 |
| [38 mm・4層](source/study/solver/hero/metrics.csv) | 93,597 | 32,640 | 34.87％ | 113.485秒 |

両方とも局所計算の開始から0.200秒後（288ステップ目）。本編の先頭を0とするフレーム番号84、スロー用シーンの49コマ目、元の走行シーンの62コマ目に当たる。カメラ外や車体に隠れた粒も数えた。[図の基準線](../frames/comparison/making_f1151_height.jpg)は路面の8 cm上で、図では縦方向を強調した。映像の白さや水しぶきの総量を測った数字ではない。

PythonとNumPyがあれば、source で以下を実行して独立に集計できる。外部の音源やBlenderは不要。

~~~powershell
python -B compare.py
~~~

[数値サンプル](source/study/sample.npz)の hero と control は順に x, y, z, vx, vy, vz, 密度計算用の重みの和。位置は水たまり基準のメートル、速度は m/s。initial は4層の初期位置。集計には z > 0.08 を使用。最後の列は質量密度の実測値ではない。[イベント別の集計](source/study/results.json)と [設定・車輪の軌道・毎回の保存値](source/study/solver)を収録した。

## 水が跳ね上がるまで

1. [車の走行](source/physics.py)は第10回と同じ摩擦係数0.78、毎秒240ステップ。記録した30 fpsの走行データを[車輪境界の生成](source/tank.py)とBlenderで共有した。各時刻の車の向き、前輪の操舵、後輪の回転を使って四輪を動かす。
2. [11か所の設定](source/events.py)に従って、路面上に独立した水たまりを用意する。右後輪は毎秒1,440ステップ、各ステップで密度を6回補正。横からのスローも毎秒1,440ステップ、ほかは毎秒960ステップで解いた。走行に合わせて水が動き、水から車体への反作用は省略した。
3. [Rustの流体計算](source/liquid.rs)は、Macklin と Müller の [Position Based Fluids](https://matthias-research.github.io/pages/publications/pbf_sig_preprint.pdf) を参考にした独自実装。空間を格子状に区切って近くの粒を探し、基準密度を超えた場所で位置を修正する。回転する円柱状のタイヤ、路面、簡略化した床下との接触を解き、近傍の速度を混ぜる粘性、弱い引力、重力、空気抵抗を加えた。上記4層の288ステップ目では、過密分の二乗平均平方根が補正前の2.98％から2.15％になった。完全な非圧縮条件は満たしていない。
4. [高速度用の撮影](source/slow.py)では、元のアニメーションを細かい時間刻みで評価し、路面すれすれの視点を追加した。360 fps相当と180 fps相当の動きを30 fpsで再生する。各コマで路面の下にも仮想カメラを置き、反射用の映像を上下反転してぼかした。
5. [投影](source/water.py)で粒を画面に移し、車体とタイヤに隠れる粒を除く。[水面の処理](source/shade.rs)では粒の手前側の奥行きと重なりを記録し、近い深度だけを滑らかにつなぐ。そこから表面の向き、背景の歪み、反射光を近似した。[点の状態と仕上がり](../frames/comparison/making_f0826_surface.jpg)を比較できる。水の縁の細かな光、雨筋、車体後方の霧は別の視覚効果。音は[空中の粒の割合に応じて水切り音を変化](source/score.py)させた。

**限界**　演出用の局所計算。タイヤの溝、変形、水膜による浮き上がり、路面全体を流れる水、気泡の内部は扱わない。速度を30 m/sに制限し、水面が静かなところは既存の路面反射を生かした。実車の挙動の予測や安全性の評価には使えない。

## 素材とクレジット

映像はオリジナルの３Ｄアニメーション。解説の冒頭で第10回「REDLINE　雨夜の追撃」の本編を比較に使用した。走行音は下表の３本の音声を加工した。撮影者名を２本の動画内と説明文に掲載。外部素材の元動画や未加工の録音は同梱していない。再制作の際はリンクから入手し、source の中に raw を作って下表の相対パスに置く。[素材のSHA-256](source/sources.json)・[Pexelsの利用条件](https://www.pexels.com/license/)を参照。

| Pexelsの配布ページ | 使用箇所 | 解像度 | fps | ファイル |
| --- | --- | --- | --- | --- |
| [B　Jaxon Matthew Willis](https://www.pexels.com/video/a-black-car-drifting-on-the-road-14854563/) | 黒い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854563.mp4 |
| [R　Jaxon Matthew Willis](https://www.pexels.com/video/a-red-and-black-drifting-cars-racing-on-the-road-14854556/) | 赤い車の映像から走行音のみ | 3840×2160 | 30000/1001 | raw/14854556.mp4 |
| [M　Erik Mclean](https://www.pexels.com/video/video-of-a-tachometer-revving-9174928/) | 回転計の映像からエンジン音のみ | 3840×2160 | 24/1 | raw/9174928.mp4 |

## 再出力

編集用に source を複製し、複製先で作業する。次はBlenderとFFmpeg、ffprobeがコマンドで実行できる環境での例。制作時はWindows、Blender 5.3.1、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、Rust 1.85.1、FFmpeg 9.0.2を使用した。WindowsのNoto Sans JP可変フォント、Impact、Arial Bold、Arial Narrow Bold、Consolas Boldを参照する。

~~~powershell
New-Item -ItemType Directory -Force -Path work
rustc -O --edition=2021 liquid.rs -o work/liquid.exe
rustc -O --edition=2021 --crate-type cdylib shade.rs -o work/shade.dll
python -B events.py
blender -b NightRain.blend --python-exit-code 1 -P render.py
blender -b Surge.blend --python-exit-code 1 -P record.py
python -B measure.py
python -B score.py
python -B film.py
python -B lesson.py
~~~

- [measure.py](source/measure.py)が全保存コマの粒数と有限性を検査し、比較画像と集計を更新する。第10回からの比較用画像は study/ab に収録済み。Rustの実行ファイルとDLL、全粒子キャッシュ、描画途中の連番PNGは再生成する。右後輪と浅い条件のみを試すときは python -B events.py hero control を使える。全編の合成には全条件が必要。
- [film.py](source/film.py)が本編、[lesson.py](source/lesson.py)が解説・字幕・表紙を output に書き出す。完成版は[台本](../script.md)の順に編集し、解説の最後に本編10秒以降を収録した。制作時の通常速度の車と路面は前回の描画結果を再利用した。
- スローの視点や反射を作り直す場合は、Surge.blend を含まない新しい作業用コピーで blender -b NightRain.blend --python-exit-code 1 -P slow.py と python -B plates.py を順に実行し、record.py 以降をやり直す。検証シーンの再生成は、Puddle.blend が存在しない作業先で粒子計算後に blender -b Surge.blend --python-exit-code 1 -P inspect_water.py を実行する。
- [曲](Music.wav)・[雨](Rain.wav)・[水切り音](Wake.wav) は本編の先頭、[日本語ナレーション](Irodori_B.wav) は解説の先頭にそろえる。 [計測時間](times.json) は工程ごとの経過秒数。並行実行があるので合計は制作時間と一致しない。映像圧縮の時間に音声の結合は含まない。

## ナレーション

通常の再出力には source/voice の10本の音声を使う。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。

地球一周の手順編で採用した男性声（B）を継続し、take89、steps=20、weight=3.0、style=4.2 を使用。作業先に work を用意して python -B -X utf8 speak.py で再合成する。変更後は score.py の無音区間と字幕の切り替え位置を見直す。推論処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。
