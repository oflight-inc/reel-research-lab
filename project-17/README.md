# 第17回　筋トレの仕組みを骨から描く｜力こぶが動く図解アニメ

ダンベルを上げ下げするとき、腕の中では何が起きている？
骨と腱から筋線維の中までを、動く図にする手順を紹介します。

## 納品ファイルと申告

| ファイル | 仕様 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 1080×1920 / 50秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 8.80 MB | あり・男性声B | なし |
| [解説動画・YouTube用](making.mp4) | 1080×1920 / 55秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 8.71 MB | あり・男性声B | なし |

日本語ナレーションはAI音声のIrodori-TTS（男性声B）です。 [公開原稿](../episode.json) の投稿用項目は解説動画に対応。[台本](../script.md) には両方のカットと読み上げを収録。

上腕二頭筋に注目した学習用の模式図です。腕を動かしている間の収縮と、時間をかけて筋線維が太くなる筋肥大を分けて描きました。大きさや変化の速さは説明用です。

## 制作手順

1. **骨格**　肩甲骨、上腕骨、前腕の橈骨と尺骨を描く。ひじを支点に前腕とダンベルを回す。
2. **腱と筋肉**　肩と前腕に付着点を置き、ひじの角度に応じて上腕二頭筋の輪郭を変える。
3. **断面**　筋肉、筋束、筋線維を丸い断面でつなぎ、次に筋原線維を横から描く。
4. **収縮**　アクチンとミオシンを色分け。糸の長さを一定に保ち、筋節が短くなる過程を示す。
5. **長期の変化**　ダンベルを下ろす場面の後に、たんぱく質の合成と分解、筋線維の断面を置く。

### 動きの設計

[作図コード](source/art.py) を参照。肘の屈曲を横から見たときの位置関係に絞った。上腕二頭筋の肩側の２つの起始と、前腕の橈骨につく腱を簡略化した。手を回す動きや前腕の奥行きは省略。腕の中で色をつけた筋肉以外も関節運動に参加する。

断面を段階的に拡大して筋節を描く。アクチンを含む細いフィラメントとミオシンを含む太いフィラメントの長さは変えずに重なりを変える。下ろす動きでは、重力に逆らって力を出しながら伸びる例を示す。

最後の10秒は長期の適応を扱う。１回の運動後に合成が高まっても、その全てが筋肥大につながるとは限らない。修復にも使われ、回復や栄養などの条件によって変化する。個別の運動処方や効果の保証は扱わない。

### 再出力

使用環境はWindows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2。文字はWindowsのFontsフォルダーからNotoSansJP-VF.ttf、GOTHICB.TTF、consolab.ttfを参照。フォント本体は含めていない。作業用に source ディレクトリを丸ごと複製し、コピー側へ移動する。ffmpeg にパスを通して実行する。

~~~powershell
python -B -X utf8 score.py
python -B -X utf8 program.py
~~~

[音楽とミックス](source/score.py) が作業用の字幕タイミングを作る。[映像の組み立て](source/program.py) で本編を先に作り、解説の最初の35秒に続けて本編の00:20〜00:40を収録する。[設定](source/settings.py) の CUT は引用開始秒、SEG は秒数。出力先は output。work は中間生成物の置き場で、音声結合前の映像がある。

字幕は画面に合成済み。再編集用に [本編字幕](video.srt) と [手順編字幕](making.srt) を同梱。[音楽](Music.wav) と [効果音](Foley.wav) は本編用の分離音源。[ナレーション](Voice_B.wav) は冒頭35秒が手順編、続きが本編全体。

## 計測と確認

- ナレーション初回一括合成　221.585秒
- 作曲・効果音・音声ミックス　4.345秒
- 本編の映像合成と圧縮　20.624秒
- 手順編の映像合成と圧縮　21.892秒

[実測値](times.json) は各工程の秒数。初回の発声時間には個別の録り直しを含めていない。映像合成の時間は音声結合前まで。工程が重なるため合計を制作時間とはしていない。[検査記録](verification.json) に音量、最大ピーク、映像・音声の形式、フレーム数、SHA-256を保存。

- 上腕筋など、ひじを曲げる他の筋肉は図から省略しました。
- 断面の大きさや粒の個数は、実測値や筋肥大の予測量を表していません。

## 出典と素材

Cleveland Clinic、StatPearls、OpenStaxと筋肥大の研究論文を参照。図はすべて本作用に作成し、資料の画像は使用していません。 音楽と効果音は自作。[資料一覧](sources.json) も参照。

- [Cleveland Clinic / ひじの骨と関節](https://my.clevelandclinic.org/health/body/elbow-joint)
- [StatPearls / 上腕二頭筋の付着部と働き](https://www.ncbi.nlm.nih.gov/sites/books/NBK519538/)
- [StatPearls / 筋収縮と伸張性収縮](https://www.ncbi.nlm.nih.gov/books/NBK537140/)
- [OpenStax / 骨格筋の構造](https://openstax.org/books/anatomy-and-physiology-2e/pages/10-2-skeletal-muscle)
- [OpenStax / 筋線維の収縮と弛緩](https://openstax.org/books/anatomy-and-physiology/pages/10-3-muscle-fiber-contraction-and-relaxation)
- [McGlory ほか / 運動後の筋たんぱく質合成](https://pubmed.ncbi.nlm.nih.gov/27742803/)
- [Stokes ほか / 筋たんぱく質の合成と分解](https://pubmed.ncbi.nlm.nih.gov/29414855/)
- [筋肥大とたんぱく質収支に関する総説](https://pmc.ncbi.nlm.nih.gov/articles/PMC7043134/)

## ナレーションを再収録する場合

再出力には同梱の音声を利用できる。source/voice の line00.wav〜line06.wav は手順、line07.wav〜line16.wav は本編。[読みとシード](source/speak.py) は漢字や数字の発音に合わせ、字幕と個別に管理した。

声を作り直す場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)、onnxruntime、tokenizers を用意する。推論は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[モデルと関連ライセンスの記録](source/voice/LICENSES/NOTICE) を同梱。モデル本体は含めない。

作業用 source の親に cache/irodori を作り、onnx_fp16 配下に text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx、tokenizer/llmjp_tok 配下に tokenizer.json を置く。source に work を作成し、python -B -X utf8 speak.py を実行する。男性声（B）は地球一周の手順編と同じ合成話者 take89、steps=20、weight=3.0、style=4.2。再収録後は score.py の間の調整と字幕の切り替えを再確認する。
