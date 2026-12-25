# 第114回　「水」の字が、ほどけて水になる。

資料「15 道具の組み合わせ」35番。「水」の字が一滴ずつほどけて、白い器にたまります。
四つの線に厚みをつけ、2,482個の粒で流れを作る手順を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.38 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 26.04 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 一文字から一皿へ

資料35番「漢字が、その物になる」をもとに制作しました。フルサイズの本編は24秒でループします。5秒で最初の一滴が器に触れ、最後の一画を残して左右の線が順に落ちます。20.3秒から水を文字に戻します。

1. [筆画の作図](source/mizu.jsx) は Illustrator 31.0.1 を使用しました。[原画](work/mizu.ai) は字形を四つの閉じた曲線として描いたものです。[制御点](work/contours.json) は各点の左ハンドル、アンカー、右ハンドルの順です。
2. [Blenderの造形](source/vessel.py) は、筆画を押し出して縁に丸みをつけた後、器を回転体として作ります。[Blenderデータ](work/mizu.blend) は水が落ちる前の形状を収録しています。アニメーションは次の工程で計算しました。
3. [粒の配置](source/seed.py) では [Blenderの三角形](work/guides.npz) を正面に投影し、輪郭までの距離に応じて奥行きを絞りました。[比較図](work/guide.png) の左は筆画、右は初期配置です。[粒](work/seed.npz) は、縦とはね、左の払い、右上、右下の順に [938, 697, 270, 577] 個。重なる場所に粒を二重に入れないようにしました。
4. [流れの計算](source/motion.py) は各コマを三分割し、近い粒の密度と距離から押し合い、引き合い、速度の伝達を近似します。最初の一滴は 25 個の粒をまとめ、形を保つため中心に向けて位置を補正します。下に落ちた粒は器の断面に沿って動きます。軸はZが上で、距離と時間はアニメーションのために調整したものです。
5. [動き](work/flow.npz) の pos はコマ、粒、XYZ の順。release は動き始める時刻、landed は最初に底に触れたコマで、直接触れていない粒は -1。main と lesson は各動画のコマと計算結果との対応です。
6. [描画](source/stage.py) で粒を画面に投影し、手前にある面と厚みをまとめます。[水の色](source/liquid.frag) は傾きに応じて背景をずらし、窓を映し込んだものです。細かい波紋と底の光は [器](source/ceramic.frag) にも加えました。[編集](source/film.py) と [音](source/mix.py) は同じコマ番号を参照します。音は水滴、風、澄んだ打音と低い響きを合成しました。

水の動き、器と背景はCGです。実写の水は使用していません。粒子の計算と光の表現は映像用に簡略化しています。 主役の「水」はこの映像用に描いた文字です。音楽と効果音もこの作品用に合成しました。台本と制作コードに生成AIを、解説にIrodori-TTSの男性声Bを使用しています。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 同梱の作図・造形・粒データを使えば次の項から実行できます。作図から再計算するときは、新しい作業フォルダーに source と採用音声 work/voice をコピーします。PowerShellで source/vector.ps1 を実行します。次に Blender 5.3.1 の専用プロセスで --background --factory-startup -noaudio --python-exit-code 2 --python source/vessel.py を実行します。次は python source/seed.py、python source/motion.py の順です。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜粋](../frames/comparison/compare.png) は上段左から順に [0, 143, 260, 405, 509, 604] コマです。検査は0始まり。[造形](work/guides.json) と [粒の数](work/seed.json) を確認し、元の輪郭と半径18ピクセルで初期の粒を描いた正面投影を比較しました。重なった面積を両者の和集合の面積で割ると 0.939 です。
- [軌跡](work/flow.json) は610コマ、各2,482粒。粒の中心から器の底までの鉛直方向の距離は最小 0.0310。中心軸からの半径は最大 1.5499 で、内側の半径2.06に収まっています。粒のうち 2402 個が底に直接触れました。
- [検査記録](alignment.json) に各グループの最初の接触を記録しました。[同期確認用の音](work/events.wav) は [150, 255, 377, 388, 494] コマに置きました。復号した音との相互相関のピークを前後10ミリ秒内で検査。ずれは最大で効果音 0 サンプル、解説8行 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.579（0〜255）、音の境界の差は 8.06e-09。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
