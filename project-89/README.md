# ガラス1枚で、昔の駅前に

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[Blenderシーン](station.blend)　[解説の字幕](making.srt)

| 映像 | 長さ | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。曲と効果音のみ | なし |
| 作成手順 | 32秒 | あり。Irodori-TTS 男性B | なし |

## 架空の鈴雲駅で、時計だけが動かない理由

提供資料「15 道具の組み合わせ」の90番が原案です。紙と木の模型、ガラスと灯りをBlender上に作りました。架空の町のCGです。実物の工作や撮影は行っていません。本編、手順編、表紙に「架空の駅前・CG再現」と表示しました。

- [シーンの設計](source/station.py) では、今の模型はカメラの正面、昔の模型は右側にあります。真上から見て直線 y=x に沿うように反射面を立てます。昔の模型の各点は、正面に置いたときのXとYを入れ替えます。ガラスに映ると座標がもう一度入れ替わるので、ふたつの時計が同じ位置に見えます。
- 反射と透過はそれぞれ半分とし、影の光線は遮断しました。ガラスの厚みや二重に映る現象は省略し、照明は担当する模型だけを照らすようにしています。正面の模型と、右の模型の鏡像を同じシーンの中で描いています。
- [カメラと光](lights.json) の f は0から719で、Blenderでは1から720です。old は昔の灯りの割合、up はカメラの上がり具合です。俯瞰中は両方の模型が見えるように、それぞれの側に補助光を残します。8〜53コマで町が昔になり、158〜215コマで今に戻ります。366〜455コマで再び昔へ。628〜705コマで今に戻ります。
- [描画](source/capture.py) は同じシーンをCyclesで720コマ描きます。[編集](source/film.js) は本編の連番をそのまま使い、文字と時計の目印を重ねます。手順編の配置図は関係を見せるために位置や長さを調整しました。手順編のふたつの棒は、照度の実測値ではなく灯りの配分です。
- [音](source/mix.py) は電車が走るリズム、車の合図、引き戸、風鈴、スイッチ、時を刻む音と小さな鍵盤曲を、正弦波とノイズから作りました。外部の写真・映像・録音・既成曲は使っていません。
- 構成、台本、制作コードに生成AIを使用。解説音声はIrodori-TTS 男性B。文字はNoto Sans JPとNoto Serif JP（SIL Open Font License 1.1）を使用しました。フォント、音声モデル、話者の参照データは含みません。

## 確認

- [時計の投影](registration.json) の各行はコマ番号、ずれの大きさ、時計の横と縦の画素位置、視線とガラス面が交わる位置のXとZです。720コマで計算した中心のずれは最大でも0.01画素未満です。設計上の比較で、画像認識の精度を表す値ではありません。上空までカメラを上げてガラスから外れる場面でも、面を無限に延ばした場合の仮想位置で比較しています。
- [照合](alignment.json) では、正面にカメラがある362コマで時計への視線がガラスの範囲に入ることを調べ、元画像と完成版中央の明るさを720コマ分比較しました。時計の目印と俯瞰のラベルは比較領域から除きました。復号した9枚で時計の明暗と標識、ひさし、車の色を数え、冒頭と末尾の画像差と音のつなぎ目も記録しています。
- [比較画像](../frames/comparison/f000-f031-f071-f396-f719.png) は左から0、31、71、396、719コマです。駐車場、両方の灯りがついた途中、駄菓子屋、上からの配置、最後の駐車場を見比べられます。
- [全編検査](checks.json) と [実測値](verification.json) に復号結果、音量、容量、ハッシュを記録しました。render.json の時間は本番用720枚の実測の合計で、試作や待機時間は含みません。composite.json は解説の図など先に描けるものを含め、各コマの描画から保存までの所要時間を合計しました。

## 再現する場合

このprojectの複製を使い、環境変数 REEL_ROOT は制作リポジトリのルートに設定。Windows、Blender 5.3.1、Python、NumPy、SciPy、FFmpeg、Node.js、Chrome、studio13のplaywright-core、Noto Sans JP、Noto Serif JPを使用します。Pythonの音声処理と検査にはvideo-tools/studio13/core環境を利用できます。

1. lights.json、station.blend、registration.json を work にコピー。作り直す場合は空の作業先を用意し、専用の Blender で blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/station.py を実行します。
2. blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/capture.py で描画。途中から再開する場合はシーンを変更せず同じコマンドで実行します。別のシーンでは作業先を分けてください。
3. node source/frames.cjs all で本編と解説の連番と表紙を合成。描画の途中でも node source/frames.cjs partial で完成したコマを先に合成できます。all が入力画像とソース、保存した画像のハッシュを確認して残りを仕上げます。python source/mix.py で同梱の音声8本と音楽・効果音を合わせます。声を再生成する場合だけ別の作業先で source/voice.py を実行。設定はtake89、steps 20、weight 3.0、style 4.2です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に書き出しと検査。python source/pack.py は output に検査用の一式をまとめます。
