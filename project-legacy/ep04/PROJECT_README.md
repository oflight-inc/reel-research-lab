# 額縁をこえて　制作ノート

[手順編を再生](making.mp4)　48秒 ／ 音楽と効果音、日本語字幕付き。ナレーションなし

絵にとまっていた蝶が、額縁の前に出たと感じられるのはどの瞬間か。

## 記録

本編は 1080×1920 / 9秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ。本編は全編ナレーションなしです。どちらにも有料プロモーションはありません。

| 工程 | 作業内容 |
| --- | --- |
| 原画と額を作る | 蝶のいない月夜の湖を画像生成AIで描き、Blenderで金色の額とキャンバスを組み合わせます。 |
| 羽を動かす | 胴体と前後左右の羽を別々に作ります。付け根を軸にして、後ろの羽が少し遅れて開くようにします。 |
| 奥行きをつける | 3匹の出発時刻と飛行経路を変えます。Cyclesで背景と、透明な背景に蝶だけを描いた連番を出力します。 |
| 影と音を仕上げる | 蝶が絵から離れるほど影をずらしてぼかし、飛んだ跡に光の粒を足します。羽音の後、1秒かけて絵にピントを戻します。 |

## 出典と制作素材

月夜の湖と花の原画は画像生成AIで新規に制作しました。生成時の指示文は制作データに収録しています。額と蝶の3Dモデル、音楽、羽音は本作用に制作しました。

## 制作ファイルの使い方

[source](source/) 以下に元のフォルダー構成を残しています。作り直すときは source のコピーを用意し、その中でPowerShellを開いてください。同名の作業ファイルが更新されます。制作環境はWindows、Python 3.13、NumPy、Pillow、FFmpeg、ffprobeです。アプリ本体とフォントは同梱していません。

## 絵・額・蝶

[生成した原画](source/art/Nocturne.png) ・ [生成時の指示文](source/art/prompt.txt) ・ [Blenderシーン](source/art/Nocturne.blend) ・ [飛行データ](source/work/paths.json) ・ [手順編の表紙](source/output/Nocturne_Making_cover.png)

[nocturne.py](source/nocturne.py) の paths が橙、青、クリーム色の蝶の経路です。絵の面をZ＝0、カメラをZ＝12として、Flight オブジェクトを手前に動かします。pose では前後の羽の動く時刻をずらしています。影は [film.py](source/film.py) の shadow、背景のぼかしは ground、光の粒は dust で調整します。

### 本編を再生成する

生成済みの原画を使用します。再生成可能な透過連番と解説用の別角度レンダーは省いています。最初に次の手順で背景と連番を作ります。

~~~powershell
$blender = 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
foreach ($pass in 'gallery','save','anim') {
    & $blender -b --factory-startup -t 12 --python-exit-code 1 -P nocturne.py -- $pass
}
python score.py
python film.py
python check.py
~~~

### 手順編を再生成する

上記で生成した output/Nocturne_9s.mp4 と work の透過素材を使います。making に移り、同じPowerShellで実行します。字幕は [lesson.py](source/making/lesson.py) の stages で変更できます。最後の9秒は完成版の通し再生です。

~~~powershell
Set-Location making
& $blender -b ../art/Nocturne.blend -t 12 --python-exit-code 1 -P study.py
python sound.py
python lesson.py
python verify.py
~~~

文字には Noto Sans JP、Noto Serif JP、Georgia、Century Gothic を使用しました。

## 検証結果

| 対象 | 映像フレーム数 | 音量（LUFS） | トゥルーピーク（dBTP） |
| --- | --- | --- | --- |
| 本編 | 270 | -13.9 | -2.0 |
| 手順編 | 1440 | -13.8 | -2.0 |

| 計測対象 | 時間 |
| --- | --- |
| Blender起動から飛行の最終フレーム（240番）保存まで | 4分52.734秒 |
| 納品時の本編全編デコード検査 | 0.568秒 |
| 納品時の手順編全編デコード検査 | 1.674秒 |
| 納品時の代表フレーム5枚の抽出 | 1.264秒 |

制作全体の作業時間は計測していません。納品時の秒数は今回の検査に要した実測値です。[検査記録とSHA-256](verification.json) には本編と手順編の音声の申告を分けて保存しています。

## 次に検証する点

影とピントは合成時に調整しています。額を斜めから見る構図を試すときは、影の向きとぼかしの範囲を再調整する必要があります。
