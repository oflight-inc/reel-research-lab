# 第139回　町の地下を、ケーキにして切る

資料「15 道具の組み合わせ」63番。お菓子の町を切ると、いちごのゼリーが一か所だけずっと下まで届いています。
千葉県北部の地質断面図と切り口を並べて、２つのくぼみを見比べます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.81 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.76 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 断面図と模型

町は架空です。ケーキの調理と撮影をCGで表現しました。

断面図の出典　産総研地質調査総合センター・千葉県環境研究センター（2018）都市域の地質地盤図「千葉県北部地域」（2026年12月25日閲覧）
https://gbank.gsj.jp/urbangeol/ja/guide/index.html
「地質断面図の作成・表示」の図を一部抜粋。元図は高さを50倍に強調しています。画像の色の境をもとに形を簡略化し、配色を変えて模型にしました。地層の数値データは使用していません。
画像の利用条件　https://gbank.gsj.jp/urbangeol/ja/license/index.html

- [図の抜粋](work/section.png) ／ [作図の設定](source/section.json) ／ [図の照合](source/reference.py)。原画像の左上を基準に右方向230px、下方向560pxの位置から幅228px、高さ116pxを抜き出しました。上の平面図は含みません。断面に見える境界を目でたどり、２つのくぼみを残しながら線を整理しました。
- [模型用の型紙](work/pattern.csv) ／ [Blenderシーン](work/cake.blend) ／ [作図とモデリング](source/pastry.py)。幅は180mm、横方向の中心が0、底面の高さを0とした模型の寸法です。左から横の位置、底面、抹茶、オレンジ、ブルーベリー、いちご、スポンジ、クリームの上面。深いくぼみの中心ではブルーベリーが途切れます。地質断面図に出てくる地層の実寸や数値データは入っていません。
- [描画用の三角形](work/cake.npz)には184物体、86,792枚の三角形を収録しました。Blender上の色は基本色。group は奥の本体が0、手前の切り分けが1、家と木などは2です。模型は前後方向に同じ断面を伸ばしました。調理や食材の使用はありません。
- [舞台と動き](source/kitchen.py) ／ [時刻ごとの設定](work/cues.csv) ／ [合成](source/film.py)。画面の右と下が正で、x、y は模型の原点が映る位置、scale は1mm当たりの画素数です。ナイフを下ろし、手前の切り分けを右に動かしました。金縁の皿やフォークは描画時に加えています。
- [カメラと移動](source/scene.vert) ／ [質感と影](source/cake.frag) ／ [背景](source/room.frag)。スポンジの細かな穴やゼリーの光沢は模型と一緒に動くよう、素材ごとに表面の色を決めました。
- [音](source/mix.py)。鍵盤と弦を合成した三拍子に、金属の響きやクリームを切る音を重ねています。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、Blender 5.3.1、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 模型、断面図の抜粋と動きの表は同梱済みです。モデルを作り直す場合は別の空の作業先に source と work/section.png をコピーし、blender --background --factory-startup --python-exit-code 1 --python source/pastry.py を実行します。既存の cake.blend があると停止します。次に python source/reference.py、python source/kitchen.py を実行。原図の照合も行う場合は source/section.json 内の original の画像を work/guide010.png として事前に配置します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [17, 111, 220, 319, 445, 510] コマ（0始まり）。切る前、刃が降りる場面、切り分け、いちごの先、上下の並び、対応点の順です。
- [型紙の検査](work/reference.json) ／ [模型](work/pastry.json) ／ [動き](work/motion.json)。元の抜粋画像と、同じ大きさに戻した型紙を余白と５色の計６区分で比べました。全26,448画素のうち区分が一致したのは96.54％で、最も深いくぼみの先端は両方で（114, 98）でした。画像とデザインの比較に限った値です。
- [映像と音の照合](alignment.json)。完成した本編の443コマ目と解説の1.1秒で、図の茶色と模型の赤の最大領域の下端４行を比べました。左右のずれは本編で1px、解説で4pxでした。中央の検査範囲（横245〜771、縦1080〜1226）でいちごの赤を数えたところ、154、253、443コマ目で順に[0, 8203, 12563]画素でした。
- [効果音の比較用音声](work/events.wav) に対して、強い周波数の位相差を開始点から150、220、340ミリ秒で測定。比較の鈴４音は余韻の影響を見るため45、70、90、110、120ミリ秒も追加。456コマの鈴は90ミリ秒と220ミリ秒の範囲で約1ミリ秒のずれが出ました。各音のずれの絶対値の中央値は22か所とも0サンプル。解説の８行は前後10ミリ秒の相互相関から、最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.458（0〜255）、音の境界の差は 1.03e-08。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
