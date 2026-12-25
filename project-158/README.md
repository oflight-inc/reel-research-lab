# 第158回　切り絵に、朝が来る

資料「15 道具の組み合わせ」34番。一面の白に光が差し、花の影が伸びて、山あいの朝が現れます。
紙の隙間と光の角度で、風景に奥行きをつける手順を紹介します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 41.61 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 32.12 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## ６枚の紙と２羽の鳥

図案はこの作品のために描きました。紙の切り抜きとスキャンをCGで表現し、光源の設定にはBlender、鳥や草の動きと影の合成にはPythonとGLSLを使用しました。音楽、紙の音、鳥の声は作品用に合成しています。

- [原図](source/paper.py) ／ [重ねる前の６枚](work/layers.png) ／ [翼の36通りの形](work/wings.png)。草の根元は止めて、穂に近づくほど揺れが大きくなるようにしました。１羽目から0.71秒遅れて、２羽目が続きます。
- [Blenderのシーン](work/Dawn.blend) ／ [配置のコード](source/light.py) ／ [太陽光の方向と紙の高さ](work/light.csv)。台紙を奥行き0に置き、手前に0.16、0.30、0.47、0.62、0.77、0.99とずらしました。CSVは位置を100倍した単位で保存。各コマで太陽光の向きと光の色、太陽の紙の移動を読み出します。
- [合成](source/film.py) ／ [影の計算](source/dawn.frag) ／ [毎コマの数値](work/positions.csv)。紙と紙の高低差を光の傾きに掛け、光源側の紙で光が遮られるかを調べます。紙の間隔が広いほど輪郭をぼかします。切り口に落ちる薄い影、照り返し、金色の空は絵としての演出です。羽ばたきと草の揺れ、画角の変化は最終合成で加えたため、Blenderのシーンだけで表示した場合と異なります。
- [音の編集](source/mix.py)。正弦波を曲げて朝の鳥の声にしました。紙の擦れる音に短い間隔をつけて、羽音を作りました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、Pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の原図と光の記録を使う場合は手順２へ。原図から再制作する場合は python source/paper.py を実行。Blender 5.3.1 の専用バックグラウンドで blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/light.py を実行し、blender --background --factory-startup --disable-autoexec work/Dawn.blend --python-exit-code 1 --python source/scene_check.py で再読込を確認します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 113, 195, 303, 421, 575] コマ（0始まり）。白い紙、影、山と太陽、草、赤い鳥、引きの画を比較できます。
- [シーン再読込](work/scene_check.json) ／ [映像の照合](source/validate.py) ／ [結果](alignment.json)。Blenderに内蔵した原図６枚と光源などの720コマを照合。枝から台紙への投影距離は正面で0、最大 202.55 画素相当（拡大前の座標）。７時点の空の明るさを比べ、影が落ちると予測した領域が暗いことを確認。２羽の中心が共に画面の内側にある検査対象 49 コマのうち 49 コマで、両方の位置に赤い翼か胴体を確認しました。
- WAVと復号音声は本編10点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.481（0〜255）、音の境界の差は 2.52e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
