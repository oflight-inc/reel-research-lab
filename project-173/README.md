# 第173回　古い絵が、まばたきする

資料「15 道具の組み合わせ」24番。江戸時代の絵の中で、ふくろうがまばたき。小さな光を目で追います。
光が手前に来たとき、ふくろうと目が合います。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.09 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 15.87 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## ふくろうが光を見つけるまで

原画は津田弁作《Owl》（1630年代）。The Cleveland Museum of Art, Kelvin Smith Fund, 1988.35。CC0で公開された画像を使い、瞳やまぶた、光などの動きをCGで加えました。原画の分割とアニメーションにはPythonとGLSLを使いました。風の音、鳴き声と伴奏は自作の合成音です。
https://www.clevelandart.org/art/1988.35

- [原画の情報と取得先](source/credit.json) ／ [原画](work/1988.35_print.jpg) ／ [美術館の公開条件](https://www.clevelandart.org/open-access)。一点の絵から目の開閉と視線を切り出す工程は、原案のPhotoshopとLive2Dに代えて自作の２Ｄアニメーションで行いました。目の見えなかった部分や動きは想像です。
- [動きの設計](source/gaze.py) ／ [全720コマの値](work/positions.csv)。原画左上を原点に、左右それぞれで上と下のまぶたを10点ずつ測り、点の間に滑らかな曲線を引きました。５コマ前の光の位置で瞳を動かします。
- [作画](source/owl.frag) ／ [画面構成](source/film.py)。閉じた目の内側は紙の地色で補いました。顔と胸の周辺だけに変形をかけ、文字や印を描き替えないようにしました。原画に戻るときはまぶたの位置を戻したあと、補った部分を薄くします。
- [音](source/mix.py)。光の移動を高めの音の位置でもたどり、まぶたを閉じたところに短い音を合わせました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の原画を work に残し、python source/gaze.py で輪郭と動きを試験します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 205, 260, 350, 450, 492] コマ（0始まり）。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。視線の制御値を正面に保った区間は110コマ。復号後に左右の目の暗い画素の重心を測り、260コマ目で左、350で右、450と512で中央付近を確認。492と590では暗い面積が450の32％未満になりました。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.524（0〜255）、音の境界の差は 1.07e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
