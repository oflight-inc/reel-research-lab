# 第50回　漫才コード決戦

| ファイル | 用途 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| ../video.mp4 | 本編 30秒 | あり・Irodori 男性B | なし |
| making.mp4 | YouTube用の制作手順 60秒 | あり・Irodori 男性B | なし |

令和ロマンさんの「エントリーナンバーバトラー2026 THE FINAL」にインスパイアされ、敬意を込めて制作しました。令和ロマンさんのルールと異なる部分がありましたら、ご了承ください。
https://www.youtube.com/watch?v=qpvKQObNY2I&t=915s

成績の出典はM-1グランプリ公式サイトの大会結果・コンビ情報です。提供を受けた2026年12月21日作成の独自集計を使用しました。大会公式の審査点や順位ではありません。
https://www.m-1gp.com/schedule/
https://www.m-1gp.com/combi/

2026年のエントリー番号に対応するコンビについて、2015〜2026年の出場ごとに、最後に進んだ段階を一度だけ採点。1回戦から3回戦は各1〜3点、準々決勝4点、準決勝5点、決勝6点です。シードも到達段階で計算します。同じ年の再エントリーは別に加算し、未出場・欠席のみ・抽選漏れのみは0点。一部欠席は出場した回の結果を使います。敗者復活戦で敗退なら5点、勝ち上がって決勝進出なら6点。12年分の合計で競い、同点は同順位としました。

上位30行の並びと6位の点数を確認して先頭5組を抽出。原資料の上位3〜5行は同点なので同率3位にしました。全11,583件の個票から再集計したものではありません。資料では、ちゃんぴおんずの2026年敗者復活戦の結果は暫定値です。今回の上位5組には含まれません。参考動画の15分15秒の内容と採点の一致は未確認です。

## 再現方法

WindowsでNode.js 22以降、@napi-rs/canvas 0.1.80、Python 3.12以降、numpy、scipy、python-barcode 0.16.1、zxing-cpp 3.2.2、FFmpeg、ffprobeを使用。フォントは游ゴシック、Impact、Consolas。以下はこのREADMEと同じ階層から、未使用の作業コピーで実行します。納品動画は書き換えません。

```powershell
python source/encode.py
python source/sound.py
python source/output.py main
python source/output.py make
python source/output.py main mux
python source/output.py make mux
```

work/video.mp4 と work/making.mp4 が生成されます。コードの数値と名前は source/contest.json に収録。元の集計テキストから再抽出する場合は encode.py の第1引数にファイルパスを渡します。バーコードの読取り自体は検証時に実行し、演出時の名前と得点は対応表を参照して表示しています。背景・マイク・罫線・紙吹雪は arena.cjs の図形描画、音楽と効果音は sound.py の信号合成です。番組やゲームのロゴ・映像・音源・人物写真は使用していません。

納品と同じ位置に2本を置いて python source/verify.py を実行すると、全編の復号、音声、尺、容量、バーコード9か所を検査し verification.json を作ります。動画がある状態で書き出すと上書きを防ぐため停止します。

音声は [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の[ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx)と合成話者take89を使用。音声18本を収録済みです。[表記とライセンス](source/voice/LICENSES/NOTICE)を参照してください。音声再生成時のみ、IRODORI_HOME にモデルの onnx_fp16、tokenizer、libs がある親フォルダーを指定して onnxruntime、tokenizers を用意し、source/announce.py を実行します。フォント本体とモデルの重みは同梱していません。
