# REDLINE　赤い追撃　制作メモ

| ファイル | 尺と用途 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [本編](../video.mp4) | 17.6秒・528コマ。音楽と走行音のみ | なし | なし |
| [作成手順](making.mp4) | 46.4秒・1,392コマ。YouTube用 | Irodori-TTS 男性声（B） | なし |

どちらも1080×1920、30 fps、H.264、AAC 48 kHz ステレオ。[実測値とSHA-256](verification.json)と[処理時間の記録（秒）](times.json)を収録した。解説の字幕は映像に焼き込み済み。[SRT](making.srt)は再編集用。完成映像に重ねると二重に表示される。

## 実写素材

下のリンクがそれぞれの撮影者の配布ページ。Pexelsの[利用条件](https://www.pexels.com/license/)と[YouTubeでの使用に関する案内](https://help.pexels.com/hc/en-us/articles/360042827333-Can-I-upload-Pexels-images-and-videos-to-YouTube)を参照した。公開フォルダーには編集した動画、検証画像、再現用コードを収録し、素材そのものや素材音のみを抜き出したファイルは含めていない。車両のメーカー、車体のロゴや撮影者と本作の提携を示すものではない。

| ID | 映像と撮影者 | 画素 | fps | コマ数 | source からの配置先 |
| --- | --- | --- | --- | --- | --- |
| A | [２台の空撮](https://www.pexels.com/video/drone-video-of-two-cars-speeding-and-drifting-on-a-race-track-15774006/) ・ Ivan Chumak | 1920×1080 | 60/1 | 1532 | raw/15774006.mp4 |
| B | [黒い車と走行音](https://www.pexels.com/video/a-black-car-drifting-on-the-road-14854563/) ・ Jaxon Matthew Willis | 3840×2160 | 30000/1001 | 642 | raw/14854563.mp4 |
| R | [赤い車と走行音](https://www.pexels.com/video/a-red-and-black-drifting-cars-racing-on-the-road-14854556/) ・ Jaxon Matthew Willis | 3840×2160 | 30000/1001 | 142 | raw/14854556.mp4 |
| M | [回転計とエンジン音](https://www.pexels.com/video/video-of-a-tachometer-revving-9174928/) ・ Erik Mclean | 3840×2160 | 24/1 | 225 | raw/9174928.mp4 |

[source/sources.json](source/sources.json) に使用ファイルのSHA-256も記録した。再編集時は上記の原寸版を使う。解像度が同じでも再エンコードでフレーム数が変わる場合がある。特に空撮は60 fps版が必要。

## 追跡シーンを構成する

1. [編集表](source/edits.csv)の開始フレームを含み、終了フレームを含めない範囲で出力する。元動画と出力はどちらも０始まり。実写は15カット、そのあとに題字とクレジットがある。空撮と地上の車は異なる。フィクションとして赤が黒を追う流れを作り、寄りの映像をタイヤや回転計の短いカットにした。
2. [cut.py](source/cut.py) の cuts がカメラと速度の指定。最初の配列は出力コマと素材コマの対応、次の配列は素材コマ、中心X、中心Y、高さ、傾きの順。320×180に正規化して打ったキーフレームの間を３次曲線で補間し、枠が素材からはみ出す場合は中心を調整する。[全コマの対応表](source/timemap.csv)は調整前の指定値。解説10〜20秒では比較のため回転と拡大を外した。
3. 出力216〜237コマの区間は、毎秒60コマの素材599〜620コマを１コマずつ使う。30 fpsで再生すると半速になる。実際の走行速度を示すグラフではない。並走後に再加速し、次の車体の寄りに切り替える。
4. [film.py](source/film.py) は車体を中心に残して画面の端を流し、素材ごとの階調補正で青い路面と赤い車を際立たせる。空撮を大きく寄せるときは元の横長映像の一部を引き伸ばすため、4K素材の寄りより細部が柔らかい。
5. [score.py](source/score.py) と [mixbase.py](source/mixbase.py) で低音、打楽器、旋律、風切り音を合成。走行音はB・R・Mから一部を取り、音程、左右位置、音量を変えて再構成した。空撮の音声は使わない。本編の12.2秒で黒い車の音を入れ、12.4秒で空撮に切り替える。元の走行に同期した録音ではない。
6. [lesson.py](source/lesson.py) で図解を作る。再生速度曲線は切り替え前の時刻対応から計算し、効果音の波形は11.6〜13.2秒を160区間に分けて描く。40秒からは本編の11.2秒以降を音付きで見せる。

## 再編集

Windows、Python 3.13.17、NumPy 2.5.4、Pillow 13.0.0、OpenCV 5.1.0、FFmpeg 9.0.2とffprobeを使用。OpenCVのPythonモジュール名は cv2。Windowsの Noto Sans JP 可変フォント、Impact、Arial Bold、Arial Narrow Bold、Consolas Bold を参照する。フォントとアプリの本体は同梱していない。

作業用に source を複製し、配下の raw に上記４本を置く。コードは同じ作業場所の work と output にある同名の出力を更新する。Pythonから各依存モジュールを読み込める環境で、複製した source をカレントディレクトリにして順に実行する。

~~~powershell
python -B cut.py
python -B score.py
python -B film.py
python -B film.py mux video
python -B lesson.py
~~~

これで output に本編、解説、カバー、字幕、音声が生成される。確認用の一覧は film.py と lesson.py に preview を付けて作成できる。音楽は [Music.wav](Music.wav)、整音済みナレーションは [Irodori_B.wav](Irodori_B.wav)。どちらもそれぞれの動画の先頭にそろえる。声は最初の40秒に入る。値の検査には [verification.json](verification.json) のフレーム数、長さ、音声形式を参照する。別環境ではエンコーダーの違いでハッシュが変わり得る。

## 声の再収録

通常の再編集は source/voice の８本の音声を使う。合成音声の話者は「地球一周」の男性声（B）を引き継いだ。設定は take89、steps=20、weight=3.0、style=4.2。「空撮」はひらがなで読みを指定した。初回８区間と、２区間目を再収録した時間を別々に計測した。

再収録が必要な場合のみ [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) と onnxruntime、tokenizers を使う。source の親に cache/irodori を作り、onnx_fp16 の text_encoder、speaker_encoder、dit、dacvae_decoder の各 .onnx と tokenizer/llmjp_tok/tokenizer.json を配置。推論実装は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[音声モデルの出典とライセンス](source/voice/LICENSES/NOTICE)も収録。

先に cut.py で作業フォルダーを準備する。例として python -B -X utf8 speak.py 1 で２区間目を再合成できる。声の長さや間を変えたら score.py の字幕切り替え時刻と無音区間の調整位置も見直す。
