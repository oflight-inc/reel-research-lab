# 第153回　くもった窓をふくと、夕焼けの町

資料「15 道具の組み合わせ」91番。指でぬぐった屋根の線に、夕空が透けます。
日が沈むと、ガラスに描いた小さな家の窓に明かりがともります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 13.72 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.43 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 窓の重ね方

夕暮れの海辺、街灯、ガラスと手はすべてCGです。実在の家や窓は撮影していません。音楽と効果音はこの作品のために合成しました。

- [海辺の描画](source/bay.frag) ／ [日没と点灯](source/coast.py)。下見写真と長時間の撮影を、架空の海辺のCGで置き換えました。空を横切る鳥、流れる雲、海に映る夕日を描いてから街灯を重ねます。
- [型紙](work/stencil.svg) ／ [設計](source/layout.py) ／ [ガラスの透明になる部分](work/clear.png)。白が抜ける範囲です。原案の画像編集をPythonで行い、左上から (540, 1004) の位置で窓と街灯を合わせました。傾きや位置を変えるときは両方の座標をそろえます。
- [画素ごとの時刻など](work/timing.npy) は高さ1920、幅1080、4成分の32ビット浮動小数点。左上から順に、ぬぐう秒数（40は最後まで残す場所）、境界からの距離（内側が正）、屋根の線までの距離（最大60）、中央の窓の内側を示す値です。下見用の型紙に対し、実際に描く線は指の幅を少し変えています。
- [手の造形](source/finger.py) ／ [右手](work/index.png) ／ [屋根の線と接触](work/swipes.csv) ／ [描画](source/film.py) ／ [各コマ](work/positions.csv)。素材の (205, 60) を接触点としました。[ガラス](source/glass.frag) は石けんの代わりに、大きさの異なる水滴とぼかした外景を重ね、屋根と窓をふく順に透明化。最後は電球を中心に残りのくもりを晴らします。
- [音の合成](source/mix.py)。波の寄せ引きとガラスの摩擦はノイズと正弦波で作りました。本編の12.58秒、解説の25.91秒でスイッチ音を鳴らし、明かりに合わせて高い音を重ねました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP、游明朝。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/layout.py、python source/finger.py で型紙、透明度を計算するための配列、手を作ります。同梱の素材を使う場合は省略できます。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [39, 166, 315, 370, 409, 602] コマ（0始まり）。指のひとふき、屋根、窓をふく途中、点灯前、点灯後、くもりを取った外景です。
- [検査コード](source/validate.py) ／ [照合記録](alignment.json)。丸い電球の内部と縁の計 10189 画素すべてが中央の窓に入っています。点灯後、窓をふいた後の明部の重心はそれぞれ [[539.54, 1003.67], [539.38, 1003.5]] でした。支柱部分の平均輝度に相当するRGB平均は、くもりを取る前後で 204.60 から 14.84 へ変わりました。
- 画面内の指の接触を本編で 102 コマ、解説で 67 コマ照合。点灯音付近で合成音と復号後のずれは最大 0 サンプル、解説8行で最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.400（0〜255）、音の境界の差は 6.53e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
