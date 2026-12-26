# 第172回　帰った時刻で編む、1か月のマフラー

資料「15 道具の組み合わせ」70番。この赤は、夜11時に帰った日の色。今日は、くたくた。
架空の30日分の帰宅時刻を、マフラーのしま模様にしました。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 46.09 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 43.19 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 帰った時間を編む

帰宅時刻や日記は創作です。実在の人の記録は使っていません。編み物と撮影はCGで表現しました。計算と絵作りにはPythonとGLSLを使い、伴奏、編み針や糸の音はこの作品のために合成しました。

- [時刻の表](source/month.csv) ／ [変換コード](source/pattern.py)。17時以降、30分単位の架空の帰宅時刻を30日分だけ用意。１日目は18時で２段、２日目は19時半で５段、３日目は23時で12段。帰宅時刻のうち17時を過ぎた分を30で割り、段数にします。
- [日ごとの色と段数](work/pattern.csv) ／ [１段ごとの編み図](work/stitches.csv)。21時以降は赤で6日、58段。それより早ければ奇数日は青緑、偶数日は生成りです。隣の赤い日と続くときは、太い１本の帯になります。
- [画面構成](source/film.py) ／ [糸の描画](source/wool.frag)。Ｖを並べ、１段ごとに針を動かす方向を替えます。糸をよったように見える明暗と微細な揺れを足し、画面が引いたところではマフラーを緩く曲げて長さを見せます。実物の制作手順や寸法を保証するものではありません。
- [音](source/mix.py)。鍵盤の音色に、木の針が当たる短い音と、毛糸がこすれる音を重ねました。最初の２段と３日目の12段では針の音の間隔を変えています。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/pattern.py で数値を計算し直すか、同梱の編み図を使用します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 154, 231, 362, 430, 600] コマ（0始まり）。編み目、時刻表、最初の２段、３日目の赤、全体を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。30日分の段数を再計算。581、611コマ目の復号映像から159段それぞれの中央付近の色を読み、全段を表と照合しました。430コマ目の３日目の赤い帯は、計算上289.8画素、映像から赤を抽出した縦幅は292画素でした。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 1.074（0〜255）、音の境界の差は 3.09e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
