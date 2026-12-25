# 第157回　しょうゆ・海水・なみだ。かわくと、どれ？

資料「15 道具の組み合わせ」106番。透明な水玉が乾くと、四角、枝、輪の３つの絵に。
色を伏せた図案から、どれをなみだに見立てたかを当てるクイズです。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.28 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.57 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 一滴の中に描いた絵

顕微鏡をのぞいたような創作CGです。３つの模様はこのクイズのために描いたものです。実物の観察や採取はしていません。音楽と効果音も作品用に合成しました。

- [図案](source/crystals.py) ／ [途中と最後の比較](work/preview.png)。乱数の種を固定。Ａは大きさを変えた四角の表面を段状に、Ｂは線の途中から次の枝を出すように、Ｃは少しずつ形の違う輪に切れ目を入れて描きました。
- [Ａ](work/A.png)、[Ｂ](work/B.png)、[Ｃ](work/C.png) は1280×1280の制御用画像です。赤に光の強さ、緑に現れるタイミング、青に光る縁を入れました。緑の値を進行度が追い越すと模様が浮かび、巻き戻すと消えます。実際の乾燥を測った値は使用していません。
- [画面の構成](source/film.py) ／ [水玉と反射の計算](source/glass.frag) ／ [毎コマの設定](work/positions.csv)。各粒の中心と半径は左上を原点にピクセル単位。進行度Ａ、Ｂ、Ｃと色の復帰度は0から1を使います。
- [音の編集](source/mix.py)。音程の立ち上がりが速い音で一滴を、短い音を連ねて３種類の模様を表現。音の定位と余韻を加えました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 図案を作り直すときは python source/crystals.py を実行します。生成済みの図案も同梱しています。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 244, 329, 428, 502, 587] コマ（0始まり）。冒頭と一滴ずつの拡大、色を戻す前と後の比較です。
- [照合コード](source/validate.py) ／ [結果](alignment.json)。各図案の出現を61段階で照合。各図案の明るさと本編502コマ目で水滴の内部に見える模様の相関はＡ、Ｂ、Ｃの順に 0.981, 0.987, 0.982。587コマ目では、紺色の地を除いた図案の線や面で色の変化を検査しました。
- WAVと復号音声は本編10点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.518（0〜255）、音の境界の差は 2.59e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
