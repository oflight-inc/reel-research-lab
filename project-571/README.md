# 第571回　噴水の時間を止めてみた

立体の魚の口から535粒の水滴を飛ばし、水の時間だけを5秒から17秒まで固定しました。水滴の間を仮想カメラが進むと、手前の粒と奥の粒が別々に動いて見えます。

水は放物運動を使った粒子表現です。流体の実測や粒同士の衝突の再現はしていません。

## 制作と検査

- 本編 video.mp4 は22秒。AI音声なし、有料プロモーションなし。
- 解説 project/making.mp4 は30秒。Irodori-TTS 男性Bの合成音声あり、有料プロモーションなし。
- 両方とも1080×1920、毎秒30コマ。音楽と効果音は数式から合成。人間の実写素材は使っていない。AIは構成、コード、検証、解説の音声合成に使用した。
- BloodSpatial、Python、NumPy、OpenCV、ModernGL、GLSL、Pillow、FFmpegを使用。第564回で調整した11枚の写真の撮影姿勢、23,996点の座標と奥行きマップを共通の素材にした。写真から見えない面は補間によるにじみが生じる。追加の動きは演出。実測の用途には使えない。
- 2本を全編復号し、サイズ・尺・音量・ハッシュを project/verification.json に収録。時間は描画と圧縮の今回のPCでの実測。
- 研究ラボのFEEDBACK.mdを確認。第176〜185回はYouTube投稿対象外のまま。今回はYouTubeへの投稿なし。

## 再現方法

1. 第562〜564回のREADMEに従い、Windows環境で 142-fountain、143-arc、144-ripple を用意。写真や復元データは研究・評価用のため納品物には同梱しない。第564回の work/adjusted.npz、work/polish00〜10.npz、runs/adjusted/run.json と描画コード orbit.py、water.glsl、typography.py などを使用。OpenCV、ModernGLと日本語フォントも同じ環境にそろえる。
2. source の内容を上記と同じ階層に新しいフォルダーとして複製。voice に入っている6つのWAVを作業先の work/07/voice に複製。再合成する場合だけ既存のIrodori環境で python book.py 7 7 を実行。設定は take89、steps 20、weight 3.0、style 4.2。重みと話者データは同梱しない。
3. spatial.py にカメラと投影、stage.glsl に画面の処理、scoretrack.py に音、how.py に工程映像を収録。python run.py 7 7 で本編、表紙、解説を作業先の work/07 に書き出す。既存回の上書きを避けるため、再現は納品先が同居しない作業領域で行う。

## 出典

EPFL fountain-P11（研究・評価用）
https://documents.epfl.ch/groups/c/cv/cvlab-unit/www/data/multiview/modelFountain.html
C. Strecha, W. von Hansen, L. Van Gool, P. Fua, U. Thoennessen, “On Benchmarking Camera Calibration and Multi-View Stereo for High Resolution Imagery”, CVPR 2008.
BloodSpatial / Skeegan123（MIT）
https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419

音声合成 [Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の関連ライセンスは licenses に収録。
