# 第150回　手の影が、走り去る

資料「15 道具の組み合わせ」41番。手を開いても、壁の影には二本の耳が残っています。
影だけがうさぎになって走り出し、ぐるりと舞台を回って指先に帰ってきます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 10.15 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 9.63 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 小さな影絵劇場

手と舞台はCGです。うさぎの絵だけをローカルのComfyUIとWan2.2で動かし、生成した13コマの動きを元の絵に移しました。音楽と効果音はこの作品のために合成しました。

- [手の造形](source/hand.py) ／ [指の動き](source/fingers.py) ／ [各ポーズの記録](work/hands.json)。小指と薬指を折り、親指を手のひら側に曲げます。二本指が動く49通りと、手を開く64通りを事前に描きます。手の映像を撮影する工程はこのCGで代用しました。
- [入力図案の作図](source/rabbit.py) ／ [入力画像](work/rabbit.png) ／ [動画生成](source/shadow.py) ／ [処理の設定](work/rabbit-motion/wan.json) ／ [生成記録](work/inference.json)。手と背景は動画生成に使っていません。うさぎの影だけをWan2.2 TI2V 5Bで動かしました。320×224、13コマ、14ステップ、CFG 5、シード15041410。work/rabbit-motion のPNGは動きの計測用です。
- [影の測定](source/track.py) ／ [変位の表](work/control.csv)。生成結果は背景や足の輪郭が乱れたので、画素をそのまま合成せず、暗い部分を取り出しました。鼻、尾、背、額、耳にあたる五つの領域で、それぞれの端の位置を分位点で近似。表の後半は動きをならして最初のコマとの差を取った値です。
- [跳躍と輪郭](source/dance.py) ／ [舞台と光](source/theatre.frag) ／ [合成](source/film.py) ／ [720コマ分の位置](work/positions.csv)。変位を補間し、うさぎが体を起こす動きに使いました。跳躍と四肢の伸縮は別に設計し、9回跳ねさせます。After Effectsの工程はCairoとModernGL、Pillowで代用しました。
- [作曲と効果音](source/mix.py) ／ [着地の音だけ](work/landing.wav)。弦をはじいたような伴奏と笛の旋律を三拍子で重ね、耳の動きには高い音、着地には二つの速い打音を付けました。5回目は幕の外に着地します。

生成AIは構成、台本、制作コードと、うさぎの影の動きに使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、pycairo、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱した13コマを使えば、動画生成は不要です。作り直す場合だけ別の空の work で python source/rabbit.py を実行し、制作リポジトリ既定のPythonで source/shadow.py を実行します。studio13 のローカルの ComfyUI と Wan2.2 が必要です。再生成した場合は動きと輪郭を再確認してください。
2. python source/track.py で変位を計算し、python source/fingers.py で手の画像を準備します。
3. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [114, 224, 286, 371, 428, 633] コマ（0始まり）。指の影、手を開く途中、うさぎの登場、跳躍、指先に戻る途中の様子です。
- [検査コード](source/validate.py) ／ [検査記録](alignment.json)。360〜449コマの手の姿勢と座標が固定されていることを確認。復号して180×320に縮小した画像で、360コマと比べた各領域の平均絶対差の最大値は手が 0.245、影が 67.953（0〜255）。移動前後の6コマは壁の暗部の重心でも確認しました。
- 変身の前後で指先と耳が重なる位置を元の解像度で検査。202、263、641、678コマで目印2か所の周囲に影があります。生成した13コマと計測表のハッシュを確認し、本編全720コマの変位を照合しました。
- 着地9回の音を高域で照合し、ずれは最大 0 サンプル。解説8行は最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.701（0〜255）、音の境界の差は 3.03e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
