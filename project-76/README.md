# 仕分けの機械が、1つだけ止まった

[本編](../video.mp4)　[作成手順](making.mp4)　[Blenderファイル](Sorter.blend)　[台本](../script.md)　[判定表](decisions.csv)

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 24秒 | あり。持ち主の２つの台詞 | なし |
| making.mp4 | 32秒 | あり。８場面の日本語解説 | なし |

## 古い鍵をどう扱うか

ユーザー提供の企画資料「15 道具の組み合わせ」の97番から、引き出しの小物を分ける短編を作りました。帰る場所を思い出す鍵と、家の写真を脚色して加えています。機械、持ち主の手、古い鍵、家も架空です。実際の電子工作と実写撮影の工程を3DCGで再現しました。

## 画像と動き

1. 見本３点と入力６点を独立に真上から描画します。画像は256×256画素です。軽いぼかしとノイズを加え、二値化して輪郭を取り出します。画像照合はローカルのPythonで行いました。機械学習のモデルは使用していません。
2. 白い領域の重心を合わせ、入力画像を−36度から＋36度まで１度ずつ回します。共通部分を和集合で割った値（IoU）を求め、最大値の見本がどちらの箱かを調べます。判定関数に渡すのは入力画像と見本画像です。入力の名前は使いません。３種類の見本との重なりは decisions.csv、判定に使った画像は masks にあります。in0〜in5 が入力、fit0〜fit5 が角度と位置を合わせた画像です。
3. 最高値が0.8以上なら登録した方向へ押し、未満なら保留します。しきい値は演出用に選びました。結果は左、右、左、右、左、保留です。数値は同じ3Dモデルを使った画像同士の類似度です。未知の実物に対する正解率は測っていません。
4. decision.json の判定に従ってベルトと押し出し板を動かします。鍵が届いてから手前に運び始めるまでは7.35〜12.69秒です。14.04秒にベルトが止まり、14.27秒以降に手が受け取りにきます。全720コマで板同士と板から手までの間隔を計算しました。motion-check.json は仮想空間での移動の検査です。現実の機器の安全性を保証するものではありません。
5. Sorter.blend はBlender 5.3.1の編集用データです。カメラ、仕分け機、小物、手袋、思い出の箱が動きます。家は写真用に別の場所で描画し、写真と表示用の画像をファイルに埋め込みました。写真用の家のモデルは通常非表示です。Blenderで開き直し、全720コマのカメラ位置を照合しました。初期表示は機械が質問する場面です。１コマ目から再生できます。
6. 完成映像とBlenderデータは共通の形状と動作から別々に出力します。完成映像の走査光、ベルトの表面、金属の反射、木目、古い写真の色、被写界深度は render.py のGPU処理です。film.js が字幕と解説を加えます。Blender上での変更は自動反映されません。

## 音と表記

両方の映像に創作とCGであることを表示しました。AIは構成、コード制作、音声生成に使用しました。持ち主の声と解説はIrodori-TTSの男性Bで、take89、steps 20、weight 3.0、style 4.2を使用。work/voice に採用した音声だけを収録しています。台詞と解説の読みは main.srt、making.srt にあります。音声の生成用モデルは同梱していません。

ベルト、モーター、金属、布、合図の音と終盤のオルゴールは mix.py によるオリジナルの波形合成です。外部の写真、音源、配布モデルは使っていません。書体はNoto Sans JPとNoto Serif JP（OFL）で、フォントデータは同梱していません。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、Windowsの上記可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. python source/identify.py で３種類の見本と６点の入力画像、判定データを作ります。
2. python source/model.py と node source/atlas.cjs で3D形状と表示用の文字を作ります。
3. python source/render.py で写真と本編の連番、python source/validate_motion.py で動きの検査結果を作ります。
4. Blenderファイルも再生成する場合は、複製先で blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/blender_scene.py を実行します。元の編集データは残してください。
5. node source/frames.cjs all で表紙、本編、解説の連番を描画します。
6. python source/mix.py で同梱音声と自作の効果音と曲を合成します。声の再生成が必要なときだけ、別の作業場所でローカルのIrodoriを使って source/voice.py を実行します。
7. python source/master.py と python source/select_output.py を順に実行します。work/master に原版を保存し、delivery/fit_video.py で確認したファイルを work/fitted 経由で work へ配置します。再実行時は出力先を分けてください。
8. python source/check.py は両方のMP4を全編復号し、フレーム時刻・音量・ハッシュを検査します。verification.json と checks.json が検査結果です。pack.py は確認済みのファイルを納品形式にまとめます。記載の所要時間は各工程の実測で、ナレーション生成や字幕合成の時間を含みません。
