"""Add ¹ ² ³ (U+00B9, U+00B2, U+00B3) to the Vazirmatn AD NL cuts as composites of the Arabic-Indic ١ ٢ ٣, scaled and
raised - so "سم²" in an Arabic line shows a small Arabic-Indic ٢ like every other digit (js/buch-ar.css)."""
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
D = sys.argv[1]
S, DY = 0.6, 820
for w in ('regular', 'medium', 'semibold', 'bold'):
    f = f'{D}/vazirmatn-ad-nl-{w}.woff2'
    t = TTFont(f)
    glyf, hmtx = t['glyf'], t['hmtx']
    best = t.getBestCmap()
    for cp, base in ((0xB9, 0x661), (0xB2, 0x662), (0xB3, 0x663)):
        name = 'uni%04X.ar' % cp
        bname = best[base]
        adv, lsb = hmtx[bname]
        c = GlyphComponent(); c.glyphName = bname; c.x = 30; c.y = DY; c.flags = 0x4
        c.transform = [[S, 0], [0, S]]
        g = Glyph(); g.numberOfContours = -1; g.components = [c]
        if name not in glyf.glyphs:
            t.setGlyphOrder(t.getGlyphOrder() + [name])
        glyf[name] = g
        hmtx[name] = (int(adv * S) + 60, int(lsb * S) + 30)
        for sub in t['cmap'].tables:
            if sub.isUnicode(): sub.cmap[cp] = name
    t.save(f)
    t2 = TTFont(f); print(w, [t2.getBestCmap().get(c) for c in (0xB9, 0xB2, 0xB3)])
