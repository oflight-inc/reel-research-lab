# 第175回　1枚の写真に、奥行き

資料「15 道具の組み合わせ」18番。白い縁に収まっていた写真が、画面いっぱいに広がります。
湖の上を進んで橋を越え、富士山の雪の稜線まで寄っていく24秒です。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 14.45 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 15.41 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 写真に入る仕組み

原写真「Fuji Kawaguchi 255.JPG」　Marion & Christoph Aistleitner 撮影、2014年1月19日、Wikimedia Commons、CC0 1.0。
https://commons.wikimedia.org/wiki/File:Fuji_Kawaguchi_255.JPG
写真１枚をCGで加工しました。奥行きや、橋の裏に補った景色は想像です。風や水、シャッターの音と伴奏はこの作品のために合成しました。

- [元写真と利用条件](source/credit.json) ／ [写真](work/Fuji_Kawaguchi_255.JPG) ／ [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。写真中に識別できる人物の顔は見当たりませんでした。実測した距離や空撮映像は使っていません。
- [座標](source/lake.py) ／ [Blenderの処理](source/build.py) ／ [編集用のシーン](work/lake.blend)。Photoshopの選択作業を、橋の輪郭と橋脚をコードでなぞる作業に置き換えました。Blender 5.3.1 で原画を投影した４つのメッシュとカメラを作成。奥行きの仮の値は山頂172、対岸28.5、橋24です。
- [カメラとメッシュ](work/projection.npz) ／ [各コマの位置](work/positions.csv)。Blenderの１〜720フレームが映像の０〜719コマに相当します。カメラの光軸は正面を向いたまま、位置とレンズの焦点距離とシフトで山頂へ寄ります。背後の橋の座標には画面外の値を記録しています。
- [投影](source/travel.vert) ／ [補完](source/travel.frag) ／ [画面構成](source/film.py)。BlenderのデータをModernGLで描画。シーン単体は投影とカメラの確認用です。橋の後ろを補う処理、水面の揺れ、色の調整、白い枠と文字は最終合成時に入れています。
- [音](source/mix.py)。風の低い音を橋に合わせ、山頂に近づくと音程が上がるようにしました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の projection.npz を使用します。作り直す場合は Blender 5.3 の専用プロセスで blender --background --factory-startup --python-exit-code 1 --python source/build.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 155, 271, 328, 471, 719] コマ（0始まり）。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。全614三角形の頂点を開始位置から投影。幅864に換算した最大誤差は 0.000061 画素。271コマ目でカメラ前進による橋の拡大率は山頂の 2.14 倍。カメラが橋より先に出た区間は [349, 519] コマです。復号した橋と水面の明るさの差、山頂上の空の青みも各４か所で比較しました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.213（0〜255）、音の境界の差は 1.02e-07。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
