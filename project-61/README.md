# リール動画作成研究 第61回 『一鉢の秋』

[本編](../video.mp4)の見どころは、9秒からの錦鯉と17.4秒の竹の音。 [制作手順](making.mp4)では、空の器から庭ができるまでを同じ視点で追います。42.6秒に竹の戻りと打音を重ねました。

|映像|音声|AI音声|有料プロモーション|
|---|---|---|---|
|本編 30秒|自作の音楽と環境音、せりふなし|なし|なし|
|制作手順 58秒|Irodori-TTS 男性声Bによる日本語解説と自作の音楽、効果音|あり|なし|

両方とも1080×1920、30fps、H.264、AACステレオ48kHz。[台本](../script.md)と[検査記録](verification.json)を同梱しました。本編の[鹿おどしの4コマ](../frames/comparison/shishi.jpg)は左から443、494、505、524フレームです。[庭ができるまで](../frames/comparison/build.jpg)は解説から工程順に並べました。

## シーンを開く

[Autumn.hipnc](Autumn.hipnc) はHoudini Apprentice 22.0.508用の非商用学習シーンです。3D形状の生成処理はPython SOPに埋め込んであります。カメラは /obj/Autumn、OpenGLによる描画は /out/Garden を使用。Houdiniでは1～900フレームで、映像と検証画像は0始まりです。

|/obj のノード|担当する形状や動き|生成コード|
|---|---|---|
|Basin、Carpentry|金縁の器、地面、石、苔、板、欄干、茶室、灯籠|garden.py|
|Trees、Leaves|松と紅葉の樹形、舞う葉|tree.py、leaves.py|
|Carp|三匹の泳ぐ向き、尾びれと胸びれ|koi.py|
|Pond|水面の高さ、反射の帯、橋の影、波紋|lake.py|
|Bamboo|水の通り道、竹の角度、水しぶき|bamboo.py|

竹が傾く時刻と池に波が出る時刻を同じ周期の中に設定しています。水面は高さを変えた格子です。流体の体積や水圧は解いていません。立体部分の描画は576×1024で、透かしを保持しています。丸窓、卓上、光のにじみ、題字、解説の字幕と目印は、描画後にCanvasで1080×1920の画面に合成しました。

[シーンの確認記録](work/scene-check.json)には12時点の形状の点数、面数、座標のハッシュを保存しました。最終フレームから先頭に戻した際に座標を照合しました。[鯉の確認記録](work/camera.json)では900フレームで三匹の中心間距離と、各中心の下にある地面の高さを確認しました。魚体のすべての頂点の接触判定は行っていません。

## 再制作する場合

project を作業用にコピーし、その直下で実行してください。新規の exports に出力します。必要な環境はWindows、Houdini Apprentice、NumPyとSciPyの入ったPython 3.13、Node.js、playwright-core 1.66.1、Chrome、FFmpegとffprobeです。書体はHG行書体、游明朝、游ゴシック、Georgia。単体で使う場合はsource/package.jsonの依存関係を用意してください。Chromeの場所は環境変数CHROMEで変更できます。

```powershell
$hy = 'C:/Program Files/Side Effects Software/Houdini 22.0.508/bin/hython.exe'
$py = 'python'
if (Test-Path '../../../video-tools/studio13/core/Scripts/python.exe') {
  $py = '../../../video-tools/studio13/core/Scripts/python.exe'
}
& $hy source/check_scene.py Autumn.hipnc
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

direct.py はソースから work/Autumn.hipnc と連番を新たに作ります。手作業で編集したシーンから再出力したい場合は、コピーしたシーンを work/Autumn.hipnc に保存し、direct.py の代わりに /out/Garden の出力先を $HIP/raw/$F.png に設定して1～900を描画してください。study.py は工程説明用に読み込んだシーンだけを変更します。カメラや鯉の位置を調整した場合は base.py の投影用の値も合わせてください。

## 素材と音声

庭と背景は本作用に制作しました。第60回で使用した描画補助、合成と検査の仕組みを流用しています。音楽と水音、風、鳥の声、竹の打音は [audio.py](source/audio.py) で合成しました。既存楽曲、写真、第三者の収録音は使っていません。

解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
