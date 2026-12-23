# リール動画作成研究 第60回　『一閃 ― 世界を斬る。立体篇』

[本編](../video.mp4)は30秒。9秒台の踏み込み、18秒台の切断面、23秒台の切っ先に注目。 [制作手順](making.mp4)は58秒。23秒からは抜刀の別撮りを5分の1の速さで再生し、両手の位置を示す。

|映像|音声|AI音声|有料プロモーション|
|---|---|---|---|
|本編|劇伴と効果音。台詞なし|なし|なし|
|制作手順|Irodori-TTS 男性Bの日本語ナレーション、劇伴と効果音|あり|なし|

両方とも1080×1920、30fps、H.264とAACステレオ48kHz。[台本](../script.md)と[検査記録](verification.json)を収録。比較画像は本編から抜いた[崩壊の4コマ](../frames/comparison/fracture.jpg)と[納刀の4コマ](../frames/comparison/noto.jpg)。

## Houdiniで開く

個人の非商用学習作品。Houdini Apprentice 22.0.508 の .hipnc 形式を使用し、出力の透かしを保持した。

- [Issen_3D.hipnc](Issen_3D.hipnc) は本編の立体シーン。900フレーム。カメラは /obj/Cinemascope、OpenGL ROP は /out/Ukiyo。/obj/Ronin、/obj/Crags、/obj/Petals の各Python SOPに形状と動作を記述。破壊の行列データはシーンに埋め込んだ。立体部分を576×1024のRGBA連番で描画している。夕景、光、砂煙、近景の桜の一部、題字と音響は別工程。
- [Fracture.hipnc](Fracture.hipnc) は破壊のみを調べるシーン。150フレーム。/obj/Cut_and_release の Oblique_cut → By_name → First_impulse → Falling_stone の順に追える。時間の起点は切断面がずれた後の解放時点。
- 本編の12〜15秒は拡大した花びら、18.28〜21.48秒は岩だけを撮るため、侍を一時的に画角外へ移している。

## モデルと物理

[hero.py](source/hero.py) で侍の体を組み、四肢には2節の逆運動学を使用。モデルの部分ごとの変換をコードで制御する。笠の裏、眉、瞳、指、鎧の板、帯、草履もメッシュ。握る指の形は固定で、衣装の揺れは手続き的に作成した。抜刀の際は長さ68cmの刃に沿って両手の距離を変え、抜き切ったところで手首を回す。鞘に入っている間は刀身と鞘に共通の半径3.24mを使う。[中心線の誤差と手の到達距離](work/pose.json) は幾何学的な確認で、指と衣装の全接触を判定する検査ではない。

[wind.py](source/wind.py) で570枚の花びらを動かす。1コマに2回、風に対する速度、花びらの姿勢と重力から位置を更新。笠は円すいで近似し、当たった花びらには外向きの速度を加える。接写は別の曲面を上下に分けてひねりを加えた演出。強い風や地面で画面を離れた一部の花びらは循環する。

[break.py](source/break.py) で斜めの切断とVoronoi分割を行う。[kick.py](source/kick.py) で初速を設定。[solve.py](source/solve.py) からHoudiniのRBD Bullet Solverを動かし、岩81片と地面50片を毎秒30フレーム、各6サブステップで計算。衝突形状は凸包。摩擦係数0.63、反発係数0.16。変換行列を [rbd.npy](work/rbd.npy) に保存。[world.py](source/world.py) で本編用の再生速度と縦の比率を調整した。しめ縄は演出用の変形。小石は放物運動で、大きな破片同士の衝突と区別している。

[film.js](source/film.js) は夕景、刀の軌跡、砂煙、色調と題字を合成する。[lesson.js](source/lesson.js) の追跡線は [project.py](source/project.py) で計算した3D座標の投影。全身の回り込み183コマと、手元のスロー164コマは解説用の別カメラ。

## 検証

保存した本編シーンを新しいプロセスで開き、12時点で頂点を調べた。先頭に戻して座標の一致も確認。[シーン検査](work/scene-check.json) を参照。破壊シーンも全150コマを再計算し、[5時点の照合](work/sim-check.json) で各片の行列が本編用キャッシュに一致した。完成版2本は全フレームの復号、時刻、尺、音声ピーク、音量、容量、SHA-256を検査。

## 再制作

project を作業用に複製し、その直下で作業する。Python 3.13、NumPy、SciPy、Node.js、playwright-core 1.66.1、Chrome、FFmpeg、ffprobeを使用。Windowsの游明朝、游ゴシック、HG行書体、Georgiaを使用。Chromeは環境変数 CHROME でも指定可能。リポジトリの video-tools/studio13 にあるplaywright-coreを優先し、単独環境では source/package.json の依存関係を用意する。シーンの生成とレンダリングはHoudini Apprentice付属の hython で行う。完成動画を再圧縮せず、新しい exports フォルダーに書き出す。

~~~powershell
$hy = 'C:/Program Files/Side Effects Software/Houdini 22.0.508/bin/hython.exe'
& $hy source/check_scene.py Issen_3D.hipnc
& $hy source/check_bullet.py Fracture.hipnc
& $hy source/do.py raw stage petal save range 0 899
& $hy source/do.py turn turn range 0 182
& $hy source/do.py grip range 0 163
python source/project.py
python source/audio.py
node source/shoot.cjs main
node source/shoot.cjs guide
node source/shoot.cjs cover
python source/encode.py main exports
python source/encode.py guide exports
Copy-Item -LiteralPath work/cover/0.jpg -Destination exports/cover.jpg
python source/verify.py exports
~~~

破壊の条件を変更する場合は、作業コピーで最初に「& $hy source/solve.py」を実行すると work/Fracture.hipnc と work/rbd.npy が再生成される。元の照合結果は変更前の記録。動画連番のフレーム番号はHoudiniが1始まり、合成と比較画像が0始まり。

## 制作物と音声

第59回の自作背景、題字、音響プログラム、切断処理の一部を再使用。侍の立体モデルと刀、桜の動き、衝突計算、解説映像は本作向け。音楽と風、擦過音、金属音、衝撃音は [audio.py](source/audio.py) で合成。外部の映像、音楽、人物の音声素材は使用していない。

解説の声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、シリーズで作成した合成話者 `take89.npy` を使用。実在の声の複製は行っていない。[関連ライセンスと通知](source/voice/LICENSES/NOTICE)を収録。`p00.wav` から `p09.wav` までの読み上げ済み音源を同梱しているので、動画の再制作だけならモデルの追加は不要。

解説の声を再生成する場合は `IRODORI_HOME` の下に `onnx_fp16` の各モデルと付属データ、`tokenizer/llmjp_tok/tokenizer.json` を用意し、作業コピーで `python source/voiceover.py` を先に実行する。使用した環境は onnxruntime 1.32.0 と tokenizers 1.0.0。生成設定は take89、steps 20、weight 3.0、style 4.2。音声モデル本体は同梱していない。
