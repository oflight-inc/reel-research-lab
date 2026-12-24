# コマ撮り？　机の下の小さな港

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[Blenderシーン](port.blend)　[解説の字幕](making.srt)

| 映像 | 長さ | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。音楽と効果音のみ | なし |
| 作成手順 | 32秒 | あり。Irodori-TTS 男性B | なし |

## 船だけが止まる港

提供資料「15 道具の組み合わせ」の72番「コマ撮りに見えて、本物」の候補から港を選びました。3Dプリンターで作った駒を磁石で動かして一度で撮る企画を、Blenderの3Dアニメーションで再現しました。実物の製作や撮影はしていません。磁力・摩擦の計算や、実物の動作を保証する設計図は含みません。

両動画に「仕掛けをCGで再現」と表示。実物の磁石は小さな子の近くに置かず、心臓の機器を使う人の近くでは使用しないでください。手順編の4工程目にも注意を表示しています。

- [動き](source/motion.py) は0から719コマで、[Blender](port.blend) 上では1から720フレームに対応します。0始まりで18、42、66と24コマおきに、最後は642コマ目の位置で動き始めます。一歩は0.30シーン単位。加減速を含む6コマの後、18コマ止まります。最初と最後には余韻を設けました。
- [模型](source/port.py) は船がTug、台がSled、風車がWindmillです。船と台のX位置には同じ値を与え、風車は1コマごとに0.026ラジアン回します。天板の手前から一台のカメラが降り、戻ったところで船と台の動きが同時に見えます。
- [合成](source/film.js) は本編の連番を順番どおり一度ずつ使い、Canvasで見出しと注記を重ねました。手順編では目線を変えられるように、真上から見た図と断面図を用意しました。図の比率と移動の幅は説明用に調整しています。
- [音](source/mix.py) は机の下で波の音が遠ざかり、短いモーター音が手前に来る構成です。27回の移動を位置データから読み、始まりと止まる時刻に音を合わせました。曲、波、カモメ、汽笛、機械音は波形とノイズから合成しました。外部の映像、写真、既存曲、録音は使っていません。
- 台本、構成、制作コードに生成AIを使いました。解説にはIrodori-TTS 男性Bを使用。書体はNoto Sans JP（SIL Open Font License 1.1）。書体ファイル、音声モデル、話者の参照データは同梱していません。

## 確認

- [Blenderでの位置検査](blender-check.json) は720コマ分の船と台の座標を記録。[動きの照合](alignment.json) は、27歩の間隔と風車の回転量、完成版中央の明るさと各コマの元画像の差を確認します。
- [比較](../frames/comparison/f151-f353-f594-f600-f608.png) は左から151、353、594、600、608コマ。船の屋根と台の矢印を目印に、最後の3枚で一歩の前後と停止中を比較できます。同時に映る区間ではカメラの位置と焦点距離から屋根と矢印の位置を求め、復号後の赤と黄色の画素を照合しました。
- [全編検査](checks.json) と [実測値](verification.json) に復号結果、音量、容量とハッシュを収録。render.json は720枚の描画の実測時間を合計したものです。試写や待機時間は含みません。

## 再現する場合

このprojectの複製を使い、環境変数 REEL_ROOT は制作リポジトリのルートに設定。Windows、Blender 5.3.1、Python、NumPy、SciPy、FFmpeg、Node.js、Chrome、studio13のplaywright-core、Noto Sans JPを使用します。Pythonの音声処理と検査にはvideo-tools/studio13/core環境を利用できます。

1. motion.json、port.blend、blender-check.json を work にコピー。作り直す場合は空の作業先で python source/motion.py の後、専用の Blender で blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/port.py を実行します。
2. blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/capture.py で描画。途中から再開する場合はシーンを変更せず同じコマンドで実行します。別のシーンでは作業先を分けてください。
3. node source/frames.cjs all で本編と解説の連番と表紙を合成。python source/mix.py で同梱の音声8本と音楽・効果音を合わせます。声を再生成する場合だけ別の作業先で source/voice.py を実行。設定はtake89、steps 20、weight 3.0、style 4.2です。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に書き出しと検査。python source/pack.py は output に検査用の一式をまとめます。
