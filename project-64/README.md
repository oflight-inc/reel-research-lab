# リール動画作成研究 第64回 『一鉢の夏』

風鈴の短冊が揺れると、錦鯉の泳ぐ池に睡蓮が開きます。日が沈むと橋のまわりに蛍が集まります。

|映像|音声|AI音声|有料プロモーション|
|---|---|---|---|
|[本編 30秒](../video.mp4)|音楽、環境音、効果音。語りなし|なし|なし|
|[制作手順 42秒](making.mp4)|Irodori-TTS 男性声Bの日本語解説、音楽と効果音|あり|なし|

両方とも1080×1920、30fps、H.264と48kHzのステレオAACです。[台本](../script.md)と[検査記録](verification.json)を収めました。 [工程の比較](../frames/comparison/build.jpg)は解説からの抜粋、[本編の連続カット](../frames/comparison/motion_272_322_371_417.jpg)は左から272、322、371、417フレームです。

## シーンを開く

[Summer.hipnc](Summer.hipnc) はHoudini Apprentice 22.0.508用の非商用学習シーンです。第61回の器と庭の土台を再使用し、季節の形状とアニメーションをPython SOPに組み込みました。カメラは /obj/Summer、描画は /out/Garden です。Houdiniでは1～900フレーム、映像と比較画像では0始まりです。

風鈴は支点の角度から振り子と短冊の位置を計算。紙の先は遅れてついてくるように傾けています。睡蓮は一輪24枚の花びらの傾きを変えて開花。蛍は50匹の3D座標を画面に投影して明滅する光を足しています。

|/obj のノード|主な内容|ソース|
|---|---|---|
|Basin、Carpentry|器、石、地形、橋、灯籠、茶室|garden.py|
|Trees|松、枝先の形と色、岸辺の植物|tree.py|
|Carp、Pond|鯉の動き、水面、波紋と影|koi.py、lake.py|
|Bamboo|鹿おどしと水しぶき|bamboo.py|
|Season|藍色の風鈴、短冊、睡蓮と葉|motif.py|
|Leaves|蛍|leaves.py|

風鈴の振り子と紙の動きは、周期と時間差を与えたアニメーションです。睡蓮の開花も演出として数秒に縮めています。 水面は170×180点の格子を波の式で動かしています。Houdiniで576×1024の連番を描画し、透かしを保持して丸窓、卓上、光、題字をCanvasで合成しました。解説の文字は lesson.js で描画します。

[シーンの確認記録](work/scene-check.json)に12時点の形状と座標のハッシュを保存しました。最終から先頭に戻したときの座標も照合しています。[水面と鯉の確認記録](work/camera.json)は900フレームの鯉の中心と地面の高さ、三匹の中心間距離の記録です。全頂点の衝突検査は含みません。

## 再制作する場合

project を作業用にコピーし、その直下で実行してください。新規の exports に出力します。必要な環境はWindows、Houdini Apprentice、NumPyとSciPyの入ったPython 3.13、Node.js、playwright-core 1.66.1、Chrome、FFmpegとffprobeです。書体はHG行書体、游明朝、游ゴシック、Georgia。単体で使う場合はsource/package.jsonの依存関係を用意してください。Chromeの場所は環境変数CHROMEで変更できます。

```powershell
$hy = 'C:/Program Files/Side Effects Software/Houdini 22.0.508/bin/hython.exe'
$py = 'python'
if (Test-Path '../../../video-tools/studio13/core/Scripts/python.exe') {
  $py = '../../../video-tools/studio13/core/Scripts/python.exe'
}
& $hy source/check_scene.py Summer.hipnc
& $hy source/direct.py raw save range 0 899
& $hy source/study.py
& $py source/project.py
& $py source/audio.py
node source/shoot.cjs main
node source/shoot.cjs guide
node source/shoot.cjs cover
& $py source/encode.py main exports
& $py source/encode.py guide exports
Copy-Item -LiteralPath work/cover/0.jpg -Destination exports/cover.jpg
& $py source/verify.py exports
```

direct.py はソースから work/Summer.hipnc と連番を新たに作ります。手作業で編集したシーンから再出力したい場合は、コピーしたシーンを work/Summer.hipnc に保存し、direct.py の代わりに /out/Garden の出力先を $HIP/raw/$F.png に設定して1～900を描画してください。study.py は工程説明用に読み込んだシーンだけを変更します。カメラや鯉の位置を調整した場合は base.py の投影用の値も合わせてください。


## 素材と音声

造形と音響は当シリーズ用に制作。音は [audio.py](source/audio.py) で合成しました。既成の楽曲や第三者の動画、写真、収録音は使っていません。

解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p06.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
