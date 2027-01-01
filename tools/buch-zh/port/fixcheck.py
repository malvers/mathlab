import re
pat = re.compile(r'^<<<<<<< [^\n]*\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', re.S | re.M)
p='tools/buch-en/check.mjs'; s=open(p,encoding='utf-8').read()
blocks=[]
def r(m):
    ours, t = m.group(1), m.group(2)
    n=len(blocks); blocks.append(1)
    if n==0: return t+ours
    if n==1:
        t=t.replace("'uk', 'prs'].includes(LANG)","'uk', 'prs', 'zh'].includes(LANG)")
        t=t.replace("prs: 'Dari' }[LANG]","prs: 'Dari', zh: 'Chinese' }[LANG]")
        t=t.replace("// the lang attribute of the pages: Dari has no two-letter code, its pages say fa-AF (Persian as spoken in Afghanistan)",
                    "// the lang attribute of the pages: Dari has no two-letter code, its pages say fa-AF (Persian as spoken in Afghanistan);\n// Chinese names its region: zh-CN")
        t=t.replace("const HTML_LANG = LANG === 'prs' ? 'fa-AF' : LANG;","const HTML_LANG = LANG === 'prs' ? 'fa-AF' : LANG === 'zh' ? 'zh-CN' : LANG;")
        assert t.count("'zh'")==2 and "zh: 'Chinese'" in t
        return t
    if n==2:
        t=t.replace("'uk', 'prs', 'druck'","'uk', 'prs', 'zh', 'druck'"); assert "'zh'" in t; return t
    if n==3:
        t=t.replace("LANG === 'prs' ? ctx.BuchPRS : ctx.BuchES","LANG === 'prs' ? ctx.BuchPRS : LANG === 'zh' ? ctx.BuchZH : ctx.BuchES"); assert 'BuchZH' in t; return t
    if n==4:
        t=t.replace("'/usr/share/dict/ukrainian' : '/usr/share/dict/spanish'","'/usr/share/dict/ukrainian' : LANG === 'zh' ? '/usr/share/dict/chinese' : '/usr/share/dict/spanish'"); assert 'chinese' in t; return t
    if n==5:
        assert ours.strip()=='' ; return t
s=pat.sub(r,s); assert len(blocks)==6
open(p,'w',encoding='utf-8').write(s)
