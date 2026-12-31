#!/usr/bin/env python3
"""Point the pages at the site's own copies of their JavaScript libraries in HTML/vendor/ instead of a CDN
(Doc/Marie, 30.12.2026, DSGVO: every request to cdn.jsdelivr.net, unpkg.com or cdnjs.cloudflare.com hands the visitor's
IP to a third party - as the fonts, see tools/fonts/selfhost.py). The files themselves come from tools/vendor/fetch.py.

    python3 tools/vendor/selfhost.py [--check] [--verbose] [path ...]      (default: the files git tracks under HTML/)

Rewrites, in .html/.htm/.css files, every CDN address of SOURCES below, e.g.
    https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/<file>    -> vendor/katex-0.16.9/<file>
    https://cdn.jsdelivr.net/npm/pagedjs@0.4.3/dist/<file>   -> vendor/pagedjs-0.4.3/<file>
with the path relative to the file: a tag or a string in an inline script resolves against the page, a url() in a style
sheet against the style sheet - both are the file's own folder (e.g. ../../vendor/... in a book chapter). An ES module
address (an import map entry) must start with ./ or ../ to be a path, so there a page at the top level gets
./vendor/...; an import map entry that names a folder (ends in /, as "three/addons/") becomes the vendor folder.
Nothing else in the line changes (crossorigin, onload, defer stay). A file the vendor folder does not have stops the
run: fetch it first. Only bytes are swapped, so line ends, BOMs and encodings stay as they were. Idempotent: a second
run changes nothing, and the result only depends on the tracked files, so it is the same on any checkout of the same
commit.

JavaScript files are not rewritten: a URL in a script resolves against the page that runs it, not against the script.
Those few files find vendor/ from their own address by hand (js/buch-vektoren.js, buch-gy7.js, buch-gy12lk.js for
three.js 0.160.0, svp/svp-news.js and svp/svp-plan-text.js for KaTeX, morpheus/morph3d.js for three.js r128 in its
popup, js/docwolken.js and worldclock/worldclock-globe.js for three-globe's earth pictures).

--check rewrites nothing; it lists every line under HTML/ and tools/ (this folder excepted) that still names one of the
SOURCES on its CDN (or katex@0.16.9 / pagedjs@0.4.3 on jsDelivr at all, or three@0.160.0 on jsDelivr in the books:
buch/, js/buch*), and exits 1 if there is one. With --verbose it also lists, without failing, the other KaTeX, three.js
and Paged.js copies and every other library still on a CDN (out of scope); the Apple emoji pictures of js/apple-emoji.js
(cdn.jsdelivr.net/gh/iamcal/emoji-data, Doc's decision) are only counted.
"""
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.normpath(os.path.join(HERE, '..', '..'))
HTML = os.path.join(REPO, 'HTML')
VENDOR = os.path.join(HTML, 'vendor')
# Every CDN address the site serves itself: (the address up to the file, as a regex; the vendor folder; module).
# What follows the address is the file in the vendor folder: a package's dist/ or build/ is the vendor folder itself
# (the address ends there), other folders of the package (three's examples/, three-globe's example/) keep their path
# (the address ends before them, with a look-ahead). module: the address is used as an ES module specifier.
# A cdnjs address is only here when its bytes equal the npm file in the vendor folder (sha256, see sha256sums.txt).
SOURCES = [
    (r'cdn\.jsdelivr\.net/npm/katex@0\.16\.9/dist/', 'katex-0.16.9', False),
    (r'cdnjs\.cloudflare\.com/ajax/libs/KaTeX/0\.16\.9/', 'katex-0.16.9', False),   # = npm dist/
    (r'cdn\.jsdelivr\.net/npm/katex@0\.16\.0/dist/', 'katex-0.16.0', False),
    (r'cdn\.jsdelivr\.net/npm/katex@0\.16\.8/dist/', 'katex-0.16.8', False),
    (r'cdn\.jsdelivr\.net/npm/katex@0\.16\.11/dist/', 'katex-0.16.11', False),
    (r'cdn\.jsdelivr\.net/npm/katex@0\.16\.21/dist/', 'katex-0.16.21', False),
    (r'cdn\.jsdelivr\.net/npm/pagedjs@0\.4\.3/dist/', 'pagedjs-0.4.3', False),
    (r'cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/', 'three-0.128.0', False),   # = npm build/
    (r'cdn\.jsdelivr\.net/npm/three@0\.128\.0/(?=examples/)', 'three-0.128.0', False),
    (r'unpkg\.com/three@0\.149\.0/build/', 'three-0.149.0', False),
    (r'unpkg\.com/three@0\.160\.0/build/', 'three-0.160.0', True),
    (r'unpkg\.com/three@0\.160\.0/(?=examples/)', 'three-0.160.0', True),
    (r'unpkg\.com/three-globe@2\.27\.0/dist/', 'three-globe-2.27.0', False),
    (r'unpkg\.com/three-globe@2\.27\.0/(?=example/)', 'three-globe-2.27.0', False),
    (r'unpkg\.com/globe\.gl@2\.30\.0/dist/', 'globe.gl-2.30.0', False),
    (r'unpkg\.com/satellite\.js@5\.0\.0/dist/', 'satellite.js-5.0.0', False),
    (r'cdnjs\.cloudflare\.com/ajax/libs/pako/2\.1\.0/', 'pako-2.1.0', False),   # = npm dist/
    (r'unpkg\.com/camera-controls@3\.1\.2/dist/', 'camera-controls-3.1.2', True),
    (r'cdn\.jsdelivr\.net/npm/three@0\.180\.0/build/', 'three-0.180.0', True),
    (r'cdn\.jsdelivr\.net/npm/three@0\.180\.0/(?=examples/)', 'three-0.180.0', True),
    # GitHub range 1.7 = tag 1.7.0 (31.12.2026); its modules/ are byte-identical to npm @met4citizen/talkinghead 1.7.0
    (r'cdn\.jsdelivr\.net/gh/met4citizen/TalkingHead@1\.7/modules/', 'talkinghead-1.7.0', True),
    # tfjs 4.20.0 and html2canvas 1.4.1 are in vendor/ as well, but only ann, gravitation and morpheus/equationocr
    # point at them so far (by hand, 31.12.2026): numberrecognition.html and morpheus/morph.html were not part of
    # that job. To switch those two too, add these rules and run this:
    #   (r'cdn\.jsdelivr\.net/npm/@tensorflow/tfjs@4\.20\.0/dist/', 'tfjs-4.20.0', False),
    #   (r'cdnjs\.cloudflare\.com/ajax/libs/html2canvas/1\.4\.1/', 'html2canvas-1.4.1', False),   # = npm dist/
]
FILE = rb'([A-Za-z0-9_./-]*)'   # a file (no quote, space, bracket or query), or a folder ending in /
RULES = [(re.compile(rb'(?:https?:)?//' + s.encode('ascii') + FILE), folder, module) for s, folder, module in SOURCES]
# the check: the SOURCES anywhere, the two book packages anywhere on jsDelivr, three.js 0.160.0 on jsDelivr in the books
LEFT = re.compile(rb'(?:' + rb'|'.join(s.encode('ascii') for s, _, _ in SOURCES) + rb')|'
                  rb'cdn\.jsdelivr\.net/npm/(?:katex@0\.16\.9|pagedjs@0\.4\.3)\b')
