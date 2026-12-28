# ソラノワ　星をつなぐ島

## 遊ぶ

このPCでは project/source/SORANOWA.html をダブルクリック。Chrome または Edge の WebGL 2 が有効な環境向け。１ファイルで遊べ、通信やインストールは不要です。音は初期状態でオフです。セーブ先は同じブラウザーのローカルストレージで、ファイルの場所や設定によって保存できないことがあります。

- WASD・矢印で移動、Shiftで走る。ドラッグまたはQ・Eで視点を変える。画面タップや地図の丸を選んでも歩けます。
- Mで地図、Bで図鑑と相棒の交代、Vで星見鏡。交流は近くでF。１で奏で、強い波は２で聴く。音符が２つなら３で共鳴。心が100％になると仲間になります。
- 風車、花の木、結晶でそれぞれ１匹以上を仲間にし、北の門の竜に会います。図鑑の残りや星鈴５個を集めるのも自由。夜への切替は竜との交流か星鈴をそろえると解放。遊び方から出発地点にも戻れます。
- WindowsのChromeでオフライン起動、図鑑、相棒交代、再読込、星鈴の取得を試験。撮影用の固定時間テストで全７種と交流、計８種の図鑑と星夜を確認。スマートフォン実機は未確認です。

## 映像と素材

- 本編 video.mp4 は30秒、AI音声なし、有料プロモーションなし。撮影用のカメラ移動、場面の省略、最後の集合カットを含むゲーム紹介です。
- 解説 project/making.mp4 は50秒、AI音声あり、有料プロモーションなし。Irodori-TTS 男性Bで原稿を読み上げ。楽曲と効果音はプログラムで合成。制作設計、コード、検査と原稿に生成AIを使用。人間の実写、実在の地形、既存ゲームのキャラクターや素材は使っていません。
- 研究ラボのFEEDBACK.mdを確認。第176〜185回のYouTube投稿対象外を維持。今回はYouTubeへの投稿なし。
- 街や島の地形、旅人、生き物は手続き的に造形。４つのランドマークを別々に仮想撮影して復元。得られた座標を点の光として使用。20〜25秒のカメラ位置図は概念図。処理時間の記録は動画合成とエンコードのみ。

## ４組の復元

| 地域 | 登録画像 | 復元点 | 採用点 | 再投影誤差の中央値（px） |
| --- | ---: | ---: | ---: | ---: |
| 帆風の丘 | 11 | 2339 | 2258 | 0.1531 |
| 花鈴の森 | 11 | 3380 | 3293 | 0.1245 |
| 晶石の谷 | 11 | 1941 | 1620 | 0.1243 |
| 明け星の門 | 11 | 2873 | 2750 | 0.1345 |

## 作り直す場合

source 内に入力44枚、視点、ハッシュ、復元座標、HTML、コード、ナレーションWAVを保存。制作環境は Windows、Node.js、Three.js、esbuild、Playwright、Chrome、Python、NumPy、OpenCV、Pillow、FFmpeg。制作ルート直下に source を独立した作業フォルダーとしてコピーし、既存の video-tools/studio13 と video-tools/reel-extra の node_modules を参照する構成です。

1. 入力から作り直す場合は node make.cjs --scan。既存の写真を使う場合は不要です。BSFM 環境変数に BloodSpatial の bsfm.exe の絶対パスを指定し、python solve.py。data の４組を CPU で個別処理します。復元済みの points.json を使う場合はどちらも省略できます。
2. node make.cjs で単体HTMLを作成。node normal.cjs と node run.cjs で検証。work/reel が空の状態から node film.cjs --full で撮影。撮影モードは保存しません。
3. python score.py、python edit.py video making で音と映像を合成します。同梱の音声を利用でき、声の再生成のみ別途 Irodori のローカル環境を要します。検査は measure.py の probe 関数を使用しました。実測値は verification.json を参照。

BloodSpatial / Skeegan123（MIT）
https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419
Three.js（MIT）
https://github.com/mrdoob/three.js
島、建物、キャラクター、復元用の画像は本作用の自作CGです。音楽と効果音はプログラムで合成しました。
