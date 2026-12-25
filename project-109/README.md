# 第109回　鉛筆の道がつながると、町に電気がつく

資料「15 道具の組み合わせ」81番。鉛筆が白い隙間を埋めると、紙の家の窓が一軒ずつともります。
一本の曲線をもとに、芯の動き、点灯、紙に映る光を作る手順です。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 31.84 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.81 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 鉛筆の線が窓の明かりになるまで

[Illustratorの下絵](work/road.ai) には三軒の家と一本の曲線が入っています。[書類から取り出した制御点](work/knots.json) と [設計](source/route.json) を照合しました。曲線を構成する九区間のうち、手前から二、五、八番目に隙間があります。

- [線の長さと明かり](source/motion.py) では各区間を320分割し、弧の長さに沿って鉛筆の芯を動かします。描き終えた点と次の始点との距離を調べ、出発点から線が続いている家の窓だけを明るくしました。三か所のつながり方は全8通りを確認。判定は[毎コマの表](work/lights.csv) と [先端の座標](work/route-motion.json) に収録しています。
- [町の立体データ](work/town.npz) は 21,488 枚の三角形で構成。屋根、壁、窓、木、鉛筆、消しゴムを [Python](source/model.py) で作成し、[ModernGL](source/stage.py) で描画。紙の上の模様、窓枠の影と光の広がりは [シェーダー](source/paper.frag) で調整しています。[地図](source/map_plate.py) にも同じ道と判定を使いました。
- [音](source/mix.py) は鉛筆と消しゴムで雑音の周波数や強弱を変え、点灯には順に高くなる三つの音を当てました。紙をこする音は試聴後に少し下げました。

紙の町、鉛筆、消しゴム、窓の点灯はCGです。描いた線がつながったかを座標で判定しています。電源は使わず、実物の通電や明るさは検証していません。 町と道はオリジナルのデザインです。音楽と効果音はこの作品用に合成しました。台本と制作コードには生成AIを使用し、解説にはIrodori-TTSの男性声Bを使用しました。 文字は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは同梱していません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. Illustrator 31.0.1 で作った図と座標を収録済みです。再作図が必要な場合だけ、別の空の作業場所に source をコピーし source/vector.ps1 を実行します。既存のデータは上書きしません。python source/motion.py、python source/model.py の順で時刻表と形状を作成します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [点灯の比較](../frames/comparison/compare.png) の上段は点灯の直前、下段は点灯した瞬間です。上段左から順に [31, 188, 520, 32, 189, 521] コマ目。コマ番号は0始まりです。各家の丸窓の位置を計算し、復号した動画で点灯 [32, 189, 521] と消灯 [621, 651, 680] の前後で赤の値が変化したことを確認しました。判定に使った範囲は各窓の中心25×25画素です。
- 芯が紙に触れる 147 コマで、モデルの芯先と曲線の対応点を照合しました。[同期記録](alignment.json) で復号音声と [点灯音](work/chimes.wav)、解説8行の相互相関を前後10ミリ秒の範囲で比較。最大のずれは点灯音 0 サンプル、解説 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.454（0〜255）、音の境界の差は 1.62e-09。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
