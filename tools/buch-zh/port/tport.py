# Port the Chinese words of the zh pilot's t(...) calls into another version of a file whose t() has more languages.
# usage: tport.py <zh-pilot version> <target version> <out> <zh index in the pilot (0-based)> <zh index in the target>
# A call is matched by its German and English words (source text); the zh word goes to the target index, missing
# languages before it become undefined.
import re, sys
zsrc, tsrc = open(sys.argv[1], encoding='utf-8').read(), open(sys.argv[2], encoding='utf-8').read()
out, zi, ti = sys.argv[3], int(sys.argv[4]), int(sys.argv[5])

def calls(src):
    """every t( … ) call: (start of the args, end (index of the closing paren), [arg source texts])"""
    res = []
    for m in re.finditer(r'(?<![\w$.])t\(', src):
        i = m.end(); depth = 0; q = None; args = []; a0 = i
        j = i
        while True:
            c = src[j]
            if q:
                if c == '\\': j += 1
                elif c == q: q = None
            elif c in '\'"`': q = c
            elif c in '([{': depth += 1
            elif c in ')]}':
                if depth == 0: args.append(src[a0:j]); break
                depth -= 1
            elif c == ',' and depth == 0: args.append(src[a0:j]); a0 = j + 1
            j += 1
        res.append((i, j, args))
    return res

key = lambda args: (args[0].strip(), args[1].strip() if len(args) > 1 else None)
zmap = {}
for i, j, args in calls(zsrc):
    # only real calls: the German word is a string literal (doc comments write "t(de, en, …)")
    if len(args) > zi and args[zi].strip() != 'undefined' and args[0].strip()[:1] in '\'"`':
        k = key(args)
        if k in zmap and zmap[k] != args[zi].strip(): print('!! two zh words for', k, zmap[k], args[zi].strip())
        zmap[k] = args[zi].strip()
used = set(); edits = []
for i, j, args in calls(tsrc):
    k = key(args)
    if k not in zmap: continue
    if len(args) > ti: print('!! target call has already', len(args), 'words:', k); continue
    pad = ['undefined'] * (ti - len(args))
    sep = ', '
    edits.append((j, ''.join(sep + p for p in pad) + sep + zmap[k]))
    used.add(k)
for j, ins in sorted(edits, reverse=True):
    tsrc = tsrc[:j] + ins + tsrc[j:]
open(out, 'w', encoding='utf-8').write(tsrc)
print('zh words', len(zmap), 'placed', len(edits), 'calls; not found in the target:')
for k in zmap:
    if k not in used: print('   ', k[0][:70], '|', (k[1] or '')[:40], '→', zmap[k])
