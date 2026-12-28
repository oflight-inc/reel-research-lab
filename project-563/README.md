# 噴水の、横顔。　研究ノート 563

本編の8.75〜17.75秒は、金色の魚を中心に一方の端からもう一方へ回り込む。画面の目盛りは写真の位置。魚の背、石の渦巻き、手前の水盤の角が順に重なりを変える。最後に縁を越えて魚に近づき、冒頭の位置に戻る。

- 本編は25秒。AI音声なし。有料プロモーションなし。写真、復元点群、補間したCG、自作の器楽音と効果音で構成した。
- 作成手順は60秒。Irodori-TTS 男性Bの日本語ナレーションを使用。有料プロモーションなし。Studioの実行画面、同一条件での評価、比較グラフと実際に検出した対応点を収録。
- 研究・評価の記録。YouTube投稿なし。制作支援AIをコード、説明文、音声合成と検証に使用。生成モデルによる風景の描き足しは行っていない。
- 研究ラボの main にある FEEDBACK.md を作業前に確認した。第176〜185回はYouTubeの対象外のまま。第538〜543回は公開済みで再納品なし。

## 写真を増やして何が変わったか

| 指標 | 前回の5枚 | 11枚で復元 | 11枚に追加調整 |
| --- | ---: | ---: | ---: |
| 写真の登録 | 5/5 | 11/11 | 11/11 |
| 復元点 | 13,425 | 23,996 | 23,996 |
| 3枚以上で対応した点 | 7,890 | 14,851 | 14,851 |
| 画像上の観測数 | 41,102 | 88,307 | 88,307 |
| 共通5地点のカメラ中心誤差 | 0.03019% | 0.02809% | 0.02735% |
| 共通5地点の相対回転誤差中央値 | 0.04638° | 0.04246° | 0.04208° |
| 各回の全観測の再投影誤差中央値 | 0.08185 px | 0.12180 px | 0.10804 px |
| 同じ誤差の95パーセンタイル | 0.58947 px | 0.67293 px | 0.68692 px |

位置精度の比較は前回も使った0003〜0007の5地点だけで実施。EPFLの参照値に回転、平行移動、縮尺を合わせ、カメラ中心の二乗平均平方根誤差を5地点の最大間隔で割った。11枚の調整後は5枚版に比べて約9.4％小さい。全11地点を基準とする値は調整前0.01734％、調整後0.01714％。基準の幅が違うため、これを前回との比較には使わなかった。

写真に戻したときの誤差は1536×1024画素で測った。観測集合は5枚版と11枚版で異なる。調整で11枚版の中央値は下がったが、前回を上回り、95パーセンタイルも少し増えた。表面形状の実寸精度は未評価。写真追加による改善をすべての指標に一般化できない。

## 復元と描画

