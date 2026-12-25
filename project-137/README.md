# 第137回　画面から、手のひらへ

資料「15 道具の組み合わせ」17番。川から流れてきたのは、おばあさんから桃太郎への便り。
立体の桃が小さな画面のふちを越え、差し出した手のひらに弾みます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.75 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.62 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 桃の便り

昔話の桃太郎を題材にした創作です。アプリと端末は架空で、画面のデザインはコードで描きました。手と端末の実写撮影はCGに置き換えました。

- [白桃のデータ](work/peach.blend) ／ [Blender用のスクリプト](source/fruit.py) ／ [三角形](work/peach.npy)。実と枝、葉が2枚、葉脈が2本の計6物体です。三角形は合計48,836枚。各頂点の位置、法線、面上の座標と素材番号を保存しました。実と葉の色むらは[描画時の処理](source/peach.frag)で加えます。Blender内は素材を見分けるための基本色です。
- [手の各節の位置](source/palm.py) ／ [手の表面](source/palm.frag)。指は太さの変わる区間を各3つつなぎ、距離を計算して手のひらや腕となめらかに結合します。手の沈みと同時に、少しずつ指を曲げました。
- [画面のデザインと便せん](source/paper.py) ／ [時刻ごとの演出](source/story.py) ／ [位置の表](work/action.csv)。原点は左上、右と下が正、角度は度、位置は拡大前の映像上のピクセルです。front が0のときは川の外にある部分を隠し、1では端末より手前に桃を置きます。桃を川に沈めたら跳び上がらせ、落ちてくるときは下枠の花を隠します。
- [桃を描く](source/peach.py) ／ [合成](source/film.py)。手が近づくと影が濃くなります。葉の間から便りを開き、返信で桃が端末に戻ったら波紋を冒頭とそろえます。
- [音](source/mix.py)。弦をはじく音は倍音と減衰、川の音は短い水音を重ねて合成。着信と便りを開く瞬間は同じ鈴を鳴らしました。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、Blender 5.3.1、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 桃のデータは同梱しています。作り直す場合は別の空の作業先に source をコピーして blender --background --factory-startup --python-exit-code 1 --python source/fruit.py を実行します。既存の peach.blend がある場合は停止します。python source/story.py で動きの表を作ります。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [236, 286, 318, 337, 349, 536] コマ（0始まり）。桃が沈み、画面から飛び出し、下枠に重なり、手に着地して弾み、便りが開きます。
- [追加検査](alignment.json) ／ [形状](work/fruit.json) ／ [動き](work/story.json)。本編全720コマの座標と指の各節がつながることを検査。復号した下枠中央の範囲で桃色の比率を確認しました。235コマで 3.1%、321コマで 98.8% です。330コマに着地し、337コマまでに手が約55.9px沈み、349コマで桃と手の間隔が約86.0pxになります。値はアニメ上の設定です。
- [効果音](work/events.wav) は各音の開始から150、220、340ミリ秒の3通りで、強い周波数の位相差を調べました。解説8行は前後10ミリ秒の範囲で相互相関を調べました。効果音24か所の最大のずれは 0 サンプル、解説は最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.921（0〜255）、音の境界の差は 2.58e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
