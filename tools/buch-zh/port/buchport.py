# The structural Chinese changes of js/buch.js (beyond the words of t()), applied to main's version.
# usage: buchport.py <in> <out> <last language before zh: prs | ar>
import sys, re
s = open(sys.argv[1], encoding='utf-8').read()
last = sys.argv[3]
def once(old, new, cnt=1):
    global s
    assert s.count(old) == cnt, (s.count(old), old[:90])
    s = s.replace(old, new)
# 1. header comment: the Chinese editions after the last language
pos = {'prs': 'twelfth', 'ar': 'thirteenth'}[last]
sig = {'prs': 'tr, uk, prs, zh', 'ar': 'tr, uk, prs, ar, zh'}[last]
m = re.search(r"\n \*/\n\(function \(\) \{", s)
s = s[:m.start()] + ("\n * Chinese editions (buch/<book>-zh/, <html lang=\"zh-CN\">, package ZH0, 20.12.2026, Mainland China, simplified\n"
    " * characters; a pilot, not public): t(de, en, es, it, fr, sw, pt, nl, %s) picks the %s word (a missing one falls\n"
    " * back to German); numbers get a decimal point as Chinese schools write it (Buch.dot), a short formula and the full-width\n"
    " * sign after it are glued together (glue), the widget modules are translated by js/buch-zh.js (tools/buch-zh/README.md)." % (sig, pos)) + s[m.start():]
# 2. Buch.lang
i = s.index('    const LANG = ')
once("    const LANG = ", "    // and a Chinese pilot edition (package ZH0, 20.12.2026, Mainland China, <html lang=\"zh-CN\">): Buch.lang = … | 'zh'\n    const LANG = ")
j = s.index("'de';", s.index('    const LANG = '))
s = s[:j] + "/^zh/i.test(document.documentElement.lang || '') ? 'zh' : 'de';" + s[j + len("'de';"):]
# 3. the flag, the decimal point, t()
k = s.index("    const EN = LANG === 'en'"); e = s.index(';', k)
s = s[:e] + ", ZH = LANG === 'zh'" + s[e:]
once("    const DOT = EN || SW;", "    const DOT = EN || SW || ZH;")
once("// the decimal point: English, and Swahili as Kenyan schools write it (0.5 · 10,000 · 30%)",
     "// the decimal point: English, Swahili as Kenyan schools write it (0.5 · 10,000 · 30%), and Chinese (0.5 · 10 000 · 30%)")
k = s.index('    const t = ('); e = s.index(') =>', k)
s = s[:e] + ', zh' + s[e:]
e = s.index(' : de;', k)
s = s[:e] + ' : ZH && zh !== undefined ? zh' + s[e:]
# 4. glue after KaTeX
once("""            try { window.renderMathInElement(el, MATH_OPTS); } catch (e) { dbg('katex ' + e.message); }
        }
    }
""", """            try { window.renderMathInElement(el, MATH_OPTS); } catch (e) { dbg('katex ' + e.message); }
            if (ZH) glue(el);
        }
    }
    // Chinese editions (package ZH0): a formula is an atomic box for the line breaker, so a ，。： right after it may start
    // the next line, which Chinese typography never does (避头尾); a short formula and the full-width signs after it go
    // into one unbreakable span (.b-glue in js/buch.css). Long formulas stay breakable.
    function glue(root) {
        root.querySelectorAll('.katex').forEach(k => {
            if (k.closest('.katex-display, .b-glue')) return;
            const p = k.parentElement;
            const box = p && !p.className && p.childElementCount === 1 && p.tagName === 'SPAN' ? p : k;
            const n = box.nextSibling, tex = k.querySelector('annotation');
            if (!n || n.nodeType !== 3 || (tex && tex.textContent.length > 40)) return;
            const m = /^\\u2060?[，。：；？！）、”]+/.exec(n.data);
            if (!m) return;
            const w = document.createElement('span');
            w.className = 'b-glue';
            box.before(w); w.appendChild(box); w.appendChild(document.createTextNode(m[0]));
            n.data = n.data.slice(m[0].length);
        });
    }
""")
# 5. the level names
once(": ['', 'Grundlage', 'Mittel', 'Anspruchsvoll'])", ": ZH ? ['', '基础', '中等', '拓展'] : ['', 'Grundlage', 'Mittel', 'Anspruchsvoll'])")
# 6. the photo book name without the language
k = s.index("const BOOK = ((location.pathname"); e = s.index(")$/, '')", k)
s = s[:e] + '|zh' + s[e:]
# 7. "第 3.2 章" on the chapter cards
once("' · 第 ') + c.k + '", "' · 第 ') + c.k + (ZH ? ' 章' : '') + '")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
print('ok')
