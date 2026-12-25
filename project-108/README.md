# 第108回　欠けた歯車を、作り直す

資料「15 道具の組み合わせ」50番。止まった時計にぐっと寄ると、朱色の歯車に小さな隙間が。
歯を一枚戻した図面から立体を作り、軸に収まる瞬間に秒針と音を合わせます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 38.78 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 27.75 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 欠けた一枚を見つける

[時計のシーン](work/clock.blend) の上に金色の30枚、中央に朱色の24枚、下に銅色の20枚の歯を配置しました。最初は中央の歯を一つ抜いてあります。寄りのカットに重ねた金色の輪郭は、同じカメラで交換用の歯を元の位置に投影したものです。

- [歯の設計](source/cad.py) では基準円の直径を歯数と同じミリ数に設定し、圧力角20度のインボリュート曲線を使っています。外径26 mm、軸穴の直径4 mm、厚さ2.4 mm。[設計データと形状検査](work/design.json) に、閉じた形状の検査と上下それぞれ241通りの回転角で行った断面の標本検査を収録しました。
- [映像用の立体データ](work/wheel24.stl) の1単位は1 mmの想定です。造形カットは0.2 mmずつ厚くなるように[12層の時刻](work/layers.csv)を指定し、[描画時](source/stage.py)に表面を光が走るようにしました。実際のプリンターの経路や強度をシミュレートしたものではありません。映像用模型につき、高い負荷や熱がかかる用途には使わないでください。架空の時計で部品の造形と交換を描いた映像です。実物の3Dプリントや修理、耐久性の確認は行っていません。
- Blender の Tick シーンには時計本体とカメラの動きを収録しました。タイムラインは1始まりです。[形状とアニメーション](work/clock.npz) を読み、金属の照り、エナメル、木目、影、被写界深度、図面、造形台、字幕を別途描画して合成します。図面と積層は本編4.9秒から15.6秒の間に挟む別カットです。
- 秒針は上の歯車と一緒に時計回りに6度ずつ進みます。中央は逆向きに7.5度、下は時計回りに9度。歯数と回転角の積の大きさをそろえています。運動は[時刻と角度](source/motion.py)で指定し、接触力や時計内部の動力は計算していません。

時計と歯車はオリジナルのCGです。台本と制作コードに生成AIを使用しました。解説の声はIrodori-TTSの男性声Bです。時計の音や旋律はこの映像用に合成しました。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体ファイル、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、mapbox_earcut、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 収録した形状と動きから再制作するときは次の項へ。最初から作り直すときは python source/cad.py を実行後、Blender 5.3.1 の専用プロセスを --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py で起動。同じ起動設定で source/proof.py を実行すると時計の作業用表示を確認できます。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の比較](../frames/comparison/compare.png) は左上から [0, 101, 192, 408, 502, 632] コマ目。検査は0始まりです。528コマ目に交換部品の高さが0になり、同時に最初の音を鳴らします。そこから3コマで針がひと目盛り進みます。6回の動きすべてで、回転前後の秒針の投影位置に赤い針があることを納品動画から確認しました。
- [時計の音の素材](work/tick.wav) の先頭は本編17.60秒。[同期の照合](alignment.json) では復号した音と比較して相互相関のピークのずれを前後10ミリ秒の範囲で検査。最大で時計の音 0 サンプル、解説 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.558（0〜255）、音の境界の差は 4.97e-09。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
