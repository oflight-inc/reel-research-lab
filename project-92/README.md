# パンの表面が、惑星　制作ノート

朝食の写真から架空の谷を作り、谷の中へ降りて山を越え、同じ食卓へ戻る24秒です。提供資料「15 道具の組み合わせ」46番の案から制作しました。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.94 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 35.39 MB|あり・Irodori-TTS 男性B|なし|

公開用のメタデータは解説に合わせています。[台本](../script.md)、[カット表](shots.csv)、[読み上げ](voice.csv)、[字幕](making.srt)を収めました。

## 写真と表現方法

写真　Slice of bread in bowl / Kansattica（Wikimedia Commons）
https://commons.wikimedia.org/wiki/File:Slice_of_bread_in_bowl.jpg
CC BY 4.0　https://creativecommons.org/licenses/by/4.0/
加工内容　拡大と切り取り、明るさの補正、3Dの地形・照明・空・文字の追加。

[元の画像](work/bread.jpg) は上記ライセンスのまま同梱しました。元画像の情報は [credit.json](source/credit.json) にも記載しています。写真の作者と本作品の制作は別です。

- 撮影は既存の写真で代替しました。今回のために食材を用意していません。写真から3Dを起こす処理と飛行シーンは、原案のUnreal Engineに代えてPython、NumPy、SciPy、ModernGLとGLSLで制作しました。
- 入口は元の写真の左上から横3319、縦602画素付近です。写真の (2690,388) から1344画素四方を使いました。大きくぼかした明るさを引き、低い周波数の変化は大きな凹凸に、細かな変化は小さな起伏に使いました。影や焼き色も暗く写るため、谷は実在しない架空のものです。
- 手前は細かい三角形、遠くは粗い三角形で、計1,807,900枚の面を使っています。解説の格子は間隔を広げた模式図です。影や小さな穴の手触り、粒、リングの縞、星空と朝日も計算で描いています。
- 冒頭は写真にカメラを近づけ、座標の対応を保って地形を立ち上げます。中央の穴に入って横を向いたら稜線まで上昇します。最後は高さと照明を戻して再び写真を映します。[カメラの軌道](trajectory.csv) は秒、位置、角度、近くの地面の高さ、カメラとの距離の順です。
- 構成・台本と制作コードに生成AIを使いました。解説の声はIrodori-TTS 男性Bです。本編は声なし。音楽と効果音はこの作品のために合成しました。 お皿が当たる音、風、和音と上昇していく電子音を [mix.py](source/mix.py) で合成しました。声は3行目の読み始めより前の短い息を取り除いています。書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。フォント、話者データ、音声モデルの重みは含みません。

## 再制作

納品先の外にあるコピーで実行してください。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobeと上記のフォントを使いました。REEL_ROOT は制作リポジトリの絶対パス。描画・検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. python source/relief.py で work/bread.jpg を高さと明るさの配列に変えます。元画像のハッシュも照合します。
2. python source/film.py all で本編、解説、表紙を作ります。初回に stage.py で陰影を計算し、2回目以降は work/light.npy を再利用するため、設定を変える場合は新しい作業コピーで開始します。
3. python source/mix.py で音を合成します。声は work/voice の8本をそのまま使えます。再合成する場合のみ、空の作業先でリポジトリ既定のPythonから source/voice.py を実行します。Irodoriの指定は take89、steps 20、weight 3.0、style 4.2 です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行します。出力は work に保存されます。容量調整はリポジトリの delivery/fit_video.py を使用します。source/pack.py は検査後、納品形を output に準備します。

## 検査

- [比較画像](../frames/comparison/bread.png) は0、129、283、362、481、658コマ目（0始まり）。[照合データ](alignment.json) は冒頭の気泡と周囲の明るさ、惑星の中心座標と、ループ境界の画面差・音声差です。
- 地形上のカメラの通過点について、周囲5×5画素の高さの最大値とカメラの高さを比べました。毎秒120点で調べた最小の差は 6.11。写真の画素に合わせたCG内の単位で、物理的な距離ではありません。
- [復号の検査](checks.json) と [実測](verification.json) は2本の全フレームの時刻、映像、音声、ファイルの仕様・容量とハッシュです。[描画記録](composite.json) は最終描画分のみで、準備・試作や声の生成時間を含みません。
