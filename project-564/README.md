# 第564回　水鏡の向こうへ。

水面に魚の影が現れたら、奥の壁に目を移してみてください。金色の彫刻を左右から眺め、最後は石の縁を越えて魚の目の前まで戻ります。

## 2本の映像

| ファイル | 内容 | 音声・制作 | 有料プロモーション |
|---|---|---|---|
| video.mp4 | 本編25秒、縦1080×1920、30fps | 新たに合成したベル、持続音、水滴と水音。ナレーションなし、AI音声なし | なし |
| project/making.mp4 | 作成手順60秒、同じ画面仕様 | Irodori-TTS 男性Bの日本語ナレーションを使用。AI音声あり | なし |

両方に出典を表示。写真から奥行きを推定し、視点間をCGで補間した研究・評価映像。水面と反射は演出。AIはコード、構成、台本、検証を補助し、解説では音声合成にも使用した。写真や彫刻の模様は生成AIで作り替えていない。投稿は行っていない。FEEDBACK.md を確認し、既存回の公開状態には変更を加えていない。

## 写真のどの点を測ったか

第563回でBloodSpatialのCPU版が処理した11枚の写真と、そこから得た点群を使用。再投影誤差は、3Dの点をカメラのレンズと姿勢に従って写真に戻した位置と、元の観測位置とのユークリッド距離。単位は処理画像（1536×1024）の画素。動画のピクセル数、実寸精度、水面の正しさを示すものではない。

| 測定対象 | 前回の11枚 | 今回の11枚 |
|---|---:|---:|
| 登録カメラ / 点 / 観測 | 11 / 23,996 / 88,307 | 11 / 23,996 / 88,307 |
| 再投影誤差の中央値 | 0.108036 | 0.079825 |
| 75％点 | 0.220221 | 0.279185 |
| 95％点 | 0.686923 | 0.683294 |
| 99％点 | 1.148187 | 0.944536 |
| 二乗平均平方根 | 0.298646 | 0.294944 |
| 3枚以上で観測した点に限った中央値 | 0.118054 | 0.124473 |
| カメラ中心の位置誤差 / 全11地点の最大間隔 | 0.01714% | 0.01645% |

第562回の5枚版の中央値は0.081850画素。5枚と11枚では写真も観測の集合も異なる。今回の判定は全観測の中央値が0.082画素以下という条件に対するもの。すべての点がこの値に収まるわけではない。75％点と、3枚以上で観測した点に限る中央値は増えた。新しい写真での汎化性能の試験は行っていない。

1. 11枚分の元の画像番号、点番号、観測位置、順序、内部パラメーターを固定した。第563回の追加調整済みの姿勢と点を出発点に、誤差に応じて重みを連続的に変えながら19回更新。公式の参照姿勢は評価にだけ使った。
2. この段階では中央値0.06489画素だが、95％点が0.831画素、二乗平均平方根が0.352画素に増えた。そこでカメラを固定し、大きなずれにも重みを残して点をさらに15回計算した。比較の数値は調整の重みを掛けずに集計した。
3. BloodSpatialの評価スクリプトで調整後のrun.jsonを採点。別途、書き出したcloud.plyの座標を使い、投影位置を計算し直した。元の観測との全件一致も検査。Windows版StudioのCPU表示用に形式を変換し、保存したプロジェクトを開き直して11視点、23,996点、88,307観測を確認した。
4. 隣り合う写真10組の左右の視差から奥行きを合成。彫刻の周辺では画像上の角を隣の写真まで追い、元の画像に戻したときのずれで選別。近傍の輪郭に沿って奥行きを微調整した。最終の局所補正に使わなかった5,463組で、予測した位置と追跡した位置の差の中央値が0.366から0.329画素、95％点は1.758から1.467画素になった。同じ写真から選んだ対応のため、独立した正解データとの比較ではない。斜めに見た細い突起と隠れていた面には一部にじみが残る。
5. 写真0002、0005、0008で水盤の内外の角を6つずつ手で指定。三角測量と共通の平面で石の縁を固定し、その内側に波と中央の写真の反射を描いた。実際の水位、色や波の動きは測定していない。
6. 11視点に沿ってカメラを動かし、位置と焦点距離を周期的に平滑化。本編は1コマ内で時刻をずらして2回描画。魚を中心に見たカメラの方位の幅は115.10度。22.2秒で手前の内縁を越える。25秒で視点と波の位相が戻る。音は冒頭と末尾で短くフェードする。

## 再現手順

研究用の写真、復元データ、実行ファイル、学習済みモデルは再配布しない。制作PCでの作業場所は 144-ripple。複製して試すときは source の中身を新しい作業フォルダーに置く。第562回の 142-fountain と第563回の 143-arc を同じ階層に用意する。各回で案内した固定版のビルドとデータ準備が必要。Windows、Python 3.13、NumPy、OpenCV 5.1（ximgprocを含む）、ModernGL、glcontext、Pillow、FFmpeg、ffprobe、WindowsフォントのNoto Sans JP、Noto Serif JP、Consolas、Arial、Georgiaを使用。

- 142-fountain/bloodspatial 内の bin/bsfm.exe、bin/studio.exe、tools/evaluate、datasets/local/fountain-11 を使用。データ取得コマンドは同リポジトリで python datasets/fetch.py fountain-11。
- 143-arc の runs/eleven/run.json、work/adjusted.npz、work/results.json、work/map00.npz〜map10.npz が必要。未作成なら第563回の手順で solve.py、refine.py、stereo.py、depth.py の順で準備。今回は復元の初期処理を再利用した。
- 処理には制作環境の video-tools/vision/Scripts/python.exe を使用。次の例の python は必要なパッケージが使えるPythonを表す。

```powershell
python adjust.py
python stereo.py
python depth.py
python upgrade.py
python inspection.py
../142-fountain/bloodspatial/bin/studio.exe runs/studio-fountain --viewer cpu --backend cpu --smoke runs/reopen
python mix.py
python film.py full
python lesson.py full
python audit.py
```

- 調整結果は runs/adjusted。Studioでの確認は作業場所の open-studio.cmd から。Studioは調整した点とカメラの確認に使う。動画の水面、反射、写真の補間、カメラの動きは orbit.py、water.glsl、film.py で描く。
- work/video.mp4 と work/making.mp4 が出力先。解説の再編集は声の入った voice/0.wav〜11.wav を使用。再合成には別途、既存のIrodori環境と say.py を使う。話者は take89、steps 20、weight 3.0、style 4.2。
- source/records 内の score.json に公式評価の抜粋、compare.json に調整の途中経過、alignment.json に局所補正の比較、audit.json に再計算とフレーム検査を保存。verification.json は納品動画のサイズ、ハッシュ、音量、形式の実測。時間はこのPCでの各処理1回の計測。

## 出典

[EPFL fountain-P11](https://documents.epfl.ch/groups/c/cv/cvlab-unit/www/data/multiview/modelFountain.html) を研究・評価に使用。C. Strecha, W. von Hansen, L. Van Gool, P. Fua, U. Thoennessen, “On Benchmarking Camera Calibration and Multi-View Stereo for High Resolution Imagery”, CVPR 2008.

[BloodSpatial 固定版](https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419) はMITライセンス。[Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) はローカルで合成。関連するライセンスは project/licenses に収録。
