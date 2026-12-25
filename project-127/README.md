# 第127回　3Dを、紙に印刷してぬる

資料「15 道具の組み合わせ」7番。スプーンがプリンに触れると、サクランボが少し遅れて揺れます。
同じ動きを20枚のぬり絵にして、カラメルの光沢が鉛筆のざらつきに変わる瞬間を見せます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 36.04 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 30.47 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## ぬり絵を使うには

[01〜04](work/print/sheet_01.png) ／ [05〜08](work/print/sheet_02.png) ／ [09〜12](work/print/sheet_03.png) ／ [13〜16](work/print/sheet_04.png) ／ [17〜20](work/print/sheet_05.png)

PNGは2480×3508画素、300dpiでA4相当。1ページに4コマです。左上、右上、左下、右下の順に番号を振りました。番号順に1枚を0.1秒見せると2秒の動きになります。[色をつけた20枚](work/pastel/) は00.jpgが1枚目です。

印刷、手で色をぬる工程、コマ撮りはCGで再現しています。撮影のための紙やインクは使っていません。プリンや皿、背景はすべてオリジナルです。

## つるんとした表面から、紙のざらつきへ

1. [造形と動き](source/pudding.py) では、プリンのふちを14の波に分け、カラメルとクリーム、サクランボと軸を別々に作りました。6コマ目までスプーンを押し込み、離した後は少しずつ収まる揺れをシェイプキーに記録。実の追従を遅らせました。実物を測った物理計算ではありません。[Blenderファイル](work/custard.blend) ／ [時刻ごとの形](work/dessert.npz) ／ [モデルの検査](work/dessert.json)
2. [立体の描画](source/bake.py) はModernGLで行い、照明と影、陶器、クリーム、[表面の光沢](source/custard.frag) を描き分けました。立体と同じカメラを通し、素材の境目と面の向きが急に変わる部分を拾って線画にしています。[描画記録](work/bake.json)
3. [色鉛筆の処理](source/crayon.frag) で、紙の粒と交差する線の向き、輪郭の揺れをコマごとに変更。[紙への配置](source/paper.py) で画面に出す20枚と印刷用の5枚を用意しました。[各コマの位置とファイルの照合値](work/paper.json)
4. [編集](source/film.py) では2秒の動きを再利用しています。単独の立体は毎秒30コマ、紙の部分と比較のときは立体も含めて形を毎秒10回更新。境目と文字は毎秒30コマで動かします。
5. [音](source/mix.py) は揺れに合わせて音程の変わる低音、紙や鉛筆のこすれる音、短い鍵盤の旋律を合成しています。日本語の声は解説だけです。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 立体と動きのデータは同梱しました。再生成する場合は Blender 5.3.1 に --background --factory-startup --python-exit-code 1 --python source/pudding.py を指定します。続けて python source/bake.py、python source/paper.py で描画用の素材を用意します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [6, 137, 216, 259, 306, 426] コマ。冒頭を0コマとし、スプーン、線画、印刷シート、色ぬり、鉛筆画、上下の比較の順です。
- [検査結果](alignment.json) の pudding に記録したとおり、印刷用画像に配置した20枚が元の輪郭と一致。10〜14秒の40枚分が各3コマずつ続くことを確認しました。
- 比較部分の 93 コマを180×320に縮小し、上下のサクランボの赤い部分を検出。横位置のずれは最大 0.76 画素。立体の底の頂点の動きと、始点と終点の全頂点の差はともに0でした。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音29か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.562（0〜255）、音の境界の差は 1.83e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
