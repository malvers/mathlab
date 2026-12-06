"""Edit the text of an HTML deck in place - the deck is the master (Doc, 17.09.2026: "Deck ist Master").

Only the local dev server (serve.py, 127.0.0.1:8765) talks to this module; the live site never can:

    GET  /__deck/source?deck=<name>.html  -> {selector, slides: [[source or null, ...], ...]}
    POST /__deck/save  {deck, slide, n, old, new}  -> {html, src}   one element rewritten in the file
    POST /__deck/line  {deck, slide, n, old, op}  -> {own, g}   Cmd-D copies a line below itself, Cmd-Backspace removes it,
                                                    op in/out (Tab, Shift-Tab) -> {level}: the bullet one level in or out,
                                                    op split {head, tail} (Enter) -> {own, g, html, src}: two lines,
                                                    op up/down (Alt-Up, Alt-Down) -> {narration}: swapped with its neighbour
    POST /__deck/slide {deck, index, op, to}  -> {order|hidden|at}   the overview: move, hide, show, insert, dup, del
    POST /__deck/publish  {deck}  -> {commit, files}   the deck (and pictures it needs) onto origin/main
    POST /__deck/undo  {deck, redo}  -> {what, mtime, pending}   one step back or forward (deck_undo.py)
    *    /__deck/image/...   pictures on slides - handled by deck_image.py
    *    /__deck/label       a figure's words moved or sized - handled by deck_label.py
    *    /__deck/box         a slide's text box moved, widened or removed - handled by deck_label.py too

Publishing is Doc's click on "Änderungen speichern" - his standing go-ahead for exactly these pushes (Doc,
17.09.2026: "Nur von/für hier um Änderungen zu pushen ja: Dauerfreigabe"). The commit is built on origin/main in a
separate index, so whatever else lies half-done in the working tree (other sessions) never rides along.

A text travels as the source the build scripts write: $...$ for formulas, **bold**, <i>, <c1>...</c1>.
deck_markup.markup() turns it back into markup - the formatter html_deck.py builds with, so an edited line is
exactly what a build would have written. An element whose markup does not survive that round trip stays read-only.

Element n of slide i is the n-th element matching EDITABLE in the i-th <section class="slide">, in
document order - the page counts with the selector it gets from here, so both sides use one rule, and a
save only goes through when the element still holds the text the page showed (old).

A deck saved from the browser carries EDITED_MARK right after the deck start; html_deck.py then leaves
the file alone instead of rebuilding it from its script.
"""
import importlib
import json
import os
import re
import subprocess
import sys
import threading
from html.parser import HTMLParser
from urllib.parse import urlsplit, parse_qs

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.environ.get("DECK_EDIT_REPO") or os.path.normpath(os.path.join(HERE, "..", ".."))   # env: tests on a copy
DECKS = os.path.join(REPO, "HTML", "decks")
BRANCH = "main"
EDITED_MARK = "<!-- deck-master: edited in the browser (tools/pptx/deck_edit.py) - html_deck.py does not overwrite this deck -->\n"

# the text containers html_deck.py writes; foot, pageno and the live greeting line are not text of the deck
EDITABLE_TAGS = ("h1", "h2", "h3", "th", "td")
EDITABLE_P = ("kicker", "sub", "line", "col", "satz", "label", "labnote", "greet-quote", "greet-author",
              "fl")   # a figure's words over its SVG (html_deck.figure)
# a picture's caption and source line, a link of its own - its text is edited like any other, the link stays
# (Doc, 30.10.2026: "kann die Bildunterschrift wieder nicht verändern ... das muss bitte zentral sein")
EDITABLE_A = ("chap-credit", "fig-source", "side-credit")
SELECTOR = ",".join(EDITABLE_TAGS + tuple("p." + c for c in EDITABLE_P) + tuple("a." + c for c in EDITABLE_A))
# a deck, or a file of slides several decks show (decks/vorspann, deck.js data-aus) - edited from the deck that shows it
# (Doc, 05.10.2026: "Ich kann die ganze Textbox nicht editieren. Die beginnt mit geboren 1946 ... Möchte ich bitte.")
DECK_NAME = re.compile(r"(?:vorspann/)?[a-z0-9][a-z0-9._-]*\.html")
_lock = threading.Lock()


def _gen():
    """deck_markup.py, fresh on every call - its rules may change while serve.py keeps running.
    Not html_deck.py itself: that pulls in design_lib and PIL, which the LaunchAgent's Python cannot load."""
    if HERE not in sys.path:
        sys.path.insert(0, HERE)
    import deck_markup
    return importlib.reload(deck_markup)


def _editable(tag, attrs):
    if tag in EDITABLE_TAGS:
        return True
    if tag not in ("p", "a"):
        return False
    return bool(set((dict(attrs).get("class") or "").split()) & set(EDITABLE_P if tag == "p" else EDITABLE_A))


class _Ranges(HTMLParser):
    """Every editable element, per slide, as offsets into the fed text: (start, end) inside its tags, the whole
    element from '<' to after '>', and its class names. `sections` holds where each slide starts."""
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.starts = [0] + [m.end() for m in re.finditer("\n", text)]
        self.slides, self.sections = [], []
        self.open = None                              # [tag, depth, inner_start, outer_start, classes]

    def _at(self):
        line, col = self.getpos()
        return self.starts[line - 1] + col

    def handle_starttag(self, tag, attrs):
        if tag == "section" and "slide" in (dict(attrs).get("class") or "").split():
            self.slides.append([])
            self.sections.append(self._at())
        elif self.open:
            if tag == self.open[0]:
                self.open[1] += 1
        elif self.slides and _editable(tag, attrs):
            at = self._at()
            self.open = [tag, 0, at + len(self.get_starttag_text()), at, (dict(attrs).get("class") or "").split()]

    def handle_endtag(self, tag):
        if not self.open or tag != self.open[0]:
            return
        if self.open[1]:
            self.open[1] -= 1
        else:
            at = self._at()
            self.slides[-1].append({"s": self.open[2], "e": at, "os": self.open[3], "tag": tag, "cls": self.open[4],
                                    "oe": at + len("</%s>" % tag)})
            self.open = None


