# 恐竜の骨は、毎晩水を飲む　／　LAN­TERN 01

オリジナルの創作アニメです。動物や道具の動作は物語に合わせた演出です。
- 本編 video.mp4　15秒、AI音声なし、有料プロモーションなし。
- 解説 project/making.mp4　24秒、日本語AI音声あり、有料プロモーションなし。
- 両方とも縦1080×1920、30fps。人物の実写なし。原案の手法は検討時の案で、完成映像は2D作画です。

## この回の仕掛け

肋骨の隙間から、水を落とします。鉢の真上に、流れを合わせます。 音は水滴と花のきらめき。タイミングは music.py の beats[0] に秒で指定しています。画面上の形や動きは gallery.py の scene(0,t) で再現します。t は秒です。解説の線画は完成画からOpenCVで輪郭を抽出した比較図です。下部の棒は本編音声のフレームごとの振幅を示します。

## 再現

source を作業先にコピー。Windows、Python 3.13、skia-python 144.1、NumPy、opencv-python、FFmpeg、C:/Windows/Fonts に NotoSansJP-VF.ttf、NotoSerifJP-VF.ttf、arialbd.ttf を用意し、source で python rebuild.py を実行します。work/0/ に本編、解説、表紙を出力します。新規の作業先を使ってください。paint.py は描画、film.py はレイアウトと編集、music.py と synth.py は音の合成を担当します。各WAVは使用音源の控えです。story.md は企画書であり、他の回の案も含みます。

オリジナル作画・自作の合成音と伴奏。書体は Noto Sans JP、Noto Serif JP、Arial。解説音声は Irodori-TTS 男性B。 原案整理・台本・作画コードにCodexを使用。音声はAratako/Irodori-TTS-500M-v3 のONNX版、合成話者take89、steps 20、weight 3.0、style 4.2。共通の導入と結びは前シリーズの同じ話者の収録音を再使用。say.pyは制作機で使う新規音声の生成用で、再現には収録済みのvoiceフォルダーを使います。モデル・書体は含みません。通知文は licenses/Irodori。

## 取り込み側への確認記録

2026-12-28の連絡を確認しました。第176〜185回の作り直し版は研究ラボのみで、YouTubeでは第175回の次は第186回とする件を確認済みです。
