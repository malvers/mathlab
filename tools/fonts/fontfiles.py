"""The site's own font files (HTML/fonts/) that a mirrored app needs - for the *_pages.py deploy scripts.

    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts'))
    from fontfiles import font_files
    FILES.update(font_files(ROOT, ['orbitron', 'raleway']))

Returns {'fonts/orbitron.css': 'fonts/orbitron.css', 'fonts/orbitron-latin.woff2': ..., licence ...}: each family's
CSS, every woff2 its url(...) names and its licence file, at the same place in the mirror (fonts/ beside the page, the
page's "../fonts/" becomes "fonts/" through the script's REWRITE). Since 25.12.2026 no page loads Google Fonts.
"""
import os
import re

LICENCE = {'orbitron': 'OFL.txt'}    # the first family came with the plain name (docfit-steps-tidy); the rest: <family>-ofl.txt


def font_files(root, families):
    out = {}
    for fam in families:
        css = 'fonts/%s.css' % fam
        text = open(os.path.join(root, css), encoding='utf-8').read()
        out[css] = css
        for woff in sorted(set(re.findall(r"url\('([\w.-]+\.woff2)'\)", text))):
            out['fonts/' + woff] = 'fonts/' + woff
        lic = 'fonts/' + LICENCE.get(fam, fam + '-ofl.txt')
        if not os.path.isfile(os.path.join(root, lic)):
            raise SystemExit('no licence file %s for %s' % (lic, css))
        out[lic] = lic
    return out
