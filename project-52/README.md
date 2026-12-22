# 鋼拳バクシン　港湾決戦・岩殻獣グラボル

[本編](../video.mp4)　・　[作り方](making.mp4)　・　[台本](../script.md)　・　[検査記録](verification.json)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---:|---|---|
| 本編 | 26秒、780コマ | なし。怪獣の声、打撃音、劇伴は数式から合成 | なし |
| YouTube投稿用の制作解説 | 58秒、1,740コマ | あり。Irodori-TTS 男性B | なし |

両方とも1080×1920、30 fps、H.264とAACの48 kHzステレオ。撮影はThree.jsによるCG。実際の港や建物の映像は含みません。公開と投稿の操作は含めていません。

## 比較と検証

- [カメラの高さを比較する](../frames/comparison/camera_making_030f_113f.jpg)　モデルのポーズ、カメラの水平位置、注視点、画角をそろえ、カメラの高さをシーン内の7.82から0.433に切り替えました。
- [防御](../frames/278f_guard.jpg)　怪獣の肩と肘の回転を逆運動学で補正し、前腕に爪が向かうようにしました。
- [反撃](../frames/523f_counter.jpg)　17.37秒から4コマだけ関節の時刻を止めます。視点の揺れ、火花、光は進めています。[座標記録](source/impact_check.json)の521〜524は同一ポーズで、直前直後の520と525は異なります。
- 監修用の比較では、拳が顔の奥まで入った最初の試作から踏み込みを短くし、前腕の角度を修正しました。倉庫の倒壊と煙は演出用の簡易表現です。倒壊は手付けの回転と移動、煙はノイズから作った半透明の画像を重ねています。

## 再制作

Windows、AMD Radeon 780M、Google Chrome、Node.js 22.14.0、Python 3.13.17、FFmpeg 9.0.2。Three.js 0.187.0のWebGL描画をPlaywrightでフレームごとに進め、Canvasで光、砂煙、タイトルを重ねました。文字はWindowsの游ゴシック、Consolas、Impactを使います。

1. 納品場所と別の空きフォルダーに source をコピーし、コピー側の source を作業場所にします。隣に work ができるため、数GBの空き容量を用意します。
2. Node.jsとPythonの依存関係は package.json と requirements.txt にあります。必要に応じて npm install と python -m pip install -r requirements.txt で導入します。ffmpeg と ffprobe をPATHに置き、既定の場所と異なる場合は環境変数 CHROME にChrome本体のパスを設定します。
3. python rebuild.py を実行すると、隣の work 内に cover.jpg と final-exports ができます。納品済みの動画には書き込みません。ナレーションは同梱の10本のWAVを再利用します。
4. 出力を確認するだけなら、このファイルと同じ階層にある verification.json を参照します。verify.py は検査後、指定先の project/verification.json に記録を書き出します。

| ソース | 役割 |
|---|---|
| actor.mjs、city.mjs | ロボットと岩殻獣、街、クレーン、工場の造形 |
| stage.mjs、move.mjs、shoot.cjs | 光源、材質、関節、カメラ12カット、比較3画角 |
| fx.cjs、render.cjs、cover.cjs | 合成、画面の文字、表紙 |
| guide.cjs、guides.json | 解説の章、指示線、画面の注記 |
| sound.py、mux.py | オリジナル曲と効果音、ナレーションのミックス、MP4出力 |
| verify.py | 映像の全コマ復号、表示時刻、音量、容量、ハッシュの検証 |

## 音声と出典

キャラクター、背景、装飾、音楽、効果音は本作用に制作。既存の特撮作品の映像・音声・ロゴ・モデルは使用していません。解説の音の図はイメージ図と明記しています。

日本語解説には [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と、以前テキストから生成した話者 take89 を使いました。[ライセンスと表記](source/voice/LICENSES/NOTICE)を同梱。人の声の録音は使用していません。読み直す場合だけローカルのモデル環境が必要です。IRODORI_HOME に onnx_fp16、tokenizer、libs のあるフォルダーを指定し、onnxruntime と tokenizers を用意して python voiceover.py を実行します。モデル本体と実行環境は同梱していません。
