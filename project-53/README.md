# 第53回　銀河発、東京行き。

| ファイル | 内容 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| ../video.mp4 | 本編36秒。音楽と効果音のみ | なし | なし |
| making.mp4 | 制作解説58秒。YouTube用の原稿は ../episode.json | あり。Irodori-TTS 男性B | なし |

両方とも1080×1920、30 fps、H.264、AACステレオ48 kHz。検査結果とSHA-256は [verification.json](verification.json) に収録しました。配信前に [出典と利用条件](source/credits.md) を確認してください。収益化や営利利用の許諾は取得していません。

## 実際に撮ったもの

- Windows環境の国立天文台 Mitaka v1.7.4a 軽量版。付属の mitaka32_VC.exe で番組の初期化時に撮影用のシーケンスを開始し、OutputFrames で計324枚を保存しました。1回目は216×384で240枚、2回目は270×480で84枚。天体の向きや明るさを比較し、演出に合う画像を選びました。時刻は2021年2月27日の正午ごろ（日本時間）に設定しています。
- この版では連番の一部を選択し、編集工程でズーム・回転・光の軌跡を追加して30 fpsに仕上げています。画角別の指定は diag07.mcd と angles08.mcd、使用画像の指定は survey.cjs にあります。高解像度の全行程の連番は未使用です。拡大時には輪郭や模様が柔らかくなります。
- 約24秒で国土地理院「全国最新写真（シームレス）」に接続。Z9〜17の257タイルを取得し、東京駅の構内を基準に各ズーム段階の中心を計算。Z17換算で左へ107 px、上へ18 px寄せ、丸の内駅舎の屋根にマーカーを置きました。表示は北緯35.6814度・東経139.7660度の概算です。終盤はわずかに回転しているため、画面の真上は真北からずれます。
- 実際の宇宙船の航路や速度を説明する作品ではありません。星の流れ、移動時間、カット順は演出です。静止画は複数時期のデータです。

## 再現方法

納品版はそのまま保存し、別の新規フォルダーに source ディレクトリをコピーして作業します。Windows、Python 3.13、NumPy、SciPy、Pillow、Node.js 22、@napi-rs/canvas 0.1.80、FFmpeg・FFprobe 9、curl を使用。フォントは游明朝、游ゴシック、Bahnschrift。Nodeの依存はコピー先の作業ルートに配置します。以下はその作業ルートから実行します。

1. [Mitaka 公式配布ページ](https://4d2u.nao.ac.jp/mitaka/download/) で利用規定を確認し、専用の新しいコピーを bin/mitaka に展開します。もとの番組設定、テクスチャ、天体データは配布物に含めていません。
2. `python source/replay.py diag07` で、このコピーの programs/default_commands.mcd に撮影用の設定を追加します。元設定は default_commands.original に保管されます。bin/mitaka を作業ディレクトリにして mitaka32_VC.exe を開くと自動撮影後に終了します。続いて `python source/replay.py angles08` を実行し、同じ方法で2回目を撮影します。撮影後は専用コピーの default_commands.original を default_commands.mcd に戻すと通常の動作に戻ります。
3. `python source/proof.py` は撮影画像を検査します。先に work フォルダーを作ってください。`python source/tiles.py` で国土地理院の画像を取得し、work/tokyo に配置します。タイルが更新されると結果も変わります。
4. `python source/score.py` と `python source/mix.py` で音楽・効果音と同梱の声を合成します。声を再生成する場合に限り、先に IRODORI_HOME にモデルとローカル環境を指定し、`python source/voiceover.py` を実行します。設定は take89、steps 20、weight 3.0、style 4.2。モデル本体は含みません。
5. PowerShell で `$env:PREVIEW_324='1'` を設定し、`node --expose-gc source/render.cjs main`、`node --expose-gc source/render.cjs making`、`node source/cover.cjs` の順に実行します。main が作る文字合成前のフレームを making と cover が参照します。
6. `python source/mux.py exports` で未使用の exports に2本を出力し、`python source/verify.py exports` で検査します。保存済みの検査結果とは環境によって差が生じます。

撮影設定と編集スクリプトのほか、音声ファイル、地図取得手順、カメラ別の撮影集計、書き出し実測値を source に収録しています。Mitakaの起動、納品、公開は別々の操作です。
