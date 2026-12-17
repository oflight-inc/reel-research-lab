# 星空クリームソーダ 3D　制作ノート

[手順編を再生](making.mp4)　36秒 ／ 音楽と効果音、日本語字幕付き。ナレーションなし

同じモチーフで、平面の絵から立体に切り替わる瞬間と、ガラス越しの奥行きをどう伝えるか。

## 記録

本編は 1080×1920 / 12秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ。本編は全編ナレーションなしです。どちらにも有料プロモーションはありません。

| 工程 | 作業内容 |
| --- | --- |
| グラスを成形する | 内壁と外壁を含む断面を縦軸の周りに128分割で回転させます。アイスは球の表面に凹凸をつけ、下の縁に小さな球を26個並べます。 |
| カメラを回す | 4秒間で約90度回り込みます。透明背景の121枚のうち120枚を使い、最後の1枚は終点の確認用に残します。 |
| 夜景と重ねる | Illustratorで5層の背景を作り、Photoshopで7 pxぼかします。月とストローが重ならないように背景を左右反転し、泡と星を合成します。 |
| 接写を挟む | Premiere Proで回り込みから泡、さくらんぼ、全景の順に切り替えます。音楽と効果音は別々に調整します。 |

## 出典と制作素材

前作「星空クリームソーダ」の自作イラストを参照しました。3Dモデル、背景、音楽、効果音は本作のために制作しました。手順編に制作中のAdobeアプリの画面を使用しています。

## 制作ファイルの使い方

[source](source/) 以下に元のフォルダー構成を残しています。作り直すときは source のコピーを用意し、その中でPowerShellを開いてください。同名の作業ファイルが更新されます。制作環境はWindows、Python 3.13、NumPy、Pillow、FFmpeg、ffprobeです。アプリ本体とフォントは同梱していません。

## 編集データ

[Illustratorの原画](source/art/Observatory.ai) ・ [Photoshopのレイヤー](source/art/StarFloat.psd) ・ [Premiere Proのプロジェクト](source/edit/StarFloat.prproj)

Premiere Pro 2027で保存した2シーケンスが入っています。納品用コピーでは制作者のPCのユーザー名を置換し、XML内の素材パスを相対化しました。移動後にリンクの確認が出たら [media](source/media/) を指定してください。プロジェクトの再読込が難しい場合は下記のXML経由でも編集できます。

| シーケンス | 映像 | 音楽 A1 | 効果音 A2 |
| --- | --- | --- | --- |
| [StarFloat_12s](source/edit/StarFloat_12s.xml) | 5カット | main_Music.wav | main_Sparkles.wav |
| [StarFloat_Making_36s](source/edit/StarFloat_Making_36s.xml) | 3秒 × 12 | lesson_Music.wav | lesson_Sparkles.wav |


### Blenderのパス

[StarFloat.blend](source/art/StarFloat.blend) と [前作の原画](source/art/reference.png) を収録しています。カメラの位置は1、63、121フレームで見比べられます。背景は別工程で合成しています。frames には連番121枚があるため、映像の再編集だけならこの処理を省けます。orbit は既存画像を読み飛ばすので、形や角度を変える場合は作業用コピーで空の frames を用意します。

~~~powershell
$blender = 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
foreach ($pass in 'main','parts','orbit') {
    & $blender -b --factory-startup -t 12 --python-exit-code 1 -P soda.py -- $pass
}
~~~

### 制作の順序

1. Illustratorの「ファイル → スクリプト → その他のスクリプト」で [01_sky.jsx](source/01_sky.jsx) を実行します。
2. Photoshopの「ファイル → スクリプト → 参照」で [02_depth.jsx](source/02_depth.jsx) を実行します。既存の art を使う場合は1、2を省けます。
3. 以下を順番に実行します。motion.py は本編用の映像、timeline.py は音声と編集用XML、lesson.py は手順編の映像とXMLを生成します。shots は手順編に実際に映る範囲だけを元の座標に残しています。字幕は lesson.py の segments で変更できます。

~~~powershell
python motion.py
python timeline.py
python lesson.py
~~~

4. Premiere Proで edit のXMLを読み込み、音声が空の場合は表のWAVを同じ開始位置に置きます。H.264の1080×1920、30 fpsで edit/StarFloat_12s.mp4 と edit/StarFloat_Making_36s.mp4 に書き出します。
5. 元と同じ尺・音源の再現時に限り、python publish.py で音声冒頭と音量を調整します。出力先はローカルの output です。音楽や長さを変えた場合はPremiereの出力を使います。

[制作時の音声と映像の照合記録](source/work/quality.json) に、補正量と映像ストリームのハッシュを残しています。

## 検証結果

| 対象 | 映像フレーム数 | 音量（LUFS） | トゥルーピーク（dBTP） |
| --- | --- | --- | --- |
| 本編 | 360 | -15.7 | -1.4 |
| 手順編 | 1080 | -16.6 | -1.4 |

| 計測対象 | 時間 |
| --- | --- |
| Blender起動から回り込み連番121枚目の保存まで | 5分55.688秒 |
| 納品時の本編全編デコード検査 | 0.512秒 |
| 納品時の手順編全編デコード検査 | 0.708秒 |
| 納品時の代表フレーム5枚の抽出 | 0.937秒 |

制作全体の作業時間は計測していません。納品時の秒数は今回の検査に要した実測値です。[検査記録とSHA-256](verification.json) には本編と手順編の音声の申告を分けて保存しています。

## 次に検証する点

回り込みの素材は540×960、6サンプルで計算しました。1080×1920で描いた静止カットと比べると、グラスの縁の細部がやや甘くなります。
