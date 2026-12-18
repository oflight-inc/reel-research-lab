# 第18回　ゲームソフトは全部で何本？ 伸びるグラフの作り方

ゲームソフトの発売本数は、どんな勢いで増えてきた？
Steamの20年分を折れ線にし、参考記事の約59万本を色分けした棒で見せます。

## 納品ファイルと申告

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 45秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 5.36 MB | あり・男性声B | なし |
| [解説動画・YouTube用](making.mp4) | 1080×1920 / 60秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 6.66 MB | あり・男性声B | なし |

日本語ナレーションはAI音声のIrodori-TTS（男性声B）です。 [公開原稿](../episode.json) の投稿用項目は解説動画に対応。[台本](../script.md) には両方のカットと読み上げを収録。

SteamDBの2006〜2025年分は計122,341本。G2A Newsの2025年3月6日付記事は10項目で計591,484本。後者には概数や機種をまたぐ重複があり、集計されていない作品もあります。世界の正確な作品数は不明です。2つの値は足していません。

## 制作手順

1. **表を作る**　SteamDBの年別発売数を20年分、G2A Newsの概算を10項目、別々のCSVに記録。
2. **累計を計算**　前年の累計に当年分を加算。20年分の合計と各行の累計をPythonで照合。
3. **折れ線を描く**　横軸は1年ずつ、縦軸は0〜13万本で固定。年末の値を点で示し、点と点を0.67秒刻みで結ぶ。
4. **内訳を足す**　20秒でカウンターをリセット。現在の行を明るくして棒を伸ばし、加算のたびに音を鳴らす。
5. **重複を描く**　架空の作品を機種AとBに並べ、1つの作品が2本と数えられる例を示す。

### ２つの数字を確かめる

- [年別データ](source/assets/steam.csv) の releases がその年の発売本数、cumulative が2006年を起点とする累計。対象はSteamのみ。配信を終えたゲームの扱いなどは元資料に従う。進行中の2026年は使わない。折れ線の途中は年末同士を結ぶ演出で、月ごとの観測値は示していない。
- [記事の内訳](source/assets/g2a.csv) は2000年より前の約1万本を含む10項目。最初の8項目で137,093本、残りの2ストアで454,391本、合計591,484本。途中のカウンターは加算を見せるための補間値。行の順に足しているので時間軸はない。
- 記事にあるSteamの89,000本はそのまま使う。SteamDBの122,341本とは集計時点や範囲が異なる。記事の値を後年のデータで置き換えると、当時の概算を再現できない。
- [作図コード](source/art.py) の graph で縦軸、stack で項目ごとの色と棒の長さを設定。表の値を更新する場合は検算用の定数、尺、ナレーション、締めの数字も見直す。

### 再出力

使用環境はWindows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2。文字はWindowsのFontsフォルダーからNotoSansJP-VF.ttf、GOTHICB.TTF、consolab.ttfを参照。フォント本体は含めていない。作業用に source ディレクトリを丸ごと複製し、コピー側へ移動する。ffmpeg にパスを通して実行する。

~~~powershell
python -B -X utf8 score.py
python -B -X utf8 program.py
~~~

[音楽とミックス](source/score.py) が作業用の字幕タイミングを作る。[映像の組み立て](source/program.py) で本編を先に作り、解説の最初の35秒に続けて本編の00:20〜00:45を収録する。[設定](source/settings.py) の CUT は引用開始秒、SEG は秒数。出力先は output。work は中間生成物の置き場で、音声結合前の映像がある。

字幕は画面に合成済み。再編集用に [本編字幕](video.srt) と [手順編字幕](making.srt) を同梱。[音楽](Music.wav) と [効果音](Foley.wav) は本編用の分離音源。[ナレーション](Voice_B.wav) は冒頭35秒が手順編、続きが本編全体。

## 計測と確認

- ナレーション初回一括合成　205.786秒
- 作曲・効果音・音声ミックス　4.825秒
- 本編の映像合成と圧縮　19.052秒
- 手順編の映像合成と圧縮　23.292秒

[実測値](times.json) は各工程の秒数。初回の発声時間には個別の録り直しを含めていない。映像合成の時間は音声結合前まで。工程が重なるため合計を制作時間とはしていない。[検査記録](verification.json) に音量、最大ピーク、映像・音声の形式、フレーム数、SHA-256を保存。

- 参考記事は対象の範囲や集計時点がそろっておらず、重複を取り除ける作品別の情報もありません。
- SteamDBの過去年の数字は、登録情報の更新により変わることがあります。

## 出典と素材

数値の出典はSteamDBとG2A News。グラフ、コントローラーの絵、架空のゲーム「ORBIT 07」は今回のために制作しました。 音楽と効果音は自作。[資料一覧](sources.json) も参照。

- [G2A News / Katarzyna Witkowska「From Pong to Today: How Many Video Games Have Been Made?」2025年3月6日](https://www.g2a.com/news/insights/from-pong-to-today-how-many-video-games-have-been-made/)
- [SteamDB「Steam Game Release Summary by Year」2006〜2025年の各年分](https://steamdb.info/stats/releases/?tagid=0)

## ナレーションを再収録する場合

再出力には同梱の音声を利用できる。source/voice の line00.wav〜line06.wav は手順、line07.wav〜line15.wav は本編。[読みとシード](source/speak.py) は漢字や数字の発音に合わせ、字幕と個別に管理した。

声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
