# 第147回　ねんどの人形、AIの世界

資料「15 道具の組み合わせ」3番。机の上の小さなおにぎりが、緑の紙を踏んで森へ。
同じポーズで景色を切り替え、頭の双葉をおみやげにして帰ってきます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 13.99 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 15.88 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## おにぎりの旅

おにぎりは紙ねんどのコマ撮りをイメージしたCGです。森の背景画だけを、ComfyUIとIllustrious-XL-v0.1を使って生成しました。

- [造形](source/sculpt.py) ／ [本体](work/body.png) ／ [凹凸](work/height.png) ／ [面の向き](work/normal.png)。角を丸めた三角に押し跡をつけ、細かな凹凸と同心円を重ねて指紋を作りました。頬とのりを載せ、目と口は別に動かしています。
- [森](work/forest/wan000.png) ／ [ComfyUIのグラフとプロンプト](source/forest.json) ／ [生成記録](work/forestrecord.json)。背景のみをローカルで生成。左右の木と、中央に光が差し込む架空の森を指定しました。640×1024、18ステップ、シード147030011。画像名のwanは制作環境のGPU起動設定に由来します。背景に使用したモデルはIllustrious-XL-v0.1です。重みは同梱していません。
- [光と合成](source/bean.frag) ／ [動き](source/film.py) ／ [本編の位置と姿勢](work/poses.csv)。横位置と高さは画面の右と下が正の座標。地面は1315、左足はL、右足はR。3コマずつ同じ絵を使い、背景を変える瞬間は顔も手足も同じ位置に保ちました。森の床と双葉を描き、人形の表面の向きに応じて木漏れ日を足しました。色合わせはシェーダーで行いました。
- [音](source/mix.py)。靴音を着地に合わせ、背景が変わる拍に鈴の音を置きました。鳥の鳴き声、葉ずれ、風を合成。机へ戻ると鳥の声が消えます。

両編とも背景生成にAIを使用。公開する場合はAI使用の申告をお願いします。本編の音声に合成ナレーションはありません。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP、Noto Serif JP。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/sculpt.py で人形の色と凹凸を生成します。森は同梱の画像を使います。再生成の場合のみ、専用の空の作業先で上記モデルを既設のComfyUIに置き、リポジトリの通常のPythonで source/forest.py を実行します。制作機と異なるGPUや書体では細部に差が出る場合があります。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [177, 180, 320, 438, 537, 540] コマ（0始まり）。机から森へ切り替わる直前と直後、足元の芽、空中の葉、机に帰る直前と直後です。
- [検査](source/validate.py) ／ [照合結果](alignment.json)。本編240組と解説320組で、それぞれ3コマずつ元画像が一致。机と森を往復する2か所でカメラと姿勢が一致し、11か所の足音で靴底が地面に着くことを確認しました。
- 復号した映像から、移動前、戻った直後、戻って少したったときの頭上を比較。双葉の緑に近い画素は順に [0, 10943, 13082] でした。
- [足音と鈴の比較用音声](work/events.wav) と本編の開始から各100ミリ秒を比較。弦の音が重なるため全帯域と1700 Hz以上を別々に検査。16か所の相互相関のピークから求めたずれは最大0サンプル。解説８行は前後10ミリ秒の範囲で相互相関をとり、最大0サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.530（0〜255）、音の境界の差は 1.21e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
