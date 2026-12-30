#!/usr/bin/env python3
"""Point the pages at the site's own copies of KaTeX 0.16.9 and Paged.js 0.4.3 in HTML/vendor/ instead of jsDelivr
(Doc/Marie, 30.12.2026, DSGVO: every request to cdn.jsdelivr.net hands the visitor's IP to a third party - as the
fonts, see tools/fonts/selfhost.py). The files themselves come from tools/vendor/fetch.py.

    python3 tools/vendor/selfhost.py [--check] [path ...]      (default: the files git tracks under HTML/)

Rewrites, in .html/.htm/.css files, every
    https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/<file>    -> vendor/katex-0.16.9/<file>
    https://cdn.jsdelivr.net/npm/pagedjs@0.4.3/dist/<file>   -> vendor/pagedjs-0.4.3/<file>
with the path relative to the file: a tag or a string in an inline script resolves against the page, a url() in a style
sheet against the style sheet - both are the file's own folder (e.g. ../../vendor/... in a book chapter). Nothing else in
the line changes (crossorigin, onload, defer stay). A file the vendor folder does not have stops the run: fetch it first.
Only bytes are swapped, so line ends, BOMs and encodings stay as they were. Idempotent: a second run changes nothing,
and the result only depends on the tracked files, so it is the same on any checkout of the same commit.

JavaScript files are not rewritten: a URL in a script resolves against the page that runs it, not against the script.
Those few files find vendor/ from their own address by hand (js/buch-vektoren.js, buch-gy7.js, buch-gy12lk.js for
three.js 0.160.0, svp/svp-news.js and svp/svp-plan-text.js for KaTeX).

--check rewrites nothing; it lists every line under HTML/ and tools/ (this folder excepted) that still names
katex@0.16.9 or pagedjs@0.4.3 on jsDelivr, and three@0.160.0 on jsDelivr in the books (buch/, js/buch*), and exits 1
if there is one. Other libraries and versions on CDNs are listed as out of scope without failing the check.
"""
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, '..', '..'))
HTML = os.path.join(REPO, 'HTML')
VENDOR = os.path.join(HTML, 'vendor')
FOLDER = {b'katex@0.16.9': 'katex-0.16.9', b'pagedjs@0.4.3': 'pagedjs-0.4.3'}
# the rewrite: one of the two packages, its dist/ folder, a file name (no quote, space, bracket or query)
URL = re.compile(rb'(?:https?:)?//cdn\.jsdelivr\.net/npm/(katex@0\.16\.9|pagedjs@0\.4\.3)/dist/([A-Za-z0-9_./-]+)')
# the check: the two packages anywhere, three.js 0.160.0 in the books only
LEFT = re.compile(rb'cdn\.jsdelivr\.net/npm/(?:katex@0\.16\.9|pagedjs@0\.4\.3)\b')
THREE = re.compile(rb'cdn\.jsdelivr\.net/npm/three@0\.160\.0\b')
OTHER = re.compile(rb'(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|esm\.sh)/[^"\'\s<>)]*(?:katex|three|paged)'
                   rb'[^"\'\s<>)]*', re.I)
TEXT = ('.html', '.htm', '.css')
SKIP_DIRS = {'.git', 'node_modules'}


def tracked(roots):
    """The files git tracks under the roots (plain files given by name are taken as they are)."""
    out, walk = [], []
    for r in roots:
        (out if os.path.isfile(r) else walk).append(r)
    if walk:
        try:
            ls = subprocess.run(['git', '-C', REPO, 'ls-files', '-z', '--'] + [os.path.relpath(r, REPO) for r in walk],
                                capture_output=True, check=True).stdout
            out += [os.path.join(REPO, p) for p in ls.decode('utf-8').split('\0') if p]
        except (OSError, subprocess.CalledProcessError):
            for r in walk:  # not a git checkout: every file
                for dp, dn, fn in os.walk(r):
                    dn[:] = [d for d in dn if d not in SKIP_DIRS]
                    out += [os.path.join(dp, f) for f in fn]
    return sorted(p for p in out if os.path.isfile(p))


def rewrite(path, data):
    rel = os.path.relpath(VENDOR, os.path.dirname(os.path.abspath(path))).replace(os.sep, '/')

    def local(m):
        folder, name = FOLDER[m.group(1)], m.group(2).decode('ascii')
        if not os.path.isfile(os.path.join(VENDOR, folder, name)):
            sys.exit('%s: no HTML/vendor/%s/%s for %s - fetch it first (tools/vendor/fetch.py)'
                     % (os.path.relpath(path), folder, name, m.group(0).decode('ascii')))
        return ('%s/%s/%s' % (rel, folder, name)).encode('ascii')

    return URL.sub(local, data)


def in_books(path):
    rel = os.path.relpath(path, HTML).replace(os.sep, '/')
    return rel.startswith('buch/') or rel.startswith('js/buch')


def main(argv):
    check = '--check' in argv
    roots = [os.path.abspath(a) for a in argv if not a.startswith('--')]
    if not roots:
        roots = [HTML, os.path.join(REPO, 'tools')] if check else [HTML]
    changed, left, other = 0, [], []
    for p in tracked(roots):
        if os.path.commonpath([p, VENDOR]) == VENDOR or os.path.commonpath([p, HERE]) == HERE:
            continue
        try:
            data = open(p, 'rb').read()
        except OSError:
            continue
        if b'cdn.jsdelivr.net' not in data and not OTHER.search(data):
            continue
        if not check and p.endswith(TEXT):
            new = rewrite(p, data)
            if new != data:
                open(p, 'wb').write(new)
                changed += 1
                data = new
        if not check:
            continue
        books = in_books(p)
        for i, line in enumerate(data.split(b'\n'), 1):
            show = '%s:%d: %s' % (os.path.relpath(p, REPO), i, line.strip()[:160].decode('utf-8', 'replace'))
            if LEFT.search(line) or (books and THREE.search(line)):
                left.append(show)
            elif OTHER.search(line):
                other.append(show)
    if not check:
        print('%d files rewritten' % changed)
        return 0
    for l in left:
        print(l)
    print('%d lines still load KaTeX 0.16.9 / Paged.js 0.4.3 / three.js 0.160.0 (books) from jsDelivr' % len(left))
    if '--verbose' in argv:
        for l in other:
            print('  out of scope: ' + l)
    print('%d lines name other KaTeX/three/Paged.js copies on a CDN (out of scope%s)'
          % (len(other), '' if '--verbose' in argv else ', --verbose lists them'))
    return 1 if left else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
