# 第45回　夜ふかし合唱団

| ファイル | 画面・尺 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920・30 fps・24秒・33.11 MB | なし。猫の歌と楽器は数式で合成 | なし |
| [解説・YouTube用](making.mp4) | 1080×1920・30 fps・76秒・31.20 MB | あり。Irodori-TTS 男性声B | なし |

[台本](../script.md) ・ [本編字幕](video.srt) ・ [解説字幕](making.srt) ・ [動画の検証記録](verification.json) ・ [解説の代表場面](../frames/comparison/making.jpg)

## ３匹を動かす

[ムギ](source/cat0.riv) ・ [ミカン](source/cat1.riv) ・ [ソラ](source/cat2.riv)

３匹は、実行用のRiveファイルです。公開形式に沿って [pack.mjs](source/pack.mjs) がデータを書き出し、[cats.mjs](source/cats.mjs) が顔や体の形、色、関節に相当する座標系とキーフレームを作ります。編集元はこの２本です。Rive Editor の編集プロジェクトは含みません。

各ファイルには900×900のアートボードが１つあり、ステートマシン名は Midnight、レイヤー名は Reaction です。Rive公式Webランタイムの StateMachineInstance にトリガーを送ります。[rive.mjs](source/rive.mjs) の actor() が入力と描画を担当します。

| トリガー | 演技 |
| --- | --- |
| Nap | 寝息としっぽを60フレームで繰り返す |
| Listen | 耳を立て、遅れて目を開く |
| Sing | 頭と前足を上げ、口を縦に開いてから少し戻す |
| Hush | 目を丸くし、耳を伏せて汗をひとしずく落とす |

どの状態からでもほかの３状態に移れます。画面の状態図は説明用に、代表的な順序を横に並べています。[実行結果](source/triggers.json) は各合図のフレーム、猫番号、入力、遷移先を記録したものです。フレーム番号は０から数えます。全86回の入力のうち38回が Sing です。

## 音を合わせる

[score.py](source/score.py) で音符を作り、波形の倍音、音程の揺れ、立ち上がりを変えて、猫の鳴き声と楽器を合成します。[notes.json](source/notes.json) は各行が「猫番号、音の開始フレーム、音の高さを表すMIDIノート番号、長さ」です。１フレームは48 kHzの音声1,600サンプルに対応します。

[night.mjs](source/night.mjs) では、50ミリ秒の状態遷移を考慮し、発音の１フレーム前に Sing を送ります。音の終わりに Listen へ戻し、500フレーム目で３匹に Hush を同時送信します。街並み、屋根、月、文字、音符はCanvasで描きました。動画は決めた楽譜に合わせて再生する形式です。マイク入力や視聴者の操作には反応しません。

[guide.mjs](source/guide.mjs) は同じ .riv を再生し、目と耳のタイミングや表情の切り替えを図解します。解説の音符とバーは仕組みを示すための図です。[sound.py](source/sound.py) でナレーションの間を調整し、[finish.py](source/finish.py) で冒頭52秒に本編24秒を連結します。

## 手元で書き出す

検証環境はWindows、Node.js 22.14.0、Python 3.13、NumPy 2.5.4、FFmpeg 9.0.2、フォントは Noto Sans JP です。Nodeの依存パッケージは [package-lock.json](source/package-lock.json) に固定しました。作業用の新しいフォルダに source フォルダごとコピーし、その親から次の順で実行します。再書き出し時は作業用の .riv、音声、JSON と work 内の同名ファイルを更新します。

```powershell
New-Item -ItemType Directory -Path work -Force
Set-Location source
npm.cmd ci --ignore-scripts --no-audit --no-fund
node cats.mjs
python -B score.py
python -B sound.py
node night.mjs proof
node night.mjs
node night.mjs making proof
node night.mjs making
python -B finish.py
```

完成ファイルは work/video.mp4 と work/making.mp4 です。音声はどちらもAAC 320 kbps指定です。初回の計測以降に音声だけを高ビットレートに差し替えました。同梱コードは最初から最終設定で出力します。必要なナレーションの音声断片を同梱しました。音声の再合成は任意です。読みを直す場合は [rehearsal.json](source/voice/rehearsal.json) を編集します。生成時は既存の研究環境にある cache/irodori を source と同じ階層に置き、voice/preview.py を実行します。話者は合成音声の take89、steps 20、weight 3.0、style 4.2 です。推論モデルの重みや実行環境は同梱していません。

## 素材と参考資料

３匹、街並み、月、音楽、猫の声と効果音はこの作品のために作成。外部作品のキャラクターや音源は使っていません。

- [Rive 公開ファイル形式](https://rive.app/docs/runtimes/advanced-topic/format) と [公式ランタイムの型定義](https://github.com/rive-app/rive-runtime/tree/main/include/rive/generated) を参照しました。
- [Rive Web 低レベルAPI](https://rive.app/docs/runtimes/web/low-level-api-usage) の公式パッケージ @rive-app/canvas-advanced 2.61.0 を使用。描画は @napi-rs/canvas 1.2.1 です。ライブラリは再生用動画に同梱せず、再制作時にnpmで取得します。
- 解説は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) と [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声モデルに関する注記](source/voice/LICENSES/NOTICE) と同じディレクトリにライセンス文があります。
