# 第165回　5本のバスが、いっせいに来る時

資料「15 道具の組み合わせ」79番。架空の時刻表で、５つの木の輪を回します。
停留所で鳴るばらばらのベルが、ある時刻に一つの和音になります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 34.75 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 21.10 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 同じ通過時刻から、絵と音を作る

５路線の時刻表と配色は架空です。木の模型、電子工作と撮影はPythonとGLSLによるオリジナルCGと音の合成で表現しました。ベルや伴奏はこの映像のために作りました。

- [５路線](source/routes.csv) ／ [時刻表](work/timetable.csv) ／ [計算](source/schedule.py)。１分は10コマ。８時の出発は15コマ目。出発時に音は付けず、１周するたび１音鳴らします。60分の間に10回、６回、５回、４回、３回。重複をまとめると16時点に28音です。
- [回転と点灯](work/timing.csv) ／ [カメラと車体座標](work/positions.csv)。経過分を運行間隔で割った余りを使って１周のうち進んだ割合を求めます。木目と溝、車体、窓、影は [シェーダー](source/dial.frag) で描き、[時計と間隔](source/film.py) を重ねました。途中で画面を切らず、上の停留所へ寄ってまた引きます。
- [ベルとサンプル位置](work/bells.csv) ／ [音の合成](source/mix.py)。１コマは48 kHzで1600サンプル。８時半は315コマ目、９時は615コマ目。９時の５音はすべて984000サンプル目から鳴ります。最後は木の打音とともに次の朝に戻ります。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/schedule.py で時刻表、回転角、ベルの記録を出力します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 75, 315, 488, 601, 615] コマ（0始まり）。出発、最初の通過、８時半、周回、整列直前と９時を比較できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。時刻表、28件の通過位置、点灯、ベルの基音と発音位置を照合。復号映像で右のランプの周囲を測り、点灯の直前からの平均画素値の増加は最小 92.00（０〜255）でした。５台が正確にそろうのは出発から次の９時までに１回です。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.719（0〜255）、音の境界の差は 4.68e-10。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
