#!/usr/bin/env python3
"""Download a font family from Google Fonts ONCE, into HTML/fonts/ - so that no visitor's browser ever asks Google for it
(Doc, 25.12.2026: "ja, bitte alle Schriften selbst hosten").

    python3 tools/fonts/fetch.py [family ...]      (default: every family below; files already there are kept)

Per family: Google's own woff2 files (unmodified, as a current Chrome gets them) for the subsets latin, latin-ext,
cyrillic and greek where Google has them (no vietnamese/-ext: no page needs them; unicode-range keeps the browser from
loading a subset a page does not show), fonts/<family>.css with one @font-face per weight like Google's CSS, and the
licence from github.com/google/fonts as fonts/<family>-ofl.txt. Orbitron itself is fonts/orbitron.css (one rule with the
weight range 400 900, from the DocFit work), its Cyrillic letters Tektur in js/orbitron-cyrillic.css (same range).
A new family: add it to FAMILIES and LIC, run this, then tools/fonts/selfhost.py rewrites the pages' Google links.
"""
import collections
import os
import re
import sys
import textwrap
import urllib.request

UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
FONTS = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'HTML', 'fonts'))
KEEP = ('cyrillic', 'greek', 'latin-ext', 'latin')
FAMILIES = {   # file name -> the Google Fonts css2 family query (weights: what the pages asked for, united)
 'tektur': 'Tektur:wght@400;500;600;700;800;900',
 'raleway': 'Raleway:ital,wght@0,200;0,300;0,400;0,500;0,600;0,700;0,900;1,400;1,700',
 'outfit': 'Outfit:wght@200;300;400;500;600;700',
 'inter': 'Inter:wght@300;400;500;600',
 'roboto': 'Roboto:wght@300;400;700',
 'ibm-plex-mono': 'IBM+Plex+Mono:wght@400;500',
 'cinzel': 'Cinzel:wght@400;500;600;700',
 'playfair-display': 'Playfair+Display:ital,wght@0,500;0,700;1,500',
 'im-fell-english': 'IM+Fell+English',
 'caveat': 'Caveat:wght@400;500;600;700',
 'caveat-brush': 'Caveat+Brush',
 'pinyon-script': 'Pinyon+Script',
 'great-vibes': 'Great+Vibes',
 'petit-formal-script': 'Petit+Formal+Script',
 'cormorant-garamond': 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500',
 'eb-garamond': 'EB+Garamond:ital,wght@0,400;0,500;1,400',
}
LIC = {  # family css name -> google/fonts repo dir
 'raleway': 'ofl/raleway', 'outfit': 'ofl/outfit', 'inter': 'ofl/inter', 'roboto': 'ofl/roboto',
 'ibm-plex-mono': 'ofl/ibmplexmono', 'cinzel': 'ofl/cinzel', 'playfair-display': 'ofl/playfairdisplay',
 'im-fell-english': 'ofl/imfellenglish', 'caveat': 'ofl/caveat', 'caveat-brush': 'ofl/caveatbrush',
 'pinyon-script': 'ofl/pinyonscript', 'great-vibes': 'ofl/greatvibes', 'petit-formal-script': 'ofl/petitformalscript',
 'cormorant-garamond': 'ofl/cormorantgaramond', 'eb-garamond': 'ofl/ebgaramond', 'tektur': 'ofl/tektur',
}


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA})).read()
def parse(css):
    out = []
    for m in re.finditer(r'/\* ([\w\[\]-]+) \*/\s*@font-face \{(.*?)\}', css, re.S):
        sub, body = m.group(1), m.group(2)
        d = dict(re.findall(r'([\w-]+):\s*([^;]+);', body))
        url = re.search(r'url\(([^)]+)\)', d['src']).group(1)
        out.append(dict(subset=sub, family=d['font-family'].strip("'"), style=d['font-style'], weight=d['font-weight'],
                        stretch=d.get('font-stretch'), url=url, ur=d.get('unicode-range')))
    return out
report = []
for name in (sys.argv[1:] or FAMILIES):
    css = get('https://fonts.googleapis.com/css2?family=%s&display=swap' % FAMILIES[name]).decode()
    faces = [f for f in parse(css) if f['subset'] in (('cyrillic',) if name == 'tektur' else KEEP)]
    # one file per (style, subset) when all weights share it (variable font), else one per weight
    urls = collections.defaultdict(set)
    for f in faces: urls[(f['style'], f['subset'])].add(f['url'])
    files = {}
    for f in faces:
        parts = [name]
        if f['style'] == 'italic': parts.append('italic')
        if len(urls[(f['style'], f['subset'])]) > 1: parts.append(f['weight'])
        parts.append(f['subset'])
        fn = '-'.join(parts) + '.woff2'
        f['file'] = fn
        if fn in files: assert files[fn] == f['url'], (fn, files[fn], f['url']); continue
        files[fn] = f['url']
    total = 0
    for fn, url in files.items():
        p = os.path.join(FONTS, fn)
        if not os.path.exists(p):
            open(p, 'wb').write(get(url))
        total += os.path.getsize(p)
    fam = faces[0]['family']
    lic = get('https://raw.githubusercontent.com/google/fonts/main/%s/OFL.txt' % LIC[name]).decode('utf-8').replace('\r\n', '\n')
    head = '%s (%s: as Google Fonts serves it, unmodified)\n\n' % (fam, ', '.join(sorted(files)))
    open(os.path.join(FONTS, name + '-ofl.txt'), 'w').write(head + lic)
    weights = sorted({(f['style'], f['weight']) for f in faces})
    subs = [s for s in KEEP if any(f['subset'] == s for f in faces)]
    report.append((name, fam, weights, subs, len(files), total))
    if name == 'tektur':
        continue
    w_txt = ', '.join(w for s, w in weights if s == 'normal')
    it = [w for s, w in weights if s == 'italic']
    if it: w_txt += '; italic ' + ', '.join(it)
    text = ("%s served from docalvers.de itself instead of fonts.googleapis.com: no visitor's request (and IP) goes to "
            "Google for it. One file for every page: <link rel=\"stylesheet\" href=\"../fonts/%s.css\"> (path relative to the "
            "page), in place of Google's <link>. The files are Google's own woff2 (unmodified; SIL Open Font License 1.1, "
            "fonts/%s-ofl.txt), subsets %s. Weights %s: the union of what the pages asked Google for, one rule per weight "
            "like Google's CSS, so a page's own @font-face for the same family and weight (another script under a "
            "unicode-range, e.g. js/buch-prs.css) still joins it.") % (fam, name, name, ' + '.join(subs), w_txt)
    body = textwrap.wrap('/* %s.css \u2014 ' % name + text, 117, subsequent_indent=' * ', break_on_hyphens=False, break_long_words=False)
    lines = body
    lines[-1] += ' */'
    for f in faces:
        lines.append("/* %s */" % f['subset'])
        lines.append("@font-face { font-family: '%s'; font-style: %s; font-weight: %s;%s font-display: swap;" % (
            f['family'], f['style'], f['weight'], (' font-stretch: %s;' % f['stretch']) if f['stretch'] else ''))
        lines.append("    src: url('%s') format('woff2'); unicode-range: %s; }" % (f['file'], f['ur']))
    open(os.path.join(FONTS, name + '.css'), 'w').write('\n'.join(lines) + '\n')
for r in report:
    print(r)
print('total KB', sum(r[5] for r in report) // 1024)
