# 第104回　3歩あるくと、3週間たつ部屋

提供資料「15 道具の組み合わせ」107番。登場する部屋と引っ越しは架空です。週ごとの実写撮影と写真からの立体化を、Blenderで作った四つの時点のCGに置き換えました。実在の部屋の写真や個人の記録は使っていません。 実在の家の間取り、名前、写真立ては使っていません。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 41.01 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.31 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [読み上げ](voice.csv) ／ [解説字幕](making.srt)

## 一歩と一週間を重ねる

1. [Blenderで作った部屋](work/weeks.blend) の Moving day シーンで、初日から3週間後までの4時点を一つの座標系にまとめています。[モデルの生成](source/model.py) で床や窓、机、本、荷物、鍵など 476 個の物体を作り、週ごとに見せる物を選びました。窓と柱は常に同じ物体です。荷物の箱は順に0個、2個、7個、0個で、画面外にあるものも含みます。
2. [物体一覧](work/objects.json) の mask は初日から順に1、2、4、8を足した数です。たとえば3なら初日と1週間後、15なら全期間見せます。[立体の描画データ](work/room.npz) は 46,420 枚の三角形で、頂点ごとに部屋の座標XYZ（m）、面法線、表示用RGB、素材番号、mask、物体IDを格納しました。
3. [カメラの動き](source/motion.py) は初日から3週間後まで前に68cmずつ、計2.04m。左右への揺れと上下動を別に加えています。[経路表](positions.csv) と [カメラ配列](work/cameras.npy) は本編の全720コマに対応。初日を0として週の値が整数の間にあるとき、同じフレームで二つの週をそれぞれ同じカメラから描き、前進距離に応じて混ぜます。Blenderの確認表示では近い週の物を表示します。終盤は足を止め、窓台の鍵へ寄り、入口まで時間を戻します。
4. [描画](source/stage.py) は [室内と日差し](source/wall.frag) に四つの週ごとに計算した影と、木の床や机への接地の影を追加します。[仕上げ](source/light.frag) で光の粒や鍵の反射を重ねます。窓の外の空と木も計算で描いています。解説の青地の線はレンダリングした画像の輪郭から作りました。足音の図は着地時点の目印です。
5. [編集](source/film.py) と [音の合成](source/mix.py) は同じ着地時刻を使用。紙、靴音、鳥、鍵の音も合成しました。構成、台本と制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。音楽と効果音はこの作品のために合成しました。 本編に声はありません。書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。外部の画像、映像、音楽、既製の3Dモデルは使っていません。フォント本体や話者モデルは含みません。

## 再制作

納品先の外の新しい作業コピーで project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobe、Windowsの上記可変書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 再描画には収録したモデルをそのまま使えます。モデルから作り直す場合だけ、納品先の外の作業コピーで Blender 5.3.1 を --background --factory-startup -noaudio --python-exit-code 2 --python source/model.py の引数で実行。別の専用プロセスで source/proof.py を同様に実行すると確認用の5コマを出力します。確認表示の材質と照明は簡易版です。
2. python source/film.py all で本編、解説、表紙を描画します。python source/mix.py で音を合成。解説を再合成する場合だけ、空の作業先でリポジトリ既定のPythonから source/voice.py を実行します。設定は take89、steps 20、weight 3.0、style 4.2。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量調整には制作リポジトリの delivery/fit_video.py を使用。source/pack.py は検査後の納品形を output に作成します。

## 検査記録

- [窓の照合図](../frames/comparison/register.png) は左上から右へ初日、1週間後、2週間後、3週間後。同じ視点で各900×900に再描画し、窓の縦の桟2本をそれぞれ高さ2か所で測りました。左右の縁における日付間のずれは最大 0 画素でした。この数値はCG内の位置の確認です。
- [本編の抜き出し](../frames/comparison/compare.png) は左上から [0, 70, 266, 422, 447, 579] コマ目（0始まり）。[検査結果](alignment.json) には、復号した全1680コマと対応する連番を180×320で比較した結果を収録。本編の荷札は7コマで下の段ボールとの明るさの差を、鍵の青いひもは4コマで周囲の木と異なる色の画素数を調べました。各歩の終わりに247Hz以下の低音のピークが直前より大きくなることも確認しました。
- 解説8か所の採用音声と復号後の音を前後10ミリ秒の範囲で照合し、相互相関のピークのずれは最大 0 サンプル。本編の冒頭と末尾の画面の平均絶対差は180×320で 0.595（0〜255）、音の境界の差は 0.00e+00。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に試作や音声合成は含みません。
