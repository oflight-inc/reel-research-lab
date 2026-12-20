# 第48回　宵ほどき　焦がし醤油

| 作品 | 実測 | AI音声 | 有料プロモーション |
| --- | --- | --- | --- |
| [ラーメンCM](../video.mp4) | 16秒・19.45 MB | なし | なし |
| [作り方](making.mp4) | 60秒・33.24 MB | Irodori-TTS 男性声B | なし |

両方とも縦1080×1920、30 fps、H.264とAACステレオです。「宵ほどき」はこの作品のために考えた架空の商品名です。宣伝料や商品提供はありません。本編は音楽と効果音のみで、画面に「架空の商品のCM」と出します。解説は44秒間の説明に本編16秒をつなぎ、日本語字幕は映像にも焼き込みました。

[台本](../script.md) ／ [本編字幕](video.srt) ／ [解説字幕](making.srt) ／ [納品ファイルの検査記録](verification.json)

## 麺の動き

[物理計算](source/simmer.cjs) で長さの異なる13本の麺を用意しました。1本につき43点を配置し、隣り合う点の間隔が一定になるようにします。上端だけは箸の位置に固定し、ほかの点に重力を加えます。スープに入った部分には強めの減衰をかけました。

1コマを6つに分け、各段階で長さの補正と丼の断面との接触を18回反復します。最後に固定端から順に長さを合わせ、器の外に出る点は長さを保って内側に移動します。描画前の点列は [計算結果](source/dynamics.json) に記した条件で検査しました。重力の値は画面の座標系で選んだ演出用の値です。実物の麺の物性は測定していません。

[絵と動き](source/lacquer.cjs) はCanvasで作りました。光沢の線、毛先のような小さなうねり、しずく、湯気は見せ方のために加えています。麺の中心線と丼の内側の2D接触を扱い、麺同士の自動衝突やスープの流体計算は含みません。[解説](source/guide.cjs) には実際の点列を追う図と、距離を補正する原理を説明する図を組み合わせました。

[音楽と効果音](source/score.py) はPythonで波形から合成しました。統合ラウドネスは本編が −15.1 LUFS、解説が −14.2 LUFS でした。

## 再現方法

作業用の新しい空フォルダに source フォルダだけをコピーし、その中から実行します。Node.js 22、Python 3.13、NumPy、FFmpeg、Windowsの游明朝・游ゴシック・Georgiaを使用しました。フォントと実行環境は同梱していません。Node.js用の描画ライブラリは [package.json](source/package.json) で @napi-rs/canvas 1.2.1 を指定しています。

~~~powershell
npm install
node simmer.cjs
python -B score.py
node --expose-gc render.cjs main
node --expose-gc render.cjs guide
python -B finish.py
~~~

同じ階層の work に点列、音源、映像、結合後のMP4を作成します。結合は新しい出力先で実行してください。納品時は本編を video.mp4、解説を project/making.mp4 に配置して、[記録用スクリプト](source/record.py) で動画の実測値・SHA-256・字幕・台本を出力しました。検査記録は納品ファイルそのものの値です。

## 音声・素材

絵、音楽、効果音は本作のためにコードで制作しました。日本語ナレーションは [読み原稿](source/voice/rehearsal.json) の9区間を [Irodori-TTS-500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3) の [ONNX版](https://huggingface.co/noguchis/irodori-tts-onnx) で生成しました。合成声由来の take89 を使い、steps 20、weight 3.0、style 4.2 です。音声確認後に3区間を合成し直しました。モデルの [表記とライセンス](source/voice/LICENSES/NOTICE) を同梱し、モデルの重みは含めていません。通常の再現には収録済み音声を使用します。音声を新規に合成する場合は、既存の研究用環境 cache/irodori を source と並べてから python -B voice/preview.py を実行します。
