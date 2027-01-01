# 593　波が消えたあと、砂だけが覚えてる

Blender 技術編　02 / 12　Dynamic Paint

Dynamic Paintの頂点データを保存。色と粗さ用のノードを用意し、映像では頂点色で暗さと反射を近似しました。乾きの比較は同じ濡れ値の４乗と元の値です。別の乾燥速度での再計算ではありません。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（12秒）|なし|なし|
|project/making.mp4（30秒）|Irodori-TTS 男性B|なし|

## 再現
1. source/2/studio.blend を Blender 5.3.1 で開くと、モデル・材質・カメラを調整できます。最終編集や比較用の切り替えはスクリプト側です。
2. 再生成には source を作業用にコピーし、その中で blender -b --factory-startup -t 5 --python-exit-code 1 -P studio.py -- 2 full を実行します。art2.py がシーンと比較素材を再構成し、このコピー内の .blend も更新します。
3. Windowsで Python 3.13、NumPy、Pillow、opencv-python、FFmpeg、Noto Sans JP 可変フォント・Consolas・Arial を用意。python reel.py 2 で同梱の６つの声とオリジナル音から２本を書き出します。文字は編集で合成しました。
4. verification.json に全編復号・尺・音量とファイルのSHA-256を収録。frames は代表画面です。

## 制作と出典
映像は自作CG。音楽と効果音はプログラムで合成し、解説にIrodori-TTSの男性Bを使用しました。 外部の映像や楽曲は使っていません。フォント自体は同梱していません。AIを構成、台本、CG・編集コードの作成補助、解説の音声合成に使用。Irodori の利用条件は licenses/Irodori を参照。生成時の指定は take89、steps 20、weight 3.0、style 4.2。音声の再生成には別途制作環境が必要です。

「動画大全」の要約を参考に、冒頭に問いを置き、比較の条件を画面で示し、最後に同じ場面を見直す順で構成しました。
