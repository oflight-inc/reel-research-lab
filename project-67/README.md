# 「大丈夫？」は、となりに座って聞く

## 見る

本編は上のフォルダーの video.mp4、表紙は cover.jpg、2本の台本は script.md です。textless.mp4 は重ねた字幕だけを外しています。紙に印刷された言葉と音は本編のままです。loop-8s.mp4 の中央で本編の末尾から冒頭に移ります。別添の SRT は読み上げの内容です。

| 動画 | 長さ | 音声と表現 | 有料プロモーション |
|---|---|---|---|
| 本編・字幕なし版 | 26秒 | Irodori-TTS 男性B、実写風CG | なし |
| 作成手順 making.mp4 | 36秒 | Irodori-TTS 男性B、CG、図解 | なし |

AIを構成検討、コード作成、画と音の検査補助、日本語ナレーションに使用しました。人物の撮影、実在の書類、外部の写真、楽曲、効果音素材は使っていません。AI音声と同じ話者を再現する場合は制作環境の take89 を参照します。音声モデルと話者データは同梱していません。

## 印刷と組み立て

twenty-fin-kit.pdf をA4片面・原寸で印刷します。2ページだけ横向きです。用紙に合わせた縮小を切り、50 mmの目盛りを確認します。7ページの番号で先に向きを試せます。右面の短冊は左端を、左面は右端を手前へ。板は20枚、奥行き15 mm、中心間隔10 mm。CGでの厚さは印刷面込みで0.21 mmです。正面から見ると01が左端です。板の厚さと見る距離で最適な角度は変わります。実物の製作と撮影、初見の人の読了時間測定はしていません。

札の書体はBIZ UDゴシック太字。正面は48.4 mmと45.9 mm、右は48.4 mmと43.4 mm、左は43.4 mmの字サイズを基準にしました。輪郭の線幅は0.4 mm。左右のみ横に150％伸ばしています。短冊は各15 × 140 mmで20本ずつです。PDFの説明には游ゴシックとArial、映像の字幕と図解にはNoto Sans JP、表紙には游明朝を使いました。フォント本体は同梱していません。

## 動きと音を直す

- beside-26s.blend が編集用です。Blender 5.3.1で1〜780フレーム、毎秒30コマ。カメラ、札、手、2組の書類、机と室内、照明を収録しました。字幕と音は後から合成しています。
- source/camera03.py はカメラ軌道。右と左の停止位置は33.91度。移動の途中では複数の面が見えます。source/stage04.py は受け渡し時のピントを指先側へ送ります。
- source/hand04.py と paper04.py で指先と紙の接点を計算します。つまんだ側から上の32枚を引き上げ、手前と奥にわずかな時間差を付けます。曲げた紙の断面に沿って距離を積算し、上の数枚の端が少し開くようにしています。指と紙は形状とタイミングを指定したアニメーションです。
- work/04/voice.wav は声、foley.wav は効果音、mix.wav は本編のミックス、making.wav は解説です。部屋の音、足音、椅子、衣擦れ、紙は帯域を絞ったノイズ、短い衝撃音、減衰する振動を重ねて合成しました。17〜21秒の本編は無音です。
- work/04/edit-map.json で各コマと字幕の対応を追えます。work/04/sound.json はセリフのタイミング。検査結果は verification.json、checks.json、readings.json に収録しています。

## 読み取りの確認

本編の32、219、558コマ目（0始まり）を切り出しました。幅320 pxでの日本語OCRは3方向とも原稿に一致しました。340 pxでは右面の認識が空、288 pxでは正面と右面、360 pxと420 pxでは正面が部分認識または未認識でした。目視では3方向とも読み取れます。OCRの結果は人の読み取り時間の測定値ではありません。幅ごとの記録は readings.json と more-readings.json に収録しています。

## 再現手順

この project の複製を作業場所にします。既存のPCの環境を利用する場合は REEL_ROOT をリポジトリの絶対パスに設定します。Python 3、NumPy、SciPy、ReportLab、pypdf、Poppler、FFmpeg、Node.js、playwright-core、Chrome、Blenderを使用。Blenderの各コマンドは専用のバックグラウンドプロセスで実行します。キャッシュは同梱していません。

1. 札の印刷には Python で source/print04.py、次に source/printcheck04.py。後者は左右の印刷領域をつなぎ直し、CGの原稿と画素比較します。
2. カメラ映像を再計算する場合は Blender の --background --factory-startup --disable-autoexec --python source/stage03.py -- right を実行。続けて最後の引数を left、pick、end に替えて各1回実行します。静止区間には work/02/full の正面と右の画像、左は書類を置いた状態の描画を使います。
3. 同じ方法で source/stage04.py -- render を実行。手元の77コマを幅1080 pxの領域レンダーで描き直し、元の画と境界をなじませます。カメラ移動など第3段階の素材を使った部分には幅576〜684 pxから拡大した箇所があります。source/stage04.py -- scene は編集用シーンを work/04 に生成します。
4. 収録した音声から source/sound04.py で音を再構成します。任意の音声再生成は take03.py と take04.py です。Irodori-TTS の voice=take89、steps=20、weight=3.0、style=4.2 を使用しました。
5. node source/edit04.cjs、node source/making04.cjs の順で字幕と解説を作成。Pythonで source/encode04.py、続いて source/encode04.py making を実行します。
6. Pythonで source/check04.py を実行します。source/read04.py は札の3か所を画像化します。日本語OCRの再検査には source/read02.ps1 に work/04/reading を渡し、出力をUTF-8の work/04/recognized.json として保存した後、read04.py を再実行します。
