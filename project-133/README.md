# 第133回　ドットの住人

資料「15 道具の組み合わせ」5番。夜の机で、ドット絵の住人が大きな消しゴムを押していきます。
クリップを回して、最後のひと押し。消しゴムに明かりがともります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 27.34 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 13.68 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 夜の机に立つまで

机の映像　Atahan Demir / Pexels「Laptop Setup」
https://www.pexels.com/video/laptop-setup-28400001/
Pexels License　https://www.pexels.com/license/
映像の4秒地点の一部を切り出し、色とぼけを調整。住人、影、消しゴム、クリップと明かりはCGで合成しました。

- [利用した範囲と元の映像の照合用データ](source/plate.json) ／ [背景の抽出記録](work/capture.json)。撮影素材の音声、元動画、背景だけの画像は含めていません。
- [住人の絵](work/atlas.png) ／ [全26枚の素材](work/resident.png) ／ [各ポーズの番号](work/resident.json)。オリジナルの人物です。36×38マスの下から1マスを空け、靴底を上から37マスの高さでそろえました。輪郭がぼけないよう、拡大するときには最も近いマスの色をそのまま使います。
- [動きの表](work/motion.csv) ／ [計算](source/motion.py)。机の切り抜きの左上が原点。右と下が正です。x と y は住人の中心と靴底、shade は影を落とす面の高さ、gap はその面から靴底が離れた距離です。block は消しゴムの左端。クリップを回す角度はラジアンです。
- [影と小物の描画](source/desk.frag)。実際の人影の代わりにドット絵の不透明なマスを投影しました。机や消しゴムに近い部分ほど濃く、遠いところは広くぼかします。[視点](source/studio.py) ／ [画面と文字](source/film.py) ／ [電子音、打音、曲](source/mix.py)

構成と台本、ドット絵・合成・音を作るコードに生成AIを使いました。音楽と効果音はこの作品のために合成しました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体を除きます。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 収録元と同一の動画をリポジトリ内の所定の場所に置くか、DESK_FILE にそのパスを指定します。python source/plate.py を実行し、背景を作ります。ドット絵と動きは同梱済みです。作り直すには python source/resident.py と python source/motion.py を順に実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 31, 180, 326, 388, 604] コマ。静止、ジャンプ、クリップでの停止、消しゴムの上、着地直後、家の点灯の順です。
- [追加検査](alignment.json) は位置の計算と動画の照合です。靴底の位置を接地中の510コマ、手袋の端を押している190コマでドット絵と比較。最大のずれは靴 0.000、手 0.000 画素でした。クリップに触れるのは180コマ目、着地は47、306、383コマ目です。冒頭が0コマ目です。
- 影を外した画像と復号映像を足もとで比較。跳ぶ前、空中、着地の明るさの差は順に 88.2、21.1、88.8（0〜255）。空中では机に淡い影が残ります。縮小した動画で窓の周りの明るい暖色を数えると、570、610、662コマでそれぞれ [0, 62, 105] 画素でした。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音38か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.477（0〜255）、音の境界の差は 4.16e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
