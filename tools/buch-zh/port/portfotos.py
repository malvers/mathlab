# Port the Chinese alt texts of the zh pilot (and new TSV lines) into main's js/buch-fotos.js.
# usage: portfotos.py <zh-pilot version> <main version> <out> [tsv ...]
import re, sys
zh_src, main_src, out = [open(p, encoding='utf-8').read() for p in sys.argv[1:3]] + [sys.argv[3]]
tsvs = sys.argv[4:]

def alt_span(src, fid):
    """(start, end) of the alt object {...} of photo fid, end = index of its closing brace."""
    m = re.search(r"^\s*'" + re.escape(fid) + r"': \{", src, re.M)
    if not m: return None
    i = src.index('alt: {', m.end())
    j = i + len('alt: {'); depth = 1; q = None
    while depth:
        c = src[j]
        if q:
            if c == '\\': j += 1
            elif c == q: q = None
        elif c in '\'"': q = c
        elif c == '{': depth += 1
        elif c == '}': depth -= 1
        j += 1
    return i, j - 1

def zh_value(obj):
    """the source literal of the zh entry inside an alt object, or None"""
    m = re.search(r"(?:^|[{,]\s*)zh: ('(?:[^'\\]|\\.)*')", obj)
    return m.group(1) if m else None

ids = re.findall(r"^\s{8}'([a-z0-9-]+)': \{", zh_src, re.M)
want = {}
for fid in ids:
    sp = alt_span(zh_src, fid)
    v = zh_value(zh_src[sp[0]:sp[1] + 1]) if sp else None
    if v: want[fid] = v
for t in tsvs:
    for line in open(t, encoding='utf-8'):
        if '\t' in line:
            fid, txt = line.rstrip('\n').split('\t', 1)
            want.setdefault(fid, "'" + txt.replace('\\', '\\\\').replace("'", "\\'") + "'")
src = main_src; done = []; missing = []
for fid, v in want.items():
    sp = alt_span(src, fid)
    if not sp: missing.append(fid); continue
    obj = src[sp[0]:sp[1] + 1]
    if zh_value(obj): continue
    k = sp[1]
    while src[k - 1] == ' ': k -= 1
    src = src[:k] + ', zh: ' + v + src[k:]
    done.append(fid)
src = src.replace("alt: what it shows, per language (missing languages fall back to German).",
                  "alt: what it shows, per language (missing languages fall back to German; zh: the photos\n *           of BGY 11 and BGY 12, packages ZH0 and zh-2).")
open(out, 'w', encoding='utf-8').write(src)
print('zh alts wanted', len(want), 'added', len(done), 'missing ids', missing)
