# 会議を30分にしたら、町に日が当たった

[本編](../video.mp4)　｜　[作成手順](making.mp4)　｜　[表紙](../cover.jpg)　｜　[台本](../script.md)　｜　[絵コンテ](storyboard.jpg)

## 映像

|ファイル|長さ|収録内容|
|---|---|---|
|[本編](../video.mp4)|26秒|字幕、屋根の数字、時刻、曜日と「架空の会社・CG」を表示|
|[数字を残した版](no-captions.mp4)|26秒|演出字幕を外して注記と模型上の印刷を残した版|
|[文字をすべて外した版](textless.mp4)|26秒|再編集用。数字、曜日、時刻、字幕、注記を除去。外部に出す際は「架空の会社・CG」の注記を戻す|
|[作成手順](making.mp4)|42秒|7章の解説。18秒から45度の光と影の断面図|
|[検査用の抜粋](loop-8s.mp4)|8秒|22秒から最後までと冒頭4秒をつないだ動画。中央が本編の境目|

全動画は縦1080×1920、30fps、H.264、AAC 48kHzステレオです。26秒の3版には同じナレーションと効果音を入れました。声を外して使う場合は、下記の効果音トラックに差し替えられます。読み上げ字幕は [本編](main.srt) と [解説](making.srt) を別ファイルで収録しています。

## 受け渡し

第65回は研究ラボへの掲載のみ。YouTubeへの投稿は行いません。

## 申告と素材

|対象|AI音声|有料プロモーション|
|---|---|---|
|本編と派生版|あり、Irodori-TTS 男性B|なし|
|作成手順|あり、Irodori-TTS 男性B|なし|

架空の予定表、構成の具体化、コードの作成、映像と音の確認、日本語の音声合成にAIを使用。外部の写真、映像、楽曲、実在の人の録音は使用していません。作品は架空の会社の模型です。光の角度はこの作品内の設定です。

- [変更前CSV](source/01-review/data/before.csv) ／ [変更後CSV](source/01-review/data/after.csv) ／ [色の一覧](source/01-review/data/colors.md)
- [編集用Blenderシーン](MeetingTown.blend)　模型、文字の形状、カメラ、太陽と780コマの動きを収録。活字は輪郭をメッシュに変換し、フォントファイルは配布していません。
- [模型と動きの設定](source/source/town04.py) ／ [紙の描画](source/source/paper04.js) ／ [字幕と注記](source/source/overlay.js) ／ [表紙と解説の図](source/source/layout04.js)
- 本編音声　[ミックス](source/work/03/mix.wav) ／ [声のみ](source/work/03/speech.wav) ／ [効果音のみ](source/work/03/sound.wav)。紙、数字のクリック、伸縮音、鳥の声を [音のコード](source/source/audio03.py) で合成。鳥は日なたになったところで鳴ります。
- 解説音声　[ミックス](source/work/04/making.wav) ／ [声のみ](source/work/04/making-speech.wav) ／ [効果音のみ](source/work/04/making-fx.wav)。[音の配置](source/source/mix04.py) で再編集できます。
- 音声はローカルのIrodori-TTSによる合成話者 take89。steps 20、weight 3.0、style 4.2。採用テイクのWAVを同梱。話者データ、音声モデル、各ソフトやフォント本体は含めていません。

## 再編集

Blender 5.3.1でシーンを開き、タイムラインを1〜780コマで再生できます。作業用の立体シーンと、仕上げの描画処理を分けています。動画と同じ紙目、影、暖色、字幕には同梱のWebGL 2とCanvasのコードも使います。紙の繊維は固定シードで生成し、模型の座標に貼り付けています。影は太陽方向の4096×4096の深度画像から計算。画面の縦横を各2倍で描画してから縮小しています。

再生成するときは `source` フォルダーを作業用に複製し、その直下で実行します。収録済みの形状・動き・音声を使う場合は次のコマンドで再生成できます。制作環境はWindows、Node.js 22、playwright-core 1.66.1、Chrome、Python 3.13、NumPy、FFmpegとffprobeです。モジュールは作業用フォルダーの node_modules か制作PCの既存環境から解決します。フォントはWindowsの游ゴシックとArialです。各レンダーの出力は作業用コピーの work/04 に残ります。

```powershell
node source/render04.cjs frames 0-779
node source/render04.cjs print 0-779
node source/render04.cjs clean 0-779
node source/extras04.cjs cover 592
node source/extras04.cjs making
python source/encode04.py
python source/verify04.py
```

表紙は work/04/more/cover592.jpg に出力します。全編のPNG連番は約9GBのため制作側の作業フォルダーに保管しました。再生用一式には連番を再生成するための形状、動き、演出のコードと音源を含めています。

模型を再構築する場合は、上のコマンドの前に次の処理を実行します。元のCSVと光の設定に対する検査を含みます。タイムラインは0始まりのフレームをBlender上で1始まりに変換します。

```powershell
& 'C:/Program Files/Blender Foundation/Blender 5.3/blender.exe' --background --factory-startup --python-exit-code 1 --python source/town04.py -- color
```

音を作り直す場合はPythonとNumPy、SciPyで source/audio03.py と source/mix04.py をこの順に実行します。声の生成用コードは研究環境の記録用です。音声の再生成時に限り、元の研究環境の studio.py、話者データとモデルが必要です。

## 検査

[本編と解説の検査](verification.json) ／ [別版と影の検査](checks.json) ／ [代表画像](../frames/)

26秒の全版で、復号した先頭と末尾の全画素が一致しました。18秒、19秒、20秒に公園の床面で建物に遮られない面積は0%、48.4%、100%。木とベンチ自体の影は除いています。第2段階で床面から各コマ5,000本の光線を飛ばした90コマと、カラー版の建物の高さの推移を照合しました。
