# 町の1軒が、手のひらの箱に

[本編](../video.mp4)　[作成手順](making.mp4)　[表紙](../cover.jpg)　[台本](../script.md)　[編集用シーン](Bakery.blend)

| ファイル | 尺 | AI音声 | 有料プロモーション |
|---|---|---|---|
| ../video.mp4 | 25秒 | あり。Irodori-TTS 男性B | なし |
| making.mp4 | 32秒 | あり。Irodori-TTS 男性B | なし |

## 演出と範囲

企画19番をもとにした架空のパン屋の3Dアニメーションです。朝の店を一周し、形を示す点が集まって電線が消える場面はスキャンのイメージです。撮影、店舗スキャン、紙の工作、3Dプリント、実物のパンは使っていません。手のひらサイズは演出上の設定です。手や人物は登場しません。

石畳を木箱の上に作り、冒頭だけ外側に町を延長します。17秒で冒頭のカメラとドアの角度に戻します。店自体の縮尺を変えず、視点を上げ、作業机、鉛筆、布、大きなパンを見せて大きさを伝えます。解説では専用カメラで店を一周し、最後のパンも横から見せます。

## 制作データ

- Bakery.blend は Blender 5.3.1 の編集用データです。全750コマのカメラ、別部品の模型、扉、組み立て、大小のパンを収録しました。ファイルを開いた直後は組み立てた状態です。1コマ目が冒頭です。blender.json は再読込してカメラを照合した記録です。
- モデルと動きは source/model.py と motion.py が共通の原本です。Blenderと完成動画はこの原本から別々に出力しています。Blender側の点群は確認用に6点に1点を残しています。Blender内での変更はGPU出力には自動反映されません。
- 本番は店と敷地の139,027点と電線の3,200点を使用。完成時の点の動き、木目、布、パンの焼き色、影、レンズのぼけは render.py、字幕と編集用図解は film.js にあります。camera.csv はカメラの位置と縦画角、parts.csv は部品表です。
- main.srt と making.srt はそれぞれ読み上げ用の字幕です。作画の表示文は台本とソースに収録しました。Noto Sans JP と Noto Serif JP はOFL書体で、フォント本体は同梱していません。
- 日本語の音声にはIrodori-TTSの合成話者 take89 を使用しました。steps 20、weight 3.0、style 4.2。採用した音声は work/voice にあります。話者モデルは含めていません。扉のベル、足音、空気、鳥のさえずり、電子音、紙と木の音はPythonで波形合成しました。構成とコードにも生成AIを使いました。
- 検査ファイルは verification.json と checks.json。描画と書き出しの各時間は実測で、字幕合成と音声生成の時間を含みません。

## 再現するには

project を別の場所に複製し、REEL_ROOT に制作リポジトリのルートを指定します。Python は video-tools/studio13/core の環境を使います。NumPy、SciPy、ModernGL、OpenGL 3.3対応のGPU、FFmpeg、ffprobe、Chrome、Playwright Core、Node.js、Noto Sans JP と Noto Serif JP の可変フォントが必要です。

1. python source/model.py で部品と点を生成します。
2. Blenderデータの再作成が必要な場合だけ blender --background --factory-startup --disable-autoexec --python-exit-code 1 --python source/blender_scene.py を実行します。
3. python source/render.py で本編、python source/render.py extra で解説専用の4カットを描画します。
4. node source/frames.cjs all で表紙、字幕、本編と解説の連番を出力します。
5. 同梱の採用テイクから python source/mix.py で音を合成します。声を再生成する場合だけローカルのIrodori環境で source/voice.py を使います。
6. 本番は python source/master.py で高画質版を作成し、リポジトリの delivery/fit_video.py で容量を調整します。新規出力先の work/master と work/fitted を使用します。既存ファイルは置き換えません。再実行時は別の作業場所を使ってください。
7. python source/select_output.py で選択した版を work に配置し、python source/check.py で検査します。別途、簡易書き出し用の source/encode.py も同梱しました。pack.py は確認済みのフォルダーを納品形式にまとめるためのスクリプトです。既存回を上書きしません。
