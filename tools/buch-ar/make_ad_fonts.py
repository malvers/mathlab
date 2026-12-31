"""Build the 'Arabic digits, non-Latin' cuts of Vazirmatn (vazirmatn-ad-nl-{regular,medium,semibold,bold}.woff2) from the
variable non-Latin cut vazirmatn-nl-wght.woff2: a static instance per weight (400/500/600/700) whose 0-9 are drawn with
the glyphs of the Arabic-Indic digits U+0660-U+0669 (٠١٢٣٤٥٦٧٨٩ - with the Arabic ٤ ٥ ٦, not the Persian ۴ ۵ ۶ of the
Farsi-digit cut, whose U+0664-0666 show the Persian forms), and ¹ ² ³ as small raised ١ ٢ ٣ (for «سم²»).
Vazirmatn is OFL 1.1 without a Reserved Font Name; the cut is renamed "Vazirmatn AD NL".
    python3 tools/buch-ar/make_ad_fonts.py HTML/fonts        (needs fonttools and brotli)"""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
D = sys.argv[1]
S, DY = 0.6, 820                     # superscripts: scale and raise (units per em 2048)
for w, wght in (('regular', 400), ('medium', 500), ('semibold', 600), ('bold', 700)):
    t = instancer.instantiateVariableFont(TTFont(f'{D}/vazirmatn-nl-wght.woff2'), {'wght': wght})
    best = t.getBestCmap()
    glyf, hmtx = t['glyf'], t['hmtx']
    for sub in t['cmap'].tables:
        if sub.isUnicode():
            for i in range(10): sub.cmap[0x30 + i] = best[0x660 + i]
    for cp, base in ((0xB9, 0x661), (0xB2, 0x662), (0xB3, 0x663)):
        name, bname = 'uni%04X.ar' % cp, best[base]
        adv, lsb = hmtx[bname]
        c = GlyphComponent(); c.glyphName = bname; c.x = 30; c.y = DY; c.flags = 0x4; c.transform = [[S, 0], [0, S]]
        g = Glyph(); g.numberOfContours = -1; g.components = [c]
        t.setGlyphOrder(t.getGlyphOrder() + [name]); glyf[name] = g; hmtx[name] = (int(adv * S) + 60, int(lsb * S) + 30)
        for sub in t['cmap'].tables:
            if sub.isUnicode(): sub.cmap[cp] = name
    sty = {'regular': 'Regular', 'medium': 'Medium', 'semibold': 'SemiBold', 'bold': 'Bold'}[w]
    nm = t['name']
    for rec in list(nm.names):
        if rec.nameID in (1, 16): rec.string = 'Vazirmatn AD NL'
        elif rec.nameID in (2, 17): rec.string = sty if rec.nameID == 17 else ('Bold' if w == 'bold' else 'Regular')
        elif rec.nameID == 4: rec.string = 'Vazirmatn AD NL ' + sty
        elif rec.nameID == 6: rec.string = 'VazirmatnADNL-' + sty
        elif rec.nameID == 3: rec.string = 'Vazirmatn AD NL ' + sty + ' (from vazirmatn-nl-wght)'
    t.flavor = 'woff2'
    t.save(f'{D}/vazirmatn-ad-nl-{w}.woff2')
    t2 = TTFont(f'{D}/vazirmatn-ad-nl-{w}.woff2'); c2 = t2.getBestCmap(); g2 = t2['glyf']
    same = g2[c2[0x34]].getCoordinates(g2)[0] == g2[c2[0x6F4]].getCoordinates(g2)[0] if 0x6F4 in c2 else None
    print(w, c2[0x34], 'Arabic ٤ differs from Persian ۴:', not same, t2['name'].getDebugName(4))
