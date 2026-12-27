# 木 ｜ 墨に咲く　制作データ

| 対象 | 長さ | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| 本編 video.mp4 | 12秒 | なし | なし |
| 解説 making.mp4 | 51秒 | あり。Irodori-TTS 男性B | なし |

いずれも縦1080×1920、30 fps、H.264、AAC、48 kHzステレオ。音量、フレーム数、容量、SHA-256は verification.json にあります。making.srt は解説の読み上げ字幕です。表紙には本編10.80秒のフレームを使いました。

## 作品の設計

「風」で墨の飛沫から紅葉が舞った演出を、今回は文字そのものが芽吹く動きに変えました。左払いと縦画には和紙の白を残しています。

通常版と3D版は共通の design.json で四画の位置と太さ、枝16本、桜42輪、散る花びら40枚の動きを決めています。座標は左上が原点、時刻は0始まりのフレームです。桜は五枚の花びらに切れ込みを付けました。

## 制作環境と再現

Python、NumPy、Pillow、OpenCV、FFmpeg。Windowsの可変フォント NotoSerifJP-VF.ttf と NotoSansJP-VF.ttf を使いました。フォントは同梱していません。別の環境では paper.py の font 内でパスを合わせます。Pythonライブラリは numpy、Pillow、opencv-python を使用し、FFmpegをPATHに通します。

source を作業用にコピーし、その中で実行します。四画や枝を変更するときは先に「python design.py」で座標を再生成します。試作を繰り返す場合は work/proxies を別名で退避してから解説を再生成します。

### 通常版の調整

ink.py の strokes に四画の始点・終点フレームと筆圧、乾き具合を保存しています。paper.py は和紙と遠景、開く花、手前の花びら、朱印を描きます。一画目の両端と枝の根元を合わせてから、全景で確認します。

### 仕上げ

    python encode.py 0 video
    python encode.py 0 making

音声は同梱のミックスを読み込みます。work 内の music は自作曲、sfx は効果音、video は本編のミックス、bed は解説の伴奏と後半の本編音、Irodori_B は語り、making は解説のミックスです。音の設計を変更する場合は、映像を書き出す前に次を実行します。

    python -c "import score; score.main(0)"

## 素材とAI利用

文字と風景、桜、音楽、効果音はシリーズ用に制作。書体はNoto Serif JPとNoto Sans JP。解説の日本語音声はIrodori-TTS 男性B。

前作「風」の自作プログラムをもとに、四画と枝、桜の動きを新たに設計しました。紙や漆の表現はCGです。写真、既成の楽曲、収録済みの効果音素材は使用していません。コード作成、演出設計、原稿作成と検査にCodexを使用しました。

解説の採用音声は source/voice に保存しています。元の制作環境では 05-skyflight/intonation/studio.py と話者 take89、steps 20、weight 3.0、style 4.2 を使用しました。speak.py の合成処理には別途この環境とモデルが必要です。音声モデル本体は含みません。関連するライセンスと通知は licenses/Irodori に収録しました。
