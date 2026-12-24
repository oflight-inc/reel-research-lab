# 夕方だけ、絵になる町

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[原図](source/dog.txt)　[Blenderシーン](sunset.blend)　[屋根の座標](roofs.csv)　[試写3枚の比較](../frames/comparison/blender.png)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 作成手順 | 32秒 | あり。日本語解説 | なし |

## 広場の設計

「15 道具の組み合わせ」47番の案を、架空の町とオリジナルの犬の図案で映像化しました。広場、屋根、柱の位置は全編を通じて固定しています。

1. dog.txt の # は影を置きたい場所です。横30、縦26の780マスのうち、犬とハートで307マス。柱や別の建物が広場に影を落とさないように設定しました。
2. Blenderでは上向きがZ軸、北向きがY軸です。屋根の中心を (x,y,z)、目標の中心を (x,Y,0) とし、z = 0.3 × (Y − y) で高さを求めました。目標の角度は水平から約16.7度。屋根は幅0.985、奥行き0.93、厚さ0.021マスで、中心の影がそろう瞬間に約1マス分を覆います。
3. sunset.blend は設計と影の試写用です。Blenderのフレーム526が動画の17.5秒です。広場を真上から見るカメラと、720コマ分の光の向きを収録しました。test-398.png、test-525.png、test-612.png はCyclesで描いた試写です。ファイル名は0始まりです。
4. 本編では Blender の実メッシュから取り出した屋根の頂点を使います。model.py が描画用に軸を変換し、render.py が太陽の方向に沿って各面を地面へ投影します。広場に犬の画像を重ねる処理はありません。ガラス柱は半透明とし、運河、並木、周囲の家、カメラ、窓明かり、夕焼けの色を本編用に追加しました。光の方向と速さは演出用に設定しています。

## 記録

- trial.json はBlenderで作ったメッシュの位置と、試写3枚の検査結果です。
- shadow-check.json は納品MP4を復号し、広場の780マスの中央7×7画素を図案と照合した結果です。16秒から19秒までの両端を含む91コマと、その前後の4コマを調べました。
- passes.json は各コマの時刻、光の傾き、方位のずれ、太陽の高さ、屋根の影と目標との最大距離、広場に入った屋根の数です。checks.json は映像、音量と時刻の検査記録です。
- 音楽、風、木琴、ベルは mix.py で合成しました。構成、図案、コード制作に生成AIを使用しました。作成手順は Irodori-TTS 男性Bで take89、steps 20、weight 3.0、style 4.2。切り分けた音声は work/voice、字幕は [making.srt](making.srt) にあります。話者データ、モデルとフォント本体は含みません。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Blender 5.3.1、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、WindowsのNoto Sans JPとNoto Serif JPの可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. python source/motion.py で太陽の向きと屋根の配置を作ります。
2. 専用の新しいプロセスで blender -b --factory-startup --python-exit-code 1 --python source/build_town.py を実行して、Blenderシーンと屋根の頂点、試写を作ります。python source/proof.py で試写を検査します。work/overview.png は同梱の frames/comparison/blender.png をコピーするか、試写3枚を横に並べて810×480に縮小します。
3. python source/render.py で本編のCG素材を、node source/frames.cjs all で本編、作成手順と表紙を作ります。
4. python source/mix.py で音楽と同梱の解説音声を編集します。声の再生成が必要なときは別の作業先で source/voice.py を使用します。
5. python source/master.py と python source/select_output.py の順に実行します。work/master に原版を残し、delivery/fit_video.py で容量を調整します。
6. python source/check.py、python source/validate.py、python source/pack.py の順に実行します。episode.json の時間は各工程の実測値です。試写、字幕合成や解説音声の生成時間は含めていません。
