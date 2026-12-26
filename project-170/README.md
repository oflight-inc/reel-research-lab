# 第170回　雨音で、部屋に波紋

資料「15 道具の組み合わせ」48番。夜の部屋に、雨音が見えた。
最初のひとつは何もない壁に。雨が強くなると、青と金の波紋が足元まで広がります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 37.74 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 36.37 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 一滴ずつ、音を光に

環境音の録音は自作の合成雨音で、室内での投影と撮影はCGで表現しました。部屋の絵と音楽もこの作品のために作りました。音の分析と光の描画にはPythonとGLSLを使っています。

- [雨を作る](source/drips.py) ／ [雨音](work/drips.wav) ／ [検出結果](work/onsets.csv)。小雨、大粒のしずくを別に作り、混ぜてから測ります。各コマの先頭960サンプルを使い、帯域を絞った信号の実効値が0.039を超え、１コマ前の1.75倍を超えたところから輪を広げました。
- [室内の原画](source/room.py) ／ [壁と床](work/wall.png) ／ [窓・植木・明かり・本](work/near.png)。前景と背面を分け、光が本や窓を横切らないようにします。実物の投影機やTouchDesignerは使わず、[自作の描画処理](source/room.frag)で床の遠近を作りました。壁と床の継ぎ目は原画の上から1190画素。奥と手前で波紋の間隔が変わります。
- [演出](source/film.py) ／ [各コマの数値](work/positions.csv)。左右の信号のエネルギーの差を和で割った値を横位置に、強さを波の速さと明るさに使いました。縦位置は一滴ごとに指定。壁から床を追い、最後の一滴で最初の構図に戻ります。
- [音の編集](source/mix.py)。本編には分析に使った雨をそのままの時刻で入れ、短い残響と控えめな和音を加えました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の原画と雨音を使う場合は手順２へ。作り直す場合は python source/room.py と python source/drips.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。生成後は専用環境で source/trim.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 46, 201, 323, 515, 674] コマ（0始まり）。波紋の発生、折れ曲がり、重なりと最後の一滴を確認できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。雨音から検出した28点と、波紋が生まれたコマの一致を照合しました。復号画像の28、39、50コマ目で１滴目の中心から右の明るいふちまでの距離は順に [66, 152, 245] 画素。左右の差が大きい22か所で、復号後も左右の方向が一致しました。１秒間で画面の平均輝度が28段階以上変化する回数を移動窓で計測。本編の最大値は0回です。これは画面全体の平均値の検査です。
- WAVと復号音声は本編28点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.678（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
