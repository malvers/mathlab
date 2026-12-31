#!/usr/bin/env python3
"""Replace Google Fonts in pages by the site's own copies in HTML/fonts/ (Doc, 25.12.2026: "ja, bitte alle Schriften
selbst hosten" - every request to fonts.googleapis.com / fonts.gstatic.com hands the visitor's IP to Google).

    python3 tools/fonts/selfhost.py [--check] [path ...]      (default: HTML/)

Rewrites, in .html/.htm/.css files:
  - <link rel="preconnect"|"dns-prefetch" href="https://fonts.googleapis.com|fonts.gstatic.com"> -> removed
  - <link ... href="https://fonts.googleapis.com/css2?family=A&family=B..."> -> one <link rel="stylesheet"> per family,
    href relative to the file: fonts/<family>.css (e.g. "Playfair Display" -> playfair-display.css)
  - @import url('https://fonts.googleapis.com/css2?...') -> one @import per family, relative to the file
  - a <noscript> that only wraps such a link (the media="print" trick) -> removed, the link above it suffices
Idempotent: a second run changes nothing. --check only lists what is left and exits 1 if anything is.
Anything else that still names Google Fonts (a URL built in JavaScript, a service worker's precache list) is listed
for a hand edit. A family without a file in HTML/fonts/ stops the run: add it there first (see HTML/fonts/*.css).
"""
import os, re, sys, urllib.parse

HTML = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'HTML'))
FONTS = os.path.join(HTML, 'fonts')
GOOGLE = re.compile(r'fonts\.(googleapis|gstatic)\.com')
URL = r'https?://fonts\.googleapis\.com/css2?\?[^"\'\s<>)]+'
PRECONNECT = re.compile(r'[ \t]*<link\b(?=[^>]*\brel=["\'](?:preconnect|dns-prefetch)["\'])(?=[^>]*\bhref=["\']https?://fonts\.(?:googleapis|gstatic)\.com/?["\'])[^>]*>[ \t]*(?:<!--[^\n]*?-->)?[ \t]*\n?')
NOSCRIPT = re.compile(r'[ \t]*<noscript>\s*<link\b[^>]*fonts\.googleapis\.com[^>]*>\s*</noscript>[ \t]*\n?')
LINK = re.compile(r'(?m)^([ \t]*)<link\b[^>]*?\bhref=["\'](' + URL + r')["\'][^>]*>')
IMPORT = re.compile(r'(?m)^([ \t]*)@import\s+url\(\s*["\']?(' + URL + r')["\']?\s*\)\s*;')


def families(url):
    q = urllib.parse.urlparse(url.replace('&amp;', '&')).query
    out = []
    for part in q.split('&'):
        if part.startswith('family='):
            name = urllib.parse.unquote_plus(part[7:]).split(':')[0].strip()
            css = name.lower().replace(' ', '-') + '.css'
            if not os.path.exists(os.path.join(FONTS, css)):
                sys.exit('no HTML/fonts/%s for "%s" (%s) - add the family first' % (css, name, url))
            out.append(css)
    return out


def rewrite(path, text):
    rel = os.path.relpath(FONTS, os.path.dirname(path)).replace(os.sep, '/')
    had_link = [False]

    def link(m):
        had_link[0] = True
        ind = m.group(1)
        return '\n'.join('%s<link rel="stylesheet" href="%s/%s">' % (ind, rel, f) for f in families(m.group(2)))

    def imp(m):
        ind = m.group(1)
        return '\n'.join("%s@import url('%s/%s');" % (ind, rel, f) for f in families(m.group(2)))

    text = NOSCRIPT.sub('', text)
    text = PRECONNECT.sub('', text)
    text = LINK.sub(link, text)
    text = IMPORT.sub(imp, text)
    return text


def main(argv):
    check = '--check' in argv
    roots = [a for a in argv if not a.startswith('--')] or [HTML]
    changed, left = 0, []
    for root in roots:
        walk = [(os.path.dirname(root), [], [os.path.basename(root)])] if os.path.isfile(root) else os.walk(root)
        for dp, dn, fn in walk:
            dn[:] = [d for d in dn if d not in ('.git', 'node_modules')]
            for f in fn:
                p = os.path.join(dp, f)
                try:
                    s = open(p, encoding='utf-8').read()
                except (UnicodeDecodeError, OSError):
                    continue
                # tools/fonts/ itself: fetch.py is the one place that asks Google - on Doc's Mac, once per family
                if not GOOGLE.search(s) or os.path.dirname(os.path.abspath(p)) == os.path.dirname(os.path.abspath(__file__)):
                    continue
                t = s
                if f.endswith(('.html', '.htm', '.css')) and not check:
                    t = rewrite(p, s)
                    if t != s:
                        open(p, 'w', encoding='utf-8').write(t)
                        changed += 1
                for i, line in enumerate(t.split('\n'), 1):
                    # a comment that tells why (fonts/*.css, this file) is no request
                    if GOOGLE.search(line) and not line.lstrip().startswith(('/*', '*', '//', '#', '<!--', '-')):
                        left.append('%s:%d: %s' % (os.path.relpath(p), i, line.strip()[:150]))
    if not check:
        print('%d files rewritten' % changed)
    for l in left:
        print(l)
    print('%d lines still name Google Fonts' % len(left))
    return 1 if (check and left) else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
