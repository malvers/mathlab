#!/usr/bin/env python3
"""Publish the weather app (HTML/wetter/) as its own installable app: https://doc-wetter.pages.dev/

Why: Chrome on Android installs only one app per address (origin), see tools/grateful_pages.py. So the app
gets an address of its own on Cloudflare Pages (project doc-wetter). The source stays in forloop: HTML/wetter/ and
the shared weather module js/wetter-daten.js with its icons img/meteocons/ (DocCal uses them too); this script only
copies, rewrites the relative paths and uploads.

    python3 tools/wetter_pages.py               # mirror into a temp folder and deploy to Cloudflare Pages
    python3 tools/wetter_pages.py --dir PATH    # mirror only

wrangler@3 on purpose: wrangler 4 now turns "pages deploy" into a Workers deploy that first wants a workers.dev
subdomain for the account. No login, no personal data: the forecast comes from Open-Meteo in the browser, places and
the last forecast stay in the browser's localStorage.
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'HTML'))
PROJECT = 'doc-wetter'

# forloop path (relative to HTML/) -> path in the mirror
FILES = {
    'wetter/index.html': 'index.html',
    'wetter/manifest.webmanifest': 'manifest.webmanifest',
    'wetter/sw.js': 'sw.js',                          # offline shell; its "../" paths end at the mirror's root
    'js/fast-offline-worker.js': 'js/fast-offline-worker.js',  # the strategy of sw.js (shared helper, importScripts)
    'svp/svp-tokens.css': 'svp/svp-tokens.css',      # the colours of Blau, Hell and Grau
    'js/wetter-daten.js': 'js/wetter-daten.js',      # forecast, icons, the sentence per day (shared with DocCal)
    'wetter/fonts/orbitron-500.ttf': 'fonts/orbitron-500.ttf',
    'wetter/fonts/orbitron-700.ttf': 'fonts/orbitron-700.ttf',
    'wetter/fonts/OFL.txt': 'fonts/OFL.txt',
    # the app's own icon (a cloud in front of the sun, gold on navy), see wetter/icons/icon.svg
    'wetter/icons/icon.svg': 'icons/icon.svg',
    'wetter/icons/icon-maskable.svg': 'icons/icon-maskable.svg',
    'wetter/icons/tab-icon-v2.svg': 'icons/tab-icon-v2.svg',  # the tab icon: symbol only, transparent
    'wetter/icons/tab-icon-32-v2.png': 'icons/tab-icon-32-v2.png',  # its bitmap twin for browsers without SVG favicons
    'wetter/icons/apple-touch-icon-v2.png': 'icons/apple-touch-icon-v2.png',
    'wetter/icons/app-192-v2.png': 'icons/app-192-v2.png',
    'wetter/icons/app-512-v2.png': 'icons/app-512-v2.png',
    'wetter/icons/app-512-maskable-v2.png': 'icons/app-512-maskable-v2.png',
}

# the weather icons (Meteocons, MIT) - js/wetter-daten.js takes them from ../img/meteocons/ beside its own folder
for _sub in ('', 'anim/'):
    for _f in sorted(os.listdir(os.path.join(ROOT, 'img', 'meteocons', _sub))):
        if _f.endswith('.svg') or (not _sub and _f in ('LICENSE', 'README.md')):
            FILES['img/meteocons/' + _sub + _f] = 'img/meteocons/' + _sub + _f

# the page sits one level deeper in forloop (HTML/wetter/) than in the mirror (its root)
REWRITE = {
    'index.html': [('../svp/', 'svp/'), ('../js/', 'js/')],
}

README = """# Wetter

Doc Alvers' weather app as an installable app: https://doc-wetter.pages.dev/

Generated - do not edit here. Source: `HTML/wetter/` and `HTML/js/wetter-daten.js` in the forloop repo, mirrored by
`tools/wetter_pages.py`. Weather data: Open-Meteo.com (CC BY 4.0); icons: Meteocons by Bas Milius (MIT).
"""


def mirror(target):
    os.makedirs(target, exist_ok=True)
    for src, dst in FILES.items():
        s, d = os.path.join(ROOT, src), os.path.join(target, dst)
        os.makedirs(os.path.dirname(d), exist_ok=True)
        if dst in REWRITE:
            text = open(s, encoding='utf-8').read()
            for old, new in REWRITE[dst]:
                if old not in text:
                    sys.exit(f'{src}: expected "{old}" - paths changed, update REWRITE')
                text = text.replace(old, new)
            open(d, 'w', encoding='utf-8').write(text)
        else:
            shutil.copyfile(s, d)
        print('  ', dst)
    open(os.path.join(target, '.nojekyll'), 'w').close()
    open(os.path.join(target, 'README.md'), 'w', encoding='utf-8').write(README)
    print('->', target)


def main():
    if len(sys.argv) > 2 and sys.argv[1] == '--dir':
        mirror(os.path.expanduser(sys.argv[2]))
        return
    with tempfile.TemporaryDirectory() as tmp:
        site = os.path.join(tmp, 'site')
        mirror(site)
        # run from tmp: wrangler must not pick up a wrangler config of the current folder
        subprocess.run(['npx', '-y', 'wrangler@3', 'pages', 'deploy', site, '--project-name', PROJECT,
                        '--branch', 'main', '--commit-dirty=true'], cwd=tmp, check=True)
    print(f'live: https://{PROJECT}.pages.dev/')


if __name__ == '__main__':
    main()
