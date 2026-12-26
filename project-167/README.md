# 第167回　画面の形を、寒天で

資料「15 道具の組み合わせ」57番。画面の花を立体にし、桃色の寒天に見立てます。
型が外れる瞬間の揺れを作り、最後に最初の輪郭と重ねます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 26.23 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.86 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 線から寒天まで

全編オリジナルのCGです。Blenderで造形し、PythonとGLSLで印刷や型取り、寒天の揺れを表現しました。実際の印刷や調理は行っていません。音楽と効果音はこの映像のために合成しました。

- [Blenderのシーン](work/flowers.blend) ／ [造形](source/petals.py)。白い原型 Master、食品用と想定した別の型 Mould、寒天 Jelly を横に並べたモデルです。プリント用や食品用のデータとしては作っていません。原型には食品を触れさせない設定で描きます。
- [形状の数値](work/flowers.npz) を [揺れの計算](source/spring.py) と [映像](source/film.py) に読み込みます。型が離れた476コマ目から１秒240回、振動を計算しました。桃色を入れる場面は高さを変えて表現し、表裏の奥行きの差で色を調整。[材質](source/cast.frag) ／ [天板と器](source/desk.frag)。
- [効果音](source/mix.py)。最初は５枚に合わせて５音。横揺れのデータを周波数に変換して揺れる音を作りました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の形状を使う場合は python source/spring.py から開始。再造形は先に Blender 5.3.1 を専用のバックグラウンドで blender --background --factory-startup --python-exit-code 1 --python source/petals.py として実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 80, 223, 301, 486, 683] コマ（0始まり）。輪郭、立体、原型と別の型、桃色、揺れる花、線との一致を見られます。
- [検査](source/validate.py) ／ [結果](alignment.json)。原型と寒天を一緒に表示したコマは０。底の 241 頂点は固定。上端中央の左右移動幅は１秒ごとに 0.273, 0.094, 0.038, 0.014 と小さくなりました。単位はモデル内の座標です。683コマ目の復号画像で外周240か所の線を確認しました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.254（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
