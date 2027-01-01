# 625　角砂糖は無事。ロボのひじだけ大事件

Blender 技術編 第３弾　10 / 12　腕のIKとひじの向き

２本のボーンとIKを使用し、目印を動かす例と同じ側に保つ例を計算。接触に合わせたスプーンの動きと砂糖の落下は手付けで、衝突の物理計算は使っていません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（12秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 再現
1. source/10/studio.blend を Blender 5.3.1 で開くと、モデル・材質・カメラを調整できます。最終編集や比較用の切り替えはスクリプト側です。
2. 再生成には source を作業用にコピーし、その中で blender -b --factory-startup -t 7 --python-exit-code 1 -P studio.py -- 10 full を実行します。art10.py がシーンと比較素材を再構成し、このコピー内の .blend も更新します。
3. Windowsで Python 3.13、NumPy、Pillow、opencv-python、FFmpeg、Noto Sans JP 可変フォント・Consolas・Arial を用意。python reel.py 10 で同梱の６つの声とオリジナル音から２本を書き出します。文字は編集で合成しました。解説の設定画面は同梱の panel.png を使用します。実際のシーンから対象の設定を集めた独自のBlenderパネルで、標準の配置とは異なります。画面撮影用の panel.py は初期状態の専用プロセスでのみ動かしてください。終了時にそのプロセスを閉じます。
4. verification.json に全編復号・尺・音量とファイルのSHA-256を収録。frames は代表画面です。

## 制作と出典
映像は自作CG。音楽と効果音はプログラムで合成し、Blenderの設定表示には自作パネルを使い、解説にIrodori-TTSの男性Bを使用しました。 外部の映像や楽曲は使っていません。フォント自体は同梱していません。AIを構成、台本、CG・編集コードの作成補助、解説の音声合成に使用。Irodori の利用条件は licenses/Irodori を参照。生成時の指定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。

「動画大全」の要約を参考に、冒頭に問いを置き、比較の条件を画面で示し、最後に同じ場面を見直す順で構成しました。
