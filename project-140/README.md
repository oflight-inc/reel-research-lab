# 第140回　歩いた道が、1頭の犬になる

資料「15 道具の組み合わせ」68番。赤い帽子の散歩人が、隣の通りを何度も引き返します。
町の真上までカメラを引くと、遠回りの理由が一目でわかります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 18.61 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 14.05 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## 一本の道を犬にする

地図はこの作品のために作った架空の町です。散歩とGPSの軌跡をCGで表現しました。実際の位置情報や外部の地図は使用していません。

- [街路と経路の生成](source/walk.py) ／ [地図](work/streets.csv) ／ [下絵と交差点](work/guide.csv) ／ [通った道順](work/turns.csv)。１街区を１とし、右がxの正、上がyの正です。地図は1,155交差点、2,290区間。下絵の目印を近くの交差点に寄せ、隣り合う目印の間をダイクストラ法で探索。各区間の長さに、到着する交差点と下絵の線分との距離を２乗して2.9倍した値を加えました。すでに通った交差点と先の目印を途中で通らないようにしています。
- [歩く位置](work/trace.csv)は角の手前と先を２次ベジェ曲線で結んだ1,378点で、列は累積距離、x、yの順です。[Blenderモデル](work/street.blend) ／ [立体化のコード](source/redcord.py) ／ [描画用の形状](work/street.npz)。閉じた線に半径0.077街区の14角形を並べ、1,377個の輪をつないで作りました。末尾は最初の輪につなぎます。
- [町と散歩人](source/blocks.py) ／ [部品のデータ](work/town.npz) ／ [動き](source/motion.py) ／ [各コマの値](work/cues.csv)。胴体、顔、両腕と両脚を動かし、足元と赤い線の先を同じ進み具合に合わせます。早送り時は足踏みの周期に上限を設け、カメラの中心は前後の位置を使って滑らかにしています。
- [描画](source/city.py) ／ [頂点](source/city.vert) ／ [陰影](source/city.frag) ／ [合成](source/film.py)。画面内の足元の位置は左上を原点とするピクセルです。真上に着いてから赤い線を太く縁取り、目と鼻、首輪を描きました。犬のしっぽだけを最後に振っています。
- [音](source/mix.py)。足音は歩行の周期と合わせました。口笛と弦の旋律は本作用に作曲。犬の鳴き声は高さを急に変えた倍音とノイズを重ねた合成音です。

構成と台本、CGと音の制作コードに生成AIを使用しました。音楽と効果音はこの作品用に合成し、解説にはIrodori-TTSの男性声Bを使いました。 書体は Noto Sans JP（SIL Open Font License 1.1）。書体、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、Blender 5.3.1、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. 地図・軌跡・形状・動きの表を同梱しています。すべて作り直す場合は別の空の作業先に source をコピーし、python source/walk.py、blender --background --factory-startup --python-exit-code 1 --python source/redcord.py、python source/blocks.py、python source/motion.py の順で実行。既存の street.blend があると立体化は停止します。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。採用したWAVを同梱しています。音声を作り直す場合は空の音声作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。動画の容量調整は制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [14, 111, 281, 446, 541, 604] コマ（0始まり）。歩き始め、前足、しっぽ、出発点付近、真上から見た軌跡、目と首輪を加えた犬です。
- [地図](work/walk.json) ／ [ひも](work/redcord.json) ／ [町](work/town.json) ／ [歩行](work/motion.json)。全81区間が街路に存在し、出発点と終点以外の交差点の重複はありません。角を丸めた中心線から通った道までの最大のずれは0.03625街区です。立体モデルの頂点から半径分を引き、中心線の同じ進度の位置と比べた差は最大0.0000032街区でした。
- [画面と音の照合](alignment.json)。歩き始めから447コマまで、赤い帽子を投影した位置の近くに赤い画素があることを確認。541コマで1,378点中1,378点の３ピクセル以内に赤線がありました。604コマは首輪や鼻などが重なり、同じ条件で1,324点でした。
- [効果音](work/events.wav) の強い周波数の位相差を、57回の歩行音は開始から64、92、121ミリ秒、それ以外の音は84、150、220、340ミリ秒の範囲で測定。各箇所で得たずれの絶対値の中央値を比較すると、70か所で最大0サンプル。解説８行を前後10ミリ秒の範囲で相互相関で確認し、最大0サンプルでした。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.335（0〜255）、音の境界の差は 1.05e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
