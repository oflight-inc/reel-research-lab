# 第168回　急ぐほど、固くなる相手

資料「15 道具の組み合わせ」75番。白い液に弾かれる木の手。少し待ってから、そっと下ろすとどうなるでしょう。
速く動かす時とゆっくり動かす時を、上下に並べて見比べます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 16.15 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 12.90 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 手の速さと、白い液の見え方

木の手、器、片栗粉と水の動きはPythonとGLSLで描いたオリジナルCGです。実験の記録ではなく、頼み方を題材にした短いお話です。音楽、打音や水音は作品用に合成しました。片栗粉と水の残りは流しに捨てないでください。

- [手の振付](source/hand.py) ／ [軌道の表](work/motion.csv)。高さ０は中指の先が液面に届いた時。下が正です。急ぐ時の切り返しは24、114、146コマ目。いったん手を上げ、指を241まで沈め、手を引き上げます。単位は描画座標で、実際の速度や力を表す値ではありません。
- [描画](source/hand.frag) ／ [カメラと比較](source/film.py)。木目、真ちゅう色のピン、５本の指、器の奥と手前の白を重ねます。両側に広がる線と放物線を描くしぶきは、指の切り返しに合わせた演出。最後の比較は同じ大きさの手で、下段のゆっくりした場面だけ時間を縮めます。
- [音](source/mix.py)。急いだ時は接触に短い打音を合わせて、余韻に水滴を足しました。ゆっくりの場面は音程が少しずつ上がる水音。解説５行目の冒頭0.33秒にある小さなノイズは無音にしています。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/hand.py で指先の位置、切り返しと比較の記録を出力します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 24, 30, 385, 500, 620] コマ（0始まり）。待機、最初の接触、反発、ゆっくり触れる直前、沈んだ状態、上下の比較です。
- [検査](source/validate.py) ／ [結果](alignment.json)。３回の接触時と９コマ後の指先の色を比較。512コマ目の手の中央で、木の色の画素数は水面の上の範囲で 18213、水面の下の範囲で 0 でした。上下比較の２つの指先の動きを元の数表と照合しています。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.317（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
