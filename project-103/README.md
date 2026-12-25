# 第103回　透明なテープの町が、色づく

提供資料「15 道具の組み合わせ」86番。町の絵、半透明のシート、光の表現、偏光板とつまみはすべてCGです。実物の貼り合わせ、測色、撮影は行っていません。室内の面光源を想定しています。偏光板を通して太陽を見ないでください。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 33.95 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 20.67 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [読み上げ](voice.csv) ／ [解説字幕](making.srt)

## 光で時計塔の色を変える

1. [光の計算](source/optics.py) で下側の偏光板を水平、テープの光学軸をそれに対して45度にしました。1層あたりの光路差を370nmと仮定。光源は625・538・453nmを中心に、各色を標準偏差6nmのガウス分布で重み付けしたモデルです。実際の製品を測った数値ではありません。
2. テープの合計枚数を N、波長を λ nm、上下の偏光板の軸がなす角を θ とします。d = π × 370 × N / λ とすると、下の板を通った光の強さを基準にした理想的な透過率は cos²θ cos²d + sin²θ sin²d。赤、緑、青それぞれについて波長方向に平均し、[0〜12枚と181通りの角度の表](work/colours.csv) に保存しました。角度を90度変えると、変える前後の透過率の和は1です。45度で町の色の差がいったん消えます。画面では暗部に少し青みを足し、階調と反射を調整しました。
3. 町の [製図コード](source/art.py) で 1,017 個の図形を組み合わせました。[編集用SVG](work/town.svg) は夜の色見本を付けた図面です。Illustratorの作図工程をPythonで置き換えました。上にある形の data-layers がその場所の最終的な層数です。色の付いた絵を二枚用意して切り替える処理はありません。[合計枚数の画像](work/town.png) は3072×3072のグレースケールで、画素値そのものが枚数のため通常の画像ビューアでは黒に近く見えます。
4. [板の動き](source/motion.py) と [描画](source/polar.frag) で、この図を固定したまま手前の偏光板を動かしました。画面の「回した角度」は最初の向きからの回転量で、2枚の軸の相対角とは90度ずれます。最初の夜は直交、朝は平行、二度目の夜は再び直交です。[解説](source/film.py) では、時計塔の屋根の赤い面と窓を指して、テープの合計枚数を比べました。
5. [音](source/mix.py) は三拍子で、つまみが回転した角度に合わせて歯車を鳴らします。構成、台本と制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。音楽と効果音はこの作品のために合成しました。 本編の音声は自作の楽曲と効果音のみ。書体は Noto Sans JP（SIL Open Font License 1.1）。外部の写真、動画、音源は使っていません。フォント本体や話者モデルは含みません。

## 参考資料

- [セロハンと偏光板の実演、重なりと色](https://www2.oberlin.edu/physics/catalog/demonstrations/optics/cellophane.html)
- [偏光モザイクの材料と原理](https://www.exploratorium.edu/snacks/polarized-light-mosaic)
- [偏光と波長板、45度配置での透過率](https://www.ee.buffalo.edu/faculty/cartwright/teaching/Lecture_PDFs/Fundamentals_of_Photonics.pdf#page=13)
- [偏光板の間で層の枚数を変える実験](https://www.stonybrook.edu/laser/_ikaasa/abstract.html)

## 再制作

納品先の外の新しい作業コピーで project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、Windowsの上記可変書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. python source/optics.py と python source/art.py で色の計算と製図を行います。収録済みのデータを使う場合は省略できます。
2. python source/film.py all で本編、解説、表紙を描画します。python source/mix.py で音を合成。解説を再合成する場合だけ、空の作業先でリポジトリ既定のPythonから source/voice.py を実行します。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量調整には制作リポジトリの delivery/fit_video.py を使用。source/pack.py は検査後の納品形を output に作成します。

## 検査記録

- [試算した色](../frames/comparison/swatch.png) と [夜と朝の比較](../frames/comparison/towns.png)。それぞれ [透過率の検査](work/optics.json) と [製図記録](work/art.json) に照合用のハッシュを記録しました。
- [本編の抜き出し](../frames/comparison/compare.png) は左上から [0, 35, 116, 225, 405, 603] コマ目（0始まり）。[照合記録](alignment.json) には、復号した全1680コマと対応する連番を180×320で比較した結果もあります。
- [本編720コマの記録](lens.csv) で貼り合わせ境界や金属の輪郭、文字を除いたテープの内側を調べました。1コマにつき5か所以上の候補があったときに計測。偏光板の中は 672 コマで基準RGBとの差の中央値が最大 5.68。板の外は 169 コマでRGBの最大値と最小値の差の中央値が最大 18.00。いずれも0〜255の画面上の値で、実物の測色結果ではありません。
- 解説8か所の採用音声と復号後の音を前後10ミリ秒の範囲で照合し、相互相関のピークのずれは最大 0 サンプル。本編の冒頭と末尾の画面の平均絶対差は180×320で 0.438（0〜255）、音の境界の差は 0.00e+00。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に試作や音声合成は含みません。