def _area(page, gen):
    """Where a file's slides are: a deck between its deck markers; a file of slides several decks show (decks/vorspann)
    has no markers - all of it."""
    if gen._DECK_START not in page:
        return 0, len(page)
    a = page.index(gen._DECK_START) + len(gen._DECK_START)
    return a, page.index(gen._DECK_END, a)


def elements(page, gen):
    """Per slide its editable elements (offsets into the whole page) and each slide's (start, end)."""
    a, b = _area(page, gen)
    p = _Ranges(page[a:b])
    p.feed(page[a:b])
    p.close()
    els = [[{k: (a + v if k in ("s", "e", "os", "oe") else v) for k, v in el.items()} for el in sl] for sl in p.slides]
    bounds = [(a + s, a + e) for s, e in zip(p.sections, p.sections[1:] + [b - a])]
    return els, bounds


def ranges(page, gen):
    """Per slide the inner ranges of its editable elements, as offsets into the whole page."""
    return [[(el["s"], el["e"]) for el in sl] for sl in elements(page, gen)[0]]


class _Source(HTMLParser):
    """Markup back to source. `bold` picks **word** or <b>word</b>; unknown markup makes it fail."""
    def __init__(self, bold):
        super().__init__(convert_charrefs=True)
        self.bold, self.out, self.stack, self.bad = bold, [], [], False

    def handle_starttag(self, tag, attrs):
        cls = (dict(attrs).get("class") or "").split()
        if self.stack and self.stack[-1] == "tex":
            self.bad = True
        elif tag == "span" and cls == ["tex"]:
            self.out.append("$" + (dict(attrs).get("data-tex") or "") + "$")
            self.stack.append("tex")
        elif tag == "span" and len(cls) == 1 and re.fullmatch(r"[cfmz][1-9]|g[1-3]", cls[0]):   # colour, face, marker, size, the cells of an aligned equation (deck.css .gleich)
            self.out.append("<%s>" % cls[0])
            self.stack.append("</%s>" % cls[0])
        elif tag == "img" and cls == ["emo"]:          # a picture of HTML/svp/emo (deck_markup._EMO), no end tag
            m = re.fullmatch(r"\.\./svp/emo/([a-z0-9-]+\.(?:webp|png))", dict(attrs).get("src") or "")
            if m:
                self.out.append("<emo:%s>" % m.group(1))
            else:
                self.bad = True
        elif tag == "br" and not attrs:                # a line break inside a line (deck_markup: <nl>), no end tag
            self.out.append("<nl>")
        elif tag == "b" and not attrs:
            self.out.append("**" if self.bold else "<b>")
            self.stack.append("**" if self.bold else "</b>")
        elif tag in ("i", "u", "s") and not attrs:
            self.out.append("<%s>" % tag)
            self.stack.append("</%s>" % tag)
        else:
            self.bad = True

    def handle_endtag(self, tag):
        if not self.stack:
            self.bad = True
            return
        close = self.stack.pop()
        if close != "tex":
            self.out.append(close)

    def handle_data(self, data):
        if self.stack and self.stack[-1] == "tex":
            self.bad = True                           # a placeholder is empty in the file
        else:
            self.out.append(data)

    def handle_startendtag(self, tag, attrs):
        self.bad = True


def to_source(inner, markup):
    """The source a build script would have written for this markup, or None if there is none."""
    for bold in (True, False):                        # **word** reads nicer; <b> where ** cannot say it
        p = _Source(bold)
        p.feed(inner)
        p.close()
        if p.bad or p.stack:
            continue
        src = "".join(p.out)
        if markup(src) == inner:
            return src
    return None


def source_map(deck):
    page = _read(deck)
    gen = _gen()
    return {"selector": SELECTOR, "mtime": _mtime(deck), "pending": pending(deck),
            "slides": [[to_source(page[s:e], gen.markup) for s, e in sl] for sl in ranges(page, gen)]}


def save(deck, slide, n, old, new):
    """Rewrite element n of slide `slide`. Returns (status, reply)."""
    new = re.sub(r"\s*\n\s*", " ", new).strip()
    gen = _gen()
    markup = gen.markup
    with _lock:
        page = _read(deck)
        rs = ranges(page, gen)
        if not (0 <= slide < len(rs) and 0 <= n < len(rs[slide])):
            return 409, {"error": "Dieses Element gibt es in der Datei nicht mehr – bitte neu laden."}
        s, e = rs[slide][n]
        if to_source(page[s:e], markup) != old:
            return 409, {"error": "Die Datei hat sich inzwischen geändert – bitte neu laden."}
        inner = markup(new)
        src = to_source(inner, markup)                # "<b>x</b>" comes back as "**x**" - same markup
        if src is None:
            return 422, {"error": "So kann ich das nicht sauber speichern – steht irgendwo ein ** oder $ zu viel?"}
        _write(deck, page[:s] + inner + page[e:], gen, what="Text")
    return 200, {"html": inner, "src": src, "mtime": _mtime(deck), "pending": pending(deck)}


