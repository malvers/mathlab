# Resolve git conflict blocks in a file: mode "theirs+ours" keeps main's lines, then the zh-pilot lines.
import re, sys
mode, path = sys.argv[1], sys.argv[2]
s = open(path, encoding='utf-8').read()
pat = re.compile(r'^<<<<<<< [^\n]*\n(.*?)^=======\n(.*?)^>>>>>>> [^\n]*\n', re.S | re.M)
n = 0
def rep(m):
    global n; n += 1
    ours, theirs = m.group(1), m.group(2)
    return theirs + ours if mode == 'theirs+ours' else theirs if mode == 'theirs' else ours
s = pat.sub(rep, s)
open(path, 'w', encoding='utf-8').write(s)
print(path, n, 'blocks', mode)
