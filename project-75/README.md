# ゆがんだ絵が、鏡でもどる

[本編](../video.mp4)　[作成手順](making.mp4)　[原稿２枚](cylinder.pdf)　[表紙](../cover.jpg)　[台本](../script.md)

|ファイル|尺|AI音声|有料プロモーション|
|---|---|---|---|
|../video.mp4|20秒|なし。手続き的に合成した効果音のみ|なし|
|making.mp4|32秒|あり。Irodori-TTS 男性B|なし|

## 紙と鏡で試すには

1. cylinder.pdf をA4縦の片面２枚に、実際のサイズで印刷します。右下の線の両端が50mmか確認します。
2. 用紙を平らな場所に置き、中央の円に直径50mm、高さ82mm程度の円筒鏡を立てます。なめらかで縁の丸いものを使い、鋭利な金属には触れないでください。
3. 「こちら側からのぞく」の側で、円の中心から水平に305mm、紙面から314mm上に目を置きます。鏡の手前の底から34mm上を見ます。顔が横長または縦長に見えたら、目の高さを少しずつ調整します。
4. 同じ位置にもう１枚の紙を置き、表情を比べます。紙を替える際は鏡をいったん持ち上げてください。

## 作り方と検証の範囲

- ユーザー提供の企画52番をもとに、犬の白黒の輪郭を source/pup.py に描きました。source/geometry.py は視点と原画上の各点を結び、円筒の手前の交点で反射した先の紙面座標を求めます。source/print.py はその点をつないで原稿を出力します。紙の中央を原点、右をX、奥をY、上をZとし、単位はmmです。
- 本番はPDFの各ページを6720×9504画素に展開しています。映像用に印刷案内を除き、絵と位置合わせ用の印を使います。source/mirror.frag が画面から紙へ向かう光線を直接、または円筒で一度反射させて紙面を参照します。手袋、机の木目、光沢、影、紙の交換はCGで演出しています。
- target-1.png と target-2.png が原画、proof-1.png と proof-2.png が照明、縁の装飾、字幕を省いた鏡像です。45mm四方の画角を1024×1024画素で比べ、濃度128未満を黒としました。２枚とも白地を含む画素の一致率が約98.7％、黒い部分の重なりを和集合で割った値は１枚目が94.47％、２枚目が94.67％です。数値は comparison.csv と optics.json にあります。実物の印刷や鏡を使った確認はしていません。
- 画面はNoto Sans JPとNoto Serif JP、PDFは游ゴシックとArialの一部を埋め込みました。フォントファイルは配布していません。構成とコード作成に生成AIを使いました。外部の写真、絵、楽曲、録音は使っていません。
- source/mix.py で紙、金属、寝息、鳴き声と図解の合図を合成。解説用の日本語音声は Irodori-TTS の take89 を steps 20、weight 3.0、style 4.2 で生成しました。採用音声は work/voice、字幕は making.srt、読みとタイミングは source/lines.json にあります。話者データは同梱していません。
- verification.json と checks.json は両方の動画を復号して得た値です。描画、動画圧縮の各時間は個別の実測値です。音の生成、紙面設計、字幕合成は含みません。

## 再現手順

project を別の場所に複製し、REEL_ROOT を制作リポジトリのルートに設定して、複製したフォルダー内で実行してください。中間ファイルと動画が work に作られます。

Windows、Python、NumPy、SciPy、ReportLab、pypdf、ModernGL、OpenGL 3.3対応GPU、Poppler、FFmpegとffprobe、Node.js、Chrome、制作リポジトリのPlaywright Coreを使用しました。Windowsのフォント名とパスを合わせてください。

1. python source/print.py で output/pdf/cylinder.pdf と、照合用の tmp/pdfs/target.pdf を作ります。
2. 次の３行で図案と原画を展開します。

    pdftoppm -gray -scale-to 9504 output/pdf/cylinder.pdf work/print
    pdftoppm -gray -scale-to 1024 tmp/pdfs/target.pdf work/target
    pdftoppm -png -scale-to 1050 tmp/pdfs/target.pdf work/dog

3. python source/map.py と python source/render.py を順に実行します。後者は鏡像の検証と本編の背景600コマを出力します。
4. node source/frames.cjs all で表紙、本編、解説を描画します。
5. python source/mix.py で同梱の声と効果音を編集します。声を再生成する場合のみ、別の作業場所にてローカルのIrodori環境で source/voice.py を使います。
6. python source/encode.py と python source/check.py で２本を書き出し検査します。source/pack.py は新しい確認用フォルダーを作成するために使います。既存回は上書きしません。