# the lines Cmd-D copies and Cmd-Backspace removes: bullets and column entries - not titles, table cells, labels
LINES = ("line", "col")
STEP_TAG = re.compile(r'<[a-z][a-z0-9]*\b[^>]*>')
DATA_G = re.compile(r'\bdata-g="(\d+)"')
DATA_BIS = re.compile(r'\bdata-bis="(\d+)"')
NARRATION = re.compile(r'(<script id="narration" type="application/json">)(.*?)(</script>)', re.S)
# Solita's words for one slide, inside its <section> (see SOLITA in HTML/decks/deck.js): {"say": [...], "hold", "demo"}.
# They go wherever the slide goes, and her clips are named after the words - nothing on disk moves with an edit.
SAY_TAG = re.compile(r'<script type="application/json" class="say">(.*?)</script>', re.S)


def _group(tag):
    """The click group of a start tag, or None when it is not a step."""
    cls = re.search(r'\bclass="([^"]*)"', tag)
    g = DATA_G.search(tag)
    return int(g.group(1)) if g and cls and "step" in cls.group(1).split() else None


def _shift(text, above, by):
    """Every step in text whose click group is above `above` moves `by` groups - and every part that goes again with
    such a group (data-bis, html_deck.figure_label) moves along."""
    def one(m):
        tag, g = m.group(0), _group(m.group(0))
        if g is not None and g > above:
            tag = DATA_G.sub('data-g="%d"' % (g + by), tag)
        return DATA_BIS.sub(lambda b: 'data-bis="%d"' % (int(b.group(1)) + (by if int(b.group(1)) > above else 0)), tag)
    return STEP_TAG.sub(one, text)


def line(deck, slide, n, old, op, head=None, tail=None):
    """op "dup": copy element n of slide `slide` right below it; op "del": remove it. Returns (status, reply).
    op "split" (Enter, as in PowerPoint): the line keeps `head`, a copy right below it gets `tail` - one write, so one
    undo step (Doc, 29.10.2026: "Wenn ich also irgendwo einen Return mache, soll ein neuer Bullet Point entstehen").

    A line alone in its click group brings (or takes away) a group of its own: the groups after it move one on,
    and so do Solita's parts and clips for that slide - the copy is silent (Doc, 17.09.2026: "erst mal nix").
    A line that shares its group (column entries coming in together) just joins or leaves it."""
    gen = _gen()
    with _lock:
        page = _read(deck)
        els, bounds = elements(page, gen)
        if not (0 <= slide < len(els) and 0 <= n < len(els[slide])):
            return 409, {"error": "Dieses Element gibt es in der Datei nicht mehr – bitte neu laden."}
        el = els[slide][n]
        if to_source(page[el["s"]:el["e"]], gen.markup) != old:
            return 409, {"error": "Die Datei hat sich inzwischen geändert – bitte neu laden."}
        if op in ("in", "out"):                      # Tab / Shift-Tab: the bullet's level, l0 .. l2 - the class, not the text
            if el["tag"] != "p" or "line" not in el["cls"]:
                return 422, {"error": "Ein- und Ausrücken geht nur bei Aufzählungszeilen."}
            lv = next((int(c[1]) for c in el["cls"] if re.fullmatch(r"l[0-2]", c)), 0)
            to = max(0, min(2, lv + (1 if op == "in" else -1)))
            if to == lv:
                return 200, {"level": lv, "mtime": _mtime(deck), "pending": pending(deck)}
            end = page.index(">", el["os"]) + 1
            cls = [("l%d" % to) if re.fullmatch(r"l[0-2]", c) else c for c in el["cls"]]
            tag = CLASS_ATTR.sub(lambda m: 'class="%s"' % " ".join(cls), page[el["os"]:end], count=1)
            _write(deck, page[:el["os"]] + tag + page[end:], gen, what="Zeile eingerückt" if op == "in" else "Zeile ausgerückt")
            return 200, {"level": to, "mtime": _mtime(deck), "pending": pending(deck)}
        if el["tag"] != "p" or not set(el["cls"]) & set(LINES):
            return 422, {"error": "Kopieren und Löschen geht nur bei Aufzählungszeilen."}
        lines = [x for x in els[slide] if x["tag"] == "p" and set(x["cls"]) & set(LINES)]
        if op in ("up", "down"):                     # Alt-Up / Alt-Down: the line changes places with its neighbour
            k = lines.index(el) + (-1 if op == "up" else 1)
            top, low = (lines[k], el) if op == "up" else (el, lines[k] if k < len(lines) else None)
            if k < 0 or low is None or page[top["oe"]:low["os"]].strip():
                return 422, {"error": "Weiter geht es nicht – die Zeile steht schon am Rand ihrer Liste."}
            a, b = bounds[slide]
            tt, tl = page[top["os"]:top["oe"]], page[low["os"]:low["oe"]]
            gt = _group(tt[:tt.index(">") + 1])
            gl = _group(tl[:tl.index(">") + 1])
            if gt is not None and gl is not None:    # the places keep their click groups: the slide still builds top down
                tt, tl = DATA_G.sub('data-g="%d"' % gl, tt, count=1), DATA_G.sub('data-g="%d"' % gt, tl, count=1)
            spoken = False
            alone = lambda g: sum(_group(t) == g for t in STEP_TAG.findall(page[a:b])) == 1
            page = page[:top["os"]] + tl + page[top["oe"]:low["os"]] + tt + page[low["oe"]:]
            if gt is not None and gl is not None and gt != gl and alone(gt) and alone(gl):
                page, spoken = _narration_swap(page, deck, slide, gt + 1, gl + 1)   # their words go along
            _write(deck, page, gen, what="Zeile verschoben")
            return 200, {"narration": spoken, "mtime": _mtime(deck), "pending": pending(deck)}
        if op == "del" and len(lines) == 1:
            return 422, {"error": "Die letzte Zeile einer Folie bleibt – sonst gibt es nichts mehr zum Kopieren."}
        a, b = bounds[slide]
        g = _group(page[el["os"]:page.index(">", el["os"]) + 1])
        own = g is not None and sum(_group(t) == g for t in STEP_TAG.findall(page[a:b])) == 1
        by = -1 if op == "del" else 1
        parts = []
        if op == "split":
            for t in (head, tail):
                inner = gen.markup(re.sub(r"\s*\n\s*", " ", t or "").strip())
                if to_source(inner, gen.markup) is None:
                    return 422, {"error": "So kann ich das nicht sauber teilen – steht irgendwo ein ** oder $ zu viel?"}
                parts.append(inner)
            copy = page[el["os"]:el["s"]] + parts[1] + page[el["e"]:el["oe"]]
            if own:
                copy = DATA_G.sub('data-g="%d"' % (g + 1), copy, count=1)
            before = page[a:el["os"]] + page[el["os"]:el["s"]] + parts[0] + page[el["e"]:el["oe"]]
            after = page[el["oe"]:b]
            body = (_shift(before, g, by) + "\n" + copy + _shift(after, g, by)) if own else before + "\n" + copy + after
        elif op == "dup":
            copy = page[el["os"]:el["oe"]]
            if own:
                copy = DATA_G.sub('data-g="%d"' % (g + 1), copy, count=1)
            before, after = page[a:el["oe"]], page[el["oe"]:b]
            body = (_shift(before, g, by) + "\n" + copy + _shift(after, g, by)) if own else before + "\n" + copy + after
        elif op == "del":
            s, e = el["os"], el["oe"]
            if page[e:e + 1] == "\n":
                e += 1
            elif page[s - 1:s] == "\n":
                s -= 1
            body = page[a:s] + page[e:b]
            if own:
                body = _shift(body, g, by)
        else:
            return 400, {"error": "unknown op"}
        page = page[:a] + body + page[b:]
        spoken = False
        if own:
            page, spoken = _narration(page, deck, slide, g + 1, by)
        _write(deck, page, gen, what={"dup": "Zeile kopiert", "split": "Zeile geteilt"}.get(op, "Zeile gelöscht"))
    reply = {"own": own, "g": g, "narration": spoken, "mtime": _mtime(deck), "pending": pending(deck)}
    if parts:                                         # the two halves as the file now holds them
        reply.update(html=parts, src=[to_source(p, gen.markup) for p in parts])
    return 200, reply


