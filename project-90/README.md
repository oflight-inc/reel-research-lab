# 会議のスライドが、映画の予告

[本編](../video.mp4)　[解説](making.mp4)　[台本](../script.md)　[会議資料](work/slides/friday.pptx)　[ドーナツのモデル](donut.blend)

| 動画 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | あり。Irodori-TTS 男性B、会議の声2行 | なし |
| 作成手順 | 32秒 | あり。Irodori-TTS 男性B、解説8行 | なし |

## 同票の理由と、音を置いたところ

「15 道具の組み合わせ」16番をもとに作りました。二色を半分ずつ見せるため、架空の投票を12人で6票ずつの同票としました。会社名や実際の会議資料は使っていません。白い画面には「架空の会議資料」、映画の予告を模した画面と解説にはCGの注記を付けました。

1. [PowerPointのスクリプト](source/deck.ps1) で縦のスライドを2枚作り、絵だけをPNGにしました。議題と決定事項の間に予告編を挟みます。元の提案にあるAfter Effectsの役割は、Chromeで動かす [Canvasの合成コード](source/film.js) で代替しました。ソフトの画面は映していません。
2. [Blenderの造形](source/pastry.py) は、左右の半円にふくらみを付け、上にチョコといちごの層を重ねています。表面に色違いの粒を置きました。左右の片方ずつを斜めから、両方を真上から描いた計3枚を使って、拡大や移動を付けました。生地とコーティングはCGです。
3. 0始まりで75コマ目に明るい画面を切り替え、87コマ目の低音まで0.4秒。間に短い吸い込み音があります。585コマ目で次のスライドに戻します。18.95秒から19.49秒まで本編の合成音は無音です。次のスライドに戻ると、先ほどの二色の円グラフが同じ配色のドーナツとして映ります。
4. [音作り](source/mix.py) は低い一撃を落ちていく音程とノイズで作り、弦を思わせる音はわずかに周波数をずらして左右に重ねました。解説の棒は本編WAVの各コマの左右の絶対ピークの平方根を高さにした図です。細い白線が動き、間の長さを見せます。手順編の間は説明に合わせて別に作りました。
5. 構成、台本、制作コードに生成AIを使いました。声はIrodori-TTSの本シリーズ用の合成話者です。曲、効果音、グラフィック、モデルをこの回のために制作し、既存の映像、映画の音楽やロゴは使っていません。書体はNoto Sans JPとNoto Serif JP（SIL Open Font License 1.1）。書体ファイル、モデルの重み、話者データは同梱していません。

## 検査記録

- [比較画像](../frames/comparison/f074-f075-f405-f560-f655.png) は左から暗転直前、直後、同票、二色のドーナツ、決定事項。番号は0始まりです。
- [画面と音](alignment.json) は本編全720コマを180×320で検査。平均の明るさが最も大きく変わる暗転と復帰の位置、左右の配色、冒頭と末尾の画面差、音の切れ目を確認しました。無音の測定下限は−160 dBFSです。
- [全編の検査](checks.json) と [実測値](verification.json) は2本の復号、フレーム時刻、音量、容量とSHA-256。[立体素材](pastry.json) は3枚の描画時間とハッシュ、composite.json は本番の合成時間です。制作中の試作や音声生成の時間は含みません。
- [本編の字幕](main.srt) と [手順の字幕](making.srt) は各音声クリップの位置と台詞です。

## 作り直すとき

projectの複製を使用します。環境変数 REEL_ROOT には制作リポジトリのルートを設定してください。Windows、PowerPoint、Blender 5.3.1、Node.jsとstudio13のplaywright-core、Chrome、Python、NumPy、SciPy、FFmpeg、FFprobeと上記の書体を使いました。音声合成と素材作りは同梱済みのファイルを利用できます。

1. 素材を作り直す場合だけ、空の作業先で source/deck.ps1 と python source/clean_deck.py を順に実行し、文書情報を除いた friday.pptx を使います。別のBlenderセッションで blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/pastry.py を実行すると3方向の画像を得られます。同梱の画像をそのまま利用する場合は pastry.json を work にコピーします。
2. python source/mix.py で音を作ります。音声は work/voice に同梱。声を再生成する場合だけ別の空の作業先で python source/voice.py を使用します。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. node source/frames.cjs all で本編、解説、表紙を作ります。本編WAVを先に用意してください。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に書き出しと検査を行います。python source/pack.py は検証済みファイルを output にまとめます。再梱包する際は donut.blend と pastry.json も work に用意します。
