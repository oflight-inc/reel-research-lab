# 第34回　花火のせいにして。 遊園地デート編

澪が勇気を出して手を差し出す。二人の服は変わっても、歩く癖や声、照れたときの表情で前回とのつながりを残した。

## 映像と申告

| ファイル | 長さ・容量 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・31,724,515バイト | あり。澪と律の台詞、澪の笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・43,935,219バイト | あり。男性声Bの解説と本編の二人 | なし |

ともに縦1080×1920、30 fps、H.264 / AAC ステレオ48 kHz。解説前半は６工程を各５秒ずつ取り上げ、後半に本編を収録した。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とSHA-256](verification.json)

## 見どころ

[浴衣と私服、手元の比較](../frames/comparison/date.jpg)　F は本編の冒頭を０としたコマ番号。作成手順動画では30秒を足す。

| 本編 | 画面と音 |
|---|---|
| F67・2.23秒 | 夕暮れの遊園地。澪が観覧車を指し、律が目で追う。 |
| F357〜398・11.90〜13.30秒 | 「袖」の言葉に合わせて花火の夜に戻る。第33回のF770〜811を手元に寄って描いた42コマ。 |
| F442・14.73秒 | 「手」のあとに間を残し、律の方に目を向ける。 |
| F543〜591・18.10〜19.73秒 | 手元に寄り、律の指が下から澪の手を包む。灯りとチャイムが重なる。 |
| F677・22.57秒 | 律の問いに澪が「帰り道も。」と答える。 |
| F823〜899・27.43〜30.00秒 | 観覧車と二人の足元までを入れ、笑い声で締める。 |

## 制作手順と調整方法

1. [背景](source/assets/park.png) は上半分に空を残して作った。回転する観覧車と二人は別々に描く。[背景の生成指示](source/background.md) ／ [カメラと編集](source/compose.cjs)。会話に寄るときは背景をぼかし、人物より小さな倍率で拡大する。回想の素材は [memory.mp4](source/assets/memory.mp4)。解説の浴衣の静止画は [第33回のF802](source/assets/yukata.jpg)。
2. [私服の作画](source/puppet.cjs) は、足・胴体・スカート・袖・バッグを分け、手前と奥で描画順を変えた。澪は白いブラウスと花柄のスカート、律は白いＴシャツに青いシャツと濃色のパンツ。顔は[前作と同じ原画を使った表情作画](source/cel.cjs)。[足運び](source/steps.json)と[腕や体の動き](source/motion.cjs) は今回の会話に合わせて変更した。
3. [髪と布](source/wind.cjs) は１コマ６分割、毎秒180回計算する。隣接点と斜めの点の距離を３回補正。毛束は一人８本、スカートは５×７点、袖はそれぞれ４×６点、バッグの動きは２×４点から求める。裾の中央の横ずれは、歩幅だけを反映した基準形からの差。右が正で、カメラ拡大前の座標を使った。腰の位置は歩行に追従する。
4. [観覧車](source/wheel.cjs) は24台のかごを等間隔に配置した。回転する車輪とは別に、各吊り点の座標を求めてかごを平行移動する。映像では120秒で１周する設定。本編のF568からF604までに光を強める。解説では車輪の時間だけを早めて見せる。かごの揺れは省略した。
5. [両手の位置](source/motion.cjs) は二人の中点から決める。肩と手首の距離、上腕と前腕の長さからひじを求め、横から見た姿勢に合わせて奥行きの分を縮めた。[指の関節](source/hands.cjs) は曲がり始めをずらし、律の親指だけは澪の手の上に重ねた。指同士の衝突と握力は扱わない。解説の模式図では関節の位置を縦方向に縮めている。
6. [台詞と母音の時間](source/dialogue.json) を基に、[口形の計算](source/sync.py) で開き、丸み、幅を求める。[表情の曲線](source/score.cjs) に口形を入れ、CubismMotionで各コマの値を計算した。[音楽と足音・衣擦れ・チャイム](source/music.py) は毎分96拍の三拍子、16小節で30秒。音楽は [Music.wav](source/assets/Music.wav)、[効果音](foley.wav) と[声](voices-only.wav) も別に収録した。[音声の合成と音量調整](source/sound.py)
7. [作成手順の映像](source/lesson.cjs) は各工程５秒。動きに合わせて裾の値や手首の位置を表示する。[解説の音声編集](source/mix.cjs) では１本目のナレーションの末尾に残った不要な音を除き、30秒から本編をつないだ。

## 検査と実測

- [動作検査](measurements/motion-tests.json) ／ [１コマごとの値](measurements/wardrobe.csv) ／ [検査処理](source/qa.cjs)。裾中央の横ずれはF131で最大約46.9 px。全900コマの固定点とF574以降の手首の目標位置を照合した。画面上の指と指の接触は拡大した代表コマで確認した。
- [足の接地](measurements/motion-qa.json) ／ [律の関節](measurements/Ritsu-joints.csv) ／ [澪の関節](measurements/Mio-joints.csv)。接地中の足の基準点と設定座標の差は両者とも０ px。
- [音声と口形の照合](measurements/sync-verification.json)。AACを48 kHzで復号し、圧縮前の音声と前後100ミリ秒の範囲で比較した。本編と解説後半の各11区間、前半の６区間で時間差は０サンプル。口形は澪47区間、律36区間の設定を照合した。発話時刻の読み取りは手作業で、口形と実際の発音との一致度は数値化していない。
- [工程別の所要時間](../episode.json) はこの環境での実測。両方とも初回の完成出力で48 MB以内に収まった。

## 再出力

source を作業用フォルダーへコピーし、その中で次を実行する。Node.js 22、Python 3.13、NumPy、FFmpeg、ffprobe、游明朝・游ゴシックを使用。収録済みの表情データと音声で再現できる。

~~~powershell
npm ci
npm run build
~~~

[実行順](source/rebuild.cjs) に従って out/video.mp4、out/cover.jpg、out/making.mp4 を作る。解説が48 MBを超えた場合のみ転送用の out/making-delivery.mp4 も作る。

## 出典と追加の編集

- [原画・音源の記録](source/assets/artwork.json)。今回の台詞10本と音楽は新規制作。澪の笑い声と合成話者は第30回から使用。澪の初期設定画にはComfyUIとIllustrious-XL-v0.1、第27回で使用した２枚のシーン原画と今回の遊園地の背景にはOpenAIの画像生成を使用した。
- 今回の表情は [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5) のCubismMotionで計算した。全身の基礎は第31回で制作し、第32回で髪と浴衣の揺れを加えた。今回は私服と観覧車を新たに描き、腕、指、表情のタイミングを変更した。Cubism Editorの.cmo3や.moc3形式ではない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)。表情を再計算する場合は作業フォルダーの親に video-tools/CubismWebFramework-5-r5 と video-tools/remotion/node_modules/esbuild を配置して npm run motion を実行する。台詞のタイミングを変更した場合は node rebuild.cjs --resample で口形とモーションを再計算する。[制御値](source/score.cjs) ／ [読取処理](source/sampler.ts)
- [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[音声合成](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にした。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。SDK本体と音声モデルは同梱していない。
- ナレーションの再合成時は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入して python -B -X utf8 voice/narrate.py を実行する。本編の新規台詞の再合成は空の作業コピーで [話者と設定](source/voice/duo.json) を使い、voice に同名の WAV がない状態で python -B -X utf8 voice/record.py duo を実行する。澪は cast122、律は cast269。解説の男性声Bは take89、steps 20、weight 3.0、style 4.2。[設定](source/voice/narrate.py)