# ------------------------------------------------------------- whole slides ---
SECTION_TAG = re.compile(r"<section\b[^>]*>")
CLASS_ATTR = re.compile(r'\bclass="([^"]*)"')
SKIP = "skip"                                         # a hidden slide: stays in the file, no navigation lands on it


def slide_op(deck, index, op, to=None):
    """Move a slide inside the deck, hide / show it, or put one in and take one out (the overview in edit
    mode, Doc 21.09.2026). Returns (status, reply).

    Moving rewrites the order of the <section class="slide"> blocks; Solita's words sit inside them and her clips are
    named after the words (SAY_TAG), so she goes along without anything being renumbered or renamed - a copied slide
    says the same, a new one is silent. Hiding only sets a class.
    """
    gen = _gen()
    with _lock:
        page = _read(deck)
        _, bounds = elements(page, gen)
        n = len(bounds)
        if not (0 <= index < n):
            return 409, {"error": "Diese Folie gibt es in der Datei nicht mehr – bitte neu laden."}
        if op in ("hide", "show"):
            a = bounds[index][0]
            m = SECTION_TAG.match(page, a)
            cls = CLASS_ATTR.search(m.group(0)) if m else None
            if not cls:
                return 500, {"error": "Folienanfang nicht gefunden – bitte neu laden."}
            names = cls.group(1).split()
            if op == "hide" and SKIP not in names:
                names.append(SKIP)
            elif op == "show":
                names = [c for c in names if c != SKIP]
            tag = m.group(0)[:cls.start(1)] + " ".join(names) + m.group(0)[cls.end(1):]
            page = page[:m.start()] + tag + page[m.end():]
            _write(deck, page, gen, what="Folie ausgeblendet" if op == "hide" else "Folie eingeblendet")
            return 200, {"hidden": op == "hide", "mtime": _mtime(deck), "pending": pending(deck)}
        if op in ("insert", "dup", "del"):
            blocks = [page[a:b] for a, b in bounds]
            if op == "del" and n == 1:
                return 422, {"error": "Die letzte Folie bleibt – sonst wäre das Deck leer."}
            if op == "del":
                del blocks[index]
                mapping = {k: (None if k == index else k - (k > index)) for k in range(n)}
                at = min(index, n - 2)                # where the deck stands afterwards
            else:
                blocks.insert(index + 1, _new_slide(blocks[index]) if op == "insert" else _copy_slide(blocks[index]))
                mapping = {k: k + (k > index) for k in range(n)}
                at = index + 1
            page = page[:bounds[0][0]] + "".join(blocks) + page[bounds[-1][1]:]
            page, spoken = _reorder(page, deck, mapping)
            what = {"insert": "Folie eingefügt", "dup": "Folie kopiert", "del": "Folie gelöscht"}[op]
            _write(deck, page, gen, what=what)
            return 200, {"at": at, "narration": spoken, "mtime": _mtime(deck), "pending": pending(deck)}
        if op != "move":
            return 400, {"error": "unknown op"}
        if to is None or not (0 <= int(to) < n):
            return 409, {"error": "Dorthin lässt sich die Folie nicht schieben."}
        to = int(to)
        if to == index:
            return 200, {"order": list(range(n)), "mtime": _mtime(deck), "pending": pending(deck), "narration": False}
        blocks = [page[a:b] for a, b in bounds]
        order = list(range(n))
        order.insert(to, order.pop(index))            # the same move the overview shows
        page = page[:bounds[0][0]] + "".join(blocks[k] for k in order) + page[bounds[-1][1]:]
        page, spoken = _reorder(page, deck, {old: new for new, old in enumerate(order)})
        _write(deck, page, gen, what="Folie verschoben")
    return 200, {"order": order, "narration": spoken, "mtime": _mtime(deck), "pending": pending(deck)}


