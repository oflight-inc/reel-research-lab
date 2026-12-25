# 第155回　本物が、マス目に落ちる

資料「15 道具の組み合わせ」20番。みかんが方眼の台に落ちると、皮もへたも四角になりました。
850個の立方体が、ことこと音を立てながらひとかたまりで転がります。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 19.39 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 22.45 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [声](voice.csv) ／ [作り方の字幕](making.srt)


## みかんと転がりの設計

みかんも台もCGです。実物の3Dスキャンや実写撮影は行わず、コードで形と動きを作りました。包装や商品画像は使っていません。音楽と効果音はこの作品のために合成しました。

- [形の式](source/orange.py) ／ [マスの位置と色](work/cells.csv) ／ [正面と中央断面](work/profile.png) ／ [計算記録](work/orange.json)。原点は果実の中央、上がY軸、カメラ側がZ軸です。半径を約1として縦横奥行き0.16ごとにマスの中心を置き、その位置で内外を判定。i、j、kにそれぞれ0.16を掛けた値が立体内の位置です。緑が 7 個、オレンジが 843 個です。
- [立体の生成](source/mesh.py) ／ [形状と配置](work/mesh.npz) ／ [表面の描画](source/fruit.frag)。皮の凹凸に沿って光の反射を変え、へたを５方向に広げました。マスに切り替わる高さを変えて、全11段が順番に現れるようにしています。
- [転がる輪郭](work/profile.csv) ／ [回転と移動の表](work/rolling.csv) ／ [角度とカメラ](source/motion.py)。台に沿う方向を横軸として、時計回りに回したときにいちばん下に来る角で支えます。同じ角が支点の間、その点の横位置を保つようにしました。中心が進む距離は台からの高さを回転角について積分して求めています。２回転の移動量は 12.540514 で、輪郭の周長の２倍です。
- [台と背景](source/deck.frag) ／ [画面の合成](source/film.py) ／ [本編の位置表](work/positions.csv)。台とみかんに同じ傾きを与え、カメラが移動に追いつくようにしました。解説では角の位置を画面の座標に直して赤い点で示しています。
- [音の合成](source/mix.py) ／ [段が変わる時刻](work/layers.csv) ／ [支点が変わる時刻](work/impacts.csv)。マスの段ごとに高さの違う音を当てて、転がる間は角の切り替わりに合わせて打音を加えました。

構成、台本、制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。 書体は Noto Sans JP。フォント、話者データ、モデルの重み、アプリ本体は同梱していません。

## 再制作

納品先の外に空の作業場所を用意し、source と work をコピーします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、FFmpeg、FFprobe、上記の書体を使用。REEL_ROOT に制作リポジトリの絶対パスを設定し、描画と検査に video-tools/studio13/core/Scripts/python.exe を使います。

1. python source/orange.py、python source/mesh.py、python source/motion.py を順に実行します。同梱の形状と動きの表を使う場合は省略できます。
2. python source/film.py all で本編、解説、表紙を描き、python source/mix.py で音を合成。解説の採用音声を同梱しています。再生成する場合は空の音声作業先で制作リポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2 です。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使います。python source/pack.py で検査済みの納品形を output に作ります。

## 検査記録

- [比較画像](../frames/comparison/compare.png) は左上から順に [48, 145, 235, 389, 499, 620] コマ（0始まり）。着地、立方体への切り替え、へた、１周目、２周目、丸い形です。
- [検査コード](source/validate.py) ／ [照合記録](alignment.json)。２周分の 181 コマを両端込みで確認しました。角の丸みを付ける前の接地誤差は最大 6.16e-08、同じ角が支点の間の横ずれは最大 3.27e-08 です。単位は形を作るときと同じです。角を丸めた描画用の頂点と台の間には画面換算で最大 0.964 ピクセルの隙間があります。
- 解説の支点マーカーを 120 コマで照合しました。着地１回、段の切り替え 22 回、角の切り替え 28 回で復号した音のずれは最大 0 サンプル、解説８行は最大 0 サンプルです。
- 全1680コマを180×320で元の連番と比較。冒頭と末尾は書き出し前の画像が一致し、復号後の平均絶対差は 0.437（0〜255）、音の境界の差は 2.92e-09。[復号検査](checks.json) ／ [実測値とSHA-256](verification.json) ／ [描画時間](composite.json)
