# 第106回　音が、山になる

資料「15 道具の組み合わせ」13番。にんじんを切るたび、まな板に小さな山が一つ。
七つの打音を同じ基準で測って、雪の残る山並みを作ります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 30.39 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.05 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 「トン」を一つの峰にする

[録音](work/carrot.mp3) の左右を平均。48 kHzの波形を480サンプルずつに分け、振幅を二乗した平均の平方根を求めます。音ごとにこの実効値が最大になった一区間を選び、七つの中でいちばん大きい値のときに高さが4.45になるように換算します。解説の比較図の表示値は最高峰を100とした整数の概数です。[計測した高さ](work/peaks.csv) と [各区間の実効値](work/rms.csv) を参照。録音開始前の区間はゼロで埋めています。

- [打音だけの24秒](work/hits.wav) では七音を共通の倍率で調整し、切り出しの両端を短くフェード。元の打音が立ち上がる瞬間を本編の12、87、165、240、321、369、426コマ目に合わせました。0始まりの番号です。最終音声では伴奏、風、鳥の声を加えて全体の音量を整えています。高さを求めるのはミックス前の原音からです。
- [Blenderファイル](work/peaks.blend) の Seven cuts シーンにまな板、七つの峰、カメラを収録。タイムラインは1始まり。各山に元の実効値、頂の高さ、打音のコマ番号（0始まり）が入っています。48区間の値を周方向の輪郭と斜面に加えました。岩の凹凸、木目、にんじんは演出です。
- Blenderから [三角形とカメラの記録](work/terrain.npz) を取り出し、[描画](source/stage.py) で七山とまな板を配置。木目、光の輪、雪、影と最後の輪切りは合成時の処理です。Blenderの作業用表示と完成画の質感は異なります。解説の格子も形を示すための描画です。
- [録音の情報](source/recording.json) と加工情報　録音　Erbsland-Music「Cutting a Carrot」／ Freesound（CC0 1.0）
https://freesound.org/people/Erbsland-Music/sounds/634119/
https://creativecommons.org/publicdomain/zero/1.0/
公開試聴用の音源から七つの打音を抜き出し、順番と間隔を変えて使用しました。山の高さは、選んだ音の中での相対的な強さを表しています。

まな板、山、にんじんはCGです。台本と制作コードに生成AIを使用しました。解説の声はIrodori-TTSの男性声Bです。打音に添えた風や鳥の声、音楽は独自に合成しました。 作曲と効果音には [音のスクリプト](source/mix.py) を使用しました。文字は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。書体・話者データ・モデル重みは同梱していません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 収録した計測結果と三角形から再制作するときは次の項へ。最初から作り直すときは python source/measure.py を実行後、Blender 5.3.1 の専用プロセスを --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py で起動。最後に python source/projection.py で画角を確認します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜き出し](../frames/comparison/compare.png) は左上から [53, 115, 265, 449, 545, 666] コマ目。[確認した投影位置](work/visibility.json) にはカメラから各山頂までの間に別の山があるかを記録。516、546、576、600コマ目では七頂すべてが画面に収まり、頂は他の山に隠れません。666コマ目で輪切りのオレンジ色の領域を七つ確認しました。
- [同期の照合](alignment.json) は七つの打音と解説八行について、復号した音声と採用素材を前後10ミリ秒の範囲で比較。相互相関のピークのずれは最大で打音 0 サンプル、解説 0 サンプル。七山とも打音のコマを高さゼロとし、次のコマから立ち上がっています。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.680（0〜255）、音の境界の差は 4.67e-09。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