FOOT = re.compile(r'<p class="foot">.*?</p>', re.S)
PAGENO = '<p class="pageno"></p>'


def _new_slide(near):
    """An empty content slide, ready to be typed over - the footer line comes from its neighbour, so the new
    slide wears the same one as the rest of the deck."""
    foot = FOOT.search(near)
    tail = (foot.group(0) if foot else '<p class="foot"></p>') + PAGENO
    end = "\n" if near.endswith("\n") else ""
    return ('<section class="slide content"><h3>Neue Folie</h3><div class="rules"></div>'
            '<div class="body"><p class="line l0 step" data-g="0">Erster Punkt</p></div>'
            + tail + "</section>" + end)


def _copy_slide(block):
    """The same slide once more - it keeps its clicks, only the marks the editor sets are dropped."""
    return re.sub(r'\sclass="([^"]*)\bskip\b([^"]*)"', lambda m: ' class="%s"' % " ".join(
        (m.group(1) + m.group(2)).split()), block, count=1)


def _reorder(page, deck, mapping):
    """The slides changed places. Solita's words sit inside the slides and travel with them, her clips are named after
    the words - nothing to renumber (13.11.2026; before, parts, hold list and clips were keyed by slide number and were
    renamed here). Returns (page, whether a slide with her words changed its place), for the editor's message."""
    moved = any(v != k for k, v in mapping.items())
    return page, moved and SAY_TAG.search(page) is not None


def _say_span(page, slide):
    """Where slide `slide` is in the page: (start, end), the same counting as elements()."""
    gen = _gen()
    bounds = elements(page, gen)[1]
    return bounds[slide] if 0 <= slide < len(bounds) else None


def _say_get(block):
    """Solita's words in one slide's block: their dict ({} when she says nothing there)."""
    m = SAY_TAG.search(block)
    return json.loads(m.group(1).replace("<\\/", "</")) if m else {}


def _say_put(block, data):
    """The block with Solita's words set to `data` - as the slide's last child, gone when there is nothing left."""
    m = SAY_TAG.search(block)
    tag = ('<script type="application/json" class="say">%s</script>'
           % json.dumps(data, ensure_ascii=False).replace("</", "<\\/")) if data else ""
    if m:
        return block[:m.start()] + tag + block[m.end():]
    if not tag:
        return block
    end = block.rindex("</section>")
    return block[:end] + tag + block[end:]


def _say_edit(page, slide, change):
    """Run change(data) on the words of slide `slide`; returns (page, whether anything spoken changed)."""
    span = _say_span(page, slide)
    if not span:
        return page, False
    a, b = span
    data = _say_get(page[a:b])
    if not data.get("say") or not change(data):
        return page, False
    return page[:a] + _say_put(page[a:b], data) + page[b:], True


def _narration_swap(page, deck, slide, i, j):
    """Solita's parts i and j of `slide` change places - two lines swapped, their words go along, and so does what she
    shows in them (demo). Her clips are named after the words: nothing on disk moves. Returns (page, spoken)."""
    def change(d):
        parts = d["say"]
        if max(i, j) >= len(parts):
            return False
        parts[i], parts[j] = parts[j], parts[i]
        demo = d.get("demo") or {}
        di, dj = demo.pop(str(i), None), demo.pop(str(j), None)
        if dj is not None:
            demo[str(i)] = dj
        if di is not None:
            demo[str(j)] = di
        return True
    return _say_edit(page, slide, change)


def _narration(page, deck, slide, part, by):
    """Solita's parts for `slide`: by +1 puts an empty part after `part` (a copied line: silent, Doc 17.09.2026 "erst mal
    nix"), by -1 removes `part` - and her demo entries of the later parts move along. Her clips are named after the
    words: nothing on disk moves. Returns (page, spoken)."""
    at = part + 1 if by > 0 else part                 # the index that is inserted or removed
    def change(d):
        parts = d["say"]
        if at >= len(parts):
            return False                              # nothing spoken after it - nothing moves
        if by > 0:
            parts.insert(at, "")
        else:
            parts.pop(at)
        demo = d.get("demo") or {}
        moved = {}
        for k, v in demo.items():
            n = int(k)
            if by < 0 and n == at:
                continue                              # the removed line's demo goes with it
            moved[str(n + by if n >= at and n > 0 else n)] = v
        if demo:
            d["demo"] = moved
        return True
    return _say_edit(page, slide, change)


