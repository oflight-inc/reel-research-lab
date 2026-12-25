# 第138回　めくる本から、外へ出る

資料「15 道具の組み合わせ」60番。赤い機首の紙飛行機が、パラパラ漫画の空を飛びます。
60枚目でページをめくる手が止まると、翼の下に小さな影が現れます。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 11.67 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 10.47 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 青空飛行

パラパラ漫画「青空飛行」は本作用に描いた架空の本です。印刷、製本、紙をめくる手や紙飛行機の飛行をCGで表現しました。

- [Blenderの機体](work/plane.blend) ／ [生成コード](source/plane.py) ／ [形と色の番号](work/plane.npz)。42枚の三角形で、折り目と赤い機首、翼端の縞を表現しました。
- [各ページの作画](source/pages.py) ／ [一覧の抜粋](work/proof.jpg) ／ [全60枚](work/prints/) ／ [機体のない最終ページ](work/empty.png)。各画像は900×740。中央の谷と翼の傾きを保ったまま、画面内の位置、旋回、左右の傾き、上下の向きを変えます。
- [紙の曲げ方と飛行](source/fold.py) ／ [軌道の表](work/flight.csv)。座標は左上を原点とし、右と下が正、位置とカメラの移動量はピクセル、角度は度です。page は1から60までと離陸後の0、turn はめくる割合です。飛行中の位置は主な時刻で指定し、その間を曲線でつなぎます。
- [机と窓の外](source/desk.py) ／ [指と本](source/book.py) ／ [合成](source/film.py)。１枚の紙を細かい面に区切り、長さを保ちながら曲げて表の絵も一緒に移動させます。最終ページの機体だけを外し、同じ姿勢のモデルを同じ場所に置いたら、翼と影の距離を広げます。
- [音](source/mix.py)。紙がこすれる音を59回のめくりに合わせて合成。音楽はマリンバと弦を中心に作り、窓の向こうで鳥を鳴かせました。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、Blender 5.3.1、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 機体、60枚の絵、軌道は同梱しています。作り直す場合は別の空の作業先に source をコピーし、blender --background --factory-startup --python-exit-code 1 --python source/plane.py を実行します。既存の plane.blend がある場合は停止します。次に python source/pages.py、python source/fold.py を実行します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [142, 330, 331, 370, 415, 558] コマ（0始まり）。飛行中の絵、最後の印刷、立体に戻した直後、離陸、翼が本を離れるところ、窓の外の順です。
- [照合結果](alignment.json) ／ [機体](work/airframe.json) ／ [各ページの姿勢](work/prints.json) ／ [飛行](work/flight.json)。復号した60コマ目から４コマおきにページ番号部分を元絵60種類と比べ、01から60までの順を確認。330→331コマの切り替え時に機首と翼端の座標差は最大0.0000px、中央部の画素の平均絶対差は0.135（0〜255）でした。機首、左翼端、右翼端が紙の外に初めて出た計算上のコマは順に [363, 416, 400] です。離陸後の10か所で実際の映像上の機首の赤色を確認しました。
- [効果音](work/events.wav) の強い周波数の位相差を開始点から３通りの長さで測りました。連続で紙をめくる音は80、120、180ミリ秒、風の音は中央の山を含めるため340、510、780ミリ秒、その他は150、220、340ミリ秒。解説８行は前後10ミリ秒の範囲で相互相関を調べました。効果音75か所の最大のずれは 0 サンプル、解説は最大 0 サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.526（0〜255）、音の境界の差は 2.32e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
