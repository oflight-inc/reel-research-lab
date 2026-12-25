# 第111回　お箸でつまんだら、豆腐がゆれた

資料「15 道具の組み合わせ」21番。お箸が止まっても、豆腐の下だけがぷるっとゆれます。
箸先にできるくぼみと、ばねを使ったゆれの作り方を紹介。最後は左右に並べて比べます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.43 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.77 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 食卓と豆腐

企画21番「計算の食べ物を、本物のはしで」が原案です。実写の箸と器は3Dモデルで代替しました。

- [Blenderデータ](work/yudofu.blend) の Yudofu シーンは1コマから始まります。箸、豆腐、ねぎ、しょうが、ごま、器、だし、布、机を収録しました。作業用カメラと代表姿勢のシェイプキーで形を確認できます。最終映像の画角と質感は合成工程で指定します。
- [計算](source/motion.py) の単位はmm。Z軸は上、Y軸は奥です。38×35×34の箱の角を丸めました。箸を中心線と半径で近似し、表面の各頂点からの距離に応じて側面をへこませています。ばねは映像1コマにつき8回計算し、下側ほど大きく左右にゆれるようにしました。[720コマの座標](work/motion.csv) と [頂点と箸の距離](work/grip.json) も収録しています。
- [描画](source/stage.py) はBlenderから取り出した [食卓と箸](work/table.npz) と [豆腐](work/tofu.npz) を読み、各コマの変形を計算し直します。だしの表面には着地に合わせた波紋を描きます。湯気と波紋はシェーダーで作った映像表現です。解説の最後は箸の動きとくぼみを共通にし、左だけ揺れや伸び縮みを止めています。
- [音響](source/mix.py) は鍵盤、木の打音、器や水滴の音を合成しました。二度のゆれは音程を上下させて、器に戻るときは短い水音を重ねて表現しました。試聴後に空気の音と水音を抑えました。

豆腐、箸、器はすべてCGです。ゆれ方はばねを使った演出で、実物の豆腐を計測したものではありません。 豆腐と食卓のモデル、音楽と効果音はこの映像用に制作しました。台本と制作コードに生成AIを、解説にIrodori-TTSの男性声Bを使用しています。 書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 付属のデータを使うときは次の項へ。作り直す場合は python source/motion.py で動きを計算します。専用の Blender 5.3.1 を --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py で起動します。確認用に source/proof.py で再読込して代表姿勢を試写します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜粋](../frames/comparison/compare.png) は上段左から順に [5, 129, 247, 332, 512, 549] コマです。検査は0始まり。本編で箸を止める247、333コマ目に、ゆれを付けた豆腐と付けない豆腐の横方向の頂点差はそれぞれ最大 4.24 mm、4.85 mmです。
- [検査結果](alignment.json) で、720コマの頂点から近似した箸の表面までの最短距離は 0.035 mm。メッシュの面同士の交差や実物の保持力は調べていません。494コマ目で箸を離し、509コマ目で底に着きます。落下はスローモーションです。
- [二つの揺れと着水の音](work/events.wav) を247、333、509コマ目に配置。復号音声と照合し、前後10ミリ秒で相互相関のピークのずれは最大で効果音 0 サンプル、解説8行は 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.431（0〜255）、音の境界の差は 1.23e-10。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
