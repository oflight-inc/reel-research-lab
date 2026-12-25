# 第163回　歩く人に、絵がついてくる

資料「15 道具の組み合わせ」59番。歩く人の黄色いかばんに結んだ白いひもが、猫のしっぽになります。
留め具の色から位置を読み、歩調に合わせて白い線を動かす方法を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 14.64 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 15.14 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## かばんの位置を画像から読む

人物と街はこの作品のために作った架空のCGです。実写と手描きの工程をPythonとPycairoで再現しました。留め具の位置はCG画像から取得し、白い線と猫を重ねています。音楽、足音、猫の鳴き声も独自に合成しました。

- [歩行と検査](source/gait.py) ／ [位置の記録](work/gait.csv)。１歩は24コマ、全22歩。14歩で立ち止まり、残り８歩でひと巡りします。地面の座標で軸足を固定して、腰と足首からひざを求めました。
- [人物と留め具の検出](source/actor.py) ／ [切り出し](work/button.png) ／ [青の抽出](work/mask.png)。ひもを描く前の人物を追跡用の888×810画素に描きます。青成分が220超、赤が45未満、緑が73超の画素の中心を平均します。１作画単位が３画素。解説の数値は切り出しの左上からの作画単位です。
- [留め具の軌跡](work/track.csv) ／ [猫と運河](source/canal.py)。白い線の端は求めた中心の10単位下に結び、先は７コマ前との位置の差を使って遅らせます。線を伸ばすにつれて耳、背中、足の輪郭を描きます。猫は耳を動かし、２つ目の目を見せて振り返ります。
- [カメラと字幕](source/film.py) ／ [画面と猫の位置](work/positions.csv)。猫に近寄るときは留め具も画角に収めました。[音](source/mix.py) は木琴のような音を合成し、猫の声は音の高さと倍音を変えて表現しています。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の歩行と留め具のデータを使う場合は手順２へ。計算し直す場合は python source/gait.py 、python source/actor.py の順に実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 143, 201, 295, 470, 484] コマ（0始まり）。白いひも、曲がった先端、描き途中、並んで歩く姿、振り向き、まばたきの順です。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。描いた青い留め具の中心と追跡した位置との最大差は 0.388 作画単位。復号した本編の全720コマで予測位置に青を、その下付近に白を確認しました。猫の目の周辺の金色の画素数は、180×320の検査画像で [470, 484, 496] コマ目にそれぞれ [71, 7, 72] でした。
- WAVと復号音声は本編21点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.596（0〜255）、音の境界の差は 1.06e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
