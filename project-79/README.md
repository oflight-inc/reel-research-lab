# はんこ1つで、大きな絵

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[100個の試し](first100.svg)　[クジラの図案](whale.svg)　[印刷用の下絵](a4-guide.svg)　[押す順番](stamps.csv)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 25秒 | なし。曲と効果音のみ | なし |
| 作成手順 | 32秒 | あり。日本語解説 | なし |

## 図案と押す順番

提供資料「15 道具の組み合わせ」12番の、最後に目を押す案を映像化しました。クジラはこの作品用の図案です。木の柄、消しゴムの丸い印面、手、紙とインクをCGで描きました。600回は配置した印の合計で、実物を撮影した回数ではありません。

1. whale.py で曲線に沿って最初の100個を配置します。first100.svg がその試しです。目や口のすき間を避けながら、残りの丸を空いたところに足し、近い丸同士を少しずつ離します。半径は共通です。
2. timing.py が押す順番を決めます。stamps.csv は number が1から始まる通し番号、frame が0から始まる表示コマ、seconds が秒、x と y は用紙中央付近を原点とした右向き・下向きの座標です。diameter は0.89、ink は濃さ、part は部位、batch は一度に表示する印の個数です。
3. 最初の10個は1個ずつ、次に5個ずつ117組、最後に4個をまとめ、599個まで進めます。200個で一度止めて回数を見せます。15〜19秒は無音で、印は599個のままです。570コマ目（0始まり）に目を押し、カメラを引きます。最後の効果音は問いかけに付けたもので、601個目は追加していません。
4. model.py と motion.py は木の柄、ゴム、手とカメラの動きを定義します。render.py は紙の繊維とインクのかすれを描きます。最後は各点の中心だけを動かし、尾に向けて位相を遅らせました。解説の印と音符は工程が見やすいように簡略化しています。

## 紙で試す場合

a4-guide.svg は直径5 mmの丸を想定したA4の下絵です。印刷時は倍率100%に設定します。中心の位置は横が 105 + (x + 1) × 5 / 0.89 mm、縦が 148.5 + y × 5 / 0.89 mm です。輪郭の一部にはわずかに重なる丸があります。whale.svg は濃さを見比べるための色見本で、紙の繊維や映像内の照明は含めていません。実物の印刷や押印は未検証です。

## 音と検査

元の音は [pon.wav](pon.wav) です。音程を付けて打楽器のように使い、目を押した後は低い音と水のような余韻を重ねています。曲と効果音は mix.py で合成したオリジナルです。生成AIは図案、構成、コード制作と解説の声に使用しました。解説はIrodori-TTS 男性Bで take89、steps 20、weight 3.0、style 4.2。読み上げは [字幕](making.srt) と work/voice にあります。話者データとモデル、Noto Serif JPとNoto Sans JPのフォント本体は同梱していません。

validate.py はCSVの位置と回数を検査し、動画を復号して22秒で全600個の中心が青くなっていること、目の位置が紙の色から紺色へ変わることを調べます。結果は marks-check.json、全750コマの累計は stats.json、音量と無音区間の検査は checks.json に記録しました。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、Windowsの上記可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. python source/whale.py で図案を作ります。node source/proof.cjs は100個と600個の試写用で、必要な場合だけ実行します。
2. python source/timing.py で順番・時刻・濃さを記録し、python source/print.py でA4の下絵と図案を作ります。
3. python source/model.py で手とはんこを作り、python source/render.py で本編素材をレンダリングします。
4. node source/frames.cjs all で表紙、本編、解説の連番を作ります。
5. python source/mix.py で同梱音声と合成音を編集します。声の再生成が必要なときだけ、別の場所でローカルのIrodoriを使って source/voice.py を実行します。
6. python source/master.py と python source/select_output.py を順に実行します。work/master に原版を残し、delivery/fit_video.py で容量を確認・調整します。再実行時は出力先を分けてください。
7. python source/check.py と python source/validate.py を実行します。最後に python source/pack.py で確認用フォルダーを作ります。episode.json の時間は各工程の実測値です。字幕の合成や解説音声の生成時間は含めていません。
