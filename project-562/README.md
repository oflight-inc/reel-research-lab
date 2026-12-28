# 写真の、奥へ。　研究ノート 562

写真に写っていなかった奥行きを、別の角度から撮った写真でどこまで推定できるか。手前の水盤が画面の外へ流れていく間、奥の金色の魚は中央近くに残る。まず本編の13〜18秒を見てから、解説の25〜30秒で上から見た位置関係を確かめてほしい。

## 収録内容

- 本編は20秒。AI音声なし。有料プロモーションなし。写真から求めた点群と、その間を補ったCGを使用。
- 作成手順は50秒。日本語ナレーションにIrodori-TTS 男性Bを使用。有料プロモーションなし。Studioの画面は実行結果で、視点移動は別途レンダリングした。
- 研究・評価用の記録。YouTubeへの投稿依頼はなし。EPFLの元写真やカメラ参照ファイル、作業用の点群は同梱していない。
- main の FEEDBACK.md を確認。第176〜185回の作り直し版はYouTube掲載対象外のまま維持。

## 測定と表現

| 評価項目 | 今回の結果 |
| --- | --- |
| 入力 | fountain-P11 の 0003.png から 0007.png まで。公式サンプル指定の5枚。取得時に写真と参照ファイルを照合 |
| 作業画像 | 3072×2048 を縦横半分の1536×1024に縮小 |
| 復元 | bsfm.exe、CPU、8スレッド。OpenBLASは1スレッド。GPUマッチング0組 |
| 撮影位置 | 5地点をすべて登録。41,102観測から13,425点。うち7,890点は3画像以上に対応 |
| 再投影誤差 | 中央値0.081850 px、95パーセンタイル0.589466 px。処理画像上の距離 |
| 参照姿勢との比較 | 相対回転誤差の中央値0.04638度。整列後のカメラ中心のRMSEは撮影範囲に対して約0.0302％ |
| 実行時間 | 復元コマンド1回の実測0.9224762秒。取得、ビルド、採点、Studio起動、動画出力は別 |
| 動作環境 | Windows x64、Ryzen 7 8845HS。動画の描画はRadeon 780M、OpenGL |
| 検査 | score.py 合格。全観測の再投影を別計算し、PLYとJSONの座標・色、Studioでの再読込を確認 |

公式の参照姿勢は採点時にのみ使用。上の誤差は画像の特徴点とカメラ姿勢についての値で、肉眼で捉えにくい凹凸や水面の正確さは保証しない。写真に写らない裏側、実寸、360度の見回し、X5動画の処理は評価の範囲外。

本編の発光する粒は13,425点の座標をそのまま使い、色と大きさを演出した。カメラに入る点だけが画面に映る。表面は別工程で作った。0005.png の画面内に投影して外れ値を除き、13,024点に対し、石の縁・壁・床などの境界を補う782サンプルを用意。近接点を整理してドロネー三角形分割を行い、27,344面に写真を投影した。補助サンプルは復元点数に含めていない。水盤の縁の上下を分けてつなぎ、引き伸ばしが見えやすい水面を少しぼかした。周辺の細部にはわずかな伸びが残る。点群を大きく回り込む場面と、写真投影後の小さな横移動を分けた。

## 手元のPCで開く

制作フォルダー 142-fountain にある open-studio.cmd を使う。Windows版Studioが runs/studio-fountain を開く。元の結果は bloodspatial/runs/fountain、閲覧用の複製は runs/preview-data に保存した。Studioの --smoke で初回表示と再読込を検査した。対話操作や別の撮影データでの再計算は未検証。

## 新規作業フォルダーで再現する手順

source の中身を新しい作業用フォルダーにコピーして使用。実行済みの作業フォルダーには重ねない。Git、PowerShell 7、VS 2022 x64 C++ Build Tools、Windows SDK、ClangとLLD 21.1.8、Python 3.13、FFmpegとffprobeを使用した。LLVMは作業用 tools/llvm/bin またはPATHから実行できるようにする。ビルドには公式の固定バージョンのBlood 0.0.22とOpenBLAS 0.3.34を使用。PythonにはNumPy、OpenCV、Pillow、ModernGL、glcontextが必要で、フォントはWindowsのNoto Sans JP、Noto Serif JP、Consolas、Arial、Georgiaを参照。ライセンス確認後に元データを取得する。

~~~powershell
git clone https://github.com/Skeegan123/bloodspatial.git
git -C bloodspatial checkout --detach 113bd5c733cf5bb938fff953de84e72d80ae7419
pwsh -File bloodspatial/tools/ci/install-windows.ps1 -Destination bloodspatial/.blood/windows
pwsh -File build.ps1
Push-Location bloodspatial
python datasets/fetch.py
Pop-Location
pwsh -File solve.ps1
python inspection.py
.\bloodspatial\bin\studio.exe bloodspatial/runs/studio-fountain --viewer cpu --backend cpu --smoke bloodspatial/runs/reopen
python scene.py
python audit.py
python mix.py
python film.py
python film.py full
python lesson.py
python lesson.py full
~~~

- build.ps1 は blood check の後、bsfm.main と studio.main を個別にリリースビルドする。solve.ps1 は今回実行したCPU計測と公式採点を再現するスクリプト。再測定の結果が変わった場合は、動画内の測定値を新しい結果に合わせてから再利用する。
- inspection.py は通常写真用の結果をStudioの単眼リグ用の形式に変換。中央投影と同じ xi=0、歪み0を用い、画像の大きさと観測座標を合わせた。再推定は行わず、元の点とカメラ姿勢を保持した。
- scene.py は点群と面を作り、film.py は視点と走査光、lesson.py は実際の観測ペア、撮影位置の図、検査画面、字幕を担当。出力は work/video.mp4 と work/making.mp4。アニメーションの写真投影はStudioの画面録画とは別に作った。
- 音は mix.py と synth.py で生成。自作の倍音、シャッター、空気音、水滴を合成し、実録の噴水音は使っていない。外部楽曲は不使用。voice 内のナレーション10本で再編集できる。再合成する場合の say.py は制作PCの既存Irodori環境を参照。take89、20ステップ、weight 3.0、style 4.2。モデル重みや話者データは同梱していない。
- source/checks.json と source/fountain-score.json に実測結果、verification.json に2本の全編復号結果とハッシュを収録。制作支援AIはコード、文案、検証に使用。風景の生成AI補完は行っていない。

## 出典

[EPFL fountain-P11](https://documents.epfl.ch/groups/c/cv/cvlab-unit/www/data/multiview/modelFountain.html) を研究・評価に使用。C. Strecha, W. von Hansen, L. Van Gool, P. Fua, U. Thoennessen, “On Benchmarking Camera Calibration and Multi-View Stereo for High Resolution Imagery”, CVPR 2008.

[BloodSpatial](https://github.com/Skeegan123/bloodspatial/tree/113bd5c733cf5bb938fff953de84e72d80ae7419) はMITライセンス。[Studioのビルド手順](https://github.com/Skeegan123/bloodspatial/blob/113bd5c733cf5bb938fff953de84e72d80ae7419/apps/studio/README.md) と同じソース版を使用。写真の利用条件はEPFLに従う。音声は [Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) のローカル推論。関連するライセンスは licenses に保存。
