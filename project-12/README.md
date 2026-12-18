# REDLINE　水の反撃

[本編](../video.mp4)の1.8秒から、赤い車の右後輪が水たまりを踏む。車輪が水を押し、水から受けた反作用で車輪の回転と高さが変わる。さらにばねが縮み、少し遅れて車体が持ち上がる。[上下から見た同一時刻](../frames/comparison/contact.jpg)を比較できる。[解説の20秒](../frames/comparison/making_f0650_grooves.jpg)では、路面の下から溝に入った水だけを水色で表示した。

| 動画 | 尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 16.8秒・504コマ | なし | なし |
| [作成手順・YouTube用](making.mp4) | 56.8秒・1,704コマ | Irodori-TTS 男性声（B） | なし |

縦1080×1920、30 fps、H.264、AAC 48 kHzステレオ。[検査値とSHA-256](verification.json)・[計測時間](times.json)・[字幕](making.srt)・[台本](../script.md)を収録した。

## Blenderで見る

- **[Backlash.blend](source/Backlash.blend)** は本編の冒頭15秒。車とタイヤ、照明、霧、反射用の連番を含む。1〜24コマはタイヤの接写、55〜144コマは右後輪、253〜312コマは左前輪。車輪の高さと回転、車体の角度を調整したアニメーションを保存した。水面、雨筋、色調整、タイトルと音は後工程で加えた。反射はレンダー表示で確認できる。編集するときは source フォルダー全体を複製する。
- **[Channels.blend](source/Channels.blend)** は55〜144コマの水を追加した検証用。タイムラインで印のある24時点に全94,654個の座標をシェイプキーで記録し、間は線形補間した。111コマ目が計算開始から0.100秒後。テンキーの0でカメラから抜け、中ボタンで回転すると角度を変えられる。水色の球は表示用で半径2.55 mm。重い場合は「Display particles」モディファイアの表示を切る。[検算スクリプト](source/validate_cloud.py)がシェイプキーと同梱の粒子データを照合する。
- [NightRain.blend](source/NightRain.blend) は組み直す前の第10回の車とコース。第11回で導入した粒子法と比較できるよう、同じ車両とコースを引き継いだ。

## 反作用の比較

右後輪を調べる区間は約0.167秒。初期水深は中心部で20 mm、粒の間隔は5 mm、車速は計算開始時に約82 km/h。粒の初期位置と車輪の基準軌道をそろえた。表の高さは、水の反作用を返さない走行を基準とする上方向の最大変位。回転は基準との差が最も大きい時点を示す。

| 条件と時系列データ | 右後輪中心 | 車体中心 | 後輪の回転差 |
| --- | ---: | ---: | ---: |
| [溝あり・反作用あり](source/study/data/hero/coupling.csv) | 11.07 mm | 2.04 mm | −5.74 rpm |
| [溝なし・反作用あり](source/study/data/slick/coupling.csv) | 12.99 mm | 2.44 mm | −1.98 rpm |
| [溝あり・反作用なし](source/study/data/locked/coupling.csv) | 0 mm | 0 mm | 0 rpm |

[車輪と車体のグラフ](../frames/comparison/making_f1321_rise.jpg)で水色の右後輪は約67 ms、橙色の車体中心は約137 msで最高点に達した。間隔は約70 ms。[溝の有無を比較したグラフ](../frames/comparison/making_f1462_slick.jpg)では、最大上昇量の差は約1.9 mm。いずれもこのモデルと条件での結果で、実車の試験値やタイヤの性能評価には使えない。

## 何を計算したか

