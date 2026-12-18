# ゆずぱち　気分、ぱちっ。｜第13回 制作ノート

[CM本編 15秒](../video.mp4)　[作成手順と完成CM 60秒](making.mp4)　[台本](../script.md)　[字幕](making.srt)　[Blenderシーン](source/Yuzupachi.blend)

「ぱちっ」という音を商品名とコピーの両方に入れた。最初の1.5秒で炭酸の音を聞かせ、途中のカットではゆずの断面と結露を大きく見せる。最後の4秒は正面のラベルに視線が戻るようにした。

| 動画 | AI音声 | 有料プロモーション | 画面内の表示 |
| --- | --- | --- | --- |
| 本編 video.mp4 | あり。Irodori-TTS 男性声（B）で最後のコピーと商品名 | なし | 最終カットに「架空商品のCMです」 |
| 解説 making.mp4 | あり。同じ男性声（B）で日本語解説と収録CMの声 | なし | 冒頭に「架空のゆずソーダ」、終盤のCMに「架空商品のCMです」 |

投稿用のタイトル、説明、仕様は解説動画に対応する。商品とパッケージは演出用に考えた架空の設定。実在のメーカーからの依頼や販売案内はない。350 mL は画面内の設定値で、容器の容量は測定していない。

## 映像の組み方

1. [paper.py](source/paper.py) で文字ごとに角度と位置を変え、白フチと影をつける。ウインクするゆずと葉を描き、[正面図](source/assets/front.png) を左右に2面並べた [4096×2210のラベル](source/assets/sleeve.png) にする。回転中も半周ごとに正面が来る。
2. [model.py](source/model.py) で缶の断面を回転させて作り、胴体に円筒状にラベルを巻く。プルタブと飲み口を別の部品にする。胴体に4,755粒、天面に87粒の水滴を配置。ロゴ付近は水滴を小さくする。
3. [juice.py](source/juice.py) で果肉の色と凹凸用画像を生成。[orchard.py](source/orchard.py) で実、輪切り、葉を作る。[spot.py](source/spot.py) の6カットを [build.py](source/build.py) で各フレームの位置、回転、カメラの焦点距離に変換する。Blenderのタイムライン上のマーカーから各カットに移動できる。
4. [render.py](source/render.py) で背景透過PNGと飲み口などの画面座標を出力。[finish.py](source/finish.py) で背景、光の筋、気泡、擬音を合成する。開缶はタブとふたの回転で表現した。水滴は缶に固定し、泡は画面上で動かす。缶の変形や流体の物理計算は行っていない。
5. [score.py](source/score.py) で金属の減衰音と炭酸のノイズを作り、120 BPMの曲と合わせる。商品名の声が始まる直前に伴奏と効果音を下げる。[lesson.py](source/lesson.py) では比較用の画像と実際の音声波形を使い、45秒の解説の後に全編を収録する。

## 編集と再出力

Windows、Blender 5.3.1（EEVEE）、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2 を使用。文字は Windows の Fonts にある HGRPP1.TTC、NotoSansJP-VF.ttf、GOTHICB.TTF を参照。フォントファイルは同梱していない。別環境で書体を変更する場合は [film.py](source/film.py) の font と文字幅を確認する。

source フォルダーを作業用に複製し、その中で次の順に実行する。blender と ffmpeg にパスを通す。Blenderで単独再生すると背景透過の3D部分を確認できる。音と背景、文字は後工程で加わる。

```powershell
blender -b Yuzupachi.blend --python-exit-code 1 -P render.py
python -B -X utf8 score.py
python -B -X utf8 finish.py
python -B -X utf8 lesson.py
```

work/full に透過連番、work に無音の中間映像、output に音声付きの2本、表紙、字幕、WAVができる。解説の比較カットはフレーム96と218に対応する。連番や中間ファイルは納品物に含めない。

ラベルや形状をコードから作り直す場合は、別の作業用コピーで既存の Yuzupachi.blend を別名で保管し、次の2行を上記の前に実行する。build.py は同名のシーンを上書きしない。ラベルを手描きの画像に差し替える場合は juice.py の実行後に assets の画像を置き換える。

```powershell
python -B -X utf8 juice.py
blender -b --factory-startup --python-exit-code 1 -P build.py
```

## 音声素材と出典

[CMの声](Spot_B.wav)・[解説の声](Lesson_B.wav)・[CMの曲](Music.wav)・[プルタブ](Tab.wav)・[炭酸](Fizz.wav) を48 kHzステレオで収録。各素材は本編または解説の頭にそろえてある。最終ミックスでは音量の変化と追加の効果音が入る。デザイン、CG、楽曲、効果音は今回制作。外部の映像、写真、既成曲、録音済みの効果音は使用していない。

再出力は同梱の日本語音声10本で行える。解説は line00.wav ～ line08.wav、CMは試聴で選んだ cm3.wav。声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py と python -B -X utf8 takes.py を順に実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。speak.py の line09 は初期案で、採用した音声は takes.py の4番目。再収録後は score.py の間の調整と字幕の切り替えを再確認する。

## 検証

[計測時間](times.json) の単位は秒。Blender描画と本編の合成を一部並行したため、各欄は単純に足し合わせられない。本編の合成時間には連番の生成待ちを含む。音声の初回計測は解説9本とCM初期案1本が対象で、追加試聴分は含めていない。合成とH.264の計測は音声の結合前まで。

[動画の検査記録](verification.json) にフレーム数、音声とハッシュを記録。[代表フレーム](../frames/) と [解説の比較画像](../frames/comparison/) の f 番号は完成動画の先頭を0としたフレーム番号。Blenderのタイムラインは1から始まる。

