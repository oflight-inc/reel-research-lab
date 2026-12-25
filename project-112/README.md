# 第112回　ねんどのペンギン、出勤します。

資料「15 道具の組み合わせ」31番。ねんどのペンギンが、机の上を駆けて鉛筆を跳び越えます。
指の跡やかばんの揺れを作り、Unityで足を置いた位置を保つ方法を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 21.80 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.82 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## ペンギンの出勤

原案は企画31番「ねんどを、ゲームで歩かせる」。机の上の小さな動物の会社員が、手でこねた印象のまま歩き出す場面を作りました。実物の粘土やスキャンの工程はCGで代替しました。

- [Unityの動き](source/PocketRun.cs) では、頭、まぶたのように伸縮する両目、翼、足、かばんなどを11個のTransformで動かしました。歩行時は18コマごと、走行時は12コマごとを基本に左右の足の置き場を決めています。足を着いている間は接地位置を変えず、次に踏み出す足を弧に沿って運びます。
- [動きの記録](work/walk.f32) は、各コマにつき [経路](work/path.csv) の8列と、[11個の名前](work/bones.txt) の順に並ぶ4×4の行列です。行優先の単精度、リトルエンディアン。Unityの座標は [受け渡し](source/motion.py) でYとZを交換し、進行方向はX、上をZとしています。モデル内の距離は任意単位です。
- [造形](source/model.py) は楕円体を重ねて少しずつゆがめました。[粘土の質感](source/clay.frag) は曲がった細い溝を局所座標に固定しています。[描画](source/stage.py) で足と体をつなぎ、上からの光と机の影を計算します。Unityは姿勢の計算を担当し、最終カメラと画面の合成はPythonとModernGLで行いました。
- [編集](source/film.py) で鉛筆の前後にカットを加え、足がかばんで隠れないよう正面に回り込みました。紙の出勤印はカメラに合わせて透視変換しています。[音](source/mix.py) は足の打音、笛、時計、ベル、木琴と鍵盤を合成しました。

机とねんどはCGです。実物のスキャンは行わず、形と質感をコードで作りました。動きの計算にはUnityを、描画にはModernGLを使用しました。 ペンギンと机のモデル、音楽と効果音はこの映像用に制作しました。台本と制作コードに生成AIを、解説にIrodori-TTSの男性声Bを使用しています。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 付属の動きと造形を使う場合は次の項に進みます。再計算する場合は python source/prepare.py で新しい専用プロジェクト Pocket を用意します。既存の作業には重ねないでください。Unity 6000.3.31f1 を -batchmode -quit -nographics -projectPath の後に Pocket の絶対パスを置き、-executeMethod PocketRun.Export を指定して起動します。作業用のシーンは姿勢の書き出し用です。次に python source/motion.py、python source/model.py の順で実行します。Unityの環境とライセンスは同梱しません。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜粋](../frames/comparison/compare.png) は上段左から順に [46, 175, 334, 377, 406, 615] コマです。検査は0始まり。Unityで得た720コマの動作を確認しました。
- [接地検査](work/steps.json) は最初の静止を含む左右合わせて 39 区間。踏んでいる間の行列の最大変化は 0.000000、足裏の頂点の高さの最大誤差は 0.000000 でした。両足の動きを別々に検査しています。
- [描画モデルの検査](alignment.json) では机からかばんの最下点までの距離は最小 0.0650。333〜420コマ目で、鉛筆の中心線から横に0.12以内にあるペンギンの各頂点が、上端の目安0.219を少なくとも 0.587 上回りました。面同士の全交差を調べたものではありません。
- [足音と出勤印](work/events.wav) は本編の接地開始37か所と、601コマ目の出勤印です。復号した音との相互相関のピークを前後10ミリ秒内で検査。ずれは最大で効果音 0 サンプル、解説8行 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.422（0〜255）、音の境界の差は 4.75e-10。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
