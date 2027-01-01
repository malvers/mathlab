import re
pat = re.compile(r'^<<<<<<< [^\n]*\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', re.S | re.M)
p='tools/buch-en/wrap.py'; s=open(p,encoding='utf-8').read()
blocks=[]
def r(m):
    ours, t = m.group(1), m.group(2)
    n=len(blocks); blocks.append(1)
    if n in (0, 2): return t + ours
    if n==1:
        t=t.replace("'uk', 'prs'), 'unknown language ' + LANG","'uk', 'prs', 'zh'), 'unknown language ' + LANG")
        assert "'zh'" in t
        return t + "\n".join(l for l in ours.split('\n') if l.startswith('# the lang attribute') or l.startswith('HTML_LANG')) + "\n"
    if n==3:
        t=t.replace("""else '<html lang="%s">' % LANG)""","""else '<html lang="%s">' % HTML_LANG)"""); assert 'HTML_LANG' in t; return t
    if n==4:
        t=t.replace("'uk', 'prs', 'druck'","'uk', 'prs', 'zh', 'druck'"); assert "'zh'" in t; return t
s=pat.sub(r,s); assert len(blocks)==5
open(p,'w',encoding='utf-8').write(s)
