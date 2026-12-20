#!/usr/bin/env python3
"""notation.py - the Chinese school notation for the Chinese editions (package ZH0, 20.12.2026).

    python3 tools/buch-zh/notation.py prep <book> <chapter> <out.html>
        the German content of the chapter (inside <main class="b-main"> up to and with </footer>) with the notation of
        Chinese schools already applied, as the starting point of the translation: decimal points (9{,}81 → 9.81,
        0,49 → 0.49), thousands (1.682 → 1682, 11.878 → 11 878 with a narrow space), points with a comma
        (S(3 \\mid -4) → S(3, -4), (4|6) → (4, 6)), intervals [1, 2], (1, 2), [1, 2), commas instead of semicolons in sets
        and tuples ({2; 3} → {2, 3}), × between two numbers (4{,}905 \\cdot 4 → 4.905 \\times 4), ÷ in a transformation
        (\\big|\\; :2 → \\big|\\; \\div 2), percent without a space (30 % → 30%, 30\\,\\% → 30\\%), and the conditional
        probability P_{A}(B) → P(B \\mid A). Sets keep their bar: \\{x \\mid x > 0\\}.
        Only the words are left to translate.
    python3 tools/buch-zh/notation.py check <chapter-zh.html> [...]
        what the rules above would still change in a translated page (each one is a notation left over), German left
        in the visible text (umlauts, „ “, frequent German words) and Latin punctuation right after a Chinese character.

The terms and the rules for the words are in tools/buch-zh/shuyu.md, the workflow in tools/buch-zh/README.md.
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
HTML = os.path.normpath(os.path.join(HERE, '..', '..', 'HTML'))
NNBSP = '\u202f'
TEXT_ATTRS = ('data-labels', 'data-aria', 'data-xl', 'data-yl', 'data-ph', 'data-label', 'title', 'aria-label', 'alt', 'data-toc', 'data-toc-short')

# ---------- maths ----------
NUM = r'[-−+]?\s*(?:\d+(?:\.\d+)?|\d*\\pi|\\infty|[a-z]|\\tfrac\{[^{}]*\}\{[^{}]*\}|\\frac\{[^{}]*\}\{[^{}]*\}|\\tfrac\d\d|\\sqrt\{[^{}]*\})(?:\s*\\pi)?'
INTERVAL = re.compile(r'(\\left)?([\[\]])\s*(' + NUM + r')\s*(?<!\\);\s*(?:\\[,;: ]|\\quad|~)?\s*(' + NUM + r')\s*(\\right)?([\[\]])')
POINT = re.compile(r'\(((?:[^()$]|\([^()$]*\))*?\\mid(?![A-Za-z])(?:[^()$]|\([^()$]*\))*)\)')


def math(m):
    m = re.sub(r'(\d)\{,\}(\d)', r'\1.\2', m)
    # points: every \mid inside round brackets → a comma (a set \{x \mid …\} has no round bracket around its bar)
    # - but a row of an augmented matrix keeps its bar: (0 \;\; 0 \;\; 0 \mid c), (A \mid \vec{b})
    # and a conditional probability P(K \mid T^+) keeps it too (a P in front, no number inside)
    m = POINT.sub(lambda g: g.group(0) if re.search(r'\\;|\\vec|\\begin|&', g.group(1)) or
                  (g.string[max(0, g.start() - 1):g.start()] == 'P' and not re.search(r'\d', g.group(1))) else
                  '(' + ', '.join(re.split(r' ?\\mid(?![A-Za-z]) ?', g.group(1))) + ')', m)
    # intervals: an open end gets a round bracket
    def iv(g):
        l, a, x, y, r, b = g.group(1) or '', g.group(2), g.group(3), g.group(4), g.group(5) or '', g.group(6)
        return l + ('[' if a == '[' else '(') + x.strip() + ', ' + y.strip() + r + (']' if b == ']' else ')')
    m = INTERVAL.sub(iv, m)
    # the remaining separators of sets and tuples: {2; 3} → {2, 3}, (2 - t;\ 1;\ t) → (2 - t, 1, t); never \; (a space)
    m = re.sub(r'(?<!\\)\s*;\s*(?:\\[,: ]|\\quad|~)?\s*', ', ', m)
    # the conditional probability as Chinese schools write it (after the points, so its bar stays)
    m = re.sub(r'P_\{([^{}]+)\}\(([^()]+)\)', r'P(\2 \\mid \1)', m)
    m = re.sub(r'P_([A-Z])\(([^()]+)\)', r'P(\2 \\mid \1)', m)
    # × between two numbers (and fractions), · stays between letters
    m = re.sub(r'(\d|\))\s*\\cdot\s*(?=\d|\\[td]?frac)', r'\1 \\times ', m)
    # ÷ in a transformation step: \big|\; :2 → \big|\; \div 2
    m = re.sub(r'(\\big\|\\?;?\s*):\s*', r'\1\\div ', m)
    # percent without a space
    m = re.sub(r'(\d)\s*\\,\s*\\%', r'\1\\%', m)
    return m


def thousands(g):
    d = g.group(1).replace('.', '')
    if len(d) <= 4:
        return d
    out = ''
    while len(d) > 3:
        out = NNBSP + d[-3:] + out
        d = d[:-3]
    return d + out


def text(t):
    t = re.sub(r'(\d),(\d)', r'\1.\2', t)
    t = re.sub(r'(?<![\d.,])(\d{1,3}(?:\.\d{3})+)(?![\d.])', thousands, t)
    t = re.sub(r'(\d)[ \u00a0\u202f]%', r'\1%', t)
    t = re.sub(r'\((\d+) ?\| ?(\d+)\)', r'(\1, \2)', t)
    return t


def mixed(s):
    """a text with $…$ and $$…$$ inside"""
    out, i, n = [], 0, len(s)
    parts = re.split(r'(\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\\$|[^$])+?(?<!\\)\$)', s)
    for k, p in enumerate(parts):
        out.append(math(p) if k % 2 else text(p))
    return ''.join(out)


def convert(html):
    parts = re.split(r'(<[A-Za-z/!][^>]*>)', html)
    for k in range(len(parts)):
        p = parts[k]
        if k % 2:
            parts[k] = re.sub(r'(\s(?:' + '|'.join(TEXT_ATTRS) + r')=")([^"]*)(")', lambda g: g.group(1) + mixed(g.group(2)) + g.group(3), p) \
                if not p.startswith(('<script', '<style')) else p
        else:
            parts[k] = mixed(p)
    return ''.join(parts)


def main_of(page):
    a = page.index('<main class="b-main">') + len('<main class="b-main">')
    b = page.index('</footer>') + len('</footer>')
    return page[a:b]


# ---------- check ----------
GERMAN = re.compile(r'[äöüÄÖÜß„]|\b(der|die|das|den|dem|des|und|oder|nicht|ist|sind|mit|von|für|auf|ein|eine|einer|wird|zum|zur|bei|wie|auch|noch|nach|aus|im|am|vom|kein|keine|Lösung|Aufgabe|Aufgaben|Beispiel|Merke|Ergebnis|Zeile|Schritt|Funktion|Gerade|Seite|Tipp|Teste|dich|Kapitel|Lerneinheit|Lernbereich|Wahlbereich|USTD)\b')
ALLOW = re.compile(r'Doc Alvers Mathe-Labor|Berufliches Gymnasium|BERUFLICHES GYMNASIUM|Mathe-Labor|Doc Alvers|Abitur|Gauß|Görlitz|Königstein|Möbius|Müller|Schütz|English edition|Edición española|Edizione italiana|Édition française|Toleo la Kiswahili|Edição portuguesa|Nederlandse editie|Türkçe baskı')
CJK = '\u3400-\u9fff'


def visible(page):
    body = page[page.index('<body'):]
    body = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', ' ', body)
    attrs = ' '.join(m.group(2) for m in re.finditer(r'\s(' + '|'.join(TEXT_ATTRS) + r')="([^"]*)"', body))
    return re.sub(r'<[^>]*>', '\n', body) + '\n' + attrs


def check(path):
    page = open(path, encoding='utf-8').read()
    main = main_of(page)
    bad = []
    conv = convert(main)
    if conv != main:
        a, b = re.split(r'(?<=[>$])', main), re.split(r'(?<=[>$])', conv)
        import difflib
        for op in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
            if op[0] != 'equal':
                bad.append('notation: ' + ''.join(a[op[1]:op[2]])[:120].strip() + '  →  ' + ''.join(b[op[3]:op[4]])[:120].strip())
    if '{,}' in main:
        bad.append('notation: {,} left')
    vis = visible(page)
    for line in vis.split('\n'):
        l = ALLOW.sub(' ', re.sub(r'\$[^$]*\$', ' ', line))
        if GERMAN.search(l):
            bad.append('German?: ' + line.strip()[:140])
        for m in re.finditer('[' + CJK + r']([,.;:?!])(?=\s|$|[' + CJK + '])', l):
            bad.append('punctuation: "' + m.group(0) + '" in ' + line.strip()[:100])
    return bad


if __name__ == '__main__':
    if len(sys.argv) >= 5 and sys.argv[1] == 'prep':
        book, ch, out = sys.argv[2], sys.argv[3], sys.argv[4]
        ch = ch[:-5] if ch.endswith('.html') else ch
        page = open(os.path.join(HTML, 'buch', book, ch + '.html'), encoding='utf-8').read()
        src = main_of(page)
        res = convert(src)
        open(out, 'w', encoding='utf-8').write(res)
        segs = [p for t in re.split(r'<[A-Za-z/!][^>]*>', res) for k, p in enumerate(re.split(r'(\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\\$|[^$])+?(?<!\\)\$)', t)) if k % 2]
        left = sorted(set(x for x in segs if re.search(r'(?<!\\);', x)))
        print('%s/%s → %s (%d characters)' % (book, ch, out, len(res)))
        for l in left[:20]:
            print('  semicolon left: ' + l[:120])
    elif len(sys.argv) >= 3 and sys.argv[1] == 'check':
        total = 0
        for p in sys.argv[2:]:
            bad = check(p)
            total += len(bad)
            print(('ok ' if not bad else 'XX ') + os.path.relpath(p, HTML) + ('' if not bad else ': %d' % len(bad)))
            for b in bad[:60]:
                print('   ' + b)
        sys.exit(1 if total else 0)
    else:
        print(__doc__)
        sys.exit(2)
