# 第69回　はさみに、毛糸をつけて1日使った

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 28秒 | あり。Irodori-TTS 男性B | なし |
| making.mp4 | 28秒 | あり。Irodori-TTS 男性B | なし |

撮影の代わりに架空のセットと手元をCGで作りました。実物の毛糸は使っていません。数字を作らないため、実測表の欄は未測定のままです。二日目に探さずに済むのは、台本上の出来事です。

- clean.mp4 は字幕、番号と比較用グラフを外し、音声を残した版です。
- red-yarn.pdf は初期の部屋図と行動表、itinerary.csv は十回分の行き先、room.jpg は本編で描いた室内図です。
- lengths.csv は実測とCGを分けた表です。画面上では五か所を各二回訪問します。経路は500×326の同一座標上で、片道を250区間、往復を500区間に分け、隣り合う点の距離を合計します。戻りの線も計算に含みます。重なった糸は移動した回数分を合計します。画面上の単位はメートルに換算できません。
- 毛糸玉は同じ密度を仮定したイメージで、経路長の比の立方根を半径の比にしています。下の棒は経路長に比例します。実物に関する検証は行っていません。
- loop-8s.mp4 の5秒のところで、末尾から冒頭に切り替わります。

## 使った文字と音

構成と作画プログラム、音の設計に生成AIを使用しました。映像はJavaScriptのCanvas、効果音はPythonで制作し、FFmpegで仕上げました。本編と作成手順の声はIrodori-TTSの男性Bです。書体はNoto Sans JPです。 Noto Sans JPはSIL Open Font Licenseの書体です。文字の形を動画に焼き込み、フォントファイルは同梱していません。外部の楽曲、ロゴ、撮影素材、既存の録音物は使用していません。

はさみ、毛糸、引き出し、布、フック、毛糸玉、解説の合図をPythonで合成。音楽なし。 読み上げ用の原稿は source/lines.json と字幕ファイルに、画面の文字は ../script.md と source/film.js にあります。音声を含む別編集は本編と同じ音源を使います。

## 作り直すときの手順

project フォルダーを別の作業場所へ複製して使います。制作リポジトリの絶対パスを環境変数 REEL_ROOT に設定します。Windows、Chrome、Node.js、Playwright Core、Python、NumPy、SciPy、FFmpeg、ffprobe、Noto Sans JP と Noto Serif JP の可変フォントを使用します。動画で表示するのはゴシック体です。

1. node source/frames.cjs all で本編、表紙、解説と該当する追加版の連番を作成します。画面の共通設定は source/plan.json です。
2. 採用音声を work/voice に同梱しました。音声の再生成時だけ source/voice.py をIrodori環境で実行します。男性Bの設定は take89、steps 20、weight 3.0、style 4.2。モデルと話者データは同梱していません。
3. python source/mix.py で音を作ります。python source/encode.py でMP4に書き出し、python source/check.py で復号・音声・尺と容量を検査します。実測記録は verification.json と checks.json にあります。
4. pack.py は元の制作場所で初期資料も含めて受け渡し用に整理するためのスクリプトです。映像の再現には不要です。書き出し時間には連番の生成や音声合成を含みません。
