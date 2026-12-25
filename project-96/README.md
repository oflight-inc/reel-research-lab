# 第96回　声が大きいほど、字が太る

提供資料「15 道具の組み合わせ」58番。原案の録音はIrodori-TTSによる合成、Illustratorの組版とAfter Effectsの動きはPythonとPillowで再現。特定の人の口調をまねる指定はしていません。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 21.00 MB|あり・Irodori-TTS 男性B|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.57 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声の時刻](voice.csv) ／ [本編の発声位置](main.srt) ／ [解説字幕](making.srt)

## 声の使い方

小鳥と文字はコードで描いたアニメーションです。声は5段階に音量を調整しました。動画の中の数値は音楽を加える前の音声データで測ったものです。

- [元の音声](work/selected) 00〜04が返事、05〜12が解説です。00の末尾と10の冒頭で余分な音を消しています。[声のトラック](work/replies.wav) は音楽を足す前の24秒。最初と後半で同じ5本を使います。
- [計測コード](source/measure.py) で声ごとに音量を調整。48 kHzの音声を1コマあたり1,600サンプルに分け、二乗平均平方根をdBFSに換算します。今回の範囲は−33から−13 dBFS。太さの値100〜900に比例配分し、範囲を超えたら端の値を使います。戻りは時定数0.30秒の指数減衰。各声の最大値は順に196、411、552、674、900です。
- 声ごとに10ミリ秒の窓で最大から25 dB以内になる最初と最後を調べ、その間を発声時間としました。横倍率は0.82に、発声時間を970ミリ秒で割った値（上限1）の0.43倍を加えます。比較のため摩擦音や息を個別には分類していません。
- [コマごとの値](work/envelope.csv) と [声別の測定結果](work/measurement.json) を使って吹き出しを描画。声が終わってからは、余韻のあとで文字をその声のピーク時の太さに戻します。比較カットはピーク時の字を順に固定。波形は短い区間ごとの実効値を棒の長さで示しています。解説の冒頭のみ声ごとに拡大率を変え、工程6は横幅を見比べるために太さをそろえます。
- 構成・台本・制作コードに生成AIを使用。本編の返事と解説はIrodori-TTSの男性声Bです。音楽と効果音はこの作品のために合成しました。 [音響コード](source/mix.py) で発音に続く弦や木の音、ベルを合成し、全体の音量とピークを調整。書体は Noto Sans JP（SIL Open Font License 1.1）。フォント本体、話者データ、音声モデルは同梱しません。外部の音楽、効果音や画像は使っていません。

## 再制作

納品先の外にある新しい作業コピーで project を作業場所とします。Windows、Python、NumPy、SciPy、Pillow、FFmpeg、FFprobe、Windowsの上記可変書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画・検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 採用済みの音声13本をそのまま使えます。声から作り直す場合だけ空の作業コピーで、リポジトリ既定のPythonから source/voice.py を実行します。Irodoriの設定は take89、steps 20、weight 3.0、style 4.2。声を再生成した場合は試聴とトリミングをやり直してください。
2. python source/measure.py で音量調整、計測と組版試験。python source/film.py all で本編、解説、表紙を描画します。python source/mix.py で音声を合成します。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行します。容量調整にはリポジトリの delivery/fit_video.py を使用。source/pack.py は検査後の納品形を output に作成します。

## 検査

- [書体の試験](../frames/comparison/type-proof.png) と [全5声と比較の画面](../frames/comparison/compare.png) を収録。[同期の検査](alignment.json) は10か所で採用した声と納品MP4の音を比較。各区間の前後5ミリ秒で調べた相互相関のピークは最大 0 サンプルのずれでした。声とミックスの相関係数の最小値は 0.979。
- 635コマ目（0始まり）の吹き出し内で、中央の楕円内にある暗い画素を数えました。横幅も変わるため、画素数は線の太さだけを示す値ではありません。冒頭と末尾の映像の平均絶対差は180×320で 0.514（0〜255）、音の境界の差は 0.000000。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に準備・試作や音声合成は含みません。
