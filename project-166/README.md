# 第166回　200本の芽が、いっせいにふり向く

資料「15 道具の組み合わせ」88番。紙の講堂に、ふた葉の観客が200本。
光に合わせて茎を曲げ、前から奥へゆっくりと広がるおじぎを作ります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 47.24 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 24.04 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 植物を観客に見立てる

紙の講堂、栽培と早回し撮影はPythonとGLSLによるオリジナルCGで表現しました。植物を観客に見立てた創作で、動きは演出です。音楽と効果音はこの映像のために合成しました。

- [配置と振付](source/seeds.py) ／ [座席](work/seats.csv) ／ [動きの記録](work/cues.csv)。手前から奥にかけて大きさを100％から82％へ。左右５本ずつ20列の200本。照明とカメラ、全コマの位置と曲げ量は [show.npz](work/show.npz) にまとめています。
- [舞台](source/hall.frag) ／ [客席への配置](source/leaf.vert) ／ [植木鉢と葉](source/leaf.frag)。鉢と根元を固定し、茎の先端に向かうほど大きく横にずらします。２枚の葉には0.117秒前の傾きも使います。段、鉢、土、葉脈、光を重ねた紙の劇場です。解説の３、５工程目は１鉢を取り出しています。
- [演出](source/film.py)。右の明かりで最初のおじぎ。左へ切り替える時は奥の列を最大1.08秒遅らせ、さらに一本ごとに0.103秒までの差をつけます。左右同時に点灯した時は、通路を境に外側へ開きます。
- [音の編集](source/mix.py)。３拍子の小さな旋律。短い打音で明かりを知らせ、帯域を絞った雑音と細かな擦れ音で葉の動きに紙のような質感を付けました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/seeds.py で客席、照明、動きの数値を書き出します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 58, 137, 270, 450, 630] コマ（0始まり）。開演、右、ふた葉の寄り、左に移る途中、左、両側に開く姿を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。200か所の鉢の位置に変化がないこと、58、450、630コマ目の葉の接合部の周囲に緑の画素がそれぞれ200か所あることを確認。左へ向く時に中央を越える時点は最後列が最前列より平均 32.6 コマ遅れました。右200本、左200本、左右100本ずつの３つのポーズと点灯を照合しました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.955（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
