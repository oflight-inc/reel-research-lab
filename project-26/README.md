# 第26回　雨のち、ふたり。

雨上がりの駅。向かいのホームにいる彼から、電車が来る直前に告白された。
第25回と同じ二人をBlenderで立体化。顔の輪郭、影、通過する電車を別の角度から見比べます。

## 納品と申告

| 動画 | ファイル仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 30秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.89 MB | なし | なし |
| [解説・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 31.34 MB | あり・Irodori-TTS 男性声B | なし |

[公開原稿](../episode.json) のYouTube用項目は解説動画に合わせた。[台本](../script.md) は本編、解説、検証フレームの順に掲載。

## 作画と演出

1. **二人を立体にする**　第25回の横顔を参考に、まぶた、髪、耳飾りを分けて作る。彼女の青緑の瞳と２本のヘアピン、赤いマフラーを残す。
2. **輪郭を見る**　顔の頂点をカメラに投影し、鼻先とあごの線を重ねる。正面から横へ回り込むときのシルエットを確認する。
3. **セル調の影を作る**　肌の明暗が切り替わる境目を色の段差で作る。同じポーズで滑らかな陰影と比較する。
4. **通過風を表現する**　シェイプキーで髪とマフラーを動かす。電車を非表示にして、根元と先端で動く幅を見比べる。
5. **列車を走らせる**　二つのホームに人物を置き、間を３両の列車が通過するようにキーを打つ。俯瞰用に駅の屋根を隠す。
6. **表情を追う**　まぶたと唇のタイミングを調整する。カメラの位置と焦点距離を変え、二人の横顔で締めくくる。

### Blenderで確認する

[AfterRain.blend](source/AfterRain.blend) はBlender 5.3.1のEEVEEで制作。瞳と空のテクスチャはパック済み。タイムラインのマーカーで全11カットを切り替える。Blenderの１〜900フレームが [編集](source/shots.py) の０〜899に対応する。

- [設計とカメラ](source/direct.py) と [演技](source/acting.py) で顔の角度と発話の間を決める。[メッシュ](source/face.py)、[髪](source/locks.py)、[人物](source/cast.py)、[駅](source/rail.py) が造形を担当。
- [描画](source/render.py) で冒頭、列車と通過風、タイトルを毎コマ描き、それ以外は２コマごとに描く。634枚を使って、光や字幕を30fpsで重ねる。字幕と音は編集時に合成するため、Blender単体の再生では表示されない。
- [比較用カメラ](source/passes.py) で顔、風、列車を別々に撮る。[解説画面](source/lesson.py) の顔の線は頬とあごの頂点を画面座標へ投影したもの。前回画像は [original.png](source/assets/original.png)。
- シーンを一から組み直すときは、複製先の AfterRain.blend を別名で保管してから、python eyes.py、python station.py、blender -b --factory-startup --python-exit-code 1 -P direct.py の順に実行する。既存の work/full 内の描画は再利用されるため、変更を加えたら空の作業先を使う。

### 再出力

Windows、Python 3.13.17、NumPy 2.5.4、OpenCV 5.1.0、Pillow 13.0.0、FFmpeg 9.0.2。WindowsのFontsディレクトリにある NotoSansJP-VF.ttf、yumindb.ttf、arialbd.ttf、GOTHICB.TTF、consolab.ttf を参照する。フォント本体は含めていない。

source を複製し、作業用のコピーの中で実行。ffmpeg は PATH に置く。work と output は自動作成。同梱の音声と素材で再出力できる。

~~~powershell
blender -b --factory-startup --python-exit-code 1 AfterRain.blend -P render.py
blender -b --factory-startup --python-exit-code 1 AfterRain.blend -P passes.py
python -B -X utf8 score.py
python -B -X utf8 timeline.py
~~~

[音の設計](source/score.py) は毎分96拍。音程、倍音、減衰を組み合わせたピアノ音と弦の音を使用。効果音は帯域を調整したノイズと音程の変化で作成。[編集](source/timeline.py) は本編900コマを描いてから、解説900コマに本編をつなぐ。映像は [H.264出力](source/film.py) で圧縮。字幕は映像に合成済み。編集用に [本編字幕](video.srt) と [手順編字幕](making.srt)、本編の [音楽](Music.wav)、[環境音と効果音](Foley.wav)、手順編の [ナレーション](Voice_B.wav) を収録した。

## 計測と検査

- 夕景の描画　0.800秒
- Blenderのシーン構築と保存　2.078秒
- 本編用の3D描画（634枚）　287.932秒
- 解説用の別カメラと陰影の描画　50.170秒
- 解説６区間の音声合成　57.855秒
- 音楽・効果音の制作とミックス　9.325秒
- 本編900コマの合成・圧縮　64.294秒
- 手順編1,800コマの合成・圧縮　35.832秒

[処理時間](times.json) はそれぞれの工程内の実測で、映像の時間には音声の結合と検査を含めていない。[検査記録](verification.json) にフレーム数、音量、ピーク、形式、容量、SHA-256を保存した。

- 髪とマフラーの風はシェイプキーによる演出です。風圧や毛束同士の接触は計算していません。
- 最後の二人が向かい合うカットは、タイトル専用の配置です。

## 出典と音声

物語、人物、駅、電車、音楽、効果音はシリーズのオリジナル。比較用の2D画像は第25回『雨のち、ふたり。』から。駅と路線は架空です。本編に声の出演はなく、解説のみ日本語のAI音声（Irodori-TTS 男性声B）を使っています。 [出典一覧](sources.json)。再出力には収録した音声を使用できる。

声を再合成する場合だけ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime と tokenizers を別途用意する。[合成処理](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[関連ライセンス](source/voice/LICENSES/NOTICE)。モデル本体は同梱していない。

作業用 source の親に cache/irodori を用意し、onnx_fp16 に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok に tokenizer.json を配置する。[読み原稿と設定](source/speak.py) は合成話者 take89、steps=20、weight=3.0、style=4.2。python -B -X utf8 speak.py の後にミックスと動画出力を行い、字幕の切り替えを確認する。
