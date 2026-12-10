#!/usr/bin/env python3
"""Neopen Daily 用の受け口。

POST /pen/daily
  {"date": "YYYY-MM-DD", "image_base64": "<PNG>", "caption": "..."}
を受け取り、Dailyデータベースで「日付」がその日のページを探して、
ページの最後に「＜Neopen Daily＞」見出し＋画像を貼る。
同じ日に2回目以降に送った場合は、前回の見出しと画像を消してから貼り直す。

置き場所: ~/hal-android-bridge/notion/pen_daily.py
"""
import base64
import json
import re
from datetime import date as Date

import requests

from notion.notion_client import BASE, HEADERS, get_blocks

DAILY_DATA_SOURCE_ID = "292b6d9e-ed1d-80ab-9d8d-000b936c2fce"
HEADING_TEXT = "＜Neopen Daily＞"
OLD_HEADINGS = ("✍ 手書き",)  # 以前の見出し（貼り直すときに一緒に消す）
MAX_BODY = 8 * 1024 * 1024  # 8MB（base64込み）
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


def _json_headers():
    h = dict(HEADERS)
    h["Content-Type"] = "application/json"
    return h


def find_daily_page_id(day):
    """「日付」が day のDailyページのIDを返す。無ければ None。"""
    response = requests.post(
        BASE + f"/data_sources/{DAILY_DATA_SOURCE_ID}/query",
        headers=_json_headers(),
        json={"filter": {"property": "日付", "date": {"equals": day}}, "page_size": 5},
        timeout=20,
    )
    response.raise_for_status()
    results = response.json().get("results", [])
    return results[0]["id"] if results else None


def upload_png(png_bytes, filename):
    """Notionにファイルをアップロードして file_upload の ID を返す。"""
    response = requests.post(
        BASE + "/file_uploads",
        headers=_json_headers(),
        json={"filename": filename, "content_type": "image/png"},
        timeout=20,
    )
    response.raise_for_status()
    upload_id = response.json()["id"]

    response = requests.post(
        BASE + f"/file_uploads/{upload_id}/send",
        headers=HEADERS,  # multipart はrequestsにContent-Typeを任せる
        files={"file": (filename, png_bytes, "image/png")},
        timeout=60,
    )
    response.raise_for_status()
    return upload_id


def remove_previous(page_id):
    """前回貼った見出しと、その直後に続く画像を消す。"""
    blocks = get_blocks(page_id)
    removed = 0
    i = 0
    while i < len(blocks):
        b = blocks[i]
        if b["type"].startswith("heading_") and b["text"].strip() in (HEADING_TEXT,) + OLD_HEADINGS:
            targets = [b]
            j = i + 1
            while j < len(blocks) and blocks[j]["type"] == "image":
                targets.append(blocks[j])
                j += 1
            for t in targets:
                requests.delete(BASE + f"/blocks/{t['id']}", headers=HEADERS, timeout=20).raise_for_status()
                removed += 1
            i = j
        else:
            i += 1
    return removed


def append_image(page_id, upload_id, caption):
    rich = [{"type": "text", "text": {"content": caption[:200]}}] if caption else []
    response = requests.patch(
        BASE + f"/blocks/{page_id}/children",
        headers=_json_headers(),
        json={"children": [
            {"type": "heading_3", "heading_3": {"rich_text": [{"type": "text", "text": {"content": HEADING_TEXT}}]}},
            {"type": "image", "image": {"type": "file_upload", "file_upload": {"id": upload_id}, "caption": rich}},
        ]},
        timeout=20,
    )
    response.raise_for_status()


def handle_pen_post(handler):
    try:
        length = int(handler.headers.get("Content-Length", "0"))
        if not 1 <= length <= MAX_BODY:
            handler.send_json(400, {"error": "Invalid body size"})
            return
        payload = json.loads(handler.rfile.read(length))
        if not isinstance(payload, dict):
            raise ValueError()

        day = payload.get("date")
        if not isinstance(day, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", day):
            raise ValueError()
        Date.fromisoformat(day)

        png = base64.b64decode(payload.get("image_base64", ""), validate=True)
        if not png.startswith(PNG_MAGIC):
            raise ValueError()
        caption = payload.get("caption") if isinstance(payload.get("caption"), str) else ""
    except (ValueError, TypeError):
        handler.send_json(400, {"error": "Invalid request"})
        return

    try:
        page_id = find_daily_page_id(day)
        if page_id is None:
            handler.send_json(404, {"error": "Daily not found", "date": day})
            return
        upload_id = upload_png(png, f"pen-{day}.png")
        removed = remove_previous(page_id)
        append_image(page_id, upload_id, caption)
        handler.send_json(200, {"ok": True, "date": day, "page_id": page_id, "replaced": removed > 0})
    except requests.HTTPError as e:
        detail = ""
        try:
            detail = e.response.json().get("message", "")[:200]
        except Exception:
            pass
        print(f"[HAL Bridge] Pen daily Notion error: {e.response.status_code} {detail}", flush=True)
        handler.send_json(502, {"error": "Notion request failed", "detail": detail})
    except Exception as e:
        print(f"[HAL Bridge] Pen daily error: {type(e).__name__}", flush=True)
        handler.send_json(502, {"error": "Pen daily failed"})
