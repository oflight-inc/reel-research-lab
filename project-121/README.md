# 第121回　段ボールの町に、入る

資料「15 道具の組み合わせ」23番。赤鉛筆の先にある小さな入口をくぐると、紙の電車が大通りを横切ります。
机から時計台の上まで、カメラを一度も切り替えずに旅します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.00 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 32.98 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 机から町の中へ

この町は架空のCG模型です。実物の段ボールを撮影・スキャンする工程は、紙の層や通りを立体で組み立てる方法に置き換えました。 町、乗り物、看板の代わりの目印は本作用のデザインです。

1. [Unity用スクリプト](source/Avenue.cs) で通りや門、時計台を箱で組み、カメラの位置、向き、縦の画角を滑らかにつなぎます。簡略化した町で、カメラの周囲に置いた半径0.09の球が箱に当たらないことを720コマ確認しました。座標の単位は模型の中で決めた値です。[カメラと電車](work/visit.csv) ／ [書き出した動き](work/visit.f32) ／ [Unityの記録](work/engine.json)
2. [座標の変換と検査](source/motion.py) で上をZ、奥をYにそろえます。visit.f32はリトルエンディアンの32ビット浮動小数点。各コマの先頭から番号、Unityの位置XYZ、右向き角、仰角、縦画角、電車のX、続いてカメラと電車の4行4列の変換行列を行の順に保存しています。[検査結果](work/visit.json)
3. [造形](source/model.py) では入口の上に波形の紙を挟み、壁の窓、12棟の店、紙の木、旗、時計台を組みました。[三角形のデータ](work/town.npz) は22,606面。各頂点には座標3値、法線3値、部品番号、色番号を記録。[色と照合値](work/model.json)
4. [描画](source/stage.py) では紙の繊維、光と影、焦点の移動を加えます。Unityの動きを使い、最終的な絵はPythonとModernGLで描きます。時計の秒針は600コマ目から速め、716コマ目までに時間を余分に進めて冒頭につなぎます。電車は画面の外で退避します。
5. [編集](source/film.py) では、本編のカメラを一度も切り替えず、解説では波形の断面とカメラの高さを図にしました。最後は左から冒頭の映像を重ねて、構図が合う所を見せます。表紙の電車は同じ模型を低い別の角度から見ています。
6. [音](source/mix.py) では三拍子の16小節、紙の刻み、車輪、鐘、時計を波形と雑音から作りました。鐘の二打は本編の345、357コマです。解説は[8行の音声原稿](source/lines.json)と採用した声を収録しています。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体や話者のデータ、モデルの重み、Unity本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の動きと造形で作る場合は次の項へ進みます。動きから作り直す場合は python source/prepare.py で専用の CutTown を用意。Unity 6000.3.31f1 を -batchmode -quit -nographics -projectPath の後に CutTown の絶対パスを置き、-executeMethod Avenue.Export を指定して起動。続けて python source/motion.py、python source/model.py を順に実行。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は上段左から順に [19, 119, 179, 245, 357, 519] コマ。冒頭は0コマ目。机、入口、通り抜ける途中、大通り、電車、時計台の順です。
- [映像と音の照合](alignment.json) で、描画用の三角形それぞれを包む箱とカメラの距離を各コマで確認しました。最も近い箱までの距離は 0.547 です。165〜202コマで入口を通過。347〜367コマで赤い車体、490〜550コマで時計の針の赤い中心を追跡しました。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音21か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.482（0〜255）、音の境界の差は 2.54e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
