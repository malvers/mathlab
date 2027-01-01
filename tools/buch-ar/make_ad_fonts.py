"""Build the 'Arabic digits, non-Latin' cuts of Vazirmatn (vazirmatn-ad-nl-{regular,medium,semibold,bold}.woff2) from the
variable non-Latin cut vazirmatn-nl-wght.woff2: a static instance per weight (400/500/600/700) whose 0-9 are drawn with
the glyphs of the Arabic-Indic digits U+0660-U+0669 (٠١٢٣٤٥٦٧٨٩ - with the Arabic ٤ ٥ ٦, not the Persian ۴ ۵ ۶ of the
Farsi-digit cut, whose U+0664-0666 show the Persian forms), ¹ ² ³ as small raised ١ ٢ ٣ (for «سم²»), and a larger ٠ for
the indices behind the feature 'ss20' (js/buch-ar.css turns it on in KaTeX's script sizes, .mtight, and in <sub>/<sup>):
at index size the ٠ of the text - a rhombus of 0.2 em, low in the line - is a dot, "x٠" read as "x."; scaled by Z and
raised to the middle of the digits it reads as a zero again (tools/buch-ar/README.md, Decisions), and the subscript
digits ₀-₉ (U+2080-2089, which twelve widget modules write as text: B₀ B₁, z₁ z₂) as small lowered ١ ٢ ٣ … - their ₀ is
the index zero at the same scale, so it never shrinks to a dot (ar-engine2, 01.01.2027).
Vazirmatn is OFL 1.1 without a Reserved Font Name; the cut is renamed "Vazirmatn AD NL".
    python3 tools/buch-ar/make_ad_fonts.py HTML/fonts        (needs fonttools and brotli)"""
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.ttLib.tables import otTables as ot
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from copy import deepcopy
D = sys.argv[1]
S, DY = 0.6, 820                     # superscripts: scale and raise (units per em 2048)
SY = -300                            # subscripts: the same scale, lowered (the digits stand from 0 to 1337)
Z, ZY, ZTAG = 2.0, 600, 'ss20'       # the index zero: scale, height of its centre (the ٠ of the text: 489 - low, where a full stop
                                     # sits), the feature that swaps it in (no other font of the books has an ss20)


def add_single_subst(t, tag, mapping):
    """A feature `tag` with one single substitution, in every script and language of GSUB (the Arabic shaping stays)."""
    G = t['GSUB'].table
    st = ot.SingleSubst(); st.mapping = dict(mapping)
    lk = ot.Lookup(); lk.LookupType = 1; lk.LookupFlag = 0; lk.SubTable = [st]; lk.SubTableCount = 1
    G.LookupList.Lookup.append(lk); G.LookupList.LookupCount = len(G.LookupList.Lookup)
    fr = ot.FeatureRecord(); fr.FeatureTag = tag; fr.Feature = ot.Feature(); fr.Feature.FeatureParams = None
    fr.Feature.LookupListIndex = [G.LookupList.LookupCount - 1]; fr.Feature.LookupCount = 1
    recs = G.FeatureList.FeatureRecord
    pos = next((i for i, r in enumerate(recs) if r.FeatureTag > tag), len(recs))     # the list stays sorted by tag
    recs.insert(pos, fr); G.FeatureList.FeatureCount = len(recs)
    for sr in G.ScriptList.ScriptRecord:
        for ls in [sr.Script.DefaultLangSys] + [r.LangSys for r in sr.Script.LangSysRecord]:
            if ls is None: continue
            ls.FeatureIndex = sorted([i + 1 if i >= pos else i for i in ls.FeatureIndex] + [pos]); ls.FeatureCount = len(ls.FeatureIndex)
            if ls.ReqFeatureIndex != 0xFFFF and ls.ReqFeatureIndex >= pos: ls.ReqFeatureIndex += 1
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
    # the index zero: ٠ scaled by Z, its centre raised to ZY (the middle of the digits), with the side bearings of the ٠
    zname = best[0x660]; zg = glyf[zname]; zg.recalcBounds(glyf); adv, lsb = hmtx[zname]
    cx, cy, grow = (zg.xMin + zg.xMax) / 2, (zg.yMin + zg.yMax) / 2, (Z - 1) * (zg.xMax - zg.xMin)
    # (an outline of its own: a composite cannot scale by 2 - F2Dot14)
    g = deepcopy(zg); dx, dy = cx * (1 - Z) + grow / 2, ZY - cy * Z
    g.coordinates = GlyphCoordinates([(round(x * Z + dx), round(y * Z + dy)) for x, y in zg.coordinates]); g.recalcBounds(glyf)
    t.setGlyphOrder(t.getGlyphOrder() + [zname + '.sub']); glyf[zname + '.sub'] = g; hmtx[zname + '.sub'] = (round(adv + grow), lsb)
    add_single_subst(t, ZTAG, {zname: zname + '.sub'})
    # the subscripts ₀-₉: composites of ٠-٩ like ¹ ² ³, lowered; ₀ of the index zero, its centre at the middle of the others
    one = glyf[best[0x661]]; one.recalcBounds(glyf); dmid = (one.yMin + one.yMax) / 2
    for i in range(10):
        cp, bname = 0x2080 + i, zname + '.sub' if i == 0 else best[0x660 + i]
        name = 'uni%04X.ar' % cp
        adv, lsb = hmtx[bname]
        c = GlyphComponent(); c.glyphName = bname; c.x = 30; c.flags = 0x4; c.transform = [[S, 0], [0, S]]
        c.y = SY + (round((dmid - ZY) * S) if i == 0 else 0)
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
    feats = sorted(set(r.FeatureTag for r in t2['GSUB'].table.FeatureList.FeatureRecord))
    print(w, c2[0x34], 'Arabic ٤ differs from Persian ۴:', not same, t2['name'].getDebugName(4), '·', ZTAG in feats, len(feats), 'features',
          '· subscripts:', all(0x2080 + i in c2 for i in range(10)))
