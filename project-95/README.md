# 「ありがとう」から「すみません」まで、何歩？　制作ノート

提供資料「15 道具の組み合わせ」104番。実写で歩く案を、ひとりでに歩くスニーカーの3DCGにしました。『予想の3歩』はあらかじめ決めた演出です。

|映像|実測|AI音声|有料プロモーション|
|---|---|---|---|
|本編 video.mp4|1080×1920 / 24秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 14.36 MB|なし|なし|
|解説 project/making.mp4|1080×1920 / 32秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 10.62 MB|あり・Irodori-TTS 男性B|なし|

解説に合わせた公開用原稿、[両方の台本](../script.md)、[カット表](shots.csv)、[音声一覧](voice.csv)、[字幕](making.srt)を収めました。

## 計測前に決めたこと

この作品だけの換算です。Qwen3 0.6B Baseの14層目を使い、12 ×（1 − コサイン類似度）を計算しました。床への投影と歩行は3DCGで再現しました。

[換算ルール](source/rule.json) は入力語、モデル、取り出す層、数のまとめ方、式、劇中の予想を記録したものです。ファイルのSHA-256は ea7b334153d4c610a2cd120668507095488670265e4f0706fb264e880fc843b1。推論の前に確定し、[一次計測](work/distance.json) と [再計算](work/independent.json) で同じファイルを確認しています。

1. 「ありがとう」「すみません」を個別に、句読点や前後の文を付けず入力します。トークンは前者が1個、後者が3個でした。
2. 14層目を通った後、それぞれの位置にある1024個の数を成分ごとに平均します。2本のベクトルの向きの近さを表すコサイン類似度は 0.999916809903。そのまま式に入れると 0.000998281162 歩。最後に四捨五入で0歩です。動画では数の表示を短くしました。
3. 保存したトークンの番号と同じ重みを使い、別の実装で14層目まで計算しました。コサイン類似度の差は 2.1e-10。同じモデルの計算を検算したものです。
4. どちらも36番目の成分（0始まりの番号は35）の二乗が、全成分の二乗和のおよそ98.5％を占めました。特定の成分に大きく偏り、文字の区切られ方も異なります。意味の一致や会話での使い分けについての結論は出せません。結果から成分を除いたり、式を調整したりしていません。

## 表現と素材

- [造形コード](source/trainer.py) で靴底、穴、靴ひも、履き口などを作りました。片方あたり 83,324 三角形。左右に反転した形を使い、歩くときの影を靴ごとに計算します。床と [投影する字](work/light.png) の色はシェーダーで合成しました。
- [足運び](work/footfalls.csv) は1コマごとの左右の靴の中心、向き、傾きです。床の上の1歩を436画素相当とし、身体の寸法や歩幅を測った値は使っていません。最後の足をそろえる動きは前進に数えません。11.2秒から進行を反転し、同じ線に2語を順番に投影します。
- 構成・台本と制作コードに生成AIを使いました。解説の声はIrodori-TTS 男性Bです。本編は声なし。音楽と効果音はこの作品のために合成しました。 ゴム底の音、空気の動き、リズムと旋律は [mix.py](source/mix.py) で合成しました。書体は Noto Sans JP（SIL Open Font License 1.1）。フォント、話者データ、モデルの重みは同梱していません。外部の画像、音楽、3D素材は使っていません。

## 再現手順

納品先の外にある新しい作業コピーで、project を作業場所にします。Windows、Python、NumPy、SciPy、Pillow、ModernGL、OpenGL 3.3、FFmpeg、FFprobeと上記の書体を使用。REEL_ROOT は制作リポジトリの絶対パスです。描画・音・検査は video-tools/studio13/core/Scripts/python.exe を使用します。

1. 計測は同梱のJSONをそのまま使えます。再計測する場合は、ローカルの ComfyUI-780M フォルダーを LOCAL_COMFY_DIR で指定します。モデルは models/text_encoders/qwen_3_06b_base.safetensors、トークナイザーは comfy/text_encoders/qwen25_tokenizer。ファイルの照合値は work/distance.json にあります。video-tools/studio13/voice/Scripts/python.exe から source/distance.py（Transformers 5.2.0、PyTorch 2.6.0+cpu、safetensors）、続いて描画環境で source/independent.py を実行します。モデルへの入力はローカルで完結します。
2. python source/trainer.py、python source/walk.py、python source/film.py all で形状と動き、連番と表紙を作成します。
3. python source/mix.py で音を合成します。声は work/voice の8本を利用します。再生成するときだけ空の作業先にソースを置き、既定のPythonから source/voice.py を実行します。Irodoriの設定は take89、steps 20、weight 3.0、style 4.2。
4. python source/master.py、python source/select_output.py、python source/check.py、python source/validate.py の順に実行。容量の調整には制作リポジトリの delivery/fit_video.py を使用します。source/pack.py は検査後の納品形を output に作成します。

## 動作確認

- [比較画像](../frames/comparison/steps.png) は0、102、188、308、459、509コマ目（0始まり）。[映像検査](alignment.json) では0、466、500、719コマ目の出発線の中心位置が順に [936, 936, 936, 936] 画素。切替前後の2語で線が動かないことを確認しました。
- [運動検査](work/feet.json) は毎秒120点で接地中の靴の中心のずれを測りました。さらに本編全720コマで靴の頂点の最低位置を調べ、床より下に出ていないことを確認しました。冒頭と末尾の平均絶対差は180×320で 0.339（0〜255）。
- [動画の検査](checks.json) と [実測](verification.json) に本編と解説のフレーム数、再生時刻、音声、容量、ハッシュを記録。制作時間には設定や試作、音声の生成を含めていません。
