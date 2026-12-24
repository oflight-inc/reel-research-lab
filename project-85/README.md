# 道具の伝言ゲーム

[本編](../video.mp4)　[作成手順](making.mp4)　[台本](../script.md)　[最初と最後の絵](../frames/comparison/first-last.png)

| 映像 | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 24秒 | なし。自作曲と効果音のみ | なし |
| 解説 | 32秒 | あり。日本語ナレーション | なし |

## 絵を伝える

資料「15 道具の組み合わせ」の26番を、ひとつの制作環境で再現。お題は「理想のいす」です。人が交代して描く部分を二つの画風のコード作画に置き換え、紙ねんどの工作はCGで表現しました。参加者を集めて行った実験ではありません。工程ごとに直前の成果を見本にして、わざと情報を取り違える演出はしていません。

| 順番 | 見本と工程 | 制作データ |
|---|---|---|
| 1 | 丸い月と本が読める椅子を合わせ、輪郭線と色鉛筆風の斜線を重ねました。 | [最初の絵](first.svg) ・ [作画](source/first.cjs) |
| 2 | 最初の絵の形に奥行きを加えました。三日月の先の細い部分を丸め、背もたれと座面に縫い目を入れました。 | [試写](chair-proof.png) ・ [Blender](chair.blend) |
| 3 | 試写を見たAIが形や色を四行にまとめました。星の寸法やポケットの色は文に含まれません。 | [説明文](source/caption.json) |
| 4 | 文をもとに模型を別のコードで作りました。三日月は先を細くした曲線に断面を沿わせ、形にわずかな凹凸を加えています。 | [試写](clay-proof.png) ・ [Blender](clay.blend) ・ [造形](source/clay.py) |
| 5 | 模型を正面から見た試写をもとに、色の面を重ねて描きました。最後に最初の絵と並べ、どちらにもある赤い本を丸で囲みました。 | [最後の絵](last.svg) ・ [作画](source/last.cjs) |

## 検証と音

- [比較検査](comparison-check.json) では本編581コマ目の左右の絵を、縮尺、位置、傾きを考慮して二つの原図と照合しました。0始まりで、赤い丸が出る前のコマです。さらに680コマ目の本と、解説695コマ目で拡大した星の中央に赤い画素が残ることを調べました。数値は表示位置の確認用です。
- checks.json と verification.json は全コマの復号、時刻、音量、容量、ハッシュを記録しています。chair-time.json と clay-time.json は連番の実測時間、video-time.json と making-time.json はMP4の書き出しと転送容量確認の実測時間です。
- 構成、イラストと模型の制作コード、四行の文に生成AIを使用。mix.py で紙、鉛筆、タイプ音、粘土を押す音と音楽を合成。絵と立体で音色を替え、比較の場面で二つの旋律を合わせました。解説は Irodori-TTS 男性B、take89、steps 20、weight 3.0、style 4.2。解説の音声は work/voice、字幕は [making.srt](making.srt) に収録しました。モデル、話者データ、フォントは同梱していません。

## 再現手順

project を作業用に複製し、そのフォルダーをカレントディレクトリにします。REEL_ROOT に制作リポジトリの絶対パスを指定します。Windows、Blender 5.3.1、Python、NumPy、SciPy、FFmpeg、ffprobe、Node.js、Chrome、Playwright Core、WindowsのNoto Sans JPとNoto Serif JPの可変フォントを利用。Pythonの音声処理と検査には制作リポジトリの video-tools/studio13/core 環境を使えます。

1. node source/first.cjs と node source/proof.cjs first で最初の原図、描画順と試写を作ります。
2. 専用のバックグラウンドプロセスで blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python source/chair.py を実行します。次に同じ方法で source/clay.py を実行します。記録済みの四行の文を使います。既存のモデルを使う場合は、同梱した二つの .blend と二つの立体の試写を work へコピーすればこの工程を省略できます。
3. blender -b --factory-startup --disable-autoexec work/chair.blend --python-exit-code 1 --python source/spin.py を実行し、work/clay.blend でも同じ処理をします。各120コマの連番は896×896です。両方のシーンにはカメラの移動を収録しました。
4. node source/last.cjs と node source/proof.cjs last で最後の原図、描画順と試写を作ります。node source/frames.cjs all で表紙、本編、作成手順を合成します。
5. python source/mix.py で音楽と同梱の声を編集。声を生成し直すときのみ別の作業先で source/voice.py を使用します。
6. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py を順に実行します。python source/pack.py で作業先の output に確認用の一式を作ります。
