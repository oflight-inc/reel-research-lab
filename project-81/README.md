# 予定を入れすぎると、全部なくなるコップ

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[水量](flow.json)　[ループの確認音](seam.wav)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 作成手順 | 32秒 | あり。日本語解説 | なし |

## 仕掛け

「15 道具の組み合わせ」74番のコップを再現CGで描きました。3Dプリントや実写撮影は行っていません。架空の予定をひとさじごとの水に見立てた短い物語です。水は映像用の青い色水で、飲用を想定していません。

1. motion.py がコップの有効容量を1として、ひとさじを0.187、赤い目印を0.802に設定します。4さじ目で0.748、5さじ目で0.935です。目印を越えてから0.644秒後に排水が始まる設定です。
2. 1/600秒ごとに流入分を加え、流出分を引きます。排水の勢いは器の中の水位と出口までの落差を足した値の平方根に比例させ、最初の0.165秒で立ち上げます。管の太さや粘性を省いた演出用の近似です。実測値やプリント用の設計寸法ではありません。
3. render.py は透明な器の反射、水面、泡、しぶき、スプーンと受け皿を描きます。主な水位だけを量の計算に連動させ、波紋と受け皿は別に描いています。解説の模式図は film.js が描きます。水が管の山を越えた後、低い出口へ流れ続ける様子を示します。
4. 水量の計算は2秒から26秒の時間軸で行い、24〜26秒を冒頭に置きました。音も同じ位置で折り返しています。flow.json の時間はこの順で、passes.json は動画内の並び順です。時刻の単位は秒です。

## 素材と検査

曲、器の音、ひとさじずつの水音、排水と泡の音は mix.py で合成しました。書体は Noto Sans JP です。構成、図案、コード制作に生成AIを使用し、解説はIrodori-TTS 男性Bで take89、steps 20、weight 3.0、style 4.2。声は work/voice、字幕は [making.srt](making.srt) にあります。モデル、話者データ、書体本体は同梱していません。

validate.py は水量の収支を確認し、MP4を270×480に縮小復号して、空の状態から5さじ目までの青い面積と、排水口の下に水が映るタイミングを検査します。seam.json にループ前後の映像と音の差、checks.json に全コマの時刻検査と音量を記録しました。seam.wav は完成動画の終端3秒と冒頭3秒をつないだ確認音です。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、WindowsのNoto Sans JPとNoto Serif JPの可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. python source/motion.py で水量と道具の動きを記録します。
2. python source/render.py で本編素材を描きます。
3. node source/frames.cjs all で表紙、本編、解説の連番を作ります。
4. python source/mix.py で同梱音声と合成音を編集します。再生成時だけ別作業先で source/voice.py を使います。
5. python source/master.py と python source/select_output.py を順に実行します。work/master に原版を残し、delivery/fit_video.py で容量を確認・調整します。
6. python source/check.py と python source/validate.py を実行します。後者はループの確認音も作ります。最後に python source/pack.py で確認用フォルダーを作ります。episode.json の時間は各工程の実測値です。字幕の合成や解説音声の生成時間は含めていません。
