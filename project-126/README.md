# 第126回　昼に食べたおにぎりは、いまどこ？

資料「15 道具の組み合わせ」111番。お昼のおにぎりをひとくち。前掛けに映った光が、胃から小腸へと進みます。
窓辺にまた昼が来ると、残った光はどこにいるでしょう？

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 20.51 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 22.05 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 前掛けの上で一日をたどる

この映像は消化の仕組みを簡略化した模式図です。胃と小腸を通る平均約6時間という目安は一般的な食事についてのものです。時間は食事の内容や量、人によって変わります。翌日の昼にも一部が大腸に残る場合を描きました。光の数や位置は演出です。人物の撮影と実際の投影はCGに置き換えました。

参考資料
Mayo Clinic　Digestion: How long does it take?
https://www.mayoclinic.org/diseases-conditions/indigestion/expert-answers/digestive-system/faq-20058340
NIDDK　Your Digestive System & How it Works
https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works

[参照箇所と制作上の扱い](source/references.json)。各資料からは仕組みと時間の目安を参照しました。人物、室内、食べ物、消化管の図は自作です。

1. [経路の作成](source/route.py) はBlender 5.3.1で実行しました。食道・胃・小腸・大腸の四つの経路を、正面から見た人物に合わせ、胃は画面右側、上行結腸は左側に置いています。小腸からは栄養の目印となる淡い緑色の粒が分かれます。光の大きさと個数は量や割合を表しません。[Blenderファイル](work/path.blend) ／ [動きと経路](work/path.json) ／ [生成記録](work/blender.json)
2. [姿勢検出](source/pose.py) は全720コマで、コマごとに4つの目印を描いた画像を読み、その中心を求めます。画面左上を起点に、画面上の時計回りで4点を結びます。画像の縮小率は縦横とも3分の1。前掛け内の560×780に相当する範囲を20ずつ区切り、縦40×横29の格子点を動かしてしわを作ります。[検出用画像の例](work/marker.png) ／ [格子と光の位置](work/pose.npz) ／ [ずれの測定](work/tracking.json)
3. [台所と人物の作画](source/kitchen.py) で顔と腕、ひとくちをかじる動き、窓の外の時間変化を作り、[投影処理](source/surface.py) で経路を格子に貼り付けました。[布と光](source/cloth.frag) は、しわに応じた陰影と光の輪を重ねます。
4. [編集](source/film.py) で前掛けに寄り、次の昼に同じ机に戻ります。窓の時計は短い針を一つだけ描き、時間を縮めて見せます。最後は冒頭と同じように、おにぎりを口元に運びます。
5. [音](source/mix.py) は三拍子の伴奏、かむ音、泡、光のベル、時計の音を合成。解説だけに男性の声を合わせました。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 経路と格子を同梱しました。再生成する場合は Blender 5.3.1 に --background --factory-startup --python-exit-code 1 --python source/route.py を指定し、続いて python source/pose.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [1, 103, 196, 405, 522, 608] コマ。冒頭を0コマとし、ひとくち、胃、小腸、夜、翌日のお昼、大腸に残る光を抜き出しました。
- [検査結果](alignment.json) の apron に、前掛けの格子と経路から再計算した光の投影位置と、復号後の画素を比較した結果を記録しました。本編の30〜659コマに当たる 630 コマで、180×320に縮小した映像の予測位置付近に光を検出。尾が隣の光とつながるコマがあるため、予測点を含む明るい領域を取り出し、復号した光の芯の色への近さで重み付けして中心を求めました。予測位置とのずれは最大 1.10 画素です。解説では4点×120コマの計 480 か所で赤い目印を検出しました。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音23か所が最大 1 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.372（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
