# 第105回　AIの朝ごはん100枚。本当の朝と、どこがちがう？

提供資料「15 道具の組み合わせ」108番。100枚の朝ごはんの中に、パンが見える絵は何枚？
印をつけ終わると、隣の席にもう一つの朝が見えてきます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.27 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 22.25 MB|あり・Irodori-TTS 男性B|なし|

[両編の台本](../script.md) ／ [カット表](shots.csv) ／ [読み上げ](voice.csv) ／ [解説字幕](making.srt)

## 絵の中にあるパン

[100枚の判定表](work/count.csv) には、絵の番号、種、パンと確認した場合の印、判断保留、生成にかかった秒数、ファイルのハッシュを収録しています。保留したのは43枚です。原画をもう一度見るときは [001〜025](../frames/comparison/review001.jpg)、[026〜050](../frames/comparison/review026.jpg)、[051〜075](../frames/comparison/review051.jpg)、[076〜100](../frames/comparison/review076.jpg) を確認してください。

固定プロンプトと固定条件。生成番号001〜100の各1枚。試運転000は集計から外す。食パン、トースト、ロールパン、クロワッサン、サンドイッチなど、目でパンと確認できる絵に印。1枚に複数でも1枚。ホットケーキや菓子類、判別できない場合は含めない。迷うものは別途記録。描かれたパンの個数を数えたものではない。

日本の家庭の朝食を上から見たイラスト、窓からの朝の光などを英語で指定しました。具体的な料理や食品は指定していません。[生成に使ったコード](source/batch.py) の prompt に原文があり、[原画](work/breakfast/) のPNGにも条件を記録しています。判定は画像の見た目によるもので、食材の実物の確認や複数人の一致率の測定はしていません。

## 調査の数字

この100枚のうち、パンと確認できた絵は33枚。複数あっても1枚と数え、パンかどうか迷った43枚は含めていません。今回のモデルと指示で描いた絵に限った数です。

朝食の頻度の出典　農林水産省「食育に関する意識調査報告書」（2026年3月） 24頁、問6、図2-5
https://www.maff.go.jp/j/syokuiku/ishiki/r08/pdf/houkoku_3_2.pdf#page=9
調査概要　https://www.maff.go.jp/j/syokuiku/ishiki/r08/pdf/houkoku_2_3.pdf#page=1
2025年に全国の20歳以上を対象に行った調査で、回答者2,391人の11.0％が、朝食を「ほとんど食べない」と答えました。パンを描いた絵の枚数と、朝食を食べる頻度についての回答は別の数字です。

空のお皿は「食べない朝」を表す演出です。調査は何を食べたかを表すものではありません。調査のグラフや写真は転載せず、数値から独自に表現しました。[調査資料とモデルの出典](source/references.json)

## 素材と作り方

イラストはComfyUIとAnimaで生成。構成、台本、制作コードと画像の判定にも生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。音楽と効果音は独自に合成しました。食卓と空の皿は実写撮影の代わりにCGで制作しています。 [Anima](https://huggingface.co/circlestone-labs/Anima) の Base v1.0 と Turbo LoRA v0.2 を個人の非商用の制作研究に使用。[モデルの利用条件](https://huggingface.co/circlestone-labs/Anima/blob/main/LICENSE.md) を確認のうえ使用してください。モデル本体や話者データは収録していません。字幕と画面の文字は Noto Sans JP、Noto Serif JP（SIL Open Font License 1.1）。番号入りの検査画像はWindowsのArialを使用。書体ファイルの同梱はありません。

[机の描画](source/daily.frag) は木目、布の織り目、光の筋と影を計算し、皿のふちを青い小花で飾りました。[紙](source/paper.vert) の位置と回転を一枚ずつ変え、落ちる間だけ面を曲げています。[印](source/paper.frag) は [判定](source/labels.json) に対応します。[音](source/mix.py) は弦、木の鍵盤、陶器の響きなどをサイン波や帯域を絞った雑音で表現しました。

## 再制作

納品先の外の新しい作業コピーで project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、Windowsの上記書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 収録した100枚で再現できます。python source/review.py で生成条件とハッシュを確認し、判定表を出力。新たに生成する場合だけ、別の作業コピーで元の画像やログを含めず、導入済みのComfyUIと指定モデルを使って python source/batch.py 100 を実行。環境によって同じ種でも絵が変わるので、新しく生成した場合は100枚を再判定してください。
2. python source/film.py all で本編、解説、表紙を描画。python source/mix.py で音を合成。解説を再合成する場合だけ、空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量調整には制作リポジトリの delivery/fit_video.py を使用。python source/pack.py は検査後の納品形を output に作成します。

## 検査記録

- [本編の抜き出し](../frames/comparison/compare.png) は左上から [21, 185, 316, 401, 525, 649] コマ目（0始まり）。[照合結果](alignment.json) は全1680コマを180×320で連番と比較した記録です。185コマ目の各絵を原画100枚と照合し、100か所すべてで想定した絵との相関が最大になりました。316コマ目と比べ、チェック印の現れた場所も判定表と照合しました。
- 解説8か所の採用音声と復号後の音を前後10ミリ秒の範囲で照合し、相互相関のピークのずれは最大 0 サンプル。本編の冒頭と末尾の画面の平均絶対差は180×320で 0.577（0〜255）、音の境界の差は 2.22e-09。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に試作や音声合成は含みません。画像の生成時間は本番100回のローカルAPIへの送信から保存までを合算した値です。