THREE = re.compile(rb'cdn\.jsdelivr\.net/npm/three@0\.160\.0\b')
CDN = rb'(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|esm\.sh)/'
OTHER = re.compile(CDN + rb'[^"\'\s<>)]*(?:katex|three|paged)[^"\'\s<>)]*', re.I)
EMOJI = re.compile(rb'cdn\.jsdelivr\.net/gh/iamcal/emoji-data')
REST = re.compile(CDN + rb'[^"\'\s<>)`]+')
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

    def local(folder, module):
        def sub(m):
            name = m.group(1).decode('ascii')
            there = os.path.join(VENDOR, folder, name)
            if not (os.path.isdir(there) if name.endswith('/') or not name else os.path.isfile(there)):
                sys.exit('%s: no HTML/vendor/%s/%s for %s - fetch it first (tools/vendor/fetch.py)'
                         % (os.path.relpath(path), folder, name, m.group(0).decode('ascii')))
            return ('%s%s/%s/%s' % ('./' if module and not rel.startswith('../') else '', rel, folder, name)).encode('ascii')
        return sub

    for rule, folder, module in RULES:
        data = rule.sub(local(folder, module), data)
    return data


def in_books(path):
    rel = os.path.relpath(path, HTML).replace(os.sep, '/')
    return rel.startswith('buch/') or rel.startswith('js/buch')


def main(argv):
    check = '--check' in argv
    roots = [os.path.abspath(a) for a in argv if not a.startswith('--')]
    if not roots:
        roots = [HTML, os.path.join(REPO, 'tools')] if check else [HTML]
    changed, left, other, rest, emoji = 0, [], [], [], 0
    for p in tracked(roots):
        if os.path.commonpath([p, VENDOR]) == VENDOR or os.path.commonpath([p, HERE]) == HERE:
            continue
        try:
            data = open(p, 'rb').read()
        except OSError:
            continue
        if not REST.search(data):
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
            elif EMOJI.search(line):
                emoji += 1
            elif REST.search(line):
                rest.append(show)
    if not check:
        print('%d files rewritten' % changed)
        return 0
    for l in left:
        print(l)
    print('%d lines still load a library the site serves itself (HTML/vendor/) from a CDN' % len(left))
    if '--verbose' in argv:
        for l in other:
            print('  out of scope: ' + l)
    print('%d lines name other KaTeX/three/Paged.js copies on a CDN (out of scope%s)'
          % (len(other), '' if '--verbose' in argv else ', --verbose lists them'))
    if '--verbose' in argv:
        for l in rest:
            print('  other library: ' + l)
    print('%d lines name other libraries on a CDN (out of scope%s), %d lines the Apple emoji of js/apple-emoji.js'
          % (len(rest), '' if '--verbose' in argv else ', --verbose lists them', emoji))
    return 1 if left else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