1. [タイヤ形状](source/tread.py)で半径360 mmの車輪に、幅16 mmの縦溝4本と斜めの溝32組を刻む。深さは10 mm。ひとつの形状を8輪で共有し、背景の高架を含め[全カットを撮り直した](source/shoot.py)。
2. [流体計算](source/liquid.rs)は、Macklin と Müller の [Position Based Fluids](https://matthias-research.github.io/pages/publications/pbf_sig_preprint.pdf) を参考にした独自実装。水の粒が過密な部分をほどき、重力、粘性、空気抵抗を加える。円周に沿った位置と横方向の位置から溝の側壁や底を判定する。溝の範囲では、粒が溝の底や側壁に接するまで進める。水に触れたタイヤは、次の計算ステップでは反作用で位置と回転が変わる。右後輪は毎秒3,600ステップ、1ステップの密度補正は5回。
3. 粒子の質量を水の密度1,000 kg/m³と粒の間隔の3乗から設定。タイヤが粒の位置を補正した量に質量を掛け、時間刻みで割って力積を近似し、反対向きの力積と回転への寄与を積算した。路面への押し戻しは独立に処理する。車軸の回転、車体の並進、前後・左右の傾き、向きの変化を数値積分した。
4. [元の走行計算](source/physics.py)を基準とし、各水たまりでの変動を追加。総質量1,320 kgのうち各輪に42 kg、ばね上に1,152 kgを配分。各輪のばね定数は42,000 N/m、減衰係数は3,200 N·s/m。タイヤの上下方向には別のばねと減衰を仮定。実際の製品の仕様ではない。[11か所の設定](source/events.py)・[車輪の基準位置](source/tank.py)・[描画用の姿勢](source/program.py)を収録した。
5. [measure.py](source/measure.py)が粒の位置とタイヤの回転から溝内部の粒を選び、[下面図の集計](source/study/lab/grooves.csv)を作る。[水の描画](source/water.py)ではカメラに投影し、[奥行きと反射の処理](source/shade.rs)で水面を描いた。雨や細かな霧は別に重ねた。水音は空中の粒の割合と右後輪の上下速度に合わせて強弱をつけた。

**データを読む**　[集計](source/study/results.json)の変位などは値と局所時刻の組。coupling.csv の Jx、Jy、Jz は各ステップでタイヤが受けた力積（N·s）。局所座標の y は車輪の基準進行方向、z は上向き。zRR と dz は右後輪中心と車体中心の高さの変化（m）、domega_R は後輪の回転差（rad/s）。slot_count は接触判定中の件数。投影図は位置補正後の粒の中心を数え直すので集計方法が異なる。[数値サンプル](source/study/sample.npz)は時刻0.100秒の3条件。各行は位置3成分、速度3成分、密度計算用の重みの和。

**モデルの限界**　水たまりごとに独立した局所計算で、区間の終端から18コマかけて基準走行に戻す。水の力を長い区間にわたり累積する運動モデルではない。接触形状は溝と肩を含む近似形状で、ゴムの局所変形、空気の巻き込み、路面全体の水の流れは省略した。水粒子には30 m/sの速度上限があり、数値的な誤差や減衰が残る。動画のグラフは車輪と車体の動きを拡大している。本編は長さを物理計算の縮尺で反映した。

## 素材とクレジット

映像はオリジナルの３Ｄアニメーション。第10回のBlenderシーンと第11回の粒子法を基に新規描画した。走行音は下表の３本の音声を加工した。撮影者名を２本の動画内と説明文に掲載。外部素材の元動画や未加工の録音は同梱していない。再制作の際はリンクから入手し、source の中に raw を作って下表の相対パスに置く。[素材のSHA-256](source/sources.json)・[Pexelsの利用条件](https://www.pexels.com/license/)を参照。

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
python -B program.py
blender -b Backlash.blend --python-exit-code 1 -P record.py
python -B measure.py
python -B score.py
python -B film.py
python -B lesson.py
~~~

- 収録済みの Backlash.blend と study/spec の反射連番を使用する。カメラや車輪を変更する場合は、Backlash.blend のない新しい作業用コピーを用意し、program.py のあとに blender -b NightRain.blend --python-exit-code 1 -P shoot.py と python -B plates.py を実行してから record.py 以降を進める。
- [film.py](source/film.py)は本編、[lesson.py](source/lesson.py)は解説・表紙・字幕を output に書き出す。[score.py](source/score.py)には上表の走行音が必要。検証用シーンは Channels.blend のない作業用コピーで、粒子計算後に blender -b Backlash.blend --python-exit-code 1 -P inspect_water.py で生成できる。全粒子のキャッシュ、実行ファイル、DLL、合成前のPNGは再生成する。
- [曲](Music.wav)・[雨](Rain.wav)・[水切り音](Wake.wav) は本編の先頭、[日本語ナレーション](Irodori_B.wav) は解説の先頭にそろえる。 [計測時間](times.json) は工程ごとの経過秒数。並行実行があるので合計は制作時間と一致しない。本編の合成は描画と並行して行ったため、計測値には後続フレームを待った時間を含む。

納品用の本編は容量を抑えるため、初回の映像からH.264で2パス圧縮した。音声はそのまま使用した。再生成する場合はリポジトリの delivery/fit_video.py に入力・出力のパスを順に渡す。

## ナレーション

通常の再出力には source/voice の10本の音声を使う。再収録する場合は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使用。source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。

地球一周の手順編で採用した男性声（B）を継続し、take89、steps=20、weight=3.0、style=4.2 を使用。作業先に work を用意して python -B -X utf8 speak.py で再合成する。変更後は score.py の無音区間と字幕の切り替え位置を見直す。推論処理は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)を収録した。