def _write(deck, page, gen, record=True, what="Änderung", stuck=False):
    """Write the deck atomically, with EDITED_MARK so html_deck.py leaves it alone from now on. Every write is one
    undo step (deck_undo.py, Doc 17.09.2026: "Undo gemeinsam angehen ... intelligent klein") - texts, lines and pictures
    alike; `stuck` marks a step that cannot be undone (since 13.11.2026 no edit moves files any more, Solita's words
    are part of the text), record=False is the undo itself."""
    if EDITED_MARK not in page and gen._DECK_START in page:   # a vorspann file is no deck: no build ever writes it
        a = page.index(gen._DECK_START) + len(gen._DECK_START)
        page = page[:a] + EDITED_MARK + page[a:]
    path = os.path.join(DECKS, deck)
    try:
        with open(path, encoding="utf-8") as f:
            old = f.read()
    except OSError:
        old = None
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(page)
    os.replace(tmp, path)
    if record:
        try:                                          # the text is saved - a failing undo record must not undo that
            if HERE not in sys.path:
                sys.path.insert(0, HERE)
            import deck_undo
            importlib.reload(deck_undo).record(sys.modules[__name__], deck, old, page, what, stuck)
        except Exception as err:
            print("deck_edit: no undo step for %s: %s" % (deck, err), file=sys.stderr)


# ------------------------------------------------------------------ publish ---
def _git(*args, env=None):
    r = subprocess.run(["git"] + list(args), cwd=REPO, capture_output=True, text=True, timeout=120,
                       env=dict(os.environ, **env) if env else None)
    if r.returncode:
        lines = (r.stderr or r.stdout).strip().splitlines()
        raise RuntimeError(lines[-1] if lines else "git " + args[0])
    return r.stdout.strip()


def _blob_at(ref, rel):
    try:
        return _git("rev-parse", "-q", "--verify", "%s:%s" % (ref, rel))
    except RuntimeError:
        return None


def _changed(rel):
    """This file differs from origin/main as last fetched."""
    return _git("hash-object", rel) != _blob_at("origin/" + BRANCH, rel)


def pending(deck):
    """True while a deck edited in the browser differs from origin/main as last fetched - not live yet; so does a
    vorspann file its stubs show (it goes live with the deck, _assets). A vorspann file asked for itself: any change."""
    rel = "HTML/decks/" + deck
    try:
        page = _read(deck)
        if "/" in deck:
            return _changed(rel)
        if EDITED_MARK not in page:
            return False                              # other changes (a rebuild) are not this button's business
        return _changed(rel) or any(_changed(os.path.normpath("HTML/decks/" + ref)) for ref in set(AUS.findall(page))
                                    if DECK_NAME.fullmatch(ref) and os.path.isfile(os.path.join(DECKS, ref)))
    except (RuntimeError, OSError, subprocess.SubprocessError):
        return False


# keys that must never reach the public repo (CLAUDE.md rule 18) - checked on the added lines only. Only formats
# that ARE keys: "Passwort: Sommer2024!" is a normal example on an Informatik slide and must not block.
LEAKS = re.compile(r"sk-ant-[\w-]{10,}|sk-[A-Za-z0-9]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}"
                   r"|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|xox[abprs]-[\w-]{10,}|sb_secret_\w{10,}"
                   r"|-----BEGIN [A-Z ]*PRIVATE KEY-----|eyJ[\w-]{15,}\.[\w-]{15,}\.[\w-]{10,}")


AUS = re.compile(r'\bdata-aus="([^"#?:]+\.html)')    # a slide filled from a file of its own (deck.js)

# Private slides live in HTML/decks/privat/ (gitignored) and show only on localhost (deck.js; Doc, 04.12.2026: "Ins Deck
# aber nicht ins repo"). hash-object and update-index below never ask .gitignore, so publish asks itself: nothing under
# that folder and nothing git ignores ever goes live - a stub pointing there stays a bare reference in the deck.
PRIVATE_DIR = "HTML/decks/privat/"


def _privates(paths):
    """The paths among these that must never reach the repo: under PRIVATE_DIR, or ignored by git (untracked and
    covered by a .gitignore rule - git never calls a tracked file ignored). When git cannot tell, all of them."""
    paths = [os.path.normpath(p).replace(os.sep, "/") for p in paths]
    out = {p for p in paths if (p + "/").lower().startswith(PRIVATE_DIR.lower())}
    rest = [p for p in paths if p not in out]
    if rest:
        try:
            r = subprocess.run(["git", "check-ignore", "-z", "--stdin"], cwd=REPO, capture_output=True, timeout=60,
                               input="\0".join(rest).encode("utf-8") + b"\0")
        except (OSError, subprocess.SubprocessError):
            return set(paths)
        if r.returncode not in (0, 1):                # 0: some ignored, 1: none - anything else: git failed
            return set(paths)
        out |= {p for p in r.stdout.decode("utf-8").split("\0") if p}
    return out


def _private(rel):
    return bool(_privates([rel]))


def _assets(page, base, own=True):
    """Pictures the deck points to (img/..., morning/...) that origin/main does not have yet - and the files its stubs
    fill slides from (data-aus, vorspann/...) when they differ from main (edited from this deck, 05.10.2026), with the
    pictures those point to."""
    out = []
    for ref in sorted(set(AUS.findall(page))) if own else ():   # one level: such a file holds no stubs
        rel = os.path.normpath("HTML/decks/" + ref)
        if not (rel.startswith("HTML/decks/") and os.path.isfile(os.path.join(REPO, rel))) or _private(rel):
            continue                                  # a private file: the stub goes live, the slide never
        if _git("hash-object", rel) != _blob_at(base, rel):
            out.append(rel)
        with open(os.path.join(REPO, rel), encoding="utf-8") as f:
            out += [p for p in _assets(f.read(), base, False) if p not in out]   # written for the deck's folder too
    for ref in sorted(set(re.findall(r'(?:src|href)="([^"#?:]+)"', page))):
        if ref.startswith(("/", "../")) or ref.endswith((".html", ".js", ".css")):
            continue
        rel = os.path.normpath("HTML/decks/" + ref)
        if rel.startswith("HTML/decks/") and os.path.isfile(os.path.join(REPO, rel)) and not _blob_at(base, rel) \
                and rel not in out and not _private(rel):
            out.append(rel)
    return out