1. EPFL fountain-P11 の0000.png〜0010.pngを、BloodSpatialの公式データセット指定 fountain-11 で取得。前回取得したアーカイブを再利用し、11枚と参照ファイルを照合した。復元に参照姿勢は与えていない。
2. 前回と同じWindows x64版 bsfm.exe を使用した。Ryzen 7 8845HS、8スレッド、OpenBLAS 1スレッド、CPUバックエンド。公式の score.py で合格。4.307秒は復元コマンド単体の1回の実測で、後処理や動画出力は別。
3. 追加工程としてPythonとNumPyでカメラ姿勢と点の位置を同時に9回調整した。全観測を残し、大きな残差の影響を抑えた。重みは 1 / √(1 + (誤差 / 尺度)²)。尺度を0.60から0.15画素に変更。0005の姿勢と基線の長さで座標系を固定。公式採点は復元直後に行い、調整後の指標は同じ定義で別計算した。原本の run.json と cloud.ply は保存。
4. OpenCVで隣接10組を平行化。左右両方向のStereoSGBMで対応を求め、視差の食い違いが1.8画素以上の場所などを除いた。点群の位置と写真の輪郭を利用して奥行きの欠けを補い、各写真から見える面を構成した。補間したサンプルは復元点に数えていない。
5. 画面に映る視点ごとに前後2台分の面を3D空間に投影し、深度と伸びを見ながら合成。OpenGLとRadeon 780Mで描画した。前回の中央写真1枚からの投影に比べ、横から見たときに実際の側面写真を使える。水面、細い装飾、遮蔽境界には補間による伸びや揺れが残り得る。
6. 角度は中央写真を基準とする座標系で、魚の近くに置いた目標点 (-0.17, -0.23, 4.56) から撮影位置への水平方位の差。11枚の推定結果のうち中央5地点は50.44°、全11地点は117.80°。レンズの画角や以前の動画そのものの移動量とは異なる。視点は推定した撮影位置の間を滑らかに補間した。未撮影の背面と360度の視点は対象外。
7. 正面で測った縁の奥行きは約3.41、最後の仮想カメラは3.54。復元座標の相対値で、単位はメートルではない。カメラを縁に近い高さに調整し、水面が伸びる区間を短縮。点群から写真への変化を徐々に重ねた。
8. 目盛り、字幕、光の走査、図解を合成。自作のベル、低音、11回のシャッター、水滴音を使用。外部楽曲なし。日本語解説の話者はtake89、20ステップ、weight 3.0、style 4.2。全12区間で読みと間を個別に調整した。

## 制作PCで見る

制作フォルダー 143-arc の open-studio.cmd を開くと、調整後の11枚版が立ち上がる。Studio用には点と姿勢を単眼リグの形式に変換した。検査モードで新規読込、再読込とも11地点・23,996点・88,307観測を確認。Studioは検査に使用し、動画用のカメラと描画は別途実装した。

## 再現

source を新しい 143-arc フォルダーへ複製する。第562回の制作フォルダー 142-fountain を同じ階層に置く。既存の結果を上書きしないよう、solve.py は runs/eleven があれば停止する。第562回がない場合は、[固定版のソース](https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419) と第562回の手順に従って、142-fountain/bloodspatial にビルドと5枚版の採点まで準備する。必要な環境はWindows、Python 3.13、NumPy、OpenCV 5.1のximgproc、ModernGL、glcontext、Pillow、FFmpeg、ffprobe。フォントはWindowsのNoto Serif JP、Noto Sans JP、Consolas、Arial、Georgia。

~~~powershell
Push-Location ../142-fountain/bloodspatial
python datasets/fetch.py fountain-11
Pop-Location
python solve.py
python refine.py
python stereo.py
python depth.py
python inspection.py
../142-fountain/bloodspatial/bin/studio.exe runs/studio-fountain --viewer cpu --backend cpu --smoke runs/reopen
python mix.py
python film.py full
python lesson.py full
python review.py
python review.py making
python audit.py
~~~

- solve.py が実行する復元の設定は datasets/fountain-11.json、入力は datasets/local/fountain-11/images、オプションは --backend cpu。公式採点では --dataset fountain-11 を指定する。
- 書き出しは work/video.mp4 と work/making.mp4。音声は収録済みの voice/*.wav で再編集可能。再合成用の say.py は既存の制作PCのIrodori環境を利用する。モデルと話者データは非同梱。
- source/records 内に、公式の集計結果、調整値の評価、撮影範囲、ループの検査結果を記録した。映像の実測値とSHA-256は verification.json に収録。撮影素材、元点群、参照姿勢やキャッシュは研究用の手元環境で保管し、納品には含めていない。

## 出典

[EPFL fountain-P11](https://documents.epfl.ch/groups/c/cv/cvlab-unit/www/data/multiview/modelFountain.html) を研究・評価に使用。C. Strecha, W. von Hansen, L. Van Gool, P. Fua, U. Thoennessen, “On Benchmarking Camera Calibration and Multi-View Stereo for High Resolution Imagery”, CVPR 2008.

[BloodSpatial](https://github.com/Skeegan123/bloodspatial) はMITライセンス。写真の利用条件はEPFLに従う。[Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) をローカルで使用。関連ライセンスは licenses に収録。
