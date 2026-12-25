# 第144回　水で洗うと、絵が出る

資料「15 道具の組み合わせ」66番。緑が水にほどけると、青い町に白い窓が灯ります。
橋を渡る夜行列車の上を、大きなくじらが泳いでいます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 29.49 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 28.54 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 夜行くじら

原画「夜行くじら」は今回描いた架空の町です。フィルムを重ね、日光に当て、水で洗う青写真の工程をCGで再現しました。実際の薬品は使っていません。

- [作画](source/blueprint.py) ／ [原画](work/night.svg) ／ [白い絵](work/lights.png) ／ [反転画像](work/negative.png) ／ [黒い線のフィルム](work/film.png)。Photoshopに代えてPythonとCairoで原画を描き、画素の明るさを反転しました。元の白い線ほどフィルムの黒を濃くしています。
- [流れの計算](source/water.py) ／ [色を運ぶシェーダー](source/advection.frag) ／ [推移表](work/flow.csv)。480×608の格子で紙に残った緑と水の中の緑を分け、前のコマの色を流れに沿って運びました。右上から入る水と、位置の変わる渦を重ねています。下から上へ洗い上がる順序は演出に合わせて決めました。
- [光と水面](source/pool.frag) ／ [紙の質感](work/grain.png) ／ [カメラと編集](source/film.py)。紙の繊維、塗りむら、落ちたしずくの輪、浅い水面での光の揺らぎに異なる大きさの模様を使用。窓から橋、橋から空へとカメラを動かします。
- [音](source/mix.py)。短く音程を上げる音を重ねて水の粒を作り、列車が見えるところに４組の車輪の音を置きました。声のない本編は、くじらをイメージした低い響きとオリジナルの鍵盤曲で締めています。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Serif JP と Noto Sans JP。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/blueprint.py で図案を生成し、python source/water.py で流れを計算します。中間データの work/dye.npy はこの手順で再生成します。納品物の比較用の数値は制作機上の結果です。別のGPUでは流れの細部に差が出る場合があります。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [122, 248, 332, 401, 519, 586] コマ（0始まり）。緑の紙、水に移った緑、窓、列車、くじら、全体です。
- [作図の確認](work/blueprint.json) ／ [流れの確認](work/wash.json) ／ [照合](alignment.json)。原画とフィルムを全5,360,000画素で照合。水に移る色は90〜568コマを計算し、窓、列車、くじら付近の紙に残る緑の平均値が半分未満になるコマは順に [293, 353, 455] でした。書き出した映像を元の絵の座標に合わせて赤チャンネルと原画の白い線を比較し、586コマの中央領域の相関は0.977でした。
- [水滴と車輪の比較用音声](work/events.wav) の強い周波数の位相差を開始から81、116、150ミリ秒の範囲で測定。各箇所で得たずれの絶対値の中央値は、14か所で最大0サンプル。解説８行は前後10ミリ秒の範囲で相互相関をとり、最大0サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.474（0〜255）、音の境界の差は 8.45e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