def _clips(page, base):
    """Solita's clips of this deck (audio/<deck>/) that differ from origin/main, and those only main still has -
    a copied or removed line moves them, and the live deck must play the same ones as here."""
    m = NARRATION.search(page)
    name = json.loads(m.group(2).replace("<\\/", "</")).get("deck") if m and m.group(2).strip() else None
    if not name:
        return [], []
    rel = "HTML/decks/audio/" + name
    folder = os.path.join(REPO, rel)
    here = sorted(rel + "/" + f for f in os.listdir(folder) if f.endswith(".mp3") or f == "texts.json") \
        if os.path.isdir(folder) else []                # never a .DS_Store
    if here:
        mine = _privates(here)                          # a clip git ignores stays on this Mac
        here = [p for p in here if p not in mine]
    there = {}
    for row in _git("ls-tree", "-r", base, "--", rel + "/").splitlines():
        meta, path = row.split("\t", 1)
        there[path] = meta.split()[2]
    hashes = _git("hash-object", "-w", "--", *here).splitlines() if here else []
    return [p for p, h in zip(here, hashes) if there.get(p) != h], [p for p in there if p not in here]


def publish(deck):
    """Commit this deck onto origin/main and push it - the working tree, other files and other sessions' work
    stay untouched. Returns (status, reply)."""
    rel = "HTML/decks/" + deck
    with _lock:
        page = _read(deck)
        if EDITED_MARK not in page:
            return 409, {"error": "Über diesen Knopf gehen nur im Browser bearbeitete Decks live."}
        try:
            _git("fetch", "-q", "origin", BRANCH)
            for attempt in (1, 2):                   # someone pushed in between: build again on the new tip
                base = _git("rev-parse", "origin/" + BRANCH)
                old = _blob_at(base, rel)
                before = _git("cat-file", "-p", old) if old else ""
                seen = set(before.splitlines())
                added = [l for l in page.splitlines() if l not in seen]
                clips, gone = _clips(page, base)
                paths = [rel] + _assets(page, base) + clips
                for p in paths[1:]:                  # a vorspann file that goes along: its new lines are checked too
                    if p.endswith(".html"):
                        was = _blob_at(base, p)
                        seen = set((_git("cat-file", "-p", was) if was else "").splitlines())
                        with open(os.path.join(REPO, p), encoding="utf-8") as f:
                            added += [l for l in f.read().splitlines() if l not in seen]
                hit = next((m.group(0) for l in added for m in [LEAKS.search(l)] if m), None)
                if hit:
                    return 422, {"error": "Nicht live gestellt: das sieht aus wie ein Schlüssel oder Passwort (%s…)." % hit[:10]}
                # the last gate before any blob is written: a private file never goes, whatever picked it up
                mine = sorted(_privates(paths))
                if mine:
                    return 422, {"error": "Nicht live gestellt: %s ist privat (HTML/decks/privat/ oder .gitignore) "
                                          "und darf nie ins Repo." % ", ".join(mine)}
                # a stub of a private slide is only harmless where main's deck.js drops it online (else: "Folie fehlt")
                if any(_private("HTML/decks/" + ref) for ref in AUS.findall(page)):
                    js = _blob_at(base, "HTML/decks/deck.js")
                    if not js or "privat && !LOCAL" not in _git("cat-file", "-p", js):
                        return 422, {"error": "Nicht live gestellt: das Deck zeigt eine private Folie (privat/…), aber "
                                              "deck.js auf main blendet sie online noch nicht aus – erst deck.js live stellen."}
                blobs = [(p, _git("hash-object", "-w", p)) for p in paths]
                if not gone and all(_blob_at(base, p) == b for p, b in blobs):
                    return 200, {"commit": base[:8], "files": [], "pending": False}
                paths += gone
                index = {"GIT_INDEX_FILE": os.path.join(_git("rev-parse", "--absolute-git-dir"), "deck-publish.index")}
                _git("read-tree", base, env=index)
                for p, b in blobs:
                    _git("update-index", "--add", "--cacheinfo", "100644,%s,%s" % (b, p), env=index)
                for p in gone:
                    _git("update-index", "--force-remove", p, env=index)
                tree = _git("write-tree", env=index)
                commit = _git("commit-tree", tree, "-p", base, "-m",
                              "decks: %s - text edited in the browser, put live with 'Änderungen speichern'" % deck)
                try:
                    _git("push", "-q", "origin", "%s:refs/heads/%s" % (commit, BRANCH))
                    break
                except RuntimeError:
                    if attempt == 2:
                        raise
                    _git("fetch", "-q", "origin", BRANCH)
        except (RuntimeError, subprocess.SubprocessError) as err:
            return 502, {"error": "Nicht live gestellt – git: %s" % err}
        # the local side catches up without a checkout, but only when main sat exactly on the commit built on:
        # main moves along and the index learns the new blobs (--add: a new picture would otherwise show as deleted)
        try:
            _git("fetch", "-q", "origin", BRANCH)
            if _git("symbolic-ref", "-q", "HEAD") == "refs/heads/" + BRANCH and _git("rev-parse", "HEAD") == base:
                _git("update-ref", "refs/heads/" + BRANCH, commit, base)
                for p, b in blobs:
                    _git("update-index", "--add", "--cacheinfo", "100644,%s,%s" % (b, p))
                for p in gone:
                    _git("update-index", "--force-remove", p)
        except RuntimeError:
            pass                                      # index busy or main moved: git status shows it, nothing lost
    return 200, {"commit": commit[:8], "files": paths, "pending": pending(deck)}


