# 第97回　クッキーを切ると、鳥がはばたく

提供資料「15 道具の組み合わせ」83番。原案の手描きは自作のベジェ曲線に、調理と実写のコマ撮りはCGに置き換えました。Blenderで形をつなぎ、色の境界を12か所で取り出します。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 45.65 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 28.13 MB|あり・Irodori-TTS 男性B|なし|

[台本](../script.md) ／ [カット表](shots.csv) ／ [説明の読み上げ](voice.csv) ／ [解説字幕](making.srt) ／ [コマ送りの照合結果](flipbook.csv)

## 立体からアニメへ

生地を切る場面も、焼き上がりもCGで再現しました。実際の食品は使用していません。想定した材料に含まれるアレルゲンは小麦・卵・乳です。 架空のクッキーです。物理的な成形、断面のつぶれ方や焼成を実測したものではありません。

- [原画の輪郭](source/bird.py) で半径1の円に鳥を配置。目を (0.449, 0.188) にそろえ、肩のあたりで翼を回します。翼の先は1枚目でいちばん下、7枚目でいちばん上、12枚目から1枚目にかけて再び下に戻ります。
- [Blenderの立体](work/model/bird.blend) は色の重なる7つの部品と、外の生地の位置を示す円筒。設計を説明するために外側の円筒は線で表示し、レンダーからは外しています。手前から0.18刻みで奥へ12段。段の間はさらに4分割し、輪郭同士をつなぎました。色の境界には部品の重なりがあり、実物の抜き型としての用途は想定していません。
- [Blenderが出力した断面](work/model/sections.json) を [12枚の模様](work/stencils/atlas.png) に変換。左上から右へ3列、4段、各1024画素四方です。解説では [Blenderの試し描画](work/model/loft-proof.png) と型紙を重ね合わせています。
- [断面と天板の描画](source/kitchen.frag) で生地の円柱、包丁、まな板を描きます。カットが進むと手前の円盤を分離して傾け、奥に次の断面を見せます。調理の前半は6回分を抜粋。天板では12枚をそろえ、焼き色と大きさを変えます。[表面の生成](source/grain.py) は粒や穴、ひびの形にノイズと点の間の距離を使用。コマ撮りは鳥を単独で動かさず、クッキーを1枚ずつ取り替えます。
- 構成、台本と制作コードに生成AIを使いました。解説の声はIrodori-TTSの男性声Bです。本編に声はありません。音楽と効果音はこの作品のために合成しました。 [音の合成](source/mix.py) では、まな板や皿の響きを短い減衰音で作り、焼ける音や羽音には周波数帯を絞ったノイズを重ねました。書体は Noto Sans JP と Noto Serif JP（SIL Open Font License 1.1）。フォント、話者データ、モデル重みは同梱しません。外部の写真、楽曲や映像は使っていません。

## 再制作

納品先の外の新しい作業コピーで project を作業場所にします。Windows、Blender 5.3.1、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg と FFprobe、Windowsの上記可変書体を使用。REEL_ROOT は制作リポジトリの絶対パス。描画・検査には video-tools/studio13/core/Scripts/python.exe を使えます。

1. 収録した work のデータを使う場合は次へ。最初から作るときは空の作業コピーに source と work/voice のWAV8本だけを置き、専用プロセスで blender --background --factory-startup --python-exit-code 1 -P source/loft.py を実行。既存モデルを保護するため出力先に bird.blend があると停止します。続いて python source/bird.py と python source/grain.py を実行します。
2. python source/film.py all で本編、解説、表紙を描画します。python source/mix.py で音を作ります。解説を再合成する場合だけ、空の作業先でリポジトリ既定のPythonから source/voice.py を実行。設定は take89、steps 20、weight 3.0、style 4.2。1行目の「描き分けます」は「かきわけます」と読ませます。
3. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行します。容量調整にはリポジトリの delivery/fit_video.py を使用。source/pack.py は検査後の納品形を output に作成します。

## 検査記録

- [原画比較](../frames/comparison/bird-proof.png) と [納品動画の比較](../frames/comparison/compare.png) を収録。[立体の照合](work/model/loft.json) では、Blender上の頂点と設計した位置の座標差は最大 5.72e-08（半径1）。[型紙](work/stencils.json) に断面ごとのチェック値と翼の先端の位置を記録しました。
- [納品MP4との照合](alignment.json) では、309コマ目の天板12枚と、396〜659コマ目の264コマを検査。円盤中央の暗い部分を抜き出し、12通りの型紙と面積の重なりを比較しました。最もよく重なる型紙が全件で予定と一致し、重なり面積を和集合の面積で割った値は天板で最小 0.857、コマ撮りで最小 0.937 です。原画と映像では焼き色、細かな欠けや画素数に差があります。
- 解説8か所の採用音声と復号後の音の相互相関を前後10ミリ秒で調べ、最大のずれは 0 サンプル。冒頭と末尾の画面の平均絶対差は180×320で 0.710（0〜255）、音の境界の差は 3.41e-09。
- [復号検査](checks.json) と [納品版の計測](verification.json) に全コマの時刻、映像と音声、容量とハッシュを記録。[描画記録](composite.json) の時間に準備・試作や音声合成は含みません。
