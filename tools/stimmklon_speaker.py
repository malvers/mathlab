"""Whose voice the booth and the upload tool work on - the one place that decides the folder.

Without an option it is Doc: ~/Movies/stimmklon, exactly the folder both tools always used.
A second speaker gets a folder of her own, so nothing recorded or uploaded for her can touch
Doc's takes, his consent recording or his stimme.json (the record of his live voice at Google):

    python3 tools/stimmklon.py --speaker NAME            # or STIMMKLON_SPEAKER=NAME
    python3 tools/stimme-hochladen.py --speaker NAME     # same folder, same voice record

    ~/Movies/stimmklon-NAME/                takes, aufnahmen.json, einwilligung.wav, stimme.json
    ~/Movies/stimmklon-NAME/sprecher.json   optional profile: display name, texts, test sentence

The profile lives next to the takes, outside the repo (rule 18/21 - the repo is public): who
speaks and what she reads is nobody's business there. Doc never gets a profile read, so a stray
sprecher.json in his folder cannot change his booth.
"""
import json
import os
import re
import sys

DOC_STORE = os.path.expanduser('~/Movies/stimmklon')


def speaker(argv=None):
    """'' for Doc (the default), else the lower-case speaker name from --speaker or the env var."""
    argv = sys.argv if argv is None else argv
    name = os.environ.get('STIMMKLON_SPEAKER', '')
    if '--speaker' in argv:
        n = argv.index('--speaker')
        if n + 1 >= len(argv):
            sys.exit('--speaker braucht einen Namen, z. B. --speaker gast')
        name = argv[n + 1]
    name = name.strip().lower()
    if name in ('', 'doc'):
        return ''
    # the name becomes part of a folder name - nothing that could climb out of ~/Movies
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,30}', name):
        sys.exit('Sprechername nur aus a-z, 0-9 und Bindestrich: %r' % name)
    return name


def store(name):
    """Doc keeps his folder untouched; everyone else lives next to it."""
    return DOC_STORE + '-' + name if name else DOC_STORE


def profile(name):
    """The second speaker's sprecher.json, or {} - always {} for Doc."""
    if not name:
        return {}
    try:
        with open(os.path.join(store(name), 'sprecher.json'), encoding='utf-8') as f:
            data = json.load(f)
        return data if isinstance(data, dict) else {}
    except (OSError, ValueError):
        return {}


def strip_args(argv):
    """argv without '--speaker NAME', so the tools' own positional arguments keep their place."""
    if '--speaker' not in argv:
        return list(argv)
    n = argv.index('--speaker')
    return list(argv[:n]) + list(argv[n + 2:])
