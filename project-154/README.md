# 第154回　ねこは、日なたの場所を知っている？

資料「15 道具の組み合わせ」100番。朝、昼、午後。窓から光をのばして、茶トラの寝場所を３回予想します。
午後の白い丸に来たのは、日なただけでした。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.12 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 13.38 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 光とねこの位置

部屋とねこはCGです。光の向きは架空の設定で、寝場所と正解数は物語の演出です。実際の動物の撮影や誘導はしていません。音楽と効果音もこの作品のために合成しました。

- [窓と床の計算](source/sun.py) ／ [設定と結果](work/light.json) ／ [予想と位置の表](work/sunspots.csv)。床に立つ窓の幅は1.22 m、下端は高さ0.43 m、上端は1.57 mと想定。床の1 mを400ピクセルとして窓の真下の中央を (540, 420) に置きました。窓の四隅から平行に光をのばし、高さが0になる４点を結んでいます。
- [部屋の原画](work/room.png) ／ [作画](source/room.py) ／ [ねこの動き](source/tabby.py)。木の床、植物、箱、毛糸の玉を図形と曲線で描きました。眠る姿と歩く姿で胴の長さと向きを変え、しっぽ、足、呼吸、まばたきも時間に合わせて動かします。
- [画面の合成](source/sun.frag) ／ [カメラと文字](source/film.py) ／ [コマごとの座標](work/positions.csv)。床の影と明るい領域を重ね、白い丸を半径175ピクセルで描きます。真上の視点のまま寄るときも、ねこと丸には同じ拡大率をかけます。
- [音の合成](source/mix.py)。短く弦をはじく音を正弦波とノイズから作り、足音の間隔は移動の速さに合わせました。当たりは上がる３音、外れは下がる３音です。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/sun.py、python source/room.py で日なたの計算結果と室内の原画を作成。同梱の素材を使う場合は省略できます。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [45, 201, 300, 516, 581, 664] コマ（0始まり）。朝、昼への移動、昼、午後、箱の中、答え合わせです。
- [照合コード](source/validate.py) ／ [記録](alignment.json)。朝、昼、午後の白い丸の中心は順に (322, 990)、(540, 820)、(758, 990)。３回とも計算した日なたの中心に重なり、復号した映像でも円周の32か所ずつで白線を確認。茶トラは朝と昼の２回が丸の中で、午後は (298, 1372) の箱の中です。
- 朝、昼、午後それぞれの白い丸の中心付近と箱に寄った画面で、中央436×436画素のうち茶トラの毛色に近い画素は順に [96666, 99751, 632, 83390] でした。結果音のずれは最大 0 サンプル、解説８行は最大 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.926（0〜255）、音の境界の差は 1.87e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
