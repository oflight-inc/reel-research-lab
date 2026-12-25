# 第115回　消したのは、画面の中だけのはず。

資料「15 道具の組み合わせ」43番。タブレットでカップを消すと、机からもコーヒーが消えます。
同じ机の絵を二枚重ねて、影まで消す仕掛けを紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.87 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 6.17 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 一つの消しゴムを二か所へ

資料43番「消しゴムツールが、机まで消す」の見せ場を、実写の代わりにCGで作りました。タブレットにはこの映像用に描いたボタンだけを使いました。実在する端末のロゴ、画面や個人の書類は含みません。

1. [机とマグの造形](source/desk.py) を Blender 5.3.1 で実行し、[シーン](work/desk.blend) を保存しました。カメラと照明を固定して [カップのある机](work/coffee.png) と [ない机](work/clear.png) を各1600×1200ピクセルでレンダリングしました。
2. [Photoshopの合成](source/erase.jsx) では、上の絵を複製し、円を横に動かした形に選択範囲を作って透明にしました。[レイヤー付きの原稿](work/layers.psd) には上から順に表示を切り替えて確認できる絵を残しました。[三状態の比較](work/proof.png) は、消す前、二段目の終わり、最後の状態です。[二段目](work/middle.png) は解説の16〜20秒の途中で使用しました。利用環境は Photoshop 28.1.0 です。
3. [経路](work/edit.json) は左上原点、下へYが増えます。半径154ピクセルの円が通る順を [動画用の計算](source/motion.py) で求め、[変化の順序とカメラ](work/erase.npz) に保存。order は各画素を消す時刻の割合、actions は画面と机の進み方、カーソル位置、不透明度、押し込み。camera は中心、倍率、角度です。
4. [合成](source/studio.frag) で [消す前](work/with.png) と [消した後](work/without.png) を同じ座標で読み、クッキーには変化が出ないようにしました。カップの湯気と机に浮く光もここで加えました。[カメラと文字](source/film.py) は2本とも縦1080×1920、毎秒30コマで作りました。
5. [効果音](source/mix.py) は鍵盤の響き、木の音、ブラシの擦り音を合成しています。解説の7行目は、台詞の前に余分な声があったため0.4秒までを無音にしました。納品は処理済みの声です。

机とカップはCGです。タブレットの操作画面は架空のもので、実際のアプリの機能を示すものではありません。 机と小物、画面のデザイン、音楽と効果音はこの映像用に制作しました。台本と制作コードに生成AIを、解説にIrodori-TTSの男性声Bを使用しています。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデル重みは含めていません。

## 再制作

納品先の外に作業用のコピーを作り、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査は video-tools/studio13/core/Scripts/python.exe で実行できます。

1. 素材を同梱したので次の項から実行できます。作り直す場合は新しい場所に source と work/voice をコピーします。Blenderの専用プロセスで --background --factory-startup -noaudio --python-exit-code 2 --python source/desk.py を指定。次にPhotoshopを利用できるWindows環境でPowerShellから source/layers.ps1 を実行します。続いて python source/motion.py を実行します。上書き防止のため、元データは残して作業場所を分けます。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成します。解説には採用したWAVを同梱。再合成する場合のみ空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整はリポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [本編の抜粋](../frames/comparison/compare.png) は上段左から順に [1, 112, 229, 295, 434, 603] コマです。検査は0始まり。画面が消え始めるのは78、消し終わるのは162、机は243から388です。517で戻すボタンを押し、机は524〜565、画面は630〜664で元に戻ります。
- [検査記録](alignment.json) には、復号した本編の7コマでカメラの位置と傾きから画面と机それぞれの液面の中央にあたる場所を求め、色の変化を記録しました。カップが両方にあり、机だけに残り、両方消え、机から先に戻り、両方そろう順を確認しました。
- [経路の確認](work/motion.json) は動画に合成する前の画像で実施。Photoshopで二段目まで消した原稿と同じ位置の計算結果の平均絶対差は 0.000291（0〜255）。完全に消した後の中央領域をカップのない画像と比べ、最大差は 0.0 でした。右下のクッキーを守る領域は 53096 画素です。
- [同期確認用の音](work/events.wav) は [78, 162, 243, 388, 517, 524, 565, 630, 664] コマに置きました。復号した音との相互相関のピークを前後10ミリ秒内で検査。ずれは最大で効果音 0 サンプル、解説8行 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾の絵の平均絶対差は 0.694（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [納品版の実測とSHA-256](verification.json) ／ [描画時間](composite.json)
