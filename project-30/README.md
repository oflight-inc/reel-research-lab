# 第30回　花火のせいにして。　声付き版

澪の心の声を聞かせる間は唇を閉じておき、花火が鳴るところで初めて言葉を口にする。律の返事には小さな笑いを加えた。

## 完成映像と申告

| ファイル | 映像 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 30秒・900コマ・37,230,964バイト | あり。澪、律、心の声と笑い声 | なし |
| [作成手順・YouTube用](making.mp4) | 60秒・1,800コマ・47,627,710バイト | あり。解説は男性声B、実演と本編は澪と律 | なし |

縦1080×1920、30 fps、H.264、AACステレオ48 kHz。解説の20〜25秒は等速の会話、30秒から本編を全編収録。[台本と声の時刻](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [映像仕様とハッシュ](verification.json)

## 声だけを聴く

[澪の心の声](audio/inner.wav) ／ [澪の台詞と笑い](audio/Mio.wav) ／ [律の台詞と笑い](audio/Ritsu.wav) ／ [二人の会話と心の声](audio/voices-only.wav)

どのファイルも本編の先頭を０秒とする30秒のWAV。最初の３本は一人ずつの声で、残響を加える前に出力した。４本目には声の左右の位置と反響も入れている。冒頭の３行は心の声に分け、会話用の口の動きから外した。

## 制作と検査

1. **声の選択**　Irodori-TTSで12種類を試聴し、澪に cast122、律に cast269 を選んだ。テキストから生成した合成音声を話者の基準にした。解説にはシリーズ共通の take89 を使った。[台詞と音の区切り](source/dialogue.json) ／ [採用テイクと時刻](source/poses/lines.json)
2. **音声の配置**　[sound.py](source/sound.py) で声を配置し、花火の余韻が台詞にかぶるところで効果音を抑えた。澪の「好き。」の前後では、効果音トラックの音量係数を通常の18％まで下げ、声が終わってから戻した。
3. **口の動き**　48 kHzの音声を1,600サンプルずつに分けて各コマの実効値を計算した。耳と波形で音の境界を決め、[sync.py](source/sync.py) で声の強さと母音の形を合わせた。澪の「なんでもない！」の「も」の直前など、唇が触れる瞬間は開きをゼロにした。笑いと息にも個別に設定した。[全コマの値と45区間の記録](source/poses/lips.json)
4. **動画への反映**　[score.cjs](source/score.cjs) から [澪のモーション](source/Mio.motion3.json) と [律のモーション](source/Ritsu.motion3.json) を生成。[sampler.ts](source/sampler.ts) がLive2D Cubism Web FrameworkのCubismMotionを使い、澪20項目、律18項目を各900コマ計算した。顔のパーツ描画と平面の変形は [cel.cjs](source/cel.cjs)、[features.cjs](source/features.cjs)、[stage.cjs](source/stage.cjs) による独自実装。Cubism EditorやCoreは使用していない。.cmo3と.moc3は含まれず、モーション単体では人物を表示できない。
5. **実演と書き出し**　[解説の描画](source/lesson.cjs) では声の実効値を見やすい高さに変換して表示した。20〜25秒は本編601〜675コマと678〜752コマの動きに、同じ範囲の音声を合わせた。解説を２パスで圧縮し、AACのデータが圧縮前と同一であることを確認した。

### 律の「好きだよ」

[４音を並べた比較画像](../frames/comparison/sukidayo.jpg) ／ [口形を収めたPSD](source/parts/answer.psd)

| 音 | 代表コマ | 秒 | 口の開き（０〜１） |
|---|---|---|---|
| す | 621 | 20.70 | 0.220 |
| き | 628 | 20.93 | 0.351 |
| だ | 632 | 21.07 | 0.944 |
| よ | 637 | 21.23 | 0.640 |

コマは０始まり。数値は各区間内の開きの最大値。６枚の[PSD](source/parts/) は各場面のパーツ見本で、Photoshop 28.0.1で12〜17レイヤーを確認した。answer.psd の Voice_Su、Voice_Ki、Voice_answer_lip、Voice_Yo が上の４音に対応する。元の口を非表示にして、見たい口形を１枚ずつ表示する。PSDの手修正はソースコードには反映されない。

[同期検査](source/verify_sync.py) では本編の12素材と解説後半の同じ12素材、等速実演の２素材について、MP4をデコードした波形を元音声と照合。最大相関の位置はいずれも予定位置から０サンプルだった。これはエンコード時の音ずれの検査で、発音の自然さは別に試聴した。口の開き・丸み・幅は全コマで入力値とCubismMotionからの読取値が一致した。[検査結果](sync-verification.json)

## 作業用コピーからの再出力

このPCでは source のコピーを video-tools と同じ親フォルダーに置いて実行した。Node.js 22.14.0、Python 3.13.17、NumPy、Pillow、OpenCV、FFmpeg / ffprobe 9.0.2、Windowsの游明朝と游ゴシックを使用。親の video-tools/CubismWebFramework-5-r5 に [Cubism Web Framework 5-r.5](https://github.com/Live2D/CubismWebFramework/tree/5-r.5)、video-tools/remotion に esbuild 0.28.1 を用意する。SDK本体は含まない。[利用条件](https://github.com/Live2D/CubismWebFramework/blob/5-r.5/LICENSE.md)

作業コピーの中で次を実行する。収録済みのWAVを使うため、音声モデルは再合成する場合だけ必要。

```powershell
npm ci
npm run build
```

[実行順](source/rebuild.cjs) は音の合成、口形の計算、モーション、PSD、花火、本編、表紙、解説、圧縮と検査。出力は out/video.mp4 と out/making-delivery.mp4。過去の容量調整版がある場合は保持する。新しい台詞に変更するときは、dialogue.json の開始コマと各発音のミリ秒区間も合わせて修正する。

## 素材とクレジット

- 第27回の[原画６枚](source/assets/artwork.json)、物語、音楽、効果音と、第29回の描画処理を使用。澪の原画はComfyUIとIllustrious-XL-v0.1で生成した Windows780M-test_00003_.png。[元の設定](source/assets/mio_comfy_api.json)。律の原画と追加場面４枚にはOpenAIの画像生成を使用した。
- 音声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) を使用。[合成処理](source/voice/studio.py) は [irodori-tts-webgpu](https://github.com/ngc-shj/irodori-tts-webgpu) を参考にしている。[クレジットとライセンス](source/voice/LICENSES/NOTICE)。モデル本体は同梱しない。
- [役の合成設定](source/voice/record.py) と [解説の設定](source/voice/narrate.py) を収録。再合成する場合は親の cache/irodori に onnx_fp16、tokenizer、libs を用意し、onnxruntime と tokenizers を導入する。採用WAVのない別の作業コピーで `python -B -X utf8 voice/record.py mio ritsu retakes smile` と `python -B -X utf8 voice/narrate.py` を実行する。解説の第５章（20〜25秒）は二人の会話を使うため、ナレーションを省いている。
