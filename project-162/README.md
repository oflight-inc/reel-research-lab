# 第162回　暗い部屋に、光の3D

資料「15 道具の組み合わせ」55番。点や小さな輪が映る画面を動かすと、部屋に光の自転車が浮かびます。
立体を240枚に切って光を足す方法と、ペダルの回転に車輪を合わせる手順を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.12 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 16.77 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 空中に一枚ずつ光を置く

Blenderで自作した自転車を使用。暗い部屋でのタブレットの移動と長時間露光は、PythonとGLSLによるCGで再現しました。ベルや歯の音、音楽も作品用に合成しています。

- [造形と切断](source/bicycle.py) ／ [Blenderモデル](work/NightRide.blend)。６つのメッシュと５色を使いました。側面を基準に、後輪の端から前輪の端までを240等分します。各区間の中央の平面と、モデルを構成する 44,128 枚の三角形との交線を求めました。
- [断面の位置](work/planes.csv) ／ [形状と断面](work/slices.npz)。edges の１行は端点２個のXYZ、色、部品番号、断面番号の順。全部で 75,338 本あります。作業データは０から始まり、画面では１〜240で表示します。solid は面の頂点と色と部品番号です。
- [露光の計算](source/expose.vert) ／ [室内と合成](source/room.frag)。仮想のタブレットが通り過ぎた断面を全部加算します。鏡像は床の高さで反転し、粗いぼかしを重ねています。解説の３・４工程目はその瞬間の１断面だけを表示。５工程目は光の加算を有効にして比べられるようにしました。
- [動きとカメラ](source/film.py) ／ [全コマの値](work/positions.csv)。車輪のスポークはクランクの２倍の角度で回し、左右の踏み板の向きは水平を維持しました。回転部品には少し前の角度の光を残しています。毎秒10枚で動かし、１枚を３コマずつ表示しました。暗室や実際の移動撮影はありません。
- [音](source/mix.py)。電子音の周期を変えて画面の移動を表現。ベルは周波数の近い音と高い倍音を重ね、車輪が１周する間に18個の細かな歯の音が鳴るよう配置しました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱データを使う場合は手順２へ。自転車を描き直す場合はBlender 5.3.1 の専用環境で blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/bicycle.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 93, 210, 303, 418, 582] コマ（0始まり）。画面、走査途中、全体、前方の視点、ペダル、床の反射を見比べられます。
- [検査](source/validate.py) ／ [結果](alignment.json)。全240面に切り口があり、面と線の端点の最大位置差は 2.98e-08 m。本編でクランクが３周する区間のうち79枚を対象に、左右のペダルの位置を投影しました。復号した画像で、その周囲が赤く光った位置は 158 か所中 158 か所です。３コマごとの元画像の一致も検査しました。
- WAVと復号音声は本編11点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.510（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
