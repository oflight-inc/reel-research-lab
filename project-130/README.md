# 第130回　落書きが、広い世界を歩く

資料「15 道具の組み合わせ」36番。ノートの中の鳥が、赤い長靴で紙の端を踏み外します。
ふわっと草原に着地すると、長すぎた足が大きな一歩に変わります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 47.55 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.14 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 原画と立体を見比べる

[原画](work/bird.png) ／ [線の座標](work/lines.json) ／ [Blenderのモデル](work/longlegs.blend) ／ [表面の柄](work/pencils.png)

鳥はこの作品のために作った手描き風の絵です。Blenderで輪郭を立体にし、ModernGLで動きと背景を描きました。ノートも草原もCGです。 実在の人が描いた絵や子どもの作品は使っていません。企画書の手書きとAIによる自動立体化は、自作の線を生成してBlenderでふくらませるコードで表現しました。Unreal Engineは使わず、草原とカメラの動きはModernGLで描いています。

1. [原画](source/sketch.py) は青い鳥を36パーツ、1327点で描きました。線の小さなゆがみは毎回同じ位置に出るようにしています。左上が原点で、右と下が正。脚は奥の側がA、手前がBです。[原画の記録](work/sketch.json)
2. [模様](source/paint.py) は胴、翼、くちばし、左右の長靴、目を閉じた顔の6区画に配置しました。[立体の生成](source/bird.py) では外周の点を保ったまま内側に高さをつけ、両側からふくらむ形を作りました。[描画用の頂点と面](work/model.npz) ／ [モデルの記録](work/model.json)
3. [歩きと視点](source/studio.py) はBlenderから取り出した頂点を使います。Blenderファイルには静止した鳥とその色を収めました。歩き、まばたき、羽ばたき、カメラと着地の動きは映像用のコードで追加。片方の長靴を止め、その間に反対の足を次の場所へ運びます。
4. [鳥の描画](source/bird.frag) では目の位置を向きに応じて補正。[風景](source/world.frag) ではカメラの移動を手前と奥に異なる割合で反映して、全体が見えるところまで引きます。[画面構成と字幕](source/film.py) ／ [足音や鳥の声と音楽](source/mix.py)

構成と台本、原画・立体・動画・音を作るコードに生成AIを使いました。音楽と効果音はこの作品用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 原画と立体は同梱しています。作り直すときは python source/sketch.py と python source/paint.py を順に実行し、Blender 5.3.1 に --background --factory-startup --python-exit-code 1 --python source/bird.py を指定します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [32, 150, 256, 309, 369, 591] コマ。冒頭の原画、振り向く姿、紙の端、落下、着地後の沈み、草原の遠景です。
- [追加検査](alignment.json) の bird に記録したとおり、立体の外周10か所の座標を原画と照合しました。最大の差は原画上で 2.93e-05 画素です。
- 紙の上で踏み外す前の4歩と、草原の10歩で、カメラの移動と拡大率を除いて支持脚の長靴の位置を比較。ずれは原画換算で最大 0.000322 画素。180×320に縮小した復号映像も、両足の周囲で赤い画素を延べ674か所確認しました。
- 足元と地面の高さがそろうのは 360 コマ目、体の沈みがいちばん大きいのは 367 コマ目。冒頭は0コマ目です。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音30か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.751（0〜255）、音の境界の差は 1.83e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
