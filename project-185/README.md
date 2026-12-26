# P152　いちばん新しい人が、いちばん知っている

| 動画 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| 本編 | 1080×1920 / 48秒 / 30 fps / H.264 + AAC / 48 kHz モノラル / 20.31 MB | あり・役別の合成音声 | なし |
| 解説 | 1080×1920 / 16.7秒 / 30 fps / H.264 + AAC / 48 kHz モノラル / 3.80 MB | あり・男性B | なし |

オリジナルの架空の物語です。人物と背景の原画にOpenAIの画像生成、表情にMediaPipeとLivePortrait、声にIrodori-TTSを使用しました。効果音は独自に合成しました。 実写風の2.5D表現です。会話の字幕を外した no_subtitles.mp4 にも物語の小道具の文字、結びの言葉、AIとフィクションの表示は残ります。字幕を編集する際は dialogue.srt を使います。

## 収録したもの

- source/assets 内の storyboard.json は台本と時刻、boards は絵コンテ、cast は人物設定、scenes は原画、keys は表紙の元フレームです。他の話から手や背景を共用した場合は参照先の画像も含めました。
- marks と poses は顔の座標と口形・まぶたの変化、animation はフレーム別の制御値と字幕の配置です。発話の強弱と読みから口を動かし、手首と指先をずらして小道具に合わせました。
- voices は役別に合成した台詞を並べた音声、audio/stems は音声と効果音の別トラックです。ミックスは audio にあります。timing.json には台詞と採用テイクを記録しました。
- making.json は解説の切り出し位置、表示と読み原稿、narration は日本語ナレーションの3素材です。Irodori-TTS 男性Bで、話者take89、20ステップ、weight 3.0、style 4.2を使用しました。

## 再現

Windows、Python 3.13、NumPy、Pillow、SciPy、OpenCV、FFmpegおよびNoto Sans JPの環境で、project/source を作業場所にします。AIのモデル本体やフォントは同梱していません。収録した音声と顔のデータを使えば再合成できます。

1. 本編は python render.py 152 で再出力します。出力は build 内です。画面設計は540×960、せりふ字幕は拡大後の1080×1920に重ねました。
2. 解説は python make.py build-making.mp4 で再出力します。元の no_subtitles.mp4、各話の効果音と台詞を収録した素材を使います。
3. verification.json は納品した本編と解説のハッシュ、尺、コーデック、ピークを記録しています。各話の表紙は動画の先頭3カットから選んだ絵に題名を合成しています。

## 素材と条件

本編と解説に楽曲は使っていません。実在の役者の撮影や声の複製は行っていません。文字はNoto Sans JPと表紙番号のArialです。制作に使ったサービスやライブラリの参照先は [OpenAI](https://openai.com/ja-JP/policies/terms-of-use/)、[LivePortrait](https://github.com/KlingAIResearch/LivePortrait/blob/main/LICENSE)、[MediaPipe](https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker)、[Irodori-TTS](https://huggingface.co/Aratako/Irodori-TTS-500M-v3)、[ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) です。
