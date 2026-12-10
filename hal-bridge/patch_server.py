#!/usr/bin/env python3
"""HAL Bridge の server.py に Neopen Daily 用の変更を加える。

変更は2つだけ:
  1. GitHub Pages（https://murmux54.github.io）からのブラウザ通信を許可する（CORS）
  2. POST /pen/daily を notion/pen_daily.py に渡す

- 実行前に server.py のバックアップを作る
- すでに変更済みなら何もしない
- 変更後に文法チェックし、失敗したらバックアップに戻す

使い方: python3 patch_server.py
"""
import py_compile
import shutil
import sys
from datetime import datetime
from pathlib import Path

SERVER = Path.home() / "hal-android-bridge/server.py"
MARK = "# Neopen Daily"

CORS_BLOCK = '''class Handler(BaseHTTPRequestHandler):
    # Neopen Daily: GitHub Pages のアプリからの通信だけを許可する（CORS）
    ALLOWED_ORIGINS = ("https://murmux54.github.io",)

    def end_headers(self):
        origin = self.headers.get("Origin", "") if hasattr(self, "headers") and self.headers else ""
        if origin in self.ALLOWED_ORIGINS:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")
        super().end_headers()

    def do_OPTIONS(self):
        origin = self.headers.get("Origin", "")
        if origin not in self.ALLOWED_ORIGINS:
            self.send_response(403)
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Authorization, Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Content-Length", "0")
        self.end_headers()
'''

POST_ANCHOR = '''        # HAL G2 Daily body paragraph edit routes
        if urlparse(self.path).path == "/daily/body-edit-save":'''

POST_ROUTE = '''        # Neopen Daily: 手書き画像を今日のDailyに貼る
        if urlparse(self.path).path == "/pen/daily":
            from notion.pen_daily import handle_pen_post
            handle_pen_post(self)
            return

'''


def main():
    text = SERVER.read_text(encoding="utf-8")
    if MARK in text:
        print("すでに変更済みです。何もしませんでした。")
        return 0

    head = "class Handler(BaseHTTPRequestHandler):\n"
    if text.count(head) != 1 or text.count(POST_ANCHOR) != 1:
        print("server.py の形が想定と違うので、変更を中止しました（ファイルは変えていません）。")
        return 1

    backup = SERVER.with_name(f"server.py.bak-pen-{datetime.now():%Y%m%d-%H%M%S}")
    shutil.copy2(SERVER, backup)

    new = text.replace(head, CORS_BLOCK, 1).replace(POST_ANCHOR, POST_ROUTE + POST_ANCHOR, 1)
    SERVER.write_text(new, encoding="utf-8")

    try:
        py_compile.compile(str(SERVER), doraise=True)
    except py_compile.PyCompileError as e:
        shutil.copy2(backup, SERVER)
        print("文法チェックに失敗したので元に戻しました:", e)
        return 1

    print("変更しました。バックアップ:", backup)
    return 0


if __name__ == "__main__":
    sys.exit(main())
