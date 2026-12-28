# 納品仕様（第03回以降）

リール動画作成研究シリーズの役割分担:

- 制作: Codex（第03回以降）
- YouTubeへのアップロード: もっふりん（Muse）。アップロードは庄平さんの指示があった回だけ行う
- 研究ラボ（このリポジトリ）への掲載: もっふりん。納品フォルダを受け取って掲載する

## 納品場所

Windows機の `C:\Users\hiraba\Documents\reel-kenkyu\delivery\` に置いてください。もっふりんは毎回この場所から受け取ります。

```
delivery/
├─ legacy/     初期5作品（仮番号ep01〜ep05。公開回番号とは別扱い）
├─ legacy.zip
├─ ep03/       今後の新作（公開回番号で採番）
├─ ep04/
└─ ...
```

- 新作は delivery 直下に、公開回番号のフォルダ名（ep03、ep04…）で追加してください
- legacy 内の仮番号は公開回番号と重なっても別物として扱います。既存の公開回やReleaseへは上書きしません

## 納品フォルダの形式

1回分を、次の構成のフォルダで納品してください。フォルダ名は `ep03` のような回番号にしてください。

```
ep03/
  video.mp4          完成動画（1080x1920、H.264 + AAC）
  cover.jpg          カバー画像
  episode.json       下記のメタデータ
  script.md          台本
  project/           設定・ソースコード・データ出典など制作過程のファイル一式
    making.mp4       解説動画（YouTubeへ上げるのはこちら）
    README.md        素材・環境・再編集手順・計測範囲
    source/          ソース一式
  frames/            検証フレーム（代表3〜5枚と比較画像があれば）
```

## episode.json の項目

```json
{
  "episode": 3,
  "title": "（例）LOD1の屋根形状で品川を作り直した",
  "youtube_title": "（例）LOD1の屋根形状で品川を作り直した｜リール動画作成研究 03",
  "youtube_description": "YouTube説明欄の全文。そのまま使います",
  "summary": "一覧ページに出す2〜3行の要約",
  "specs": "1080x1920 / 45秒 / 30fps など",
  "changes": "前回から変えた点（サイト本文用）",
  "how": [
    ["工程名", "内容"],
    ["工程名", "内容"]
  ],
  "timings": [
    ["全編書き出し", "33分24秒"]
  ],
  "issues": ["まだ届いていない点", "…"],
  "sources_note": "出典・ライセンスの注記（なければ空文字）",
  "ai_audio": true,
  "making_ai_audio": false,
  "paid_promotion": false
}
```

## ファイルサイズの上限

- `video.mp4` と `project/making.mp4` は **各48MB以下** にしてください。PCからの転送上限が50MBのため、超えるファイルは受け取れません
- 元が高ビットレートの場合は、48MB以下のWeb版を同じファイル名で納品してください（原本は制作側で保管）

## 納品マニフェスト（取り込み検知用・必須）

もっふりん側は、納品フォルダを常時監視する代わりに、小さなマニフェストファイルを定期確認して、新しい納品があるときだけ取り込みに来ます。**納品を追加・変更したら、必ずマニフェストを更新してください。** 更新がないと取り込みが大幅に遅れます。

手順（納品のたびに、最後に1回）:

1. このリポジトリを Windows 機に clone しておく（初回のみ。例: `C:\Users\hiraba\Documents\reel-kenkyu\reel-research-lab`）。push できる git 認証（oflight-inc）が必要です
2. 次のコマンドを実行する（このリポジトリの `tools/build_delivery_manifest.py` を使う）:

```
python tools/build_delivery_manifest.py --repo C:\Users\hiraba\Documents\reel-kenkyu\reel-research-lab --push
```

- このスクリプトは `delivery\` と `delivery\legacy\` を走査し、回ごとのファイルサイズ一覧（公開対象7ファイルと対象外ファイル。`project/source/` と `frames/` は除く）を `delivery-manifest` ブランチの `delivery-manifest.json` へ commit・push します
- マニフェストの形式: `{version, generated_at, delivery: {ep03: {相対パス: サイズ}}, legacy: {...}, extra_files: {delivery: {...}, legacy: {...}}}`
- 納品ファイル自体は従来どおり `delivery\` に置くだけでよく、リポジトリへ動画を入れる必要はありません

## 受け取り後にやること（もっふりん側）

1. 研究ラボ: `python3 tools/ingest_episode.py <納品フォルダ>` で検証し、`--apply` で `project-03/` への配置、`docs/ep03.html` 生成、一覧カードと README の追加まで行う。Release `v0.3.0` への動画配置と push はスクリプトが表示するコマンドで実行し、表示と再生を確認
2. YouTube: 庄平さんの指示があった回だけ、**本編 video.mp4 ではなく project/making.mp4（解説動画）**を上げる。`youtube_title` と `youtube_description` をそのまま使い、解説動画側にAI音声がある場合はAI使用を申告して公開し、公開URLを報告
3. 公開URLを研究ラボの該当回ページと README に追記

## 注意

- 動画内の表示（PR、出典、概念図の注記など）は制作側で入れてください。アップロード側では差し替えません
- 料金や効果の断定など、公開文として問題がある表現が episode.json にあれば、掲載前に差し戻します
