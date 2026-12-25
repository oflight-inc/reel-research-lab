# 第143回　大きな町が、オーブンで縮む

資料「15 道具の組み合わせ」64番。赤い屋根に黒ねこがいる港町を、１枚の板に描きました。
両端が丸まって灯台が隠れたあと、町はどうなるでしょう。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.77 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.59 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 潮待ち町の黒ねこ

舞台は架空の港町です。板の変形とオーブンはCGで表現しました。実際の加熱は行っていません。縮み方や時間はこの映像のために設定しています。

- [港町の絵](source/harbor.py) ／ [ベクトル原画](work/harbor.svg) ／ [板に貼る絵](work/harbor.png)。資料のIllustratorに代えてPythonとCairoで作画。1000角の図案をSVGと3000角の透過PNGに書き出しました。赤い屋根の黒ねこは左端から64.5％、上端から41.5％の位置です。
- [変形とカメラ](source/fold.py) ／ [720コマの値](work/cues.csv)。元の一辺を１として、板の表と裏をそれぞれ横160、縦80のマスに分けます。左右で時刻をずらしながら断面を円弧に曲げ、縁と穴にも側面を付けました。解説の格子は見やすくするため、縦横とも８マスごとに１本を表示しています。
- [描画](source/kiln.py) ／ [投影](source/port.vert) ／ [表裏と光](source/port.frag) ／ [影](source/depth.frag) ／ [机とオーブン](source/room.frag) ／ [編集](source/film.py)。裏側は絵を薄く映し、上から光を当ててトレーの影を計算。板の幅は元の43％、厚みは0.004から0.014に変えました。熱や材質を測った値ではありません。最後は机に戻って画角を合わせ、冒頭と同じ寄りの絵を使います。
- [音](source/mix.py)。海鳥、波、金属の扉、風、板が戻るときの音を合成。３拍子でアコーディオンと弦の音を重ね、丸まったところで伴奏が止まります。15秒の着地で音が戻ります。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 絵と変形表は同梱しています。作り直す場合は別の空の作業先に source をコピーし、python source/harbor.py、python source/fold.py の順で実行。ナレーションのWAVは work/voice にコピーします。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [95, 237, 326, 428, 450, 550] コマ（0始まり）。元の大きさ、曲がり始め、灯台が隠れるところ、開く直前、着地、点線との比較です。
- [図案](work/harbor.json) ／ [変形](work/fold.json) ／ [両端の位置](work/edges.csv) ／ [映像と音](alignment.json)。全720コマで格子の表側の左右端の間隔を測り、最小は元の一辺の0.01275倍。裏面の最低点はトレーの高さに保ち、格子点で測った厚みの設定値との誤差は最大3.31e-08。平らな４場面で絵を投影し直し、原画の内側と復号画素の相関は最小0.990でした。黒ねこの目印の位置も確認しました。
- [打音の比較用音声](work/events.wav) の強い周波数の位相差を開始から81、116、150ミリ秒の範囲で測定。各箇所で得たずれの絶対値の中央値は、14か所で最大0サンプル。解説８行は前後10ミリ秒の範囲で相互相関をとり、最大0サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.243（0〜255）、音の境界の差は 9.09e-11。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
