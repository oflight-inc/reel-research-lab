# 第73回　「至急」で、風船がふくらむ

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 30秒 | なし | なし |
| making.mp4 | 32秒 | あり。Irodori-TTS 男性B | なし |

提供資料の企画61番を、見本メールとCGの机で映像化しました。実機の電子工作・実写の工程は、JavaScriptの時刻表と曲線による作画に置き換えています。メールアカウントや実際のポンプには接続しません。

- mail.csv に架空の件名と時刻、空気を送る回数を収録しています。plan.json の mail が描画の入力です。
- 件名は「大至急」を先に調べます。「至急」を二重に数えず、二回分にします。「急ぎません」では予告だけを表示し、23秒で件名を見せます。
- 本編の声はありません。ポンプと通知の合図を stats.json から読んで効果音を割り当てます。九通目の通知の余韻から、23秒を過ぎて空気が抜けるまで無音です。
- 赤い風船はベジェ曲線を使ったCGです。角度や半径を時間で変化させ、カップの縁と接するとカップを動かします。実際の圧力・強度の計算や実機制御はありません。

## 使った文字と音

構成と作画プログラム、音の設計に生成AIを使用しました。映像はJavaScriptのCanvas、効果音はPythonで制作し、FFmpegで仕上げました。本編は効果音のみ。作成手順の声はIrodori-TTSの男性Bです。書体はNoto Sans JPです。 Noto Sans JPはSIL Open Font Licenseの書体です。文字の形を動画に焼き込み、フォントファイルは同梱していません。外部の楽曲、ロゴ、撮影素材、既存の録音物は使用していません。

通知音、ポンプの空気と機械音、カップ、ゴムのきしみ、空気の抜ける音、解説の合図をPythonで合成。音楽なし。 読み上げ用の原稿は source/lines.json と字幕ファイルに、画面の文字は ../script.md と source/film.js にあります。音声を含む別編集は本編と同じ音源を使います。

## 作り直すときの手順

project フォルダーを別の作業場所へ複製して使います。制作リポジトリの絶対パスを環境変数 REEL_ROOT に設定します。Windows、Chrome、Node.js、Playwright Core、Python、NumPy、SciPy、FFmpeg、ffprobe、Noto Sans JP と Noto Serif JP の可変フォントを使用します。動画で表示するのはゴシック体です。

1. node source/frames.cjs all で本編、表紙、解説と該当する追加版の連番を作成します。画面の共通設定は source/plan.json です。
2. 採用音声を work/voice に同梱しました。音声の再生成時だけ source/voice.py をIrodori環境で実行します。男性Bの設定は take89、steps 20、weight 3.0、style 4.2。モデルと話者データは同梱していません。
3. python source/mix.py で音を作ります。python source/encode.py でMP4に書き出し、python source/check.py で復号・音声・尺と容量を検査します。実測記録は verification.json と checks.json にあります。
4. pack.py は元の制作場所で初期資料も含めて受け渡し用に整理するためのスクリプトです。映像の再現には不要です。書き出し時間には連番の生成や音声合成を含みません。
