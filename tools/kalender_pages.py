#!/usr/bin/env python3
"""Publish the calendar (HTML/kalender/) as its own installable app: https://doc-kalender.pages.dev/

Why: Chrome on Android installs only one app per address (origin), see tools/grateful_pages.py. So the app
gets an address of its own on Cloudflare Pages (project doc-kalender). The source stays in forloop: HTML/kalender/ and
the shared SVP login (svp/svp-auth.js, svp/svp-gate.js); this script only copies, rewrites the relative paths
and uploads.

    python3 tools/kalender_pages.py           # mirror into a temp folder and deploy to Cloudflare Pages
    python3 tools/kalender_pages.py --dir PATH    # mirror only

wrangler@3 on purpose: wrangler 4 now turns "pages deploy" into a Workers deploy that first wants a workers.dev
subdomain for the account. No appointment is ever copied - they live in Supabase (table calendar_event, Doc's account only).
"""
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'HTML'))
PROJECT = 'doc-kalender'

# forloop path (relative to HTML/) -> path in the mirror
FILES = {
    'kalender/index.html': 'index.html',
    'kalender/kalender-core.js': 'kalender-core.js',  # occurrences, import, quick entry (shared with the Mac's watcher)
    'kalender/kalender-wetter.js': 'kalender-wetter.js',  # the weather bubbles on the days
    'js/wetter-daten.js': 'js/wetter-daten.js',      # forecast, icons, the sentence per day (shared with DocWetter)
    'kalender/manifest.webmanifest': 'manifest.webmanifest',
    'kalender/sw.js': 'sw.js',                        # offline shell; its "../" paths end at the mirror's root
    'js/fast-offline-worker.js': 'js/fast-offline-worker.js',  # the strategy of sw.js (shared helper, importScripts)
    'svp/svp-auth.js': 'svp/svp-auth.js',
    'svp/svp-gate.js': 'svp/svp-gate.js',
    'svp/svp-tokens.css': 'svp/svp-tokens.css',      # the colours of Hell and Grau
    'svp/svp-natur.css': 'svp/svp-natur.css',        # lays the photo of js/natur-bild.js behind the page
    'js/natur-bild.js': 'js/natur-bild.js',          # svp-gate.js loads it from ../js/
    'js/solita-listen.js': 'js/solita-listen.js',    # dictation
    'svp/qrcode.min.js': 'svp/qrcode.min.js',        # the guest's access as a QR code (sharing, settings)
    # the app's own icon (Material "event"), see kalender/icons/icon.svg
    'kalender/icons/icon.svg': 'icons/icon.svg',
    'kalender/icons/favicon.svg': 'icons/favicon.svg',          # the tab icon, cut to fill its square
    'kalender/icons/tab-icon.svg': 'icons/tab-icon.svg',        # the tab icon: symbol only, transparent (09.12.2026)
    'kalender/icons/tab-icon-32.png': 'icons/tab-icon-32.png',  # its bitmap twin for browsers without SVG favicons
    'kalender/icons/apple-touch-icon.png': 'icons/apple-touch-icon.png',
    'kalender/icons/app-192.png': 'icons/app-192.png',
    'kalender/icons/app-512.png': 'icons/app-512.png',
    'kalender/icons/app-512-maskable.png': 'icons/app-512-maskable.png',
}

# the nature photos js/natur-bild.js offers - it takes them from ../decks/natur/ beside its own folder (1 MB together)
for _f in sorted(os.listdir(os.path.join(ROOT, 'decks', 'natur'))):
    if _f.endswith('.webp'):
        FILES['decks/natur/' + _f] = 'decks/natur/' + _f

# the weather icons (Meteocons, MIT) - js/wetter-daten.js takes them from ../img/meteocons/ beside its own folder
for _sub in ('', 'anim/'):
    for _f in sorted(os.listdir(os.path.join(ROOT, 'img', 'meteocons', _sub))):
        if _f.endswith('.svg') or (not _sub and _f in ('LICENSE', 'README.md')):
            FILES['img/meteocons/' + _sub + _f] = 'img/meteocons/' + _sub + _f

# the page's fonts from the site itself (HTML/fonts/, no request to Google since 25.12.2026): each family's CSS,
# its woff2 files and licence, in fonts/ beside the page - the page's "../fonts/" becomes "fonts/" (REWRITE)
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts'))
from fontfiles import font_files  # noqa: E402
FILES.update(font_files(ROOT, ['orbitron', 'raleway']))

# the page sits one level deeper in forloop (HTML/kalender/) than in the mirror (its root)
REWRITE = {
    'index.html': [('../svp/', 'svp/'), ('../js/', 'js/'), ('../fonts/', 'fonts/')],
}

README = """# Kalender

Doc Alvers' calendar as an installable app: https://doc-kalender.pages.dev/

Generated - do not edit here. Source: `HTML/kalender/` in the forloop repo, mirrored by
`tools/kalender_pages.py`. The appointments live in Supabase (only Doc's account may read them), never in this repo.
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
