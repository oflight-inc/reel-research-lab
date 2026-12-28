#!/usr/bin/env python3
"""納品マニフェスト (delivery-manifest.json) を生成する。

研究ラボの取り込み検知用。納品フォルダ (delivery/) の現在の状態を
「回番号 -> {相対パス: サイズ}」の小さな JSON にまとめ、研究ラボの
GitHub リポジトリの delivery-manifest ブランチへ push する。
もっふりん側の見張りスクリプトがこのファイルを定期確認し、
未取り込みの納品があるときだけ取り込み処理を起動する。

使い方 (Windows / 制作側):
  python tools/build_delivery_manifest.py --repo C:\\Users\\hiraba\\Documents\\reel-kenkyu\\reel-research-lab --push

  --repo にはこのリポジトリの clone を指定する (初回は git clone が必要)。
  --push を付けない場合は、カレントディレクトリに delivery-manifest.json を書くだけ。

対象範囲 (もっふりん側の取り込み状態ファイルと同じ範囲):
  - 公開対象7ファイル: video.mp4 / cover.jpg / episode.json / script.md /
    project/making.mp4 / project/README.md / project/verification.json
  - 対象外ファイル: ep フォルダ直下と project/ 配下 (project/source/ を除く) の
    上記以外のファイル
  - frames/ は対象外 (新しい回は公開対象ファイルと一緒に来るため検知できる)
"""
import argparse
import json
import os
import subprocess
import sys
from datetime import datetime, timezone, timedelta

PUBLISH_FILES = {
    "video.mp4",
    "cover.jpg",
    "episode.json",
    "script.md",
    "project/making.mp4",
    "project/README.md",
    "project/verification.json",
}

JST = timezone(timedelta(hours=9))


def scan_ep(ep_dir):
    """1回分のフォルダを走査し (publish, extras) の {相対パス: サイズ} を返す。"""
    publish = {}
    extras = {}
    for root, dirs, files in os.walk(ep_dir):
        rel_root = os.path.relpath(root, ep_dir).replace(os.sep, "/")
        # project/source/ は対象外
        norm_root = "" if rel_root == "." else rel_root
        if norm_root == "project/source" or norm_root.startswith("project/source/"):
            dirs[:] = []
            continue
        if "project" == norm_root:
            pass
        # frames/ は対象外
        if norm_root == "frames" or norm_root.startswith("frames/"):
            dirs[:] = []
            continue
        for name in files:
            rel = name if rel_root == "." else f"{rel_root}/{name}"
            size = os.path.getsize(os.path.join(root, name))
            if rel in PUBLISH_FILES:
                publish[rel] = size
            elif rel_root == "." or norm_root == "project" or norm_root.startswith("project/"):
                extras[rel] = size
    return publish, extras


def scan_root(root_dir):
    delivery = {}
    extras = {}
    if not os.path.isdir(root_dir):
        return delivery, extras
    for entry in sorted(os.listdir(root_dir)):
        full = os.path.join(root_dir, entry)
        if not os.path.isdir(full) or not entry.startswith("ep"):
            continue
        pub, ext = scan_ep(full)
        if pub:
            delivery[entry] = pub
        if ext:
            extras[entry] = ext
    return delivery, extras


def build_manifest(delivery_root):
    delivery, delivery_extras = scan_root(delivery_root)
    legacy, legacy_extras = scan_root(os.path.join(delivery_root, "legacy"))
    return {
        "version": 1,
        "generated_at": datetime.now(JST).isoformat(timespec="seconds"),
        "delivery": delivery,
        "legacy": legacy,
        "extra_files": {"delivery": delivery_extras, "legacy": legacy_extras},
    }


def push_manifest(repo_dir, manifest_path):
    def git(*args):
        subprocess.run(["git", "-C", repo_dir, *args], check=True)

    git("fetch", "origin", "delivery-manifest")
    # delivery-manifest ブランチ専用の作業ツリーとして使う
    git("checkout", "-B", "delivery-manifest", "origin/delivery-manifest")
    dest = os.path.join(repo_dir, "delivery-manifest.json")
    with open(manifest_path, "rb") as src, open(dest, "wb") as dst:
        dst.write(src.read())
    git("add", "delivery-manifest.json")
    status = subprocess.run(
        ["git", "-C", repo_dir, "status", "--porcelain", "delivery-manifest.json"],
        capture_output=True, text=True, check=True,
    ).stdout.strip()
    if not status:
        print("manifest unchanged; nothing to push")
        return
    git("commit", "-m", "Update delivery manifest")
    git("push", "origin", "delivery-manifest")
    print("manifest pushed")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--delivery-root",
        default=r"C:\Users\hiraba\Documents\reel-kenkyu\delivery",
        help="納品フォルダ (default: Windows の delivery)",
    )
    parser.add_argument("--repo", default=None, help="reel-research-lab の clone のパス")
    parser.add_argument("--push", action="store_true", help="生成後に delivery-manifest ブランチへ push する")
    parser.add_argument("--out", default="delivery-manifest.json", help="出力先 (--push 時は一時ファイルとして使う)")
    args = parser.parse_args()

    manifest = build_manifest(args.delivery_root)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=1, sort_keys=True)
    print(f"wrote {args.out}: delivery {len(manifest['delivery'])} eps, legacy {len(manifest['legacy'])} eps")

    if args.push:
        if not args.repo:
            print("--push には --repo が必要です", file=sys.stderr)
            return 1
        push_manifest(args.repo, args.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
