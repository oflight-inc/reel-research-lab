# リール動画作成研究 第59回『一閃 ― 世界を斬る。』制作データ

個人の非商用学習作品。岩と地面の描画には [Houdini Apprentice](https://www.sidefx.com/get/try-houdini/) を使用し、透かしを保持した。付属のシーンは非商用形式の .hipnc。投稿用のタイトル、説明、実測仕様と音声の申告は解説動画に対応する。

|動画|内容|AI音声|有料プロモーション|
|---|---|---|---|
|[本編](../video.mp4)|30秒。台詞なし。オリジナルの伴奏、風、刀と岩の効果音|なし|なし|
|[作成手順](making.mp4)|58秒。10章の図解と男性Bの日本語解説|あり|なし|

両方とも1080×1920、30fps、H.264、AACステレオ48kHz。容量、音量、フレーム数とSHA-256は[検査記録](verification.json)に収録。[台本](../script.md)と[崩壊の比較](../frames/comparison/sequence.jpg)も参照。

## 岩を動かす

[Issen.hipnc](Issen.hipnc) は岩、地面、小石、カメラ、照明、Mantraの出力設定を収めたHoudini Apprentice 22.0.508のシーン。1〜106フレームを15fpsで設定。カメラは /obj/Passage、出力は /out/Rocks。シーン内のPython SOP /obj/Cloven_mountain/Fracture_and_impulses に [break.py](source/break.py) のコードを埋め込んだ。開き直して1、11、25、65、106フレームを評価し、先頭へ戻した結果も確認済み。

1. 箱の表面を平面で削る。刀筋は y = 2.24 + 0.263x。上下を分けたあと、Voronoi分割で岩50片と地面44片を作る。乱数のシードは4820。
2. 切り口を先にずらし、位置ごとに異なる時刻で破片を解放。毎秒90回、重力と回転を更新する。岩同士の接触は球で近似し、各ステップで2回補正。応答の強さが閾値を超えた回数は329回。同じ破片の再接触を含む。[計算結果](work/sim.json) の impacts は床に当たった記録。
3. 地面は簡易的な接地面と反発を用いる。小石280個は別に飛ばし、重力で落とす。岩と地面の多面体の全組み合わせを解く方式にはしていない。
4. 透過素材の試写と連番にはMantraを採用。576×1024の画像を [work/rock](work/rock) に収録。冒頭の静止から3フレーム目へ進めるため使用分は1、3〜106の105枚。出力に入るHoudiniの透かしは保持している。

## 重ね合わせと音

[actor.js](source/actor.js) で侍の手、瞼、衣服と刀を動かす。[art.js](source/art.js) が背景、[film.js](source/film.js) が桜、土煙、刀筋、カメラ移動と題字を描く。侍や桜は2Dの描画レイヤー。破壊と同じ角度で花びらを切り、時間差で岩が崩れるように編集した。[lesson.js](source/lesson.js) の衝突図と音量図は演出用の模式図。[audio.py](source/audio.py) で笛、打楽器、風、金属音、岩の崩落音を波形から合成した。既存曲や外部映像は使用していない。

## 再制作

この project フォルダーを複製し、複製先の直下で実行する。Python、NumPy、SciPy、Node.js、playwright-core 1.66.1、Chrome、FFmpegとffprobeを使用。Windowsの游明朝、游ゴシック、HG行書体、Georgiaが必要。CHROME 環境変数で実行ファイルを指定できる。制作環境ではリポジトリの video-tools/studio13 にあるplaywright-coreを参照。単独で使う場合は source/package.json の依存関係を用意する。動画の出力先には空のフォルダーを指定する。

~~~powershell
python source/audio.py
node source/shoot.cjs main
node source/shoot.cjs guide
node source/shoot.cjs cover
python source/encode.py main exports
python source/encode.py guide exports
Copy-Item -LiteralPath work/cover/0.jpg -Destination exports/cover.jpg
python source/verify.py exports
~~~

破壊を再計算する場合は別の作業コピーで source/break.py を編集し、既存の work/rock を別名で保管してからHoudini Apprenticeの hython で「hython source/do.py save run」を実行する。空のセッションを使い、シーンは local/project/Issen.hipnc、連番は work/rock に保存する。既存のシーンと描画済み画像はスキップする。元のシーンの再読み込み試験は「hython source/check_scene.py Issen.hipnc」で行える。解説に載せた個数などは編集したシーンに合わせて調整する。

## 合成音声

解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
