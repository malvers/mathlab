#!/usr/bin/env python3
"""The Real Salary: add a new moment straight to the page source (no PowerPoint any more).

Since 10.12.2026 the master of HTML/the-real-salary.html is the private folder
~/PRIVAT MRA/Bewerbungen/real-salary-web (content.json + <id>.jpg + <id>-thumb.jpg), not the
deck. Do NOT run tools/real-salary.py any more: it rebuilds content.json from the deck and
would drop every moment added here.

This script takes one picture (screenshot, photo), writes the web JPEGs exactly like
tools/real-salary.py (same sizes, quality and id = hash of the full JPEG) and puts the new
moment at the FRONT of the wall (right after the title moment). It refuses a picture that is
already on the page. Existing deep links (#m<n>) stay valid: the new moment gets n = max + 1.

    python3 tools/real-salary-add.py <picture> [--kind worte|bilder|zahlen] [--score 9,65]
                                     [--cap "short caption"] [--body "longer text"] [--dry-run]
    node scripts/cv-docs.mjs ~/"PRIVAT MRA/Bewerbungen/real-salary-web" HTML/resources/real-salary
    bash tools/real-salary-r2.sh          # live the page reads the sealed files from R2

kind: worte = letter/mail/message (default), bilder = photo, zahlen = survey (use --score).
To add several moments, run the oldest first: each run goes in front of the previous one.
"""
import argparse
import hashlib
import importlib.util
import json
import os
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

# Image settings and the output folder come from tools/real-salary.py - one place only.
_spec = importlib.util.spec_from_file_location("real_salary", Path(__file__).with_name("real-salary.py"))
rs = importlib.util.module_from_spec(_spec)
_argv, sys.argv = sys.argv, sys.argv[:1]      # real-salary.py reads sys.argv[1] at import time
_spec.loader.exec_module(rs)
sys.argv = _argv

OUT = rs.OUT
CONTENT = OUT / "content.json"


def load_picture(path):
    """the picture upright, flattened onto white (screenshots may carry alpha)"""
    im = Image.open(path)
    im.load()
    im = ImageOps.exif_transpose(im)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    return im.convert("RGB")


def write_atomic(path, blob):
    fd, tmp = tempfile.mkstemp(dir=path.parent, prefix=".tmp-", suffix=path.suffix)
    with os.fdopen(fd, "wb") as f:
        f.write(blob)
    os.chmod(tmp, 0o644)
    os.replace(tmp, path)


def main():
    ap = argparse.ArgumentParser(description="Add a moment to the front of The Real Salary.")
    ap.add_argument("picture", type=Path)
    ap.add_argument("--kind", choices=("worte", "bilder", "zahlen"), default="worte")
    ap.add_argument("--score", help='e.g. "9,65" (green mark on the card)')
    ap.add_argument("--cap", action="append", default=[], help="short caption, repeatable")
    ap.add_argument("--body", action="append", default=[], help="longer text, repeatable")
    ap.add_argument("--dry-run", action="store_true", help="show what would happen, write nothing")
    a = ap.parse_args()

    if not a.picture.is_file():
        sys.exit(f"No such picture: {a.picture}")
    content = json.loads(CONTENT.read_text())
    moments = content["moments"]

    im = load_picture(a.picture)
    full = im.copy()
    full.thumbnail((rs.FULL, rs.FULL), Image.LANCZOS)
    data = rs.jpeg(full, rs.Q_FULL)
    pid = "p" + hashlib.sha1(data).hexdigest()[:10]
    for m in moments:
        if any(i["id"] == pid for i in m["imgs"]):
            sys.exit(f"Already on the page: {pid} is in moment n={m['n']} ({m['key']}). Nothing written.")
    th = im.copy()
    th.thumbnail((rs.THUMB, rs.THUMB * 3), Image.LANCZOS)
    thumb = rs.jpeg(th, rs.Q_THUMB)

    paras = a.cap + a.body
    key = hashlib.sha1(json.dumps([[pid], paras], ensure_ascii=False).encode()).hexdigest()[:8]
    m = {"n": max((x["n"] for x in moments), default=0) + 1, "key": key, "kind": a.kind,
         "imgs": [{"id": pid, "w": full.width, "h": full.height}], "cap": a.cap, "body": a.body}
    if a.score:
        m["score"] = a.score
    # front of the wall = right after the title moment(s)
    at = next((i for i, x in enumerate(moments) if x["kind"] != "titel"), len(moments))

    print(f"{'(dry run) ' if a.dry_run else ''}new moment n={m['n']} key={key} kind={a.kind} "
          f"picture={pid} {full.width}x{full.height} at wall position 1 (list index {at})")
    if a.dry_run:
        return
    write_atomic(OUT / (pid + ".jpg"), data)
    write_atomic(OUT / (pid + "-thumb.jpg"), thumb)
    moments.insert(at, m)
    write_atomic(CONTENT, json.dumps(content, ensure_ascii=False, indent=1).encode())
    print(f"{len(moments)} moments. Next: seal (scripts/cv-docs.mjs), check locally, R2 upload.")


if __name__ == "__main__":
    main()
