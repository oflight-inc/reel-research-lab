# 第171回　ドット絵が、机にころがる

資料「15 道具の組み合わせ」38番。画面のみかんから、ひとマスだけが机に落ちた。
181個の小さな積み木。いちばん先に抜けた１個に、最後の出番があります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 22.86 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 17.98 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 画面を飛び出すみかん

みかんのドット絵、積み木、机と表示器はオリジナルです。３Ｄ印刷と実物の撮影はCGで表現しました。音楽と木の打音はこの作品のために合成しました。

- [原画](source/mikan.json) ／ [造形](source/blocks.py) ／ [Blenderシーン](work/citrus.blend)。左上が原点。０から数えて横６、縦10のマスを最初の１個に指定。Blender 5.3.1 で１辺0.96、角の丸み0.085の積み木を181個作り、形状と色を citrus.npz に保存しました。
- [動き](source/roll.py) ／ [測定記録](work/roll.csv)。奥がＹの正方向、上がＺの正方向。机の高さは０。ほかの180個が集まるまで最初の１個を机に残し、452コマ目に空いた穴に収めます。転がるときは１コマを12回に分け、支点が机の上で動かないように移動量を計算。１個ずつの姿勢と位置は motion.npz に収録しました。
- [合成](source/film.py) ／ [机と表示器](source/desk.frag) ／ [立体の描画](source/brick.vert)。画面にあるうちは平面に近い薄さで発光する色に。飛び出すと立方体の厚みになり、ふちに光を当てます。カメラを引くときに最初の１個が下部の注記に重ならないよう調整しました。
- [音](source/mix.py)。着地後に木が鳴る短い余韻を、複数の高さの正弦波とノイズで作りました。跳ねるたびに弱め、木琴を思わせる旋律を重ねました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 同梱の形状と動きを使う場合は手順２へ。作り直す場合は blender --background --factory-startup --python-exit-code 1 --python source/blocks.py のあとに python source/roll.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。生成後は専用環境で source/trim.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [0, 72, 253, 370, 452, 598] コマ（0始まり）。原画、机に当たる瞬間、集合、空いたマス、合流、回転を確認できます。
- [検査コード](source/validate.py) ／ [結果](alignment.json)。原画の181マスの色を立体と照合。最初の１個が触れたのは [72, 95, 108, 115] コマ目で、各コマの打音と画面上の色を調べました。370コマ目と452コマ目で、穴の中央の赤成分の平均は 99.2 から 236.0 に変化。全ブロックの机への最大のめり込みはモデル座標で 0.00e+00 でした。
- WAVと復号音声は本編16点で最大 0 サンプル、解説８行で最大 0 サンプルのずれでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.515（0〜255）、音の境界の差は 0.00e+00。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
