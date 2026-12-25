# 第161回　墨が、紙をはなれる

資料「15 道具の組み合わせ」28番。「雨」の四つの点から浮かび上がった墨が渦を巻き、朱色の目の魚になります。
筆先が残すかすれ、墨の粒と影、尾びれの揺れを８つの手順で紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.32 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.32 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 墨の粒に帰る場所を覚えさせる

筆と墨の撮影をCGに置き換えました。「雨」の筆跡と魚はこの作品用に描いたものです。粒と波紋の動きをPythonとGLSLで作り、筆の摩擦音、水滴、音楽も独自に合成しました。

- [筆と原画](source/ink.py) ／ [雨と魚の絵](work/compare-art.png)。８画それぞれに太さの変わる中心線を引き、１画につき395本の毛先で重ね塗りしました。横方向に伸ばした細かなゆらぎで繊維の方向を作り、ぼかした墨を加えて紙のにじみを表現しました。実在の書や筆文字フォントのトレースはありません。
- [筆とカメラ](source/film.py) ／ [各コマの値](work/positions.csv)。左上を原点にした1024角の画面で筆先を決めました。time.png は画素ごとの描き始めの時刻を16ビットで表したものです。
- [墨の軌道](source/current.vert) ／ [光沢と影](source/current.frag)。seeds.npy の１行が１粒。最初の２列は雨、次の２列は魚の座標で、残る４列で大きさや位相などを変えました。粒の高さに合わせて影をずらし、影だけをぼかしました。
- [波の式](source/common.glsl) ／ [合成](source/pool.frag)。魚の頭からの距離に応じてしなりが遅れます。元の字に戻すときは粒を一旦持ち上げてから加速させ、出発した場所に落としました。
- [音](source/mix.py)。筆を置く８か所で紙の摩擦音を鳴らし、水滴は音程の上がる短い波で作りました。弦の響きは複数の高さの音を重ねて減衰させたものです。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の筆跡と魚を使う場合は手順２へ。描き直す場合は python source/ink.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/remix.py、python source/check.py、python source/validate.py を順に実行。音の調整のため、remix.py は映像をそのまま保って最終ミックスを合成します。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [19, 177, 217, 270, 437, 650] コマ（0始まり）。書き出し、書き上がり、浮上、渦、魚、戻った筆跡を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。復号後の177コマ目と650コマ目を同じ倍率にそろえ、平均RGBが120未満の筆跡の重なりを和集合で割りました。最近傍での比較は 93.14% 、画素の中心を合わせて双線形補間し、標準偏差1.4画素のぼかしで繊維の細部をならした比較は 95.95% でした。371コマ目から 155 コマ続けて、魚の目の予測位置に朱色があることも確認しました。いずれも０始まりです。
- WAVと復号音声は本編13点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.477（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
