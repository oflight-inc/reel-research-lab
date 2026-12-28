# 第581回　写真を何枚まで減らせる？

## 本編　26秒

台詞なし。自作の音楽と効果音。全編に研究・評価映像の表示とEPFLの出典。

BloodSpatialのCPU版で中央の写真を残し、11枚から2枚まで1枚ずつ減らして10回復元しました。11枚では23,996点、5枚では13,425点、2枚では6,843点が得られました。

- 0.0秒　写真を何枚まで減らせる？
- 4.3秒　両端から外す
- 8.7秒　どこまで残る？
- 13.0秒　もう少し減らす
- 17.3秒　一枚ずつ、さらに減らす
- 21.7秒　実測結果

## 作成手順　30秒

Irodori-TTS 男性Bによる日本語ナレーション。

### 0〜5秒　写真を減らす

同じ噴水の写真を、一枚ずつ減らしてみました。

### 5〜10秒　中央の写真を残す

真ん中を残しながら、両端の写真を順に外します。

### 10〜15秒　毎回、復元し直す

枚数を変えるたびに、立体の点を作り直しました。

### 15〜20秒　同じ場所から見る

真ん中のカメラから、それぞれの点を見比べます。

### 20〜25秒　比べるのは点の数

数が減った場所では、細かい模様がまばらになります。

### 25〜30秒　どこまで残るか

最後は二枚です。できた点の数を比べてみましょう。

## 出典

EPFL fountain-P11（研究・評価用）
https://documents.epfl.ch/groups/c/cv/cvlab-unit/www/data/multiview/modelFountain.html
C. Strecha, W. von Hansen, L. Van Gool, P. Fua, U. Thoennessen, “On Benchmarking Camera Calibration and Multi-View Stereo for High Resolution Imagery”, CVPR 2008.
BloodSpatial / Skeegan123（MIT）
https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419
