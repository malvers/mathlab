"""Build the 'Arabic digits, non-Latin' cuts of Vazirmatn (vazirmatn-ad-nl-*.woff2) from the 'Farsi digits, non-Latin'
cuts (vazirmatn-fd-nl-*.woff2): 0-9 drawn with the glyphs of the Arabic-Indic digits U+0660-U+0669 (٠١٢٣٤٥٦٧٨٩), not the
Persian ones (۰۱۲۳۴۵۶۷۸۹). Vazirmatn is OFL 1.1 without a Reserved Font Name; the cut is renamed "Vazirmatn AD NL"."""
import sys
from fontTools.ttLib import TTFont
D = sys.argv[1]
for w in ('regular', 'medium', 'semibold', 'bold'):
    t = TTFont(f'{D}/vazirmatn-fd-nl-{w}.woff2')
    best = t.getBestCmap()
    target = {0x30 + i: best[0x660 + i] for i in range(10)}
    for sub in t['cmap'].tables:
        if sub.isUnicode():
            for cp, g in target.items():
                if cp in sub.cmap: sub.cmap[cp] = g
    nm = t['name']
    for rec in nm.names:
        s = rec.toUnicode()
        if 'FD NL' in s or 'FD-NL' in s or 'FDNL' in s:
            rec.string = s.replace('FD NL', 'AD NL').replace('FD-NL', 'AD-NL').replace('FDNL', 'ADNL')
    t.flavor = 'woff2'
    t.save(f'{D}/vazirmatn-ad-nl-{w}.woff2')
    t2 = TTFont(f'{D}/vazirmatn-ad-nl-{w}.woff2'); c = t2.getBestCmap()
    print(w, [c[0x30 + i] for i in range(10)], t2['name'].getDebugName(4))
