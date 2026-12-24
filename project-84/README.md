# がらくたの影

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[配置表](parts.json)　[Blenderシーン](scraps.blend)　[試写の比較](../frames/comparison/blender.png)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 作成手順 | 32秒 | あり。日本語解説 | なし |

## 目のつくり方

「15 道具の組み合わせ」の15番をもとに、オリジナルの猫をデザインしました。実際に工作し、ライトを当てて撮影する工程をCGで再現しています。テープの芯に光を通し、別の奥行きに置いた細い留め具で瞳を作りました。目の下はふた、上は厚紙と端材でつないでいます。実物の強度やライトの発熱は検証していません。

1. parts.json に目標の壁座標と部材の奥行きを記録しました。Blenderで上はZ軸、机は z=0、壁は y=6、猫が見えるときの光源は L=(0,-8,0.32) です。欲しい影を壁の座標 P=(x,6,z) で指定し、奥行き y に置く部材の中心を L + (P−L) × (y+8)/14 にしました。部材の前後の面にも厚みを持たせて投影するため、影のふちは平面の図案から少しずれます。
2. scraps.blend は位置合わせと影の試写用です。19点の部材、点光源、壁、台、確認用の正投影カメラを収録。Blenderの481フレームが本編の16秒です。test-276.png、test-480.png、test-601.png はCyclesで描いた試写で、ファイルの数字は0始まりです。
3. 本編では blender-parts.json の実頂点から各面の影を計算しました。ライトを動かすと、手前の部材ほど影が大きくずれます。壁の前へカメラを切り替え、いったん完成した顔をもう一度くずして仕組みを見せました。机の小物、支柱、照明器具、壁の質感とレンズのぼけは本編用に追加しました。壁に落ちる影は19点の投影だけで、支柱や周辺の小物は含めていません。
4. 作成手順の原図は配置表から描き、光線の図、ライトの位置を示す丸印と拡大映像で説明しました。

## 検査と素材

- passes.json に各コマの時刻、光源の横位置、明るさ、室内光の値を収録しました。shadow-check.json は壁の同じ範囲でCyclesの試写と完成動画を二値化し、影の重なった部分の面積を両方の影の和集合の面積で割った値です。猫が見える7コマで0.974以上となり、左右の目に光の部分と暗い瞳を確認しました。影の縁と照明のにじみには差が残ります。
- checks.json は全コマの復号と時刻、音量、verification.json は納品動画の容量とハッシュを含む記録です。
- 音楽、金属の転がる音、木をこする音、スイッチは mix.py で合成しました。構成、図案、コード制作に生成AIを使用。作成手順は Irodori-TTS 男性Bで take89、steps 20、weight 3.0、style 4.2。解説音声は work/voice、字幕は [making.srt](making.srt) です。話者データ、モデルとフォント本体は含めていません。
## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Blender 5.3.1、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、WindowsのNoto Sans JPとNoto Serif JPの可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. python source/motion.py で光源の動きと部材の配置を作ります。
2. 専用の新しいプロセスで blender -b --factory-startup --python-exit-code 1 --python source/scraps.py を実行して、Blenderシーンと部材の頂点、試写を作ります。work/overview.png は同梱の frames/comparison/blender.png をコピーするか、試写3枚を横に並べて972×576に縮小します。
3. python source/render.py で本編のCG素材を、node source/frames.cjs all で本編、作成手順と表紙を作ります。
4. python source/mix.py で音楽と同梱の解説音声を編集します。声の再生成が必要なときは別の作業先で source/voice.py を使用します。
5. python source/master.py と python source/select_output.py の順に実行します。work/master に原版を残し、delivery/fit_video.py で容量を調整します。
6. python source/check.py、python source/validate.py、python source/pack.py の順に実行します。episode.json の時間は各工程の実測値です。試写、字幕合成や解説音声の生成時間は含めていません。
