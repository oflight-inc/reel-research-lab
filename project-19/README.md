# 第19回　ゲームの本数を3Dにしたら？ Blenderで伸ばす20年分のグラフ

Steamの発売本数を積み上げたら、どんな形になる？
20年分の累計をミニチュアのゲーム機に並べ、Blenderで動かしました。

## 納品ファイルと申告

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 45秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 25.32 MB | あり・男性声B | なし |
| [解説動画・YouTube用](making.mp4) | 1080×1920 / 55秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 15.89 MB | あり・男性声B | なし |

日本語ナレーションはAI音声のIrodori-TTS（男性声B）です。 [公開原稿](../episode.json) の投稿用項目は解説動画に対応。[台本](../script.md) には両方のカットと読み上げを収録。

手順編で使うのは、前回記録したSteamDBの2006〜2025年分、計122,341本です。別動画の本編後半では、G2A Newsの2025年3月6日付記事の10項目を別に積算しました。こちらの計591,484本には重複や未集計の作品があり、世界の正確な作品数は不明です。

## 制作手順

1. **数字を読み込む**　年別の発売本数を足し直し、20行の累計と照合。G2Aの記事は別の表で管理。
2. **高さを決める**　累計を1万で割り、2025年の棒は12.2341 mに設定。棒の底に原点を置く。
3. **キーを打つ**　Z方向の倍率を18フレームかけて変化させ、次の棒の開始を19フレーム後に設定。
4. **撮影する**　平行投影で斜めから順に追い、最後に正面へ回り込む。比較用には同じ位置で単色と発光ありの２枚を描画。
5. **別の塔を建てる**　集計値をゼロに戻し、ゲームの本数をストア別などの10段に分けて重ねる。２機種に同じ架空の作品を差す場面を追加。
6. **字幕を重ねる**　本数と音を同じタイミングで切り替え、上部にスコア、下部にナレーションと出典を置く。

### 編集用ファイル

[LevelUp.blend](source/LevelUp.blend) を開き、1〜1350フレームを再生する。1〜150は導入、151〜600は年別、601〜1050は項目別、1051〜1200は重複の例、1201以降は完成した塔。発光や表示切り替えは最終レンダーで確認。Blender側の映像は1080×1152。縦長に組んだ後の数字、字幕、音は別工程で追加する。全景の目盛りは1Kが1,000本。年ごとの数値は棒が伸び切る時の到達値。

[表と時間設定](source/data19.py) は [年ごとの登録本数](source/assets/steam.csv) と [記事の内訳](source/assets/g2a.csv) を検算する。前回の値を固定して再利用し、途中年の2026年を含めていない。記事に載っているSteamの89,000本は年別の122,341本とは母集団と時期が異なる。両方を加算しない。最初の8項目137,093本にGoogle PlayとiOS App Storeの454,391本を加算。加算途中の数字は補間で、別の時点の観測数ではない。

[モデル](source/model.py) では「Steam 2025」を選び、Zの倍率を確認。Tower側は親の倍率が5なので、子のローカル寸法に5を掛けた値がワールド上の高さ。別の画角に切り替えるため、２つのグラフを画面上のピクセルだけで直接比較しない。カメラと照明は [build.py](source/build.py)、スコアと注記は [art.py](source/art.py)。[前回の図](source/assets/before.jpg) は第18回の本編541フレーム目（先頭0）から図の範囲を抜き出したもの。

形状やデータから組み立て直すときだけ、コピー先のLevelUp.blendを別名で保存してから blender -b --factory-startup --python-exit-code 1 -P build.py を実行。render.py は既存連番をスキップする。変更後は新しい作業用ディレクトリで実行すること。

### 再出力

使用環境はWindows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2、Blender 5.3.1（EEVEE）。文字はWindowsのFontsフォルダーからNotoSansJP-VF.ttf、GOTHICB.TTF、consolab.ttfを参照。フォント本体は含めていない。作業用に source ディレクトリを丸ごと複製し、コピー側へ移動する。ffmpeg と blender にパスを通して実行する。

~~~powershell
blender -b --factory-startup --python-exit-code 1 LevelUp.blend -P render.py
blender -b --factory-startup --python-exit-code 1 LevelUp.blend -P passes.py
python -B -X utf8 score.py
python -B -X utf8 timeline.py
~~~

[音楽とミックス](source/score.py) が作業用の字幕タイミングを作る。[映像の組み立て](source/timeline.py) で本編を先に作り、解説の最初の35秒に続けて本編の00:00〜00:20を収録する。[設定](source/settings.py) の CUT は引用開始秒、SEG は秒数。出力先は output。work は中間生成物の置き場で、音声結合前の映像がある。

字幕は画面に合成済み。再編集用に [本編字幕](video.srt) と [手順編字幕](making.srt) を同梱。[音楽](Music.wav) と [効果音](Foley.wav) は本編用の分離音源。[ナレーション](Voice_B.wav) は冒頭35秒が手順編、続きが本編全体。

## 計測と確認

- Blenderでのシーン構築と保存　0.734秒
- 比較用の3枚を描画　8.772秒
- 本編1,350フレームの描画　495.190秒
- ナレーション初回一括合成　160.240秒
- 作曲・効果音・音声ミックス　4.816秒
- 本編の映像合成と圧縮（描画の待ち時間を含む）　62.428秒
- 手順編の映像合成と圧縮　30.437秒

[実測値](times.json) は各工程の秒数。初回の発声時間には個別の録り直しを含めていない。映像合成の時間は音声結合前まで。工程が重なるため合計を制作時間とはしていない。[検査記録](verification.json) に音量、最大ピーク、映像・音声の形式、フレーム数、SHA-256を保存。

- 小さい値は全景で１ピクセル未満になるため、数値も画面上部に表示しました。
- 記事の項目は調査時点がそろっておらず、作品単位の重複を取り除けません。

## 出典と素材

グラフの数値はSteamDBとG2A Newsから第18回で記録したものです。冒頭に前回のグラフを使用。ゲーム機とコイン、架空のゲーム「ORBIT 07」のカートリッジを本作向けにモデリングしました。 音楽と効果音は自作。[資料一覧](sources.json) も参照。

- [SteamDB / Steam Game Release Summary by Year](https://steamdb.info/stats/releases/?tagid=0)
- [G2A News / Katarzyna Witkowska「From Pong to Today: How Many Video Games Have Been Made?」](https://www.g2a.com/news/insights/from-pong-to-today-how-many-video-games-have-been-made/)

## ナレーションを再収録する場合

再出力には同梱の音声を利用できる。source/voice の line00.wav〜line06.wav は手順、line07.wav〜line15.wav は本編。[読みとシード](source/speak.py) は漢字や数字の発音に合わせ、字幕と個別に管理した。

声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
