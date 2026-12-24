# 句読点が、逃げ出す

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[組版](minutes.ai)　[解説の字幕](making.srt)

| 映像 | 長さ | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 解説 | 32秒 | あり。Irodori-TTS 男性B | なし |

## 休憩に出かけた十匹

提供資料「15 道具の組み合わせ」45番をもとに、架空の議事録を作成しました。[原文](source/minutes.txt) は77字。紙面も机も独自のデザインです。構成、文章、制作コードに生成AIを使用しました。両方の動画に「架空の議事録・CG」と明記しました。

- Illustrator 31.0.1 で自作の文章を本文と句読点に分けました。[輪郭](marks.json) は文字の中心を原点とするパスです。見た目が同じ記号も、元の文中での位置を記録しています。
- この環境にAfter Effectsが見当たらなかったため、[JavaScriptとCanvas](source/film.js) で組版と動きを作成しました。元の記号の輪郭を使い、目と脚、赤い靴を足しています。脚の動きに合わせて体を持ち上げます。
- [配置](timeline.json) は30fps、0始まり。記号の離席、湯のみへの到着、帰り始め、着席の4時刻をずらしました。空いた所は後続の文字で詰め、戻る前に場所を空けます。最後の句点が戻るのは666コマ目の位置（22.2秒）です。
- [音](source/mix.py) は足音、時計、紙、湯のみの音や音楽まで波形とノイズを合成しました。11秒からは音も一息で上がっていきます。既存曲・外部音源・写真は使用していません。書体はNoto Serif JPとNoto Sans JP（SIL Open Font License 1.1）を使用。書体ファイルや音声モデルは同梱しません。

## 確認

[文字配置](text-check.json) と [動画からの測定](layout-check.json) を照合しました。[比較画像](../frames/comparison/f000-f399-f526-f719.png) は左から0、399、526、719コマです。文字枠内の暗い画素から77字、67字、復帰後77字を確認。お茶の場面は十匹の足元で赤い靴の画素を検出しています。全文の一致は原稿と配置データで確認しました。動画の画素検査は文字認識ではありません。[映像・音声](checks.json) は全コマを復号して検査し、[ファイル別の実測値](verification.json) も記録しました。

## 再現する場合

Windowsでこのproject一式を別の作業場所に複製し、環境変数REEL_ROOTを制作リポジトリのルートに設定します。Python、NumPy、SciPy、FFmpeg、Node.js、studio13のplaywright-core、Chromeと上記2書体を使用します。Pythonの音声編集と検査にはvideo-tools/studio13/core環境を使えます。

1. minutes.ai と marks.json を work にコピー。作り直す場合のみ、両方がない作業先で source/vector.ps1 を実行します。
2. python source/timeline.py で配置を作り、node source/frames.cjs all で本編、解説、表紙を描画します。
3. python source/mix.py で同梱の8本の声と合成音を編集します。再生成する場合のみ、別の空の音声作業先で source/voice.py を実行します。話者は take89、steps 20、weight 3.0、style 4.2 です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順で書き出しと検査を行います。python source/pack.py で新規の output 以下にまとめます。
