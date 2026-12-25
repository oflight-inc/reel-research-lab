# 第131回　ろうそくが、会議を終わらせる

資料「15 道具の組み合わせ」78番。会議を短くするには、どうすればいい？
ろうそくから最後のくぎが落ちる前に、あと１点だけ話したい人がいます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.33 MB|あり・Irodori-TTS 男性B|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 16.03 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [本編のセリフ](video.srt) ／ [解説の字幕](making.srt)

## くぎが落ちるとき

台本のある架空の会議です。炎もくぎの落下もCGで表現しました。実際の火やくぎを使わず、燃焼時間も演出に合わせて設定しています。 企画書の実写撮影、会議室と火の使用、実物の測定をすべてCGと画面内の計算に置き換えました。くぎの配置や動きはアニメーション用で、実物の使い方は扱いません。

1. [動きの計算](source/drop.py) は秒間30コマ。冒頭を0コマとして、最初に皿が鳴るのを32、256、534コマに決めました。[動きの表](work/sequence.csv) では、ろうそくの根元が原点。Xは右、Yは上、Zは手前が正で、数値は画面用です。
2. [動きの記録](work/motion.json) と [座標](work/drop.npz) に、３本のくぎが落ちる様子を保存。くぎの先と頭の高さを比較し、皿の底に最初に届いたところから２度跳ねさせました。
3. [描画](source/candle.frag) で炎とろうの揺れ、皿の縁とくぎの光を描きます。[手と背景](source/props.py) は曲線で描いた指や袖を、窓とろうそくの間に配置。[カメラ](source/studio.py) は皿を上から見下ろす構図で、２本目では左、３本目では右へ移動。[画面構成と字幕](source/film.py)
4. [音](source/mix.py) は複数の高さの響きを重ね、弱くなる速さを変えて金属らしさを出しました。解説に出る音の山は、金属音を鳴らす時点を示す模式図です。

構成、台本、映像と音を作るコードに生成AIを使いました。本編のセリフと解説の声はIrodori-TTSの男性声Bです。効果音と音楽はこの作品用に合成しました。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。


1. 動きの表と配列は同梱しています。作り直す場合は python source/drop.py を実行。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録


- [比較画像](../frames/comparison/compare.png) は左上から順に [18, 32, 250, 256, 530, 534] コマ。３本それぞれの落下中と接触時を比べられます。
- [追加検査](alignment.json) の wax に記録したとおり、３本×720コマの長さと皿までの距離を確認。上端がくぎの高さを通る時点から皿に触れるまでを含む延べ55か所で、復号画像のくぎの近くに金色の画素があることも確認しました。
- [同期確認用の音](work/events.wav) と本編のセリフ４行、解説８行を復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは金属音9か所が最大 0 サンプル、本編の声が最大 0 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.480（0〜255）、音の境界の差は 2.11e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
