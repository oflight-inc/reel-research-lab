# 第122回　40枚の紙に、明かり

資料「15 道具の組み合わせ」29番。白い紙を40枚。横から見ると、切り抜いた枝も橋も一枚ずつ離れています。
奥の光がともると、山の間に月が浮かび、川にも金色の光が続きます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.17 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.43 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 紙と光の仕組み

図案はこの作品のために描きました。紙の切り出し、重ね合わせ、照明はCGです。紙や照明の実物、火は使っていません。

1. [作図](source/design.py) は横900、縦1260の座標で枝、屋根、朱色の橋、山、月を描きます。2倍の密度で輪郭を取り、外枠につながる部分を残しました。[図案](work/design.json) ／ [座標](work/lines.tsv)
2. [Illustratorでの組み立て](source/moon.jsx) では手前から順に Paper 01〜40 と名付け、各層を一つの複合パスにしました。[元の文書](work/moon.ai) の色は層を区別するための仮の色です。[Illustratorから読み戻した点](work/paths.json) は合計8,858点、796輪郭です。
3. [輪郭の照合](source/cut.py) で入力と比較した座標差の最大は0.000でした。[40枚の一覧](work/paper-layers.png) ／ [正面の重なり](work/paper-depth.png) ／ [枚数と面積](work/sheets.csv) ／ [検査結果](work/cut.json)。[紙のデータ](work/paper.npz) の alpha は手前から40枚、各1260行×900列の8ビット値。255が紙で、0が穴です。
4. [切り口と影](source/bake.py) は紙ごとの境界をぼかし、少しずらして作りました。[窓や橋の灯りの候補](work/bake.json) は108か所。手前の紙が一部を隠します。[配置](source/stage.py) と [着色](source/paper.frag) では、紙の順序と穴を使って光を描き分けます。光のにじみは[こちら](source/bloom.frag)。
5. [編集](source/film.py) は額を傾けて40枚を開き、奥から順に重ねます。35〜39枚目の月の穴の半径は161、156、151、147、143。奥の40枚目が光を受ける一面の紙です。23枚目は川のさざ波です。解説では16枚目の塔の窓と23枚目を単独で見せました。
6. [音](source/mix.py) は紙、スイッチ、弦、笛、鈴、水の音を合成。目盛りが増える一枚ごとに音を合わせました。解説に[8行の原稿](source/lines.json)と採用したWAVを収録しています。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の40枚から始める場合は python source/bake.py を実行。大きな中間ファイル atlas.npy を作ります。最初から作図し直す場合だけ、別の空の場所で source/design.py を実行し、[vector.ps1](source/vector.ps1) を使って Illustrator 31.0.1 で文書を作り、source/cut.py を実行してから上の準備に進みます。design.py と cut.py は OpenCV、NumPy、Pillow がある video-tools/vision/Scripts/python.exe で実行しました。既存の moon.ai と paths.json は上書きしません。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は上段左から順に [11, 150, 233, 276, 406, 522] コマ。冒頭は0コマ目。白い額、側面、積み重ね、点灯中、月夜、水面の順です。
- [映像と音の照合](alignment.json) で各層が正面から見えることを確認。147〜241コマで目盛りを読み、40回の変化が効果音の時刻と一致しました。月の中心付近の赤と緑の平均値は消灯時 169.6、301〜643コマの最小値 251.2（各0〜255）。水面の寄りでは72コマで金色の反射と青い川を確認しました。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音57か所が最大 1 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.288（0〜255）、音の境界の差は 9.17e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