def _mtime(deck):
    """Whole seconds, like the Last-Modified header the page was served with."""
    return int(os.stat(os.path.join(DECKS, deck)).st_mtime)


def _read(deck):
    if not DECK_NAME.fullmatch(deck or ""):
        raise ValueError("bad deck name")
    with open(os.path.join(DECKS, deck), encoding="utf-8") as f:
        return f.read()


def handle(method, path, headers, body):
    """The HTTP side for serve.py: returns (status, dict). Only same-origin JSON gets through."""
    host = headers.get("Host", "")
    if not re.fullmatch(r"(127\.0\.0\.1|localhost)(:\d+)?", host):
        return 403, {"error": "host"}
    origin = headers.get("Origin")
    if origin and urlsplit(origin).netloc != host:
        return 403, {"error": "origin"}
    url = urlsplit(path)
    try:
        if url.path == "/__deck/kritik":               # a spoken remark while the deck runs (deck-kritik.js): one JSON line, outside the public repo
            k = json.loads(body or b"{}") if method == "POST" else {"deck": parse_qs(url.query).get("deck", [""])[0]}
            name = str(k.get("deck", ""))
            if not re.fullmatch(r"[a-z0-9_-]+", name):
                return 400, {"error": "deck"}
            folder = os.path.expanduser("~/Documents/deck-kritik")
            os.makedirs(folder, exist_ok=True)
            if method == "GET":                        # the marks on the bar
                path = os.path.join(folder, name + ".jsonl")
                if not os.path.exists(path):
                    return 200, {"items": []}
                with open(path, encoding="utf-8") as f:
                    return 200, {"items": [json.loads(x) for x in f if x.strip()]}
            with open(os.path.join(folder, name + ".jsonl"), "a", encoding="utf-8") as f:
                f.write(json.dumps(k, ensure_ascii=False) + "\n")
            return 200, {"ok": True}
        if url.path in ("/__deck/label", "/__deck/box"):
            # a figure's words moved or sized, a text box moved or removed (deck_label.py) - reloaded per call like deck_image
            if HERE not in sys.path:
                sys.path.insert(0, HERE)
            import deck_label
            return importlib.reload(deck_label).handle(method, path, headers, body)
        if url.path.startswith("/__deck/image"):
            # DocPoint pictures live in deck_image.py: raw image bytes, it checks its own content types - so this comes
            # after the Host/Origin checks but before the JSON-only rule below. Reloaded per call, like deck_markup.
            if HERE not in sys.path:
                sys.path.insert(0, HERE)
            import deck_image
            return importlib.reload(deck_image).handle(method, path, headers, body)
        if method == "GET" and url.path == "/__deck/source":
            return 200, source_map(parse_qs(url.query).get("deck", [""])[0])
        if method == "POST" and url.path == "/__deck/save":
            if not (headers.get("Content-Type") or "").startswith("application/json"):
                return 415, {"error": "json only"}
            q = json.loads(body.decode("utf-8"))
            return save(q["deck"], int(q["slide"]), int(q["n"]), q["old"], q["new"])
        if method == "POST" and url.path == "/__deck/line":
            if not (headers.get("Content-Type") or "").startswith("application/json"):
                return 415, {"error": "json only"}
            q = json.loads(body.decode("utf-8"))
            return line(q["deck"], int(q["slide"]), int(q["n"]), q["old"], q["op"], q.get("head"), q.get("tail"))
        if method == "POST" and url.path == "/__deck/slide":
            if not (headers.get("Content-Type") or "").startswith("application/json"):
                return 415, {"error": "json only"}
            q = json.loads(body.decode("utf-8"))
            return slide_op(q["deck"], int(q["index"]), q["op"], q.get("to"))
        if method == "POST" and url.path == "/__deck/undo":
            if not (headers.get("Content-Type") or "").startswith("application/json"):
                return 415, {"error": "json only"}
            q = json.loads(body.decode("utf-8"))
            if HERE not in sys.path:
                sys.path.insert(0, HERE)
            import deck_undo
            u, redo = importlib.reload(deck_undo), bool(q.get("redo"))
            # the deck and the vorspann files its stubs show are one page: Cmd-Z takes the step that is next among them
            files = [q["deck"]] + [f for f in q.get("also") or [] if isinstance(f, str) and DECK_NAME.fullmatch(f)]
            return u.back(sys.modules[__name__], u.latest(sys.modules[__name__], files, redo), redo)
        if method == "POST" and url.path == "/__deck/publish":
            if not (headers.get("Content-Type") or "").startswith("application/json"):
                return 415, {"error": "json only"}
            return publish(json.loads(body.decode("utf-8"))["deck"])
    except (ValueError, KeyError, TypeError, OSError) as err:
        return 400, {"error": str(err)}
    return 404, {"error": "unknown"}


if __name__ == "__main__":
    # check every deck: how many texts are editable, and does each round trip byte for byte?
    import glob
    total = ok = 0
    for p in sorted(glob.glob(os.path.join(DECKS, "*.html"))):
        try:
            m = source_map(os.path.basename(p))
        except ValueError:
            continue
        cells = [x for sl in m["slides"] for x in sl]
        total += len(cells)
        ok += sum(x is not None for x in cells)
        bad = len(cells) - sum(x is not None for x in cells)
        if bad:
            print("%-50s %d read-only" % (os.path.basename(p), bad))
    print("editable: %d of %d texts" % (ok, total))
