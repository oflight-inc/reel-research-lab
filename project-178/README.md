# 第178回　退職した人が、今朝ログインした

| 種類 | 仕様 | AI音声 | 有料プロモーション |
|---|---|---|---|
| [本編](../video.mp4) | 1080×1920 / 47.0秒 / 30 fps / H.264 + AAC / 48 kHz ステレオ / 23.41 MB | あり。Qwen3-TTS | なし |
| [解説](making.mp4) | 1080×1920 / 87.133秒 / 30 fps / H.264 + AAC / 48 kHz モノラル / 28.39 MB | あり。Irodori-TTS 男性Bと新旧の台詞 | なし |

[台詞字幕なし](no_subtitles.mp4)　[台詞字幕](dialogue.srt)　[解説字幕](making.srt)　[検査記録](verification.json)

架空の物語です。人物と背景はOpenAIの画像生成による原画で、表情はMediaPipeとLivePortraitを用いた既存素材を再調整しました。新版の台詞はQwen3-TTS CustomVoice、旧版の台詞と日本語解説はIrodori-TTSによる合成音声です。発音のタイミングはJuliusで推定し、効果音は自作しました。

## 編集の手がかり

- 井は、手を挙げるのも、事情を話すのも、少しためらっています。　村の顔を確かめてから、口を開きます。視線とまばたきは、別々に動かします。　ひじを支点にして、手のひらを持ち上げます。肩も少しだけ、ついてきます。
- 解説の声はIrodori-TTS 男性B。話者take89、20ステップ、weight 3.0、style 4.2。旧版解説の小道具を扱った3節も再使用しています。
- 口の開きは音声から推定した制御値です。発音データは source/phones.json、採用した台詞と編集位置は source/dialogue.json、動きは source/motion.json に収録しています。顔が見える話者のあるカットで発音に合わせ、声だけが流れるカットでは聞き手の発話制御を止めました。
- source/mix.wav は本編の音声、dialogue.wav は台詞、effects.wav は元の効果音、narrated.wav は解説のミックスです。小道具の印字と作品内の表示は台詞字幕なし版にも残しています。
- source 内は採用素材と実行時のコード控えです。再現時には制作元 129-short-drama/14-nine から main.py 178、score.py 178、compare.py redo 178 の順に実行します。元の 05-final と旧版 rejected/ep178、専用のPython環境、ローカルの作業用素材を参照します。モデルの重みは含めていません。
- 記録した時間は各出力処理の実測です。音声生成、試作、視聴、検査の時間は別です。
