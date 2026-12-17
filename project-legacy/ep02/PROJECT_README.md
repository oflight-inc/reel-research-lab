# 星空クリームソーダ　制作ノート

[手順編を再生](making.mp4)　36秒 ／ 音楽と効果音、日本語字幕付き。ナレーションなし

星の落下と液面の上昇を重ね、別々に描いた素材から一杯のソーダができる過程をどう見せるか。

## 記録

本編は 1080×1920 / 12秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ。本編は全編ナレーションなしです。どちらにも有料プロモーションはありません。

| 工程 | 作業内容 |
| --- | --- |
| Illustratorで描く | 夜景とグラス、アイスなどを813本のパスと7つのレイヤーで描き、同じ大きさの透過PNGに分けます。 |
| Photoshopで光を足す | 反射の複製を11 pxぼかし、スクリーン90％で重ねます。夜景の粒状感を加えて12レイヤーのPSDに保存します。 |
| 液面と着地を動かす | Pythonで星を降らせながら液面を上げ、5.5秒にアイス、7.3秒にさくらんぼを着地させます。 |
| Premiere Proで編集する | 5カットを並べ、音楽と炭酸の音を別トラックに配置します。書き出し後に音声冒頭の1,024サンプルのずれを補正します。 |

## 出典と制作素材

イラスト、音楽、効果音は本作のために制作しました。手順編には制作中のAdobeアプリの画面を使用しています。

## 制作ファイルの使い方

[source](source/) 以下に元のフォルダー構成を残しています。作り直すときは source のコピーを用意し、その中でPowerShellを開いてください。同名の作業ファイルが更新されます。制作環境はWindows、Python 3.13、NumPy、Pillow、FFmpeg、ffprobeです。アプリ本体とフォントは同梱していません。

## 編集データ

[Illustratorの原画](source/art/StarSoda.ai) ・ [Photoshopのレイヤー](source/art/StarSoda.psd) ・ [Premiere Proのプロジェクト](source/edit/StarSoda.prproj)

Premiere Pro 2027で保存した2シーケンスが入っています。納品用コピーでは制作者のPCのユーザー名を置換し、XML内の素材パスを相対化しました。移動後にリンクの確認が出たら [media](source/media/) を指定してください。プロジェクトの再読込が難しい場合は下記のXML経由でも編集できます。

| シーケンス | 映像 | 音楽 A1 | 効果音 A2 |
| --- | --- | --- | --- |
| [StarSoda_12s](source/edit/StarSoda_12s.xml) | 5カット | main_Music.wav | main_Sparkles.wav |
| [Soda_Making_36s](source/edit/Soda_Making_36s.xml) | 3秒 × 12 | lesson_Music.wav | lesson_Sparkles.wav |


### 制作の順序

1. Illustratorの「ファイル → スクリプト → その他のスクリプト」で [01_draw.jsx](source/01_draw.jsx) を実行します。
2. Photoshopの「ファイル → スクリプト → 参照」で [02_glow.jsx](source/02_glow.jsx) を実行します。既存の art を使う場合は1、2を省けます。
3. 以下を順番に実行します。motion.py は本編用の映像、timeline.py は音声と編集用XML、lesson.py は手順編の映像とXMLを生成します。shots は手順編に実際に映る範囲だけを元の座標に残しています。字幕は lesson.py の segments で変更できます。

~~~powershell
python motion.py
python timeline.py
python lesson.py
~~~

4. Premiere Proで edit のXMLを読み込み、音声が空の場合は表のWAVを同じ開始位置に置きます。H.264の1080×1920、30 fpsで edit/StarSoda_12s.mp4 と edit/Soda_Making_36s.mp4 に書き出します。
5. 元と同じ尺・音源の再現時に限り、python publish.py で音声冒頭と音量を調整します。出力先はローカルの output です。音楽や長さを変えた場合はPremiereの出力を使います。

[制作時の音声と映像の照合記録](source/work/quality.json) に、補正量と映像ストリームのハッシュを残しています。

## 検証結果

| 対象 | 映像フレーム数 | 音量（LUFS） | トゥルーピーク（dBTP） |
| --- | --- | --- | --- |
| 本編 | 360 | -15.5 | -1.4 |
| 手順編 | 1080 | -16.4 | -1.4 |

| 計測対象 | 時間 |
| --- | --- |
| 納品時の本編全編デコード検査 | 0.732秒 |
| 納品時の手順編全編デコード検査 | 1.178秒 |
| 納品時の代表フレーム5枚の抽出 | 1.431秒 |

制作全体の作業時間は計測していません。納品時の秒数は今回の検査に要した実測値です。[検査記録とSHA-256](verification.json) には本編と手順編の音声の申告を分けて保存しています。

## 次に検証する点

光や泡と字幕は各クリップに描き込んでいます。文言や位置を変える場合は該当カットの再生成が必要です。
