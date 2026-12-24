# 同じメールを、2人が黒くぬったら

架空のメールを使い、書いた人と読んだ人の役を演じた実写風CGです。どちらも相手を思ってやり取りしている設定です。会社や個人を対象にした調査は行っていません。

## 視聴用ファイル

| ファイル | 内容 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 27秒。声と効果音付き | あり | なし |
| [文字なし版](textless.mp4) | 27秒。編集で重ねた見出しを外し、紙の本文と最後の手書き、声、効果音を保持 | あり | なし |
| [作成手順](making.mp4) | 32秒。手首のスロー再生と、速さ・筆圧の表示を含む | あり | なし |
| [つなぎの確認](loop-8s.mp4) | 22〜27秒と0〜3秒を本編から直結。5秒で冒頭に戻る | あり | なし |

[表紙](../cover.jpg)　[書いた人の紙](writer-blue.png)　[読んだ人の紙](reader-green.png)　[印刷用PDF](mail-10sheets.pdf)　[台本](../script.md)

印刷する場合はA4縦、片面、実際のサイズ（100％）を選び、全10ページを1部印刷します。2枚を使い、8枚は予備です。実紙への印刷や手元の実写撮影は行っていません。静止画は完成版の紙とインクを使い、青と緑の袖が見える位置で描き出しました。

## 文字・素材・音の決まり

- [原稿](source/source/mail.json)は指定の架空の149字。BIZ UDゴシック太字、12mm、字送り12.5mm、行送り18mm、14行。印刷原稿の画像を両方に共用し、印刷した本文を差し替えず、その上からインクをのせました。映像の見出しは游ゴシック太字です。フォントファイルは同梱していません。
- 書いた人は青い袖の右手で、8行目の「明日の朝の会議で使う」を残します。読んだ人は緑の袖の左手で、7行目の「お時間のある時で大丈夫です」を残します。余分な句読点は見せません。[位置図](source/output/pdf/windows.png)もあります。
- 最後の手書きは「明日の朝9時までに、お願いします」。独自に設計した各画の形と順番を使い、ペンの進行に合わせて描きました。
- 手、袖、ペン、机とインクの質感には生成AIを使用。[静止画の記録](source/output/02-review/prompts.md)と[手元の素材の記録](source/output/03-review/prompts.md)を収録。原稿、影、筆跡、袖の遅れやペンの動きはWebGLで描画しました。AIも制作コードと検査に使用しました。
- 本編と解説はIrodori-TTS 男性B（take89、steps 20、weight 3.0、style 4.2）。声と[ペン・紙・布の音](source/work/04/sfx.wav)は別々に作りました。摩擦音は軌跡を毎秒300回読み、速度、筆圧と紙との距離で変化させています。現地録音、既成の効果音、音楽は使っていません。
- 本編は18〜22秒の無音指定を優先し、「同じメールです」は画面だけに表示しました。[本編の声のみ](source/work/04/dialogue.wav)／[本編の字幕](main.srt)／[解説の字幕](making.srt)

## 再現方法

Windows上のNode.js、Playwright Core、ChromeのWebGL 2、Python、NumPy、SciPy、FFmpeg、ffprobe、Popplerを使用しました。次のコマンドはこのフォルダーの下の `source` を作業場所にします。環境変数 `REEL_ROOT` はこのシリーズのリポジトリ直下を指すようにします。Playwright Coreはリポジトリの `video-tools/studio13/node_modules` を参照します。PythonはNumPyとSciPyを含む環境を選んでください。元の声と印刷面を収録済みのため、モデルの再取得や音声の再生成は不要です。

```powershell
node source/film04.cjs full
node source/film04.cjs extras
node source/film04.cjs making
python source/sound04.py
python source/encode04.py
python source/encode04.py making
python source/check04.py
```

成果は作業場所の `work/04` に書き出されます。手と袖を描くときには動きの速いコマを複数の時刻で描き、1コマに合成しています。GPUやフォント環境によって結果がわずかに異なる場合があります。書き出した動画の計測値は[検査記録](verification.json)、文字の保護、無音、ループと静止画の確認結果は[詳細記録](checks.json)に収録しています。
