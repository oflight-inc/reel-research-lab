# 1本の線を、道具がわたる

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[Illustratorの線](thread.ai)　[Blenderの針金](wire.blend)

| 映像 | 長さ | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 解説 | 32秒 | あり。日本語ナレーション | なし |

## 丼から湯気まで

提供資料「15 道具の組み合わせ」の27番から、丼と湯気を選びました。紙に鉛筆で描く場面と、実物の針金をペンチで曲げる工作はCGで再現しました。鉛筆とペンチは形状をコードで作り、線の進み具合に合わせて位置と角度を変えています。金属の塑性変形や工具の力は計算していません。

- [原案](source/path.json) は24個の点をつなぐ23区間の3次ベジェ曲線です。Illustratorで開いた一本のパスを作成し、両側のハンドルとアンカーを [knots.json](knots.json) に読み出しました。
- [motion.py](source/motion.py) が元の座標と照合し、各区間を96分割して2209点にします。互いに重なって見える部分には奥行きの差をつけました。正投影の画面で右がX、下がY、手前がZです。
- 線に沿った長さで描画位置を決め、切り替えの間は区分的3次エルミート補間でつなぎます。4、8、12、17秒に道具が替わり、21秒で先端が湯気の一番上に着きます。カメラは途中で麺に寄り、最後は全体まで引きます。
- Blenderで円形断面をもつカーブを作成し、線が伸びるアニメーションを設定しました。[試写3枚](../frames/comparison/blender.png) は0始まりの301、486、633コマ。Blenderのフレーム番号はそれぞれ1を足します。
- 本編には Blender の断面の頂点 [rings.npz](rings.npz) を使用。geometry.py で先端までの形状を求め、render.py で紙、方眼、金属の反射、影を描きました。film.js で制御点、文字、先端の赤い点、進み具合の線を重ねています。表紙は同じ立体を銅色で最後まで表示したカットです。

## 検証

[切り替えの比較](../frames/comparison/joins.png) は本編から復号した240画素四方の切り出し。上から4、8、12、17秒、左から直前、切り替えのコマ、直後です。各行の3枚は同じ場所を切り出しました。線は描き進むので、連続する3コマで先端は少しずつ動きます。解説の20〜24秒では360コマの同じ位置で銀色と銅色を切り替えます。

- [blender-check.json](blender-check.json) は13コマで、Blenderの断面中心と設計位置のずれを確認した記録です。
- [continuity.json](continuity.json) は本編の0〜630コマで、カメラを適用した断面の中心、設計上の先端、完成動画で検出した赤い点の中心を比較しました。圧縮や色のにじみにより、画素の重心には小さな差が出ます。
- checks.json と verification.json は全コマの復号、表示時刻、音量、容量、ハッシュを記録しています。render.json は本編素材の描画時間、video-time.json と making-time.json はMP4の書き出しと容量確認の時間です。
- 音楽、鉛筆のこすれる音、クリック、針金のきしみ、器の響きは mix.py で合成。構成と制作コードに生成AIを使いました。作成手順の語りは Irodori-TTS 男性B、take89、steps 20、weight 3.0、style 4.2。解説の音声は work/voice、字幕は [making.srt](making.srt) に収録。モデル、話者データ、フォントは同梱していません。

## 再現手順

project を別の作業先に複製し、その場所をカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Illustrator 31.0.1、Blender 5.3.1、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応GPU、FFmpeg、ffprobe、Node.js、Chrome、Playwright Core、Noto Sans JPとNoto Serif JPの可変フォントを使用。描画、音声編集と検査のPython環境は制作リポジトリの video-tools/studio13/core を使えます。

1. thread.ai と knots.json を work にコピー。Illustratorで作り直すときは両方がない場所で source/vector.ps1 を実行すると、新規の一筆書きを保存します。
2. python source/motion.py を実行。続けて専用プロセスで blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/wire.py を実行します。既存データを利用する場合は wire.blend、rings.npz、blender-check.json と wire- で始まる試写3枚を work にコピーします。work/overview.png は比較画像の blender.png をコピーできます。
3. python source/geometry.py、python source/render.py、python source/render.py extra 120 240 360 510 690 の順で実行。最後のコマンドで同一位置の材質比較用画像と表紙用画像を作ります。
4. node source/frames.cjs all、python source/mix.py で合成。音声は同梱のものを利用します。再生成時のみ別の作業先で source/voice.py を実行します。
5. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順で書き出しと検査を行います。python source/pack.py は作業先の output に一式をそろえます。
