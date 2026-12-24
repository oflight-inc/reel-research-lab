# AIの絵を、職人が直す

| 映像 | 長さ | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 video.mp4 | 30秒 | あり。職人役に Irodori-TTS 男性B | なし |
| 作成手順 making.mp4 | 32秒 | あり。解説に Irodori-TTS 男性B | なし |

## 何を直したか

提供資料「15 道具の組み合わせ」56番から、お茶の絵を取り上げました。手前では茶筒が開いていて、さじのそばに茶葉がこぼれています。和菓子は当初一つと指定しました。三人を迎える場面に仕上げるため、三つに増やしました。すべてをAIの誤りとして数える趣旨はありません。

お茶の職人役は台本で演じる設定です。外部の職人による監修や実演は行っていません。画像生成で手直しし、JavaScriptで赤い線、鉛筆、筆、紙のめくりを作画しました。実際の赤入れやPhotoshop作業を撮影した映像ではありません。人物の顔、商標、実在の店の情報は使っていません。

## 制作データ

- source/art にAIで作った初稿、茶筒と茶葉を直した途中の絵、修正画、次の大工の場面、生成指示を収録。鉛筆の位置と線の軌跡をひとつの点列から計算し、拡大時も線の先端がずれないようにしました。
- 表示文字はNoto Sans JPとNoto Serif JP。フォント本体は同梱していません。
- ナレーションの設定は voice=take89、steps=20、weight=3.0、style=4.2。話者データやモデルは同梱していません。画像、構成、制作コード、声に生成AIを使用。音はPythonで波形から作りました。外部の楽曲や録音は使っていません。
- main.srt と making.srt は台詞の別添字幕です。verification.json は各動画の仕様とハッシュ、checks.json は復号と音声の検査結果です。

## 再現

この project を別の作業場所へ複製し、環境変数 REEL_ROOT に制作リポジトリのルートを指定します。Windows、Node.js、Chrome、プロジェクト内のPlaywright Core、NumPyとSciPy、FFmpeg・ffprobeを使用します。

1. node source/frames03.cjs all で連番と表紙を描きます。
2. work/voice の採用WAVを使い python source/mix.py で音を合成します。声を新しく作る場合のみ、空の作業先からIrodori環境で source/voice.py と source/retake.py を実行します。解説の「茶筒」は読みをひらがなで指定して録り直し、tea.wav を採用しました。
3. python source/encode.py で本編と解説を出力し、python source/check.py で検査します。エンコード記録の qp 欄は libx264 の CRF 指定値です。pack.py は既存の回を上書きせず、作業フォルダーに保管用の一式を作ります。
