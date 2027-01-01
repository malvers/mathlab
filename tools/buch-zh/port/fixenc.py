import re
pat = re.compile(r'^<<<<<<< [^\n]*\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', re.S | re.M)
p='tools/buch-en/encheck.mjs'; s=open(p,encoding='utf-8').read()
blocks=[]
def r(m):
    ours, t = m.group(1), m.group(2)
    n=len(blocks); blocks.append(1)
    if n==0:
        return t + ours.replace("so a decimal comma on a canvas is wrong.", "so a decimal comma on a canvas is wrong;\n// it lists the \"Latin:\" lines as Ukrainian does (names and school names stay Latin there).")
    if n==1:
        t=t.replace("book.endsWith('-prs') ? 'prs' : 'en'","book.endsWith('-prs') ? 'prs' : book.endsWith('-zh') ? 'zh' : 'en'"); assert "'-zh'" in t; return t
    if n==2:
        t=t.replace("const ALLOW = LANG === 'prs' ? ALLOW_PRS : LANG === 'uk' ? ALLOW_UK :","const ALLOW = LANG === 'prs' ? ALLOW_PRS : LANG === 'uk' || LANG === 'zh' ? ALLOW_UK :")
        t=t.replace("// Ukrainian (package UK0): the same names, the buttons of the other editions","// Ukrainian (package UK0) and Chinese (package ZH0): the same names, the buttons of the other editions")
        assert "LANG === 'zh'" in t; return t
    if n==3:
        t=t.replace("en: LANG === 'en' || LANG === 'sw', uk: LANG === 'uk' || LANG === 'prs',","en: LANG === 'en' || LANG === 'sw' || LANG === 'zh', uk: LANG === 'uk' || LANG === 'prs' || LANG === 'zh',")
        assert t.count("LANG === 'zh'")==2; return t
s=pat.sub(r,s); assert len(blocks)==4
open(p,'w',encoding='utf-8').write(s)
