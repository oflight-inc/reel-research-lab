# 第68回　「質問ありますか？」のあとの、4秒

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 27秒 | あり。Irodori-TTS 男性B | なし |
| making.mp4 | 28秒 | あり。Irodori-TTS 男性B | なし |

四人のメモと手元は台本に沿ったCGです。撮影・手書きの実演・実在の会議音声は使わず、四つの役を別々の描画関数で演じ分けます。全体の時間軸は共通です。解説の折れ線は動きの目安を示した概念図です。

- clean.mp4 は字幕、秒数、進行表示を外した版です。物語に必要な机上の二枚のメモには文字が残ります。
- motion.csv と four-seconds.pdf は半秒刻みの演技表と初期設計。最終版では最後のメモ二枚を縦に並べました。
- four-cues.wav は四秒間に四つの合図を収めた音源です。最終ミックスの時計は3.47秒から1秒おきに置きました。
- loop-8s.mp4 は末尾5秒と冒頭3秒です。5秒のところで切り替わります。

## 使った文字と音

構成と作画プログラム、音の設計に生成AIを使用しました。映像はJavaScriptのCanvas、効果音はPythonで制作し、FFmpegで仕上げました。本編と作成手順の声はIrodori-TTSの男性Bです。書体はNoto Sans JPです。 Noto Sans JPはSIL Open Font Licenseの書体です。文字の形を動画に焼き込み、フォントファイルは同梱していません。外部の楽曲、ロゴ、撮影素材、既存の録音物は使用していません。

空調、時計、ペンのキャップ、筆記、袖、指先、紙。解説の短い合図も含めてPythonで合成しました。音楽なし。 読み上げ用の原稿は source/lines.json と字幕ファイルに、画面の文字は ../script.md と source/film.js にあります。音声を含む別編集は本編と同じ音源を使います。

## 作り直すときの手順

project フォルダーを別の作業場所へ複製して使います。制作リポジトリの絶対パスを環境変数 REEL_ROOT に設定します。Windows、Chrome、Node.js、Playwright Core、Python、NumPy、SciPy、FFmpeg、ffprobe、Noto Sans JP と Noto Serif JP の可変フォントを使用します。動画で表示するのはゴシック体です。

1. node source/frames.cjs all で本編、表紙、解説と該当する追加版の連番を作成します。画面の共通設定は source/plan.json です。
2. 採用音声を work/voice に同梱しました。音声の再生成時だけ source/voice.py をIrodori環境で実行します。男性Bの設定は take89、steps 20、weight 3.0、style 4.2。モデルと話者データは同梱していません。
3. python source/mix.py で音を作ります。python source/encode.py でMP4に書き出し、python source/check.py で復号・音声・尺と容量を検査します。実測記録は verification.json と checks.json にあります。
4. pack.py は元の制作場所で初期資料も含めて受け渡し用に整理するためのスクリプトです。映像の再現には不要です。書き出し時間には連番の生成や音声合成を含みません。
