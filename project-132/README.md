# 第132回　線がふくらむ

資料「15 道具の組み合わせ」１番。案内マークの線がふくらみ、急に影が落ちます。
看板が揺れる「雲のりば」に、絵とそっくりのゴンドラがやってきました。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 47.42 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 31.64 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 雲から下げたゴンドラ

「雲のりば」はこの作品のために作った架空の案内マークです。Illustratorで線を描き、Blenderで立体にして、Photoshopで塗装のすれを作りました。空と山、看板の揺れや光、ゴンドラは自作のCGです。 動きと合成には、企画書で候補に挙がっていたAfter Effectsや動画生成モデルの代わりに、PythonとModernGLを使用しました。

1. [原画](work/sky.ai) はIllustrator 31.0.1で雲、ゴンドラ、星、風、外枠など計14本の線を描き、制御点、太さ、色を[曲線の記録](work/curves.json)に書き戻しました。
2. [立体](work/sky.blend) はBlender 5.3.1のベジェ曲線で作成。丸い断面をつなぎ、開いた線の先に丸みを加えました。看板と金具を含む[頂点と面](work/model.npz)は右、下、手前が正。円盤の表の中心は (420,420,0) です。Blenderには静止モデル、カメラ、照明を収録しました。[モデルの記録](work/model.json)
3. [塗装の４層](work/wear.psd) はPhotoshop 28.1.0で作りました。[合成結果](work/wear.png) の明るい点を利用して金色の下地を見せます。曲面の向きに応じて塗装のすれ具合も変えています。[質感の記録](work/wear.json)
4. [姿勢と動き](source/studio.py) で曲線の奥行きを持ち上げ、[光の向きから線を投影](source/cast.vert)して[看板に影をつけます](source/sign.frag)。上の２つの金具を画面内に投影し、その位置までひもを下ろしました。[空とゴンドラ](source/air.frag) は正面から絵を見た時の形に寄せて描きました。風に合わせて少し傾け、山の手前、雲の後ろを通しています。[字幕・図解](source/film.py) ／ [３拍子の音楽と効果音](source/mix.py)

構成と台本、原画・立体・動画・音を作るコードに生成AIを使いました。音楽と効果音はこの作品用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。


1. 原画、立体、質感は上記のファイルをそのまま使えます。素材から作り直す場合だけ空の別作業場所で source/vector.ps1 を実行。Blender に --background --factory-startup --python-exit-code 1 --python source/sign.py を指定し、続いて source/patina.ps1 を実行。デスクトップ版IllustratorとPhotoshopが必要です。ノイズの位置は毎回変わるため、同じ模様で描画する場合は同梱のPNGを使用します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録


- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 40, 208, 348, 496, 591] コマ。平面、影、金色の下地、つり下がる看板、ゴンドラとのすれ違い、到着の順です。
- [追加検査](alignment.json) の sign に記録したとおり、原画14本の中心線上の計252点で、冒頭の復号画像の線の色を照合。線ごとの一致率は最低 88.9％です。各点の周囲13×13画素に、RGBの平均絶対差が22未満の色があるかを見ています。
- 曲線の断面は14角形で近似しています。縦のつり棒と星の縦線では、辺の中心同士を結ぶ方向が奥行きになるため、最大の奥行きは線幅の約97.5％です。14本とも投影方向に合わせて計算した幅と比べました。
- 180×320に縮小したとき、雲の下（X=72〜80、Y=148〜152）で明るさの中央値が173を下回るのは 26 コマ目。最初を0コマ目とします。ひもの端と金具の中心も 218 か所照合し、画面上のずれは最大 1.79e-06 画素でした。ゴンドラが接近する139コマで、車体付近に赤い画素が毎回あることも確認しました。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音14か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.292（0〜255）、音の境界の差は 7.14e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
