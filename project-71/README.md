# 言葉の重さを、天びんで量る

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 video.mp4 | 24秒 | なし。波形合成の効果音のみ | なし |
| 解説 making.mp4 | 32秒 | あり。Irodori-TTS 男性B | なし |

企画は提供資料「15 道具の組み合わせ」73番。生成AIは構成・作画・物理計算・音響のコードと解説音声に使用しました。素材は新規に描いた天びん、手や木目、Illustratorでアウトラインを作った文字、波形から作った効果音です。外部の録音、楽曲は使用していません。

## 重さの前提

実写撮影と木の切断・実測を、固定した視点のCGと面積計算に置き換えました。木文字にはPC上のBIZ UDゴシック太字、字幕にはNoto Serif JP、Noto Sans JPを使いました。フォントファイルは同梱していません。Illustrator原稿は source/cut-sheet.ai にあります。カット図は視覚化用です。ばらばらの画を一語として載せる演出で、板からの切り離し、保持具、手指や鎖との衝突はシミュレートしていません。

- 一字の仮想ボディは「ありがとう」「すみません」「おはよう」で50mm、「いつも」は34mm。Illustratorのベジェ曲線を使い、文字の穴を除いた内側を面積に含めます。2000角の画素被覆率で数値積分し、1000角と照合しました。
- 計算式は面積mm² × 板厚8mm × 仮定した密度0.60g/cm³ ÷ 1000。表示前に丸めず合計します。14.837gに3.639gを足すと18.476gです。計算記録は mass.csv と stats.json にあります。
- 左右の差から等腕の天びんにかかるトルクを求めます。腕の片側は0.156m、回転ばね係数0.016N·m/rad、減衰係数0.00495N·m·s/rad。演出用の係数で、実機の校正値は使っていません。480Hzで積分し30fpsで描画します。
- 6〜9秒は手で支えて無音。放したあとは右が下がり、小さい3文字を加えたあとは左が下がることを確認。終わりの「おはよう」は次の問いを示すカットです。

## 複製した作業フォルダーでの再現

1. Windowsの環境変数 REEL_ROOT に制作リポジトリの直下を指定します。このprojectのコピーで作業します。Illustrator 31.0.1の輪郭は source/letters.json に収録しています。新しく作図する場合のみ空の別フォルダーに outlines.jsx と letter.ps1 を複製してPowerShellで letter.ps1 を実行します。
2. Chromeとプロジェクト内のPlaywright Coreが利用できるPCで node source/frames.cjs all を実行すると、workに連番と計算値ができます。計算だけなら引数は stats です。
3. 音声は work/voice の8本を使います。解説音声を再合成する場合のみ、別の作業コピーで既存の音声を退避してからプロジェクトのIrodori環境で python source/voice.py を実行します。voice=take89、steps=20、weight=3.0、style=4.2。モデル・話者データは同梱しません。
4. PythonとNumPy、SciPy、FFmpeg、ffprobeを用意し、python source/sound.py、python source/encode.py、python source/check.py の順で実行します。元の計測記録は verification.json と checks.json です。pack.py はローカル保管用で、既存フォルダーへの上書きや公開は行いません。
