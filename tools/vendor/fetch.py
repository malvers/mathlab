#!/usr/bin/env python3
"""Download the JavaScript libraries the site serves itself ONCE, into HTML/vendor/ - so that no visitor's browser asks
jsDelivr for them (Doc/Marie, 30.12.2026, DSGVO: as the fonts in HTML/fonts/, see tools/fonts/selfhost.py).

    python3 tools/vendor/fetch.py            fetch what is missing from cdn.jsdelivr.net, then check every file
    python3 tools/vendor/fetch.py --check    no network: every file of sha256sums.txt is there with its sha256 (exit 1 if not)

The files are the unmodified ones of the npm packages, byte for byte as cdn.jsdelivr.net serves them: sha256sums.txt
was taken from the jsDelivr copies on 30.12.2026 and equals the files in the npm tarballs (npm pack <package>@<version>);
the lines added on 31.12.2026 were taken from the npm tarballs (registry integrity checked) and equal the jsDelivr copies.
One folder per package and version, lowercase <package>-<version>; inside, the files keep the names the package gives
them (KaTeX's style sheet asks for fonts/KaTeX_*.woff2 - renamed, the CSS would no longer be the original one), the
package licence lies next to them as license.txt.
A file of another folder of the package (three's examples/jsm/..., three-globe's example/img/...) keeps its path from the
package root: those folders are named in PACKAGES. A package without a licence file in its npm tarball (@tensorflow/tfjs)
takes it from the package's GitHub tag, via jsDelivr's GitHub mirror (an absolute address in PACKAGES).
A new version is a new folder: add it to PACKAGES and its files to sha256sums.txt (shasum -a 256 of the jsDelivr copy),
run this, then teach tools/vendor/selfhost.py the version.
"""
import hashlib
import os
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
VENDOR = os.path.normpath(os.path.join(HERE, '..', '..', 'HTML', 'vendor'))
SUMS = os.path.join(HERE, 'sha256sums.txt')
UA = 'Mozilla/5.0 (vendor fetch)'
# folder -> (package root on jsDelivr, folder of the files in the package, the package's licence file[,
#            folders of the package whose files keep their path from the package root])
PACKAGES = {
    'katex-0.16.0': ('https://cdn.jsdelivr.net/npm/katex@0.16.0/', 'dist/', 'LICENSE'),
    'katex-0.16.8': ('https://cdn.jsdelivr.net/npm/katex@0.16.8/', 'dist/', 'LICENSE'),
    'katex-0.16.9': ('https://cdn.jsdelivr.net/npm/katex@0.16.9/', 'dist/', 'LICENSE'),
    'katex-0.16.11': ('https://cdn.jsdelivr.net/npm/katex@0.16.11/', 'dist/', 'LICENSE'),
    'katex-0.16.21': ('https://cdn.jsdelivr.net/npm/katex@0.16.21/', 'dist/', 'LICENSE'),
    'three-0.128.0': ('https://cdn.jsdelivr.net/npm/three@0.128.0/', 'build/', 'LICENSE', ['examples/']),
    'three-0.149.0': ('https://cdn.jsdelivr.net/npm/three@0.149.0/', 'build/', 'LICENSE'),
    'three-0.160.0': ('https://cdn.jsdelivr.net/npm/three@0.160.0/', 'build/', 'LICENSE', ['examples/']),
    'three-0.180.0': ('https://cdn.jsdelivr.net/npm/three@0.180.0/', 'build/', 'LICENSE', ['examples/']),
    'pagedjs-0.4.3': ('https://cdn.jsdelivr.net/npm/pagedjs@0.4.3/', 'dist/', 'LICENSE.md'),
    'three-globe-2.27.0': ('https://cdn.jsdelivr.net/npm/three-globe@2.27.0/', 'dist/', 'LICENSE', ['example/']),
    'globe.gl-2.30.0': ('https://cdn.jsdelivr.net/npm/globe.gl@2.30.0/', 'dist/', 'LICENSE'),
    'satellite.js-5.0.0': ('https://cdn.jsdelivr.net/npm/satellite.js@5.0.0/', 'dist/', 'LICENSE.md'),
    'pako-2.1.0': ('https://cdn.jsdelivr.net/npm/pako@2.1.0/', 'dist/', 'LICENSE'),
    'camera-controls-3.1.2': ('https://cdn.jsdelivr.net/npm/camera-controls@3.1.2/', 'dist/', 'LICENSE'),
    'tfjs-4.20.0': ('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/', 'dist/',
                    'https://cdn.jsdelivr.net/gh/tensorflow/tfjs@tfjs-v4.20.0/LICENSE'),
    'html2canvas-1.4.1': ('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/', 'dist/', 'LICENSE'),
    'talkinghead-1.7.0': ('https://cdn.jsdelivr.net/npm/@met4citizen/talkinghead@1.7.0/', 'modules/', 'LICENSE'),
}


def sums():
    out = []
    for line in open(SUMS, encoding='utf-8'):
        line = line.strip()
        if line and not line.startswith('#'):
            digest, name = line.split(None, 1)
            out.append((digest, name.lstrip('*')))
    return out


def source(name):
    folder, rest = name.split('/', 1)
    root, sub, lic = PACKAGES[folder][:3]
    keep = tuple(PACKAGES[folder][3]) if len(PACKAGES[folder]) > 3 else ()
    if rest == 'license.txt':
        return lic if lic.startswith('https://') else root + lic
    return root + (rest if rest.startswith(keep) else sub + rest)


def sha(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def main(argv):
    check = '--check' in argv
    bad = 0
    for digest, name in sums():
        path = os.path.join(VENDOR, name)
        if not os.path.exists(path) and not check:
            url = source(name)
            data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()
            if hashlib.sha256(data).hexdigest() != digest:
                print('WRONG BYTES from %s - not written' % url)
                bad += 1
                continue
            os.makedirs(os.path.dirname(path), exist_ok=True)
            open(path, 'wb').write(data)
            print('fetched %s' % name)
        if not os.path.exists(path):
            print('MISSING %s' % name)
            bad += 1
        elif sha(path) != digest:
            print('CHANGED %s (sha256 is not the one of %s)' % (name, source(name)))
            bad += 1
    listed = {n for _, n in sums()}
    for dp, dn, fn in os.walk(VENDOR):
        for f in fn:
            rel = os.path.relpath(os.path.join(dp, f), VENDOR).replace(os.sep, '/')
            if rel.split('/')[0] in PACKAGES and rel not in listed:
                print('NOT IN sha256sums.txt: %s' % rel)
                bad += 1
    print('%d files, %d problems' % (len(listed), bad))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
