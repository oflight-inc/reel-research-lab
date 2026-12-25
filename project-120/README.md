# 第120回　なぜ、この道だけ曲がっているのか

資料「15 道具の組み合わせ」109番。原宿をくねくねと通る遊歩道。町の模型から建物を外し、水をひとすじ流してみました。
今の道と水の線を見比べて、昔の川の手がかりを探します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.99 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.37 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)

## 谷の形と道の来歴

旧渋谷川遊歩道の一部を扱っています。実写に代えてCGの町を作り、古地図の代わりに空中写真を使いました。町は模式図で、地形の高さを強調しています。水の線は模型の上の計算です。昔の川の正確な位置や実際の水の流れを示すものではありません。

出典　国土地理院の地理院タイル（標高タイル・標準地図・1936〜1942年頃の空中写真）を加工して作成
https://maps.gsi.go.jp/development/ichiran.html

遊歩道と渋谷川の来歴
渋谷区「通りの名前」旧渋谷川遊歩道
https://www.city.shibuya.tokyo.jp/bunka/bunkazai/bunkazai/street.html
渋谷区立図書館「渋谷の川筋をたどってみる一冊」
https://www.lib.city.shibuya.tokyo.jp/shibuya/shibuya-more/river-line/

1. [地理院タイルの記録](work/gsi/sources.json) に14枚分の取得先とSHA-256、[資料一覧](source/sources.json) に用途を記録しました。地図や写真の元画像、標高の配列は同梱していません。
2. [地形の計算](source/terrain.py) では標高の欠損90点を線形補間し、標準偏差2.1格子のガウス平滑化を施しました。北側に置いた線（上から48、左から38〜224、0始まり）の最低点を始点とし、くぼみは周縁に水が流れ出す高さまで満たします。斜めに進むときは距離が√2倍になることも含めて傾きを比べました。[計算記録](work/terrain.json)
3. [道の概略](source/path.json) は標準地図をもとに指定。水の計算が終わってから重ねます。黄色い道の位置と水の経路は別々に求めました。
4. [町の組み立て](source/bake.py) で紙模型風の建物136棟と木111本を並べました。[形の内訳](work/bake.json) ／ [描画](source/stage.py) ／ [模型の色](source/model.frag) ／ [地形と写真](source/studio.frag)
5. [編集](source/film.py) では水と道を真上から見比べ、写真には今の道の概略だけを重ねます。解説の矢印と断面図は計算に使った高さと経路から描きました。
6. [音](source/mix.py) は鍵盤、弦をはじく音、木の打音、水の粒や流れ、紙の音を波形と雑音で作りました。[解説の原稿](source/lines.json) は8行です。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。フォント、話者データ、モデルの重みは含みません。

## 再制作

納品先の外に空の作業場所を用意し、source と work/voice をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定します。描画と検査には video-tools/studio13/core/Scripts/python.exe を使いました。

1. python source/get_tiles.py で出典のタイルを取得し、同梱の取得記録と照合します。公開元で更新されている場合は結果が変わります。続けて python source/terrain.py、python source/bake.py を実行。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は上段左から順に [34, 113, 288, 403, 518, 608] コマ。冒頭は0コマ目。最初の道、現在地、流れ、二本の線、空中写真、結末の順です。
- [映像と音の照合](alignment.json) では、水の経路の326区間すべてで八方向の傾きを検査。391〜440コマの各4地点、計200組で水色と黄色を別々に検出しました。518コマ目の一部を同じ範囲の写真と比較した明るさの相関は 0.9978 でした。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音15か所が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.733（0〜255）、音の境界の差は 4.32e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
