# ボタンの裏の、巨大な機械

[本編](../video.mp4)　[作成手順](making.mp4)　[Blenderファイル](StarMail.blend)　[台本](../script.md)　[カメラの軌道](camera.csv)　[解説字幕](making.srt)

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 24秒 | なし。曲と効果音のみ | なし |
| making.mp4 | 32秒 | あり。8場面の日本語解説 | なし |

## 星の封が届くまで

提供資料「15 道具の組み合わせ」の39番をもとに、架空の「星空郵便」を作りました。実在のサービスには対応していません。ボタンの裏側に郵便工場があるという空想を「イメージCG」と表示して描いています。

1. 端末の図案はローカルのHTML Canvasで作りました。atlas.png に夜の街、ボタン、手紙に使う文字をまとめています。送信ボタンは中央で二分し、指が離れたら左右に開きます。カメラが穴を通り抜ける間、端末と工場は同じ空間にあります。
2. 歯車は36歯と18歯を組にし、角速度の比を1対−2としました。歯の数をもとに回転を連動させています。実際の機械の歯面接触や荷重は計算していません。
3. 封筒のふたは折り目を軸にして回します。10.44秒でプレスが下りきり、赤い封に金の星が現れます。封ろうの変形は表示の切り替えで表現しました。
4. トンネルには17個の光の輪を並べ、封筒の軌道を追うカメラを置きました。光の中で19.4秒から受信側の端末に切り替えます。返事は「いい夢を。」です。
5. 各コマのカメラ位置は camera.csv にあります。motion-check.json に入口や光の輪との間隔、歯車の回転比、封の出現と画面の切り替えの時刻を記録しました。形状の近似に基づく撮影経路のチェックです。
6. StarMail.blend はBlender 5.3.1の編集用シーンです。開始時は封を押した直後の327コマ目が表示されます。1コマ目に戻して再生してください。全720コマにカメラと動く部品のキーを設定し、保存後に開き直してカメラの位置を照合しました。結果は blender.json にあります。
7. 完成映像とBlenderシーンを共通の形状・動作データから出力しました。完成映像は render.py のGPU描画で金属、紙、光の広がり、被写界深度を調整し、film.js で星のきらめきや字幕を重ねています。Blender上で変更した内容は映像に自動反映されません。

## 音と表記

構成とコードの作成に生成AIを使いました。解説の日本語音声はIrodori-TTS 男性Bで、take89、steps 20、weight 3.0、style 4.2を使っています。work/voice に使用した音声8本、making.srt に解説の読みを収録しました。話者データと学習済みモデルは同梱していません。

オルゴール風の曲、ボタン、歯車、紙、プレス、風、着信、文字入力の音を mix.py で合成しました。外部の写真、配布3Dモデル、楽曲、効果音素材は使っていません。書体はNoto Sans JPとNoto Serif JPです。フォント本体は同梱していません。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT には制作リポジトリの絶対パスを指定します。Windows、Python、NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Node.js、ChromeとPlaywright Core、Windowsの上記可変フォントを使いました。Pythonの描画と音声合成は制作リポジトリの video-tools/studio13/core 環境を利用できます。

1. node source/atlas.cjs で端末や文字の画像を作ります。
2. python source/model.py で3D形状を作ります。
3. python source/render.py で本編の連番、python source/validate_motion.py で移動経路や動きの検査結果を作ります。
4. Blenderファイルも再生成する場合は、複製先で blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/blender_scene.py を実行します。元の編集データは残してください。
5. node source/frames.cjs all で表紙、本編、解説の連番を描画します。
6. python source/mix.py で同梱音声と自作の効果音と曲を合成します。声の再生成が必要なときだけ、別の作業場所でローカルのIrodoriを使って source/voice.py を実行します。
7. python source/master.py と python source/select_output.py を順に実行します。work/master に原版を保存し、delivery/fit_video.py で確認したファイルを work/fitted 経由で work へ配置します。再実行時は出力先を分けてください。
8. python source/check.py は両方のMP4を全編復号し、フレーム時刻・音量・ハッシュを検査します。verification.json と checks.json が検査結果です。pack.py は確認済みのファイルを納品形式にまとめます。記載の所要時間は各工程の実測で、ナレーション生成や字幕合成の時間を含みません。
