# Union of two known.json versions (lists per key, sorted keys), written in the repo's format.
import json, sys
a = json.loads(open(sys.argv[1], encoding='utf-8').read())
b = json.loads(open(sys.argv[2], encoding='utf-8').read())
out = {}
for k in sorted(set(a) | set(b)):
    out[k] = sorted(set(a.get(k, [])) | set(b.get(k, [])))
open(sys.argv[3], 'w', encoding='utf-8').write(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
