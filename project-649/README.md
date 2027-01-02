# 第649回　AI物理演算とBlender標準クロスの対決

同じ球に赤と白の布を落とし、NeDOとBlender標準クロスを上下に並べました。
停止から１秒後、白い布の角はどこにあるでしょう。

|ファイル|AI音声|有料プロモーション|
|---|---|---|
|video.mp4（20秒）|なし|なし|
|project/making.mp4（45秒）|Irodori-TTS 男性B|なし|

## 見どころと測り方

停止から１秒後の白い角のずれは、上のNeDOで24.5cm、下の標準クロスで46.6cm。106コマの計算時間はそれぞれ28.1秒、7.4秒でした。材質や接触設定は個別で、初期化・描画・検査を除く１回ずつの実測です。一般的な性能の順位を示すものではありません。
ずれは停止時の位置と観測時の位置を結ぶ３次元の直線距離です。輪が起点、丸い点が追跡位置です。映像はスロー再生と再演を含みます。

前回の球の軌道、２枚の寸法、初期配置、重力を共通にして、標準クロスの結果を追加。両方の画面を同じカメラと時刻で同期しました。

2027年1月2日、Windows x64とBlender 5.3.1で計測。NeDO Neural Physics 1.7.0のCPU実装と同梱の2026-12-05重みを使用。半径45cmの球を右へ42cm動かし、31〜61コマで回転・移動。61コマを停止の起点とし、各布の頂点0の３次元座標を追跡しています。シーンの物差しは1単位1m、重力は9.81m/s²。３０コマ毎秒です。
対照の標準クロスは同じ初期位置の２面を非接続のまま１個のメッシュにし、自己衝突をオンにしています。質量や摩擦、剛性は互換性がなく、完全に同じ物性を設定した試験ではありません。
初期化、コマごとの計算、描画は別工程です。計算時間には座標の取り出しも含みます。１回の測定であり再実行で変わります。台本での数字は概数です。

## ファイル

- source/N9/motion.blend は軌道をシェイプキーで保存した確認用シーンです。拡張なしでも再生できるようにした簡易材質版。上下の配置は見比べるためにずらしています。 本編の織り模様、光、カメラは stage.js、レイアウトは edit.py で再現します。
- source の npz に計算した頂点と球の位置・角度を全コマ保存。対応する json に実測と布同士の面の交差数を収録しました。samples は先頭0のコマ番号、面の交差ペア数、理想球までの符号付きすき間mmです。
- 表示用は25×25の座標を73×73に補間。audit3d.py で描画用メッシュと球の三角形を整数106時点・中間105時点で検査。球はBlenderの同じ多面体で、数学上の完全な球との差は別に記録しました。交差検査は計算時の106コマと描画用メッシュの整数・半コマ時点で実施。時刻間の連続的な非交差は保証していません。
- verification.json に全編復号、実測尺、音量、比較値、SHA-256を記録。frames は本編と解説のサンプルで番号は0始まりです。

## 再現方法

制作ファイルは別の作業用フォルダーへ複製し、その中のsourceで実行します。Windows、Blender 5.3.1、Python 3.13、NumPy、OpenCV、Pillow、FFmpeg、ffprobe、Noto Sans JP・Noto Serif JPの可変フォント、Consolas、Arial、Node.js、Chrome、playwright-core、three@0.187.0 を使用。Node依存は作業用sourceのnode_modulesから読みます。Blenderは新規のバックグラウンド起動で使用してください。

保存済みの座標から映像を作るコマンドです。音声は収録済みのWAVを使用します。

```text
python prep.py duo control
blender -b -P audit3d.py -- duo control
node shoot.cjs duo.front.slow duo.orbit.slow control.front.slow control.orbit.slow duo.detail.slow duo.mesh.full control.detail.slow control.mesh.full duo.track.slow.45.100 control.track.slow.45.100
python edit.py N9
```

計算からやり直す場合のみ、NeDO拡張を有効にし、上の工程の前に次を実行してください。計測の変化に応じて plan.txt と字幕・音声の数値も見直します。

```text
blender -b -P bake.py -- duo 25 duo
blender -b -P bake.py -- cloth 25 control
blender -b -P assemble.py -- N9
```

布と球は自作の3DCGです。解説音声はIrodori-TTS 男性B。音楽と効果音はこの映像用に合成しました。 AIは構成・台本・コード制作の補助、NeDOの布の計算、解説の音声合成に使用。人の実写や借用映像は使っていません。声は take89、steps 20、weight 3.0、style 4.2。利用条件は licenses/Irodori。拡張、学習済み重み、話者データ、ライブラリ本体は同梱していません。

NeDOの研究紹介 https://zhoujingyu.com/nedo/
Blender用拡張 NeDO Neural Physics 1.7.0 https://github.com/Ni-zav/nedo-blender/releases/tag/v1.7.0
