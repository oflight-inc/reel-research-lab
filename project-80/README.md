# まっ黒な板をみがくと、夜の町

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[下絵](height.png)　[道具とカメラの記録](passes.json)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 作成手順 | 32秒 | あり。日本語解説 | なし |

## 光を出す順番

「15 道具の組み合わせ」85番の原案に沿って、絵を削り出す動きをワンカットのCGにしました。Illustratorの代わりにCanvasで港町を設計し、絵の具の盛り上げ、黒塗り、水研ぎ、撮影をCGで再現しました。物理的な研磨や材料試験は行っていません。

1. harbor.js が2160×3840で下絵を描きます。白い部分ほど高く設定し、星の中心が最初に出るようにしました。時計塔、屋根、船の帆、川面の反射は別々の線で描きました。
2. motion.py は道具の角度と中心から接触範囲を3画素刻みで計算し、各点でいちばん深くこすった値を残します。passes.json には0始まりのコマ番号、時刻、中心、角度、画面倍率、布の高さ、下地を含む画面全体で深さ0.977を超えた範囲の割合を記録しました。
3. render.py は絵の高さと削った深さを足し、1.095から1.14の間で金色を出します。曇った状態では高い部分しか見えず、布の通ったところだけ下の細い線まで見えます。深さが1.22を超えると金色も薄れる設定です。値はCG用の相対量です。解説の断面図は概念図で、削りすぎの例は解説の中だけに入れました。
4. 仕上げに斜めの光を通しました。film.js の解説4番では、淡い緑で通り道、白い枠で磨き具の位置を示しています。

## 素材と検査

本作のために描いた架空の町です。音楽、研磨音、水滴、布、鐘は mix.py で合成しました。構成、図案、制作コードに生成AIを使用し、解説はIrodori-TTS 男性Bで take89、steps 20、weight 3.0、style 4.2。声は work/voice、字幕は [making.srt](making.srt) にあります。話者データ、モデルと書体の本体は同梱していません。書体は Noto Serif JP と Noto Sans JP です。

polish.json には道具が通った範囲と、復号した動画の検査値を記録しました。31コマ目の左側で最初の金色の点を検出し、449コマ目と696コマ目で同じ画面領域にある金色の画素数を集計しました。物理的な測定値ではありません。checks.json は映像、時刻、音量の検査結果です。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、Windowsの上記可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. node source/draw.cjs で下絵を作ります。
2. python source/motion.py で道具とカメラの動きを記録します。
3. python source/render.py で本編を描きます。
4. node source/frames.cjs all で表紙、本編、解説の連番を作ります。
5. python source/mix.py で同梱音声と合成音を編集します。声の再生成が必要なときだけ、別の場所でローカルのIrodoriを使って source/voice.py を実行します。
6. python source/master.py と python source/select_output.py を順に実行します。work/master に原版を残し、delivery/fit_video.py で容量を確認・調整します。再実行時は出力先を分けてください。
7. python source/check.py と python source/validate.py を実行します。最後に python source/pack.py で確認用フォルダーを作ります。episode.json の時間は各工程の実測値です。字幕の合成や解説音声の生成時間は含めていません。
