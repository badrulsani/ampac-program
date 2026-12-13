#!/usr/bin/env python3
"""Threads comment helper for @badrulsani.

The access token is never stored here. In the cloud session the network proxy
adds it to every request to graph.threads.net. To run elsewhere, set
THREADS_TOKEN and it is sent as a Bearer header.

Commands
  pending  [--days N] [--out FILE]   list comments that still need a reply
  send     FILE [--live] [--gap S]   post replies from a drafts file
                                     (dry run unless --live is given)
  hide     FILE [--live]             hide spam comments listed in FILE

Drafts file: JSON list of {"reply_to_id": "...", "text": "..."}; any other
keys (username, comment, kategori) are ignored by send.
"""
import argparse
import json
import os
import sys
import time
from datetime import datetime, timedelta, timezone

import requests

API = "https://graph.threads.net/v1.0"
OWNER = "badrulsani"
SESSION = requests.Session()
if os.environ.get("THREADS_TOKEN"):
    SESSION.headers["Authorization"] = "Bearer " + os.environ["THREADS_TOKEN"]


def api(method, path, **params):
    r = SESSION.request(method, f"{API}/{path}", params=params, timeout=30)
    data = r.json()
    if "error" in data:
        raise RuntimeError(f"{path}: {data['error'].get('message')}")
    return data


def paged(path, **params):
    while True:
        data = api("GET", path, **params)
        yield from data.get("data", [])
        after = data.get("paging", {}).get("cursors", {}).get("after")
        if not after or not data.get("paging", {}).get("next"):
            return
        params["after"] = after


def parse_ts(ts):
    return datetime.strptime(ts, "%Y-%m-%dT%H:%M:%S%z")


def recent_posts(days):
    cutoff = datetime.now(timezone.utc) - timedelta(days=days)
    for post in paged("me/threads", fields="id,text,timestamp,permalink", limit=25):
        if parse_ts(post["timestamp"]) < cutoff:
            return
        yield post


SKIP_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "skip.txt")


def skipped():
    """Comment ids Abg Badr chose not to answer (one per line, # comments ok)."""
    if not os.path.exists(SKIP_FILE):
        return set()
    return {ln.split("#")[0].strip() for ln in open(SKIP_FILE)} - {""}


def pending(days):
    """Comments with no reply from OWNER yet.

    Counts top-level comments on OWNER's posts, and replies people leave
    under OWNER's own replies (follow-ups in a conversation).
    """
    out = []
    skip = skipped()
    for post in recent_posts(days):
        convo = list(paged(
            f"{post['id']}/conversation",
            fields="id,text,username,timestamp,replied_to,hide_status",
            limit=100,
        ))
        owner_ids = {c["id"] for c in convo if c.get("username") == OWNER}
        answered = {c.get("replied_to", {}).get("id")
                    for c in convo if c.get("username") == OWNER}
        for c in convo:
            if c.get("username") == OWNER or c["id"] in answered or c["id"] in skip:
                continue
            if c.get("hide_status") not in (None, "NOT_HUSHED"):
                continue
            parent = c.get("replied_to", {}).get("id")
            if parent != post["id"] and parent not in owner_ids:
                continue
            out.append({
                "reply_to_id": c["id"],
                "username": c.get("username"),
                "comment": c.get("text") or "",
                "timestamp": c["timestamp"],
                "post_id": post["id"],
                "post": (post.get("text") or "")[:120],
                "follow_up": parent != post["id"],
            })
    return out


def send(path, live, gap):
    drafts = json.load(open(path))
    log = []
    for d in drafts:
        if not d.get("text"):
            continue
        if not live:
            print(f"[dry run] -> {d.get('username', d['reply_to_id'])}: {d['text']}")
            continue
        try:
            made = api("POST", "me/threads", media_type="TEXT",
                       text=d["text"], reply_to_id=d["reply_to_id"])
            time.sleep(2)
            pub = api("POST", "me/threads_publish", creation_id=made["id"])
            log.append({**d, "status": "sent", "id": pub["id"]})
            print(f"sent -> {d.get('username', d['reply_to_id'])}")
        except Exception as e:  # keep going; report at the end
            log.append({**d, "status": "failed", "error": str(e)})
            print(f"FAILED -> {d.get('username', d['reply_to_id'])}: {e}", file=sys.stderr)
        time.sleep(gap)
    if live:
        stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
        os.makedirs("logs", exist_ok=True)
        json.dump(log, open(f"logs/sent-{stamp}.json", "w"), ensure_ascii=False, indent=1)
        ok = sum(1 for x in log if x["status"] == "sent")
        print(f"{ok} sent, {len(log) - ok} failed")


def hide(path, live):
    for d in json.load(open(path)):
        who = d.get("username", d["reply_to_id"])
        if not live:
            print(f"[dry run] hide {who}: {d.get('comment', '')[:60]}")
            continue
        try:
            api("POST", f"{d['reply_to_id']}/manage_reply", hide="true")
            print(f"hidden -> {who}")
        except Exception as e:
            print(f"FAILED hide -> {who}: {e}", file=sys.stderr)


def main():
    p = argparse.ArgumentParser()
    sub = p.add_subparsers(dest="cmd", required=True)
    a = sub.add_parser("pending")
    a.add_argument("--days", type=int, default=3)
    a.add_argument("--out")
    b = sub.add_parser("send")
    b.add_argument("file")
    b.add_argument("--live", action="store_true")
    b.add_argument("--gap", type=float, default=8.0, help="seconds between replies")
    c = sub.add_parser("hide")
    c.add_argument("file")
    c.add_argument("--live", action="store_true")
    args = p.parse_args()
    if args.cmd == "pending":
        items = pending(args.days)
        text = json.dumps(items, ensure_ascii=False, indent=1)
        if args.out:
            open(args.out, "w").write(text)
            print(f"{len(items)} comments need a reply -> {args.out}")
        else:
            print(text)
    elif args.cmd == "hide":
        hide(args.file, args.live)
    else:
        send(args.file, args.live, args.gap)


if __name__ == "__main__":
    main()
