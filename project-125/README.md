# 第125回　この部屋、1歳の目で見ると

資料「15 道具の組み合わせ」101番。同じ机。上から見えるのは青いカップ、下から見えるのは黄色い布。
空のカップを片づけ、布を外して、さっきと同じ高さへ戻ると、小さな赤い鳥が現れます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 16.27 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.52 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 同じ部屋を二つの高さから

室内の写真と実写撮影に代えて、架空の部屋をCGで描きました。目の高さは一例です。子ども一人ひとりの見え方や発達は異なります。公的資料を参照して構成し、作品自体は専門家による確認を受けていません。

参考資料
東京都こどもセーフティプロジェクト vol.005　子供の成長に応じた事故予防とは？
https://kodomosafetypj.metro.tokyo.lg.jp/column/vol-005/
家の中の事故に気を付けましょう
https://www.caa.go.jp/policies/policy/consumer_safety/child/weekly_2020/assets/consumer_safety_cms205_200708_02.pdf#page=6

[参照箇所と制作上の扱い](source/references.json)。原案では詳しい人への確認を想定しています。公開前に専門家の確認を推奨します。

1. [Godotのカメラ](source/camera.gd) で机、カップ、布、鳥の位置関係を決めました。視点を上下に動かし、向きと画角は固定しています。目印の星、空のカップ、赤い鳥が映る座標と、机や布に遮られるかどうかを記録しました。[実行結果](work/engine.json) ／ [座標表](work/take.csv) ／ [元データ](work/take.f32)
2. [カメラの確認](source/motion.py) では [720コマ分](work/camera.json) を別の計算で投影し直しました。3点のずれは最大 0.000242 画素。低い位置は80コマ目と628コマ目で同じです。高さの数値は模型内での設定です。
3. [家具と小物の形](source/model.py) を 73,212 枚の三角形にし、[模型](work/room.npz) と [色](work/model.json) を作成。[描画](source/stage.py) はModernGLで行い、[木目や格子柄](source/room.frag)、[影](source/sun.vert)、[遠くのぼかし](source/lens.frag) を合わせました。
4. [編集](source/film.py) は、布とおもちゃに同じ星の光を散らし、視点の移動と片づけを分けて見せます。カップを持ち上げ、画面の外へ移してから布を外します。急な引っ張りや落下の描写はありません。
5. [音](source/mix.py) は、やわらかい鍵盤、木や陶器、布がこすれる音、小鳥の鳴き声まで合成。解説にだけ男性声Bを重ねました。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. カメラと模型のデータは同梱しています。再生成する場合は Godot 4.8 の実行ファイルに --headless --path source --log-file 絶対パス/work/godot.log --script res://camera.gd を指定し、続けて python source/motion.py、python source/model.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [7, 80, 182, 386, 527, 628] コマ。冒頭を0コマとし、上から見たカップと下から見た布、点線の囲み、片づけ、赤い鳥を抜き出しました。
- [検査結果](alignment.json) の room では復号した画面を180×320に縮小し、各小物の投影位置付近で色を検出しました。上から見た 47 コマで青いカップの色は最小 182 画素。下から見た片づけ前の 287 コマでカップの青は最大 0、鳥の赤は最大 0 画素。片づけた後の 80 コマでは鳥の赤は最小 478 画素です。
- 効果音は冒頭75ミリ秒を比較し、立ち上がりの緩やかな鳥の声は一声ずつ全体を比較しました。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音22か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.335（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
