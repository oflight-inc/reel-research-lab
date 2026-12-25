# 第141回　曲をひく、玉の機械

資料「15 道具の組み合わせ」44番。夜空に浮かぶ７枚の音板に、青い玉が降ってくる。
ワルツが終わるはずのところで、金の一粒だけが取り残されます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.87 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 13.82 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 最後の一粒が遅れる仕掛け

曲は自作の「月の忘れもの」です。楽器と演奏はCGで制作しました。実際に音板を鳴らす様子を撮影した映像ではありません。

- [７つの音で作曲](source/score.py) ／ [演奏データ](work/moon.mid) ／ [着地表](work/hits.csv)。曲は３拍子、四分音符120拍／分。１拍480ティック、１コマ32ティック。曲中の音高を低い順に左から割り当てました。音量は各音の強さから決めています。
- [玉の軌道](work/orbits.csv) は右へx、奥へy、上へz。メートル単位です。重力加速度を9.81とし、音板の上面から玉の底までの高さを0.7848に設定。空気抵抗を省くと0.4秒で到着します。接触後の初速は手前に0.95、上に1.49です。最後の音は603コマの小節頭から63コマ遅らせ、591コマから待たせた金の玉を654コマで放します。
- [Blenderでの組み立て](source/machine.py) ／ [演奏する楽器](work/moon.blend) ／ [描画用の形状](work/moon.npz)。Blenderの１コマ目が表の0コマに対応します。玉、留め具、音板にキーフレームをつけ、形状は玉１個を原型として渡しています。
- [外部描画](source/theatre.py) ／ [機構](source/clock.vert) ／ [光](source/clock.frag) ／ [背景](source/night.frag) ／ [編集](source/film.py)。カメラと歯車、星、文字は外部描画の段階で追加。解説では音板だけを並べたり、落ちたあとに手前に跳ねるところを横から見せたりしています。表紙用に複数の玉を同時に配置しました。
- [音の合成](source/mix.py)。１コマは48kHzで1600サンプル。着地表から各音の先頭を決め、少しずつ高さの異なる倍音を重ね、打音を加えました。玉が左右に移ると定位も変わります。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP と Noto Serif JP。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、Blender 5.3.1、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 形状と演奏データは同梱しています。作り直す場合は別の空の作業先に source をコピーし、python source/score.py、blender --background --factory-startup --python-exit-code 1 --python source/machine.py の順で実行。既存の moon.blend があれば処理を停止します。ナレーションのWAVは work/voice にコピーします。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [18, 108, 288, 620, 663, 666] コマ（0始まり）。最初の一音、低音、和音、待っている玉、落下、最後の一音です。
- [MIDI](work/score.json) ／ [形状](work/machine.json) ／ [映像と音の照合](alignment.json)。着地54音分の画面上の玉の中心付近を復号画像から検出。最後の金の玉は落とすまで64コマ（放すコマを含む）を照合。全コマで玉の中心同士の最短距離は0.2030m、直径は0.098mでした。
- [打音の比較用音声](work/events.wav) の強い周波数の位相差を開始から81、116、150ミリ秒の範囲で測定。各箇所で得たずれの絶対値の中央値は、50か所で最大0サンプル。和音はまとめて測りました。解説８行は前後10ミリ秒の範囲で相互相関をとり、最大0サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.558（0〜255）、音の境界の差は 3.88e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
