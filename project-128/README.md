# 第128回　点が、糸になる

資料「15 道具の組み合わせ」8番。茶トラの瞳に寄ると、青緑の四角がひとつのクロスステッチに。
木枠いっぱいに糸が広がると、猫が耳を動かして、ぱちぱちっとまばたきします。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 32.53 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.74 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 図案を読む

[全10枚](work/charts/) ／ [1枚目](work/charts/cat_01.png) ／ [目を閉じた6枚目](work/charts/cat_06.png) ／ [マスごとの色番号](work/charts/patterns.csv)

図案は1枚1800×2050画素。左上から右へ39マス、下へ35マスあります。CSVの先頭2列は図案番号と行番号で、どちらも1から始まります。続く39列のうち0は布地、1〜10は図案下の凡例に対応します。番号は市販の糸の品番ではありません。

ドット絵と刺しゅう図案は自作です。刺しゅうとコマ撮りはCGで再現しています。実物の布や糸は撮影していません。

## 瞳のひと針から木枠まで

1. [図案を描く](source/pattern.py) では片耳の傾き、目の開きと視線、リボンの位置を組み合わせました。[10枚の色とマス数](work/pattern.json) ／ [数値データ](work/pattern.npy)
2. [糸と布を描く](source/thread.frag) では、左下から右上に糸を引き、その上を逆向きに渡します。細い筋と光沢を重ね、交差部に影を置きます。針と糸が通る穴の位置は、ドット絵のマスの角とそろえました。
3. [画面を組む](source/studio.py) ／ [演出と時間割](source/film.py)。左上を0として横10、縦16のマスが青緑の刺し目です。引いていく途中で刺しゅうの範囲を広げ、木枠と糸巻きを見せます。
4. [音を作る](source/mix.py) では短い電子音から弦や鍵盤へと音色を変え、針を抜く音とまばたきの音を重ねました。

本編と解説の構成、台本、描画と音の制作コードに生成AIを使いました。音楽・効果音は本作用に合成。解説はIrodori-TTSの男性声Bです。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は含めていません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/pattern.py で方眼のデータと10枚の図案を用意します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 192, 238, 294, 455, 580] コマ。冒頭を0コマとし、ドット絵、最初の斜めの糸、交差、瞳、耳を傾けた顔、まばたきの順です。
- [追加検査](alignment.json) の cat に、CSVと図案と数値データ全13650マスの照合結果を記録。14〜18秒に図案10枚が各12コマ続くこと、まばたきが冒頭に1回、最後に2回あることを両目の暗い部分の面積で確認しました。
- 150、192、238コマ目で青緑の糸の通る4点を検査。最初は0点、斜めに2点、交差後に4点が青緑になっています。
- [同期確認用の音](work/events.wav) と解説8行を、復号音声と前後10ミリ秒の範囲で比較。相互相関のピークのずれは効果音37か所が最大 1 サンプル、解説が最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.528（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
