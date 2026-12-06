#!/usr/bin/env python3
"""The watermark deck's figures as SVG - drawn with svgfig, embedded inline in the deck.

    python3 tools/pptx/wasserzeichen_svg.py glocke     # prints the <svg> markup

Same contract as ai_svg.py (Doc, 23.09.2026: drawn figures in HTML, never a PNG): each figure returns
(svg, labels) - shapes, arrows and numbers as SVG, every word as an HTML label <p class="fl"> the deck
editor can change. The canvas is the picture box of a content slide, 816 x 330 design pixels.

The principle drawn here is the green/red list of Kirchenbauer et al. (ICML 2023); turnier() shows the
tournament sampling of Google DeepMind's SynthID-Text (Nature 2024), which Claude's watermark follows.
Every number on a figure is computed in this file, none is typed in.
"""
import collections
import math
import os
import random
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "aufgaben"))
import svgfig as S
from ai_svg import text_width

W, H = 816, 330
GREEN_BG = "#EEF4E2"      # S.GREEN on paper at ~12 % - the fill of a green chip
RED_BG = "#F6E4E2"        # S.RED on paper at ~12 %

# the next-word candidates after "Heute ist das Wetter ..." and which list the key puts them on
CANDS = [("schön", 0.24, False), ("sonnig", 0.21, True), ("herrlich", 0.14, True),
         ("warm", 0.12, False), ("gut", 0.09, False), ("mild", 0.06, True)]
REST = 0.14               # all other words together; half of them green, half red
DELTA = 2.0               # the green bonus on the logits, Kirchenbauer's usual value


def css(size, color=S.INK, extra=""):
    return "font-size:%gpx;color:%s%s" % (size, color, ";" + extra if extra else "")


def with_bonus():
    """The candidates' chances after the green bonus: green x e^DELTA, then back to 100 %."""
    k = math.exp(DELTA)
    raw = [(w, p * k if g else p, g) for w, p, g in CANDS]
    total = sum(p for _, p, _ in raw) + REST / 2 * k + REST / 2
    return [(w, p / total, g) for w, p, g in raw]


def word_chip(c, labels, x, y, word, green, size=17, h=44, pad=11):
    """A word in a coloured box; returns the box width."""
    bw = max(30, text_width(word, size) + 2 * pad)
    c.rect(x, y, bw, h, fill=GREEN_BG if green else RED_BG,
           stroke=S.GREEN if green else S.RED, width=2.6, rx=8)
    labels.append((x + bw / 2, y + h / 2, bw - 4, word, css(size)))
    return bw


def spielraum():
    """Next-word chances after "Heute ist das Wetter ..." - several words fit almost equally well."""
    c = S.Canvas(W, H)
    labels = [(W / 2, 22, 700, "„Heute ist das Wetter …“ — welches Wort kommt als Nächstes?",
               css(17, extra="font-weight:600"))]
    x0, top, rh, bh, scale = 250, 54, 33, 22, 1500.0
    rows = [(w, p) for w, p, _ in CANDS] + [("alle anderen", REST)]
    for i, (word, p) in enumerate(rows):
        y = top + i * rh
        c.rect(x0, y, p * scale, bh, fill=S.MUTED if word == "alle anderen" else S.ORANGE, rx=5)
        c.text(x0 + p * scale + 10, y + bh / 2 + 5, "%d %%" % round(p * 100), 14, S.INK, "start")
        labels.append((x0 - 80, y + bh / 2, 140, word, css(16, extra="text-align:right")))
    labels.append((W / 2, 302, W, "Mehrere Wörter passen fast gleich gut — in diesem Spielraum "
                                  "versteckt sich das Wasserzeichen.", css(15, S.BODY)))
    return c.svg("Wahrscheinlichkeiten für das nächste Wort nach „Heute ist das Wetter“: "
                 "schön 24 %, sonnig 21 %, herrlich 14 %, warm 12 %, gut 9 %, mild 6 %"), labels


def key_icon(c, x, y, color=S.ORANGE):
    """A plain key: ring, shaft, two teeth."""
    c.circle(x, y, 12, fill=S.PAPER, stroke=color, width=4)
    c.line(x + 12, y, x + 58, y, color, 4)
    c.line(x + 44, y, x + 44, y + 11, color, 4)
    c.line(x + 54, y, x + 54, y + 9, color, 4)


def schluessel():
    """Previous word + secret key -> random generator -> the vocabulary split into green and red."""
    c = S.Canvas(W, H)
    labels = []
    # inputs
    c.rect(30, 40, 220, 80, fill=S.PAPER, stroke=S.INK, width=2.4, rx=10)
    labels.append((140, 58, 200, "vorheriges Wort", css(14, S.MUTED)))
    c.rect(100, 74, 80, 34, fill="#F4F7FC", stroke=S.INK, width=2, rx=7)
    labels.append((140, 91, 76, "ist", css(18)))
    c.rect(30, 150, 220, 80, fill=S.PAPER, stroke=S.INK, width=2.4, rx=10)
    key_icon(c, 58, 190)
    labels.append((180, 190, 110, "geheimer Schlüssel", css(15)))
    # generator
    c.rect(310, 95, 180, 90, fill="#F4F7FC", stroke=S.INK, width=2.6, rx=12)
    labels.append((400, 128, 170, "Zufallsgenerator", css(16, extra="font-weight:600")))
    labels.append((400, 156, 170, "aus Wort + Schlüssel", css(13, S.MUTED)))
    c.arrow(250, 80, 304, 122, S.INK, 2.2)
    c.arrow(250, 190, 304, 160, S.INK, 2.2)
    # the two halves
    for y, green, head, words, sub in ((25, True, "grüne Liste", "sonnig · herrlich · mild · …",
                                        "eine Hälfte aller Wörter"),
                                       (165, False, "rote Liste", "schön · warm · gut · …",
                                        "die andere Hälfte")):
        color = S.GREEN if green else S.RED
        c.rect(560, y, 230, 110, fill=GREEN_BG if green else RED_BG, stroke=color, width=3, rx=12)
        labels.append((675, y + 24, 210, head, css(16, color, "font-weight:600")))
        labels.append((675, y + 60, 220, words, css(16)))
        labels.append((675, y + 88, 210, sub, css(12.5, S.MUTED)))
    c.arrow(490, 125, 554, 82, S.GREEN, 2.6)
    c.arrow(490, 160, 554, 210, S.RED, 2.6)
    labels.append((W / 2, 306, W, "Für jedes neue Wort wird neu geteilt. Ohne Schlüssel sieht die Teilung "
                                  "aus wie reiner Zufall.", css(15, S.BODY)))
    return c.svg("Das vorherige Wort und ein geheimer Schlüssel steuern einen Zufallsgenerator, "
                 "der den Wortschatz in eine grüne und eine rote Liste teilt"), labels


def bonus():
    """The same candidates before and after the green bonus - the ranking tips towards green. Laid out like
    spielraum() (Doc, 30.10.2026: "angleichen, auch im Design ... dass man sieht, das ist ja das Gleiche"):
    horizontal bars, the words right-aligned on the left, the share behind the bar; both panels on one scale."""
    c = S.Canvas(W, H)
    labels = []
    top, rh, bh, scale = 54, 33, 22, 640.0
    after = with_bonus()
    rest_after = 1 - sum(p for _, p, _ in after)
    # left the bars of spielraum() as they were - without a watermark green and red play no part (Doc, 30.10.2026:
    # "die Farben bei dem linken Diagramm ... gelb lassen. Denn das Rot-Grün kommt ja erst rechts rein")
    panels = ((0, [(w, p, "orange") for w, p, g in CANDS] + [("alle anderen", REST, None)], "Ohne Wasserzeichen"),
              (420, after + [("alle anderen", rest_after, None)], "Mit Wasserzeichen"))
    for ox, rows, head in panels:
        x0 = ox + 104
        labels.append((ox + 198, 8, 396, head, css(16, extra="font-weight:600")))   # a little above the bars
        for i, (word, p, green) in enumerate(rows):
            y = top + i * rh
            fill = S.MUTED if green is None else S.ORANGE if green == "orange" else S.GREEN if green else S.RED
            c.rect(x0, y, max(2, p * scale), bh, fill=fill, rx=5)
            c.text(x0 + p * scale + 8, y + bh / 2 + 5, "%d %%" % round(p * 100), 14, S.INK, "start")
            labels.append((x0 - 52, y + bh / 2, 96, word, css(15, extra="text-align:right")))
    # a drawn block arrow between the panels, green like the bonus it stands for, with a short word above it
    # (Doc, 30.10.2026: "einen schönen ordentlichen gezeichneten Pfeil ... irgendwas Sinnvolles, kompaktes")
    c.poly([(325, 143), (387, 143), (387, 132), (413, 150), (387, 168), (387, 157), (325, 157)],   # 3 px right: the tip makes it look left
           stroke=S.GREEN, width=1.5, fill=S.GREEN)
    labels.append((366, 118, 130, "Bonus für Grün", css(14, S.GREEN, "font-weight:700")))
    labels.append((W / 2, 314, W, "Die Rangfolge kippt: Rote Wörter werden selten, grüne häufig — "
                                  "und jedes davon passt in den Satz.", css(15, S.BODY)))
    return c.svg("Balken der Wortwahrscheinlichkeiten vor und nach dem Bonus für grüne Wörter: "
                 "sonnig steigt von 21 auf 38 Prozent, schön fällt von 24 auf 6 Prozent"), labels


HUMAN = [("Am", True), ("Wochenende", False), ("fahren", False), ("wir", True), ("mit", True),
         ("dem", False), ("Fahrrad", True), ("an", False), ("den", False), ("See.", True)]
MACHINE = [("Bei", True), ("sonnigem", True), ("Wetter", True), ("lohnt", False), ("sich", True),
           ("ein", True), ("Ausflug", True), ("zum", True), ("nahen", True), ("Badesee.", True)]


def satz():
    """Two sentences coloured with the key: a person's about half green, the watermarked one far more."""
    c = S.Canvas(W, H)
    labels = []
    gap = 7
    for y, head, words, verdict in ((44, "Ein Mensch schreibt:", HUMAN, "wie beim Münzwurf"),
                                    (172, "Die KI mit Wasserzeichen schreibt:", MACHINE, "auffällig viele")):
        labels.append((W / 2, y - 20, 500, head, css(15, S.MUTED)))
        widths = [max(30, text_width(w, 17) + 22) for w, _ in words]
        x = (W - sum(widths) - gap * (len(words) - 1)) / 2
        for (word, green), bw in zip(words, widths):
            word_chip(c, labels, x, y, word, green)
            x += bw + gap
        n = sum(1 for _, g in words if g)
        labels.append((W / 2, y + 66, 600, "%d von %d Wörtern grün — %s" % (n, len(words), verdict),
                       css(16, extra="font-weight:600")))
    labels.append((W / 2, 300, W, "Beide Sätze lesen sich ganz normal. Die Farben sieht nur, "
                                  "wer den Schlüssel hat.", css(15, S.BODY)))
    return c.svg("Zwei Sätze, jedes Wort grün oder rot gefärbt: beim Menschen 5 von 10 grün, "
                 "beim KI-Text mit Wasserzeichen 9 von 10"), labels


T_WORDS, GAMMA, G_MACHINE, Z_LIMIT = 200, 0.5, 150, 4


def glocke():
    """How many green words a person's 200-word text has - a bell around 100 - and where a
    watermarked text lands. Normal approximation of the binomial distribution."""
    mu = T_WORDS * GAMMA
    sigma = math.sqrt(T_WORDS * GAMMA * (1 - GAMMA))
    p = S.Plot((55, 165), (0, 0.064), w=W, h=H, pad=(30, 30, 46, 58))
    labels = []

    def f(x):
        return math.exp(-((x - mu) / sigma) ** 2 / 2) / (sigma * math.sqrt(2 * math.pi))

    p.area(f, mu - 2 * sigma, mu + 2 * sigma, fill=S.GREEN, opacity=0.25)
    p.curve(f, 55, 165, color=S.INK, width=2.4)
    # x axis by hand - Plot.axes would put the y axis at x = 0, far left of this window
    y0 = p.Y(0)
    p.arrow(p.X(55), y0, p.X(165), y0, S.INK, 1.3)
    for u in range(60, 161, 10):
        p.line(p.X(u), y0 - 3.5, p.X(u), y0 + 3.5, S.INK, 1.1)
        p.text(p.X(u), y0 + 18, str(u), 12, S.MUTED)
    # threshold z = 4 and the watermarked text
    limit = mu + Z_LIMIT * sigma
    p.line(p.X(limit), y0, p.X(limit), p.Y(0.05), S.ORANGE, 2.4, dash="6 5")
    labels.append((p.X(limit), p.Y(0.05) - 14, 160, "Schwelle z = %d" % Z_LIMIT, css(14, S.BODY)))
    z = (G_MACHINE - mu) / sigma
    p.line(p.X(G_MACHINE), y0, p.X(G_MACHINE), p.Y(0.035), S.RED, 3)
    p.circle(p.X(G_MACHINE), p.Y(0.035), 6, fill=S.RED)
    labels.append((p.X(G_MACHINE), p.Y(0.035) - 44, 220, "KI-Text mit Wasserzeichen",
                   css(15, S.RED, "font-weight:600")))
    labels.append((p.X(G_MACHINE), p.Y(0.035) - 22, 220,
                   ("%d grüne → z ≈ %.1f" % (G_MACHINE, z)).replace(".", ","), css(15)))
    labels.append((p.X(mu), 24, 300, "Texte von Menschen: um %d grüne" % mu, css(15, extra="font-weight:600")))
    labels.append((p.X(mu), p.Y(0.012), 120, "%d bis %d" % (round(mu - 2 * sigma), round(mu + 2 * sigma)),
                   css(13, S.BODY)))
    labels.append((W / 2, 314, W, "Anzahl grüner Wörter in einem Text mit %d Wörtern" % T_WORDS, css(14, S.MUTED)))
    return p.svg("Glockenkurve um 100 grüne Wörter für Texte von Menschen, Schwelle bei z gleich 4, "
                 "der KI-Text mit 150 grünen Wörtern liegt weit rechts außerhalb"), labels


def turnier():
    """SynthID-Text's tournament, cut down to four candidates and two rounds: the word whose secret
    test g gives 1 wins its match, so the finished text holds conspicuously many words with g = 1."""
    c = S.Canvas(W, H)
    labels = []
    cw, ch = 124, 38
    col1 = [("sonnig", 62, 1), ("schön", 128, 0), ("herrlich", 194, 0), ("warm", 260, 1)]   # g1
    col2 = [("sonnig", 95, 1), ("warm", 227, 0)]                                              # g2
    win = ("sonnig", 161)
    x1, x2, x3 = 110, 420, 700

    def chip(cx, cy, word, color=S.INK, thick=2.2, fill=S.PAPER):
        c.rect(cx - cw / 2, cy - ch / 2, cw, ch, fill=fill, stroke=color, width=thick, rx=8)
        labels.append((cx, cy, cw - 6, word, css(16)))

    def badge(cx, cy, g):
        c.circle(cx, cy, 13, fill=S.PAPER, stroke=S.GREEN if g else S.RED, width=2.6)
        c.text(cx, cy + 5, str(g), 14, S.INK, weight="600")

    def bracket(a, b, xa, xb, winner_y):
        mid = (xa + xb) / 2
        for y in (a, b):
            won = y == winner_y
            c.line(xa, y, mid, y, S.INK if won else S.MUTED, 2.6 if won else 1.4)
        c.line(mid, a, mid, b, S.MUTED, 1.4)
        c.line(mid, (a + b) / 2, xb, (a + b) / 2, S.INK, 2.6)

    bracket(62, 128, x1 + cw / 2 + 16, x2 - cw / 2, 62)
    bracket(194, 260, x1 + cw / 2 + 16, x2 - cw / 2, 260)
    bracket(95, 227, x2 + cw / 2 + 16, x3 - cw / 2, 95)
    for word, y, g in col1:
        chip(x1, y, word)
        badge(x1 + cw / 2 + 2, y, g)
    for word, y, g in col2:
        chip(x2, y, word)
        badge(x2 + cw / 2 + 2, y, g)
    chip(x3, win[1], win[0], S.GREEN, 3.4, GREEN_BG)
    labels.append((x1, 22, 230, "4 Vorschläge des Modells", css(14, S.MUTED)))
    labels.append((x2, 22, 200, "Runde 1 gewonnen", css(14, S.MUTED)))
    labels.append((x3, 22, 200, "Runde 2: Sieger", css(14, S.MUTED)))
    labels.append((x3, win[1] + 40, 220, "kommt in den Text", css(14, S.GREEN, "font-weight:600")))
    labels.append((W / 2, 304, W, "Die Zahl am Rand ist ein Geheimtest g aus Schlüssel und Kontext: "
                                  "wer eine 1 hat, gewinnt (Gleichstand: Münzwurf). "
                                  "Im fertigen Text stecken darum auffällig viele Wörter mit g = 1.",
                   css(14, S.BODY)))
    return c.svg("Turnier zwischen vier Wortvorschlägen in zwei Runden; in jeder Runde gewinnt das Wort, "
                 "dessen Geheimtest eine 1 ergibt; Sieger ist sonnig"), labels



PROVIDERS = ("Anthropic", "OpenAI", "DeepSeek")
P_MARKED = 0.75           # share of green words in a marked text - the strength assumed for every provider


def attribution(T, counts):
    """Bayes over four options - Anthropic, OpenAI, DeepSeek, none of them (a person or another model) - all equally likely
    beforehand. A provider's factor is P(G | marked) / P(G | chance) = (2p)^G * (2(1-p))^(T-G); the last option
    gets 1. Returns [(name, probability)] and the z value of every count."""
    lf = [G * math.log(2 * P_MARKED) + (T - G) * math.log(2 * (1 - P_MARKED)) for G in counts]
    top = max(lf + [0.0])
    w = [math.exp(v - top) for v in lf] + [math.exp(-top)]
    total = sum(w)
    names = list(PROVIDERS) + ["keiner der drei"]
    z = [(G - T * GAMMA) / math.sqrt(T * GAMMA * (1 - GAMMA)) for G in counts]
    return [(n, x / total) for n, x in zip(names, w)], z


def pct(p):
    """A probability as the slide shows it: no false precision, no 0 % that is not zero."""
    q = 100 * p
    if q > 99.9:
        return "> 99,9 %"
    if q < 0.05:
        return "≈ 0 %"
    if q < 1:
        return ("%.1f %%" % q).replace(".", ",")
    return "%d %%" % round(q)


def wer_wars(desc, T, counts, verdict):
    """One attribution example: every provider counts green words with its own key (left), Bayes turns the three
    counts into percentages (right). counts = green words under the Anthropic, OpenAI, DeepSeek key."""
    c = S.Canvas(W, H)
    probs, z = attribution(T, counts)
    labels = [(W / 2, 20, W, desc, css(16, extra="font-weight:600"))]
    labels.append((205, 56, 360, "jeder zählt mit seinem eigenen Schlüssel", css(13.5, S.MUTED)))
    for i, (name, G) in enumerate(zip(PROVIDERS, counts)):
        y = 98 + i * 56
        key_icon(c, 34, y)
        labels.append((160, y, 110, name, css(16, extra="font-weight:600;text-align:left")))
        labels.append((310, y - 10, 150, "%d von %d grün" % (G, T), css(14)))
        labels.append((310, y + 11, 150, ("z = %.1f" % z[i]).replace(".", ",").replace("-", "−"), css(14, S.MUTED)))
    c.line(400, 50, 400, 244, S.MUTED, 1.2, dash="4 4")
    labels.append((610, 56, 380, "Wer war's?", css(13.5, S.MUTED)))
    best = max(p for _, p in probs)
    x0, maxw = 540, 190.0
    for i, (name, p) in enumerate(probs):
        y = 92 + i * 44
        human = i == len(probs) - 1
        color = S.MUTED if human else (S.GREEN if p == best and p > 0.9 else S.ORANGE)
        c.rect(x0, y - 12, max(2.0, p * maxw), 24, fill=color, rx=5)
        c.text(x0 + max(2.0, p * maxw) + 8, y + 5, pct(p), 14, S.INK, "start")
        labels.append((475, y, 120, name, css(14.5, extra="text-align:right")))
    labels.append((W / 2, 276, W, verdict, css(17, S.RED if best < 0.9 else S.INK, "font-weight:600")))
    labels.append((W / 2, 312, W, "Annahme: vorher alle vier gleich wahrscheinlich, markierter Text 75 % grün. "
                                  "Zählungen ausgedacht, Rechnung echt.",
                   css(12.5, S.MUTED)))
    return c.svg("Drei Zählungen mit den Schlüsseln von Anthropic, OpenAI und DeepSeek und die daraus berechneten "
                 "Wahrscheinlichkeiten: " + ", ".join("%s %s" % (n, pct(p)) for n, p in probs)), labels


# The essay of Beispiel 1 (Doc, 28.10.2026: "einen Text mit diesen 200 Wörtern, wo die nochmal markiert sind").
# Written for the slide, 200 words exactly; spliced into HTML/decks/ai-wasserzeichen.html as its own slide.
AUFSATZ = (
    "Soziale Medien prägen heute den Alltag vieler Jugendlicher. Schon morgens greifen viele zuerst zum Smartphone, "
    "um Nachrichten zu lesen und neue Beiträge zu entdecken. Plattformen wie Instagram, TikTok oder WhatsApp "
    "verbinden Freunde, auch wenn sie weit voneinander entfernt wohnen. Das hat klare Vorteile: Man bleibt in "
    "Kontakt, teilt Erlebnisse und findet schnell Gleichgesinnte. Gleichzeitig entstehen jedoch auch Probleme. "
    "Viele Nutzer verbringen täglich mehrere Stunden online und merken kaum, wie rasch die Zeit vergeht. Ständige "
    "Benachrichtigungen stören die Konzentration beim Lernen. Außerdem zeigen die Bilder im Netz meist nur die "
    "schönsten Momente. Wer sich dauernd mit makellosen Körpern und Traumurlauben vergleicht, fühlt sich schnell "
    "unzufrieden. Hinzu kommt die Frage, was mit den eigenen Daten geschieht. Jeder Klick wird gespeichert und "
    "ausgewertet, damit Werbung gezielter passt. Deshalb ist ein bewusster Umgang besonders wichtig. Jugendliche "
    "sollten feste Zeiten ohne Handy einplanen und Benachrichtigungen gezielt abschalten. Eltern und Schulen "
    "können dabei helfen, indem sie offen über Chancen und Risiken sprechen. Entscheidend ist, dass man die "
    "Plattformen nutzt, statt von ihnen genutzt zu werden. Wer kritisch bleibt und regelmäßig Pausen einlegt, kann "
    "die Vorteile genießen, ohne die Nachteile zu unterschätzen. Soziale Medien sind weder gut noch schlecht: Es "
    "kommt darauf an, wie wir sie verwenden.")
# small words with no real choice - here the watermark cannot push, they stay a coin toss
FILLER = set("der die das den dem des ein eine einen einem einer eines und oder zu zum im in mit von auf an am für "
             "ist sind wird es man sie wir wer was wie sich nur auch noch schon nicht um bei beim aus über ohne statt "
             "dass damit indem kann können sollten hat ihnen dabei weder darauf kommt".split())


def aufsatz(green_total=148, seed=7):
    """The essay coloured as the Anthropic key would show it. An illustration, not a real run: a word with room for
    choice is green with probability 0.93, a FILLER word only 0.5, then the total is nudged to green_total (the 148
    of Beispiel 1). Returns [(word, green)]."""
    words = AUFSATZ.split()
    assert len(words) == 200, len(words)
    rnd = random.Random(seed)
    core = [re.sub(r"[^\wäöüß]", "", w.lower()) for w in words]
    green = [rnd.random() < (0.5 if c in FILLER else 0.93) for c in core]
    while sum(green) < green_total:            # one more green: a red content word first
        pool = [i for i, g in enumerate(green) if not g and core[i] not in FILLER] or \
               [i for i, g in enumerate(green) if not g]
        green[rnd.choice(pool)] = True
    while sum(green) > green_total:            # one more red: a green filler word first
        pool = [i for i, g in enumerate(green) if g and core[i] in FILLER] or [i for i, g in enumerate(green) if g]
        green[rnd.choice(pool)] = False
    return list(zip(words, green))


def aufsatz_body(key="Anthropic"):
    """The slide's picture box: count line, the essay with every word on a green or red ground, the note."""
    rows = aufsatz()
    n = sum(1 for _, g in rows if g)
    red_filler = sum(1 for w, g in rows if not g and re.sub(r"[^\wäöüß]", "", w.lower()) in FILLER)
    ground = {True: "rgba(121,158,49,.42)", False: "rgba(176,36,24,.32)"}
    text = " ".join('<span style="background:%s;border-radius:3px;padding:0 2px">%s</span>'
                    % (ground[g], S.esc(w)) for w, g in rows)
    return ('<p class="fl" style="left:0px;top:0px;width:816px;font-size:16px;font-weight:600;color:%s">'
            'Mit dem %s-Schlüssel gelesen: %d von %d Wörtern grün, %d rot</p>'
            '<p class="fl" style="left:0px;top:30px;width:816px;font-size:12.5px;line-height:1.75;'
            'text-align:justify;color:%s">%s</p>'
            '<p class="fl" style="left:0px;top:306px;width:816px;font-size:13px;color:%s">Rot sind vor allem kleine '
            'Wörter ohne Spielraum („die“, „und“, „zu“: %d der %d roten). Färbung zur Veranschaulichung.</p>'
            % (S.INK, key, n, len(rows), len(rows) - n, S.INK, text, S.BODY, red_filler, len(rows) - n)), n


# ------------------------------------------------------------------ a net learns to add (before the lab) ---
# Doc, 28.10.2026: "am Perzeptron ... wie addiere ich fünf und zwei, so dass 7 rauskommt ... den Algorithmus aber
# nicht ausführen, sondern einfach nur zeigen, dass die Dinger dicker und dünner werden, bis irgendwann hinten 7
# rauskommt". Shown, not computed on the slide - but the numbers are real (gradient descent below).
ADD_DATA = [(5, 2), (3, 4), (1, 6), (6, 1), (2, 2), (4, 3)]   # one sum alone would only be learnt by heart
# every pass shown, the counter counts on without gaps (Doc, 04.11.2026: "wir müssen doch mitzählen"; before: 0, 1, 2,
# 4, 8, 12, 20, 40 from (0.2, 1.6) at eta 0.02), and in 11 passes ("17 Runden sind ganz schön lang ... lieber elf"):
# start 0.5 and 0.6, eta 0.035 - searched for an error that halves pass by pass, 3.30 1.76 0.95 0.50 ... 0.004, never
# growing again
ADD_ETA, ADD_N, ADD_W0 = 0.035, 11, (0.5, 0.6)
ADD_EPOCHS = list(range(ADD_N + 1))


def add_history(w0=(0.2, 1.6), eta=0.02, n=40):
    """Weights per pass: plain gradient descent on the squared error over ADD_DATA, no bias, linear output."""
    w, hist = list(w0), [tuple(w0)]
    for _ in range(n):
        g = [0.0, 0.0]
        for x1, x2 in ADD_DATA:
            e = w[0] * x1 + w[1] * x2 - (x1 + x2)
            g[0] += 2 * e * x1 / len(ADD_DATA)
            g[1] += 2 * e * x2 / len(ADD_DATA)
        w = [w[0] - eta * g[0], w[1] - eta * g[1]]
        hist.append(tuple(w))
    return hist


def de(v, dec=2):
    return ("%.*f" % (dec, v)).replace(".", ",")


def netz_lernt():
    """A perceptron learning to add 5 + 2. The SVG animates itself (SMIL, one run of T seconds; deck.js starts it
    from 0 when the slide comes up). Every pass: the error runs back along both connections as a red wave, the
    connections grow thicker or thinner with their weight, the numbers run forward again as a navy wave, and the
    output closes in on 7 while the red error bar shrinks. Backpropagation shown, not computed. Returns (svg, labels).
    First version had small red dots racing off the neuron - Doc, 28.10.2026: "rote Punkte dicht am Neuron, die sich
    irgendwie bewegen" - so: waves along the whole line, slower, and a legend for the two colours.
    It runs once and stands still once the error is 0 (fill="freeze"), and the error sits centred under the arrow from
    the output to the target, the gap between the two (Doc, 04.11.2026: "soll enden, wenn der Fehler 0 ist und nicht
    wieder von vorne anfangen" - "zentral unter den Pfeil", "die drei Neuronen ein bisschen weiter nach links")."""
    hist = add_history(w0=ADD_W0, eta=ADD_ETA, n=ADD_N)
    snaps = [hist[e] for e in ADD_EPOCHS]
    DX = -60                             # the net, its formula and the pass number moved left: room for a longer arrow
    # where the KaTeX part of the formula ends, and the baseline of the numbers - the whole line centred under the output
    # neuron at 500 + DX (measured in the deck: the KaTeX part 136 wide, the numbers 214, 8 between; Doc, 04.11.2026:
    # "die Formel unten zentral unter das Ausgabeneuron")
    FX, FY = 500 + DX - 43, 306          # with its box: 10 up, 6 down with w2, 6 more down (Doc)
    N = len(snaps)
    HOLD0, BACK, MORPH, FWD, REST, FADE = 2.0, 0.7, 0.6, 0.6, 0.3, 0.25
    STEP = BACK + MORPH + FWD + REST
    # the last pass's REST (the bar has shrunk to 0) and 2 more for the green ring to fade, then it stands
    T = HOLD0 + (N - 1) * STEP + 2.3
    tau = [HOLD0 + (k - 1) * STEP for k in range(1, N)]           # start of pass k (k = 1 .. N-1)
    wsw = [0.0] + [t + BACK + MORPH for t in tau]                  # the weights' numbers switch
    osw = [0.0] + [t + BACK + MORPH + FWD for t in tau]            # output, error and pass number switch

    def keyed(points):
        """(t, value) pairs -> keyTimes and values; equal times nudged apart so the list stays increasing."""
        out, last = [], -1.0
        for t, v in points:
            t = max(t, last + 0.001)
            out.append((t, v)); last = t
        return ";".join("%.4f" % min(1.0, t / T) for t, _ in out), ";".join(str(v) for _, v in out)

    def anim(attr, points, mode="linear"):
        if mode != "discrete" and points[-1][0] < T:             # a smooth one must end at the loop's end -
            points = points + [(T, points[-1][1])]               # otherwise the browser drops it altogether
        kt, vals = keyed(points)
        return ('<animate attributeName="%s" dur="%gs" fill="freeze" calcMode="%s" keyTimes="%s" '
                'values="%s"/>' % (attr, T, mode, kt, vals))

    def shown(sw, k):
        """Opacity of snapshot k: on from its switch to the next one, the last one stays."""
        if k == 0:
            return anim("opacity", [(0, 1), (sw[1], 0)], "discrete")
        return anim("opacity", [(0, 0), (sw[k], 1)] + ([(sw[k + 1], 0)] if k + 1 < N else []), "discrete")

    def text(x, y, s, size, color=S.INK, anchor="middle", weight=None, extra="", on=True, family=S.SANS):
        return ('<text x="%s" y="%s" font-family="%s" font-size="%s" fill="%s" text-anchor="%s" opacity="%d"%s>%s%s</text>'
                % (S.fmt(x), S.fmt(y), family, size, color, anchor, 1 if on else 0,
                   ' font-weight="%s"' % weight if weight else "", s, extra))

    def wave(a, b, color, phases):
        """A line drawn from a to b during each (start, end) phase, then faded - the flow along a connection."""
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        off, op = [(0, S.fmt(L))], [(0, 0)]
        for t0, t1 in phases:
            off += [(t0, S.fmt(L)), (t1, 0), (t1 + FADE, 0), (t1 + FADE + 0.001, S.fmt(L))]
            op += [(t0 - 0.001, 0), (t0, 1), (t1, 1), (t1 + FADE, 0)]
        return ('<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="5" stroke-linecap="round" '
                'stroke-dasharray="%s %s" stroke-dashoffset="%s" opacity="0">%s%s</line>'
                % (S.fmt(a[0]), S.fmt(a[1]), S.fmt(b[0]), S.fmt(b[1]), color, S.fmt(L), S.fmt(L + 10), S.fmt(L),
                   anim("stroke-dashoffset", off), anim("opacity", op)))

    c = S.Canvas(W, H)
    labels = []
    # the inputs nearer the output and further apart: the two connections meet at about 31 degrees instead of 23
    # (Doc, 04.11.2026: "den Winkel zwischen 5 und 2 nicht ganz so spitz"), with no need for more room at the top
    # and the whole net 6 lower, off the Start / Stop buttons (Doc: "die Boxen ganz kleines bisschen nach unten")
    DY = -4               # then all of it but the formula box 10 up (Doc, 04.11.2026)
    ins = [(210 + DX, 80 + DY, "5"), (210 + DX, 240 + DY, "2")]
    LG = 20               # a label's middle above the top of its neuron or box - clear of the green ring at the end
    # the top line - the "Durchlauf" box and the legend - centred on the line of "Eingaben" (Doc, 04.11.2026: "Durchlauf
    # und Eingaben nicht Y synchron")
    ox, oy, ro, ri = 500 + DX, 160 + DY, 52, 34
    TY = ins[0][1] - ri - LG
    # the arrow from the output to the target, rim to rim (Doc, 04.11.2026: "von Box zu Box"): from the circle's outer
    # edge (stroke 3) to the box's (stroke 2.4), the head's tip on the box
    ax0, ax1 = ox + ro + 1.5, 650 - 1.2
    # the error under it, its bar's width - 6 left of the arrow's middle: between the round neuron and the square box
    # the true middle looks off to the right (Doc, 04.11.2026: "gefühlte 6 Pixel nach links")
    ex, ew = (ax0 + ax1) / 2 - 6, 100
    # "Durchlauf 40" centred on the weights' column, above w1 (Doc, 04.11.2026: "symmetrisch mit den Gewichten" -
    # "Durchlauf 0 insgesamt sind nicht symmetrisch"), the number as big as the word ("die 0 ist größer als das D")
    # and 6 after it ("der Abstand ... so groß"). The word is a fixed label, so the line is centred for a number between
    # one and two digits wide: 2 off either way, about what w1 and w2 move from pass to pass (measured in the deck)
    dlx = ox                                                       # now over the output (Doc: "zentriert über Ausgabe")
    width = lambda w: 3 + 9 * w                                    # the weight drawn as the line's thickness
    # each weight its own colour, its line and its label alike (Doc, 04.11.2026: "die Gewichte noch mit Farben
    # versehen"); the label on a chip of that colour - orange type would not read on the beamer
    WCOL = [S.ORANGE, S.GREEN]
    # every number of the figure in LaTeX's font, like the formula (Doc, 04.11.2026: "auch in der Grafik LaTeX
    # verwenden"); KaTeX's digits are smaller than Raleway's at one size (deck.css: size-adjust 121 %), hence the sizes
    TEXN = S.TEX
    # and in the decks' formula blue, the colour of the KaTeX sum beside them (deck.css --formel; Doc, 01.10.2026: "für
    # alle Zahlen, für alle Formeln") - the navy numbers stood out against the blue sum
    FORMEL = "#193482"
    back = [(t, t + BACK) for t in tau]
    fwd = [(0.4, 1.0)] + [(t + BACK + MORPH, t + BACK + MORPH + FWD) for t in tau]
    for i, (ix, iy, _) in enumerate(ins):
        dx, dy = ox - ix, oy - iy
        L = math.hypot(dx, dy)
        # the waves start just under the circles' rims; the connection itself runs centre to centre and the neurons,
        # drawn after it, cover its ends - it always reaches them (Doc, 04.11.2026: "geht nicht bis an die Neuronen ran")
        pin = (ix + dx / L * (ri - 3), iy + dy / L * (ri - 3))
        pout = (ox - dx / L * (ro - 3), oy - dy / L * (ro - 3))
        pts = [(0, width(snaps[0][i]))]
        for k, t in enumerate(tau, 1):
            pts += [(t + BACK, width(snaps[k - 1][i])), (t + BACK + MORPH, width(snaps[k][i]))]
        c.raw('<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s" stroke-linecap="round" '
              'opacity=".85">%s</line>' % (ix, iy, ox, oy, WCOL[i], S.fmt(width(snaps[0][i])), anim("stroke-width", pts)))
        c.raw(wave(pin, pout, S.INK, fwd))                         # forward: the numbers flow to the output
        c.raw(wave(pout, pin, S.RED, back))                        # backward: the error flows to the weights
        # w2 6 lower than before: as far off its (thick) line as w1 off its own (Doc, 04.11.2026: "Gewicht 2 ist zu
        # dicht an der Verbindung")
        bx, by = (ix + ox) / 2, (iy + oy) / 2 + (-30 if i == 0 else 42)
        c.raw('<rect x="%s" y="%s" width="84" height="25" rx="7" fill="%s" fill-opacity=".28"/>'
              % (S.fmt(bx - 42), S.fmt(by - 18), WCOL[i]))
        for k, wk in enumerate(snaps):
            c.raw(text(bx, by, '<tspan font-family="KaTeX_Math" font-style="italic">w</tspan><tspan baseline-shift="-22%%" '
                               'font-size="72%%">%d</tspan> = %s' % (i + 1, de(wk[i])),
                       18, FORMEL, extra=shown(wsw, k), on=k == 0, family=TEXN))
    for ix, iy, v in ins:
        c.circle(ix, iy, ri, fill="#F4F7FC", stroke=S.INK, width=2.6)
        # each input in the colour of its connection and weight, so it can be found again in the formula (Doc,
        # 04.11.2026: "den Zahlen 5 und 2 ... als Zahl selbst ... Font-Color"); bold, orange type is pale
        c.raw(text(ix, iy + 11, v, 33, WCOL[ins.index((ix, iy, v))], "middle", "700", family=TEXN))
    # a plus between the two inputs: the net is to add them (Doc, 04.11.2026: "wir wollen ja da addieren")
    px, py = ins[0][0], (ins[0][1] + ins[1][1]) / 2               # drawn, the font's + is a small one
    c.line(px - 12, py, px + 12, py, FORMEL, 3.6)
    c.line(px, py - 12, px, py + 12, FORMEL, 3.6)
    # between the two weights, on the line of the plus, a box that says which way the net goes right now: "rechnen" in
    # the forward wave's navy while the numbers run forward, "Backpropagation" in red while the error runs back and the
    # weights change; one size for both, so it never moves (Doc, 04.11.2026: "eine abwechselnde Box, die allerdings in
    # X immer gleich bleibt", "wenn es vorwärts geht ... rechnen", "wenn es zurückgeht, also rot ist, Backpropagation").
    # The words change with the clock, so they are svg text, not editable labels.
    mx, bw = (ins[0][0] + ox) / 2 - 33, 120          # left: the two lines close in towards the output (Doc: twice "10")
    c.raw('<rect x="%s" y="%s" width="%d" height="26" rx="8" fill="%s" fill-opacity=".55" stroke="%s" '
          'stroke-width="1.1" stroke-opacity=".45"/>' % (S.fmt(mx - bw / 2), S.fmt(py - 13), bw, S.PAPER, S.INK))
    fw_on, bk_on = [(0, 1)], [(0, 0)]
    for t in tau:
        fw_on += [(t, 0), (t + BACK + MORPH, 1)]
        bk_on += [(t, 1), (t + BACK + MORPH, 0)]
    c.raw(text(mx, py + 5, "rechnen", 13, S.INK, weight="600", extra=anim("opacity", fw_on, "discrete")))
    c.raw(text(mx, py + 5, "Backpropagation", 13, S.RED, weight="600", extra=anim("opacity", bk_on, "discrete"),
               on=False))
    # output neuron with its value, the green ring at the end
    c.circle(ox, oy, ro, fill=S.PAPER, stroke=S.INK, width=3)
    c.raw('<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-width="4" opacity="0">%s</circle>'
          % (ox, oy, ro + 8, S.GREEN,     # in quickly, a moment, then it fades out (Doc, 04.11.2026: "ausfaden")
             anim("opacity", [(0, 0), (osw[-1], 0), (osw[-1] + 0.3, 1), (osw[-1] + 1.1, 1), (osw[-1] + 2.6, 0)])))
    # the formula and its numbers in a quiet box, thin line, faint paper (Doc, 04.11.2026: "nicht so auffällig und nicht
    # so dicke Linien", "ein bisschen eingeboxt"); sizes as measured above, the sum's limits reach from FY - 30 to FY + 20
    # its ground less white than the other boxes (.3 instead of .55): the orange 5 stood pale on white (Doc, 04.11.2026:
    # "den Hintergrund der Box noch ein bisschen dunkler ... die 5 ist da nicht so doll zu sehen"; navy .10 and .05 were
    # "zu viel")
    c.raw('<rect x="%s" y="%d" width="382" height="61" rx="10" fill="%s" fill-opacity=".3" stroke="%s" '
          'stroke-width="1.1" stroke-opacity=".45"/>' % (S.fmt(FX - 136 - 12), FY - 36, S.PAPER, S.INK))
    # the two weights in the formula on chips of their colours, like w1 and w2 at their lines (Doc, 04.11.2026: "wenn
    # wir die bunt machen mit so unterlegen ... dann bitte auch in der Gleichung unten"); where they stand in the line
    # measured in the deck (getExtentOfChar, with the bold 5 and 2), the same in every pass - KaTeX's digits are all one
    # width
    for i, (a0, a1) in enumerate([(27.14, 62.71), (115.41, 150.98)]):
        c.raw('<rect x="%s" y="%d" width="%s" height="25" rx="6" fill="%s" fill-opacity=".28"/>'
              % (S.fmt(FX + 8 + a0 - 4), FY - 18, S.fmt(a1 - a0 + 8), WCOL[i]))
    # "Durchlauf 0" bigger, in the same quiet box (Doc, 04.11.2026: "die Schrift alles ein bisschen größer und auch so
    # eine Box drumherum wie unten"); the box centred on the output, room in it for two digits
    c.raw('<rect x="%s" y="%d" width="146" height="34" rx="10" fill="%s" fill-opacity=".55" stroke="%s" '
          'stroke-width="1.1" stroke-opacity=".45"/>' % (S.fmt(dlx - 73), TY - 17, S.PAPER, S.INK))
    # where deck.js puts Start / Stop: over the "Durchlauf" box, as wide as it (Doc, 04.11.2026: "Start-Stop über
    # Durchlauf oben, in Gruppe zentriert, so breit wie Durchlauf und einen Tick höher")
    errs = [abs(7 - (5 * a + 2 * b)) for a, b in snaps]
    for k, (a, b) in enumerate(snaps):
        c.raw(text(ox, oy + 11, de(5 * a + 2 * b), 32, FORMEL, extra=shown(osw, k), on=k == 0, family=TEXN))
        c.raw(text(ex, oy - 40, de(errs[k]), 19, S.RED if errs[k] > 0.05 else S.GREEN, "middle", "700", family=TEXN,
                   extra=shown(osw, k), on=k == 0))
        # "Durchlauf" and its number as one line, centred in the box for one digit and for two (Doc, 04.11.2026: "Das
        # muss in der Box immer zentriert stehen") - so the word is svg text now, no longer an editable label
        c.raw(text(dlx, TY + 6, 'Durchlauf<tspan dx="7" font-family="%s" font-size="19" font-weight="700" fill="%s">%d'
                                '</tspan>' % (TEXN, FORMEL, ADD_EPOCHS[k]), 17, S.MUTED, extra=shown(osw, k), on=k == 0))
        # what the neuron computes, this pass's numbers right of the KaTeX sum (Doc, 28.10.2026: "Bitte noch die
        # Formel" - "mit dem Summenzeichen")
        c.raw('<text x="%s" y="%d" font-family="KaTeX_Main, Cambria Math, serif" font-size="20" fill="%s" '
              'opacity="%d"><tspan fill="%s" font-weight="700">5</tspan> · %s + <tspan fill="%s" font-weight="700">2</tspan> · %s = '
              '<tspan font-weight="700">%s</tspan>%s</text>'
              % (S.fmt(FX + 8), FY, FORMEL, 1 if k == 0 else 0, WCOL[0], de(a), WCOL[1], de(b), de(5 * a + 2 * b),
                 shown(osw, k)))
    # the error as a bar that shrinks pass by pass
    bar = lambda e: ew * e / errs[0]
    bpts = [(0, S.fmt(bar(errs[0])))]
    for k in range(1, N):
        bpts += [(osw[k], S.fmt(bar(errs[k - 1]))), (osw[k] + 0.35, S.fmt(bar(errs[k])))]
    # the whole error over the arrow, the bar right above it and "Fehler" on the line of "Ausgabe" and "Trainingsdatum"
    # (Doc, 04.11.2026: "den Balken über den blauen Pfeil" - "natürlich das andere Zeug" too)
    c.rect(ex - ew / 2, oy - 26, ew, 12, fill="#F6E4E2", rx=4)
    c.raw('<rect x="%s" y="%d" width="%s" height="12" rx="4" fill="%s">%s</rect>'
          % (S.fmt(ex - ew / 2), oy - 26, S.fmt(bar(errs[0])), S.RED, anim("width", bpts)))
    # target
    c.arrow(ax0, oy, ax1, oy, S.INK, 2)
    # the box as tall as the output neuron, so "Ausgabe" and "Trainingsdatum" stand on one line, each as close to its
    # thing as "Eingaben" to the 5 (Doc, 04.11.2026: "Ausgabe und Trainingsdatum dichter an die Box ran")
    c.rect(650, oy - ro, 130, 2 * ro, fill=S.PAPER, stroke=S.INK, width=3, rx=12)   # framed like the neurons (Doc: "Rahmen wie Neurons")
    # no "Ziel" in the box any more, the 7 in its middle: KaTeX's digits stand 0.644 em high (Doc, 04.11.2026:
    # "das Wort Ziel aus der Box raus und machen die 7 y-zentriert")
    c.raw(text(715, oy + 0.644 * 39 / 2, "7", 39, FORMEL, family=TEXN))
    # the check at the end: LaTeX's \checkmark (KaTeX_AMS, U+2713), under the box and centred on it (Doc, 04.11.2026:
    # "ein schönes LaTeX-Checkmark und mach es außerhalb der Box. Zentriert auf die Box")
    # beside the box now, on its middle line (Doc, 04.11.2026: "check mark y"); KaTeX's check is 0.833 em wide and its
    # ink stands about 0.35 em above the baseline at its middle
    c.raw('<text x="%s" y="%s" font-family="KaTeX_AMS, %s" font-size="40" fill="%s" text-anchor="middle" '
          'opacity="0">\u2713%s</text>'
          % (S.fmt(780 + 14 + 0.833 * 40 / 2), S.fmt(oy + 0.35 * 40), S.TEX, S.GREEN,
             anim("opacity", [(0, 0), (osw[-1], 1)], "discrete")))
    # no legend for the two waves any more: the box between the weights names the direction as it happens (Doc,
    # 04.11.2026: "oben die Legende rechts noch weg")
    labels += [(ins[0][0], ins[0][1] - ri - LG, 160, "Eingaben", css(14, S.MUTED)),
               (ox, oy - ro - LG, 160, "Ausgabe", css(14, S.MUTED)),
               # where the 7 comes from, above the box on the line of "Ausgabe" (Doc, 04.11.2026: "das Ziel in der Box
               # lassen und über die Box schreiben, Trainingsdatum")
               (715, oy - ro - LG, 160, "Trainingsdatum", css(14, S.MUTED)),
               (ex, oy - ro - LG, 120, "Fehler", css(14, S.MUTED)),
               (FX - 110, FY - 18, 220, "$y = \\sum\\limits_{i=1}^{2} w_i \\cdot x_i =$",
                css(16.5, S.INK, "text-align:right")),
               (W / 2, 347, W, "Das Netz übt sechs Summen: 5 + 2, 3 + 4, 1 + 6, 6 + 1, 2 + 2, 4 + 3. Am Ende sind beide "
                               "Gewichte 1 — es kann addieren.", css(12.5, S.MUTED))]
    svg = c.svg("Animation: ein Perceptron mit den Eingaben 5 und 2 lernt addieren; der Fehler läuft rot zurück, die "
                "Verbindungen werden dicker und dünner, die Ausgabe nähert sich von %s bis 7,00, beide Gewichte "
                "enden bei 1" % de(5 * snaps[0][0] + 2 * snaps[0][1]))
    # the whole figure centred in the picture box (Doc, 04.11.2026: "die ganze Grafik-Bounding-Box x-zentriert"):
    # measured in the deck, it reached from 116 (the 5) to 799 (the legend's end), so all of it moved 50 to the left -
    # the drawing in one group, the words by their x; the place of Start / Stop (rect.ani-ort, read by deck.js as is)
    # stands outside the group with the shift added
    GX = -40              # without the legend the right end is the target box (780): 116 .. 780
    head, body = svg.split("</defs>", 1)
    # the formula box now reaches 1 past the picture box's bottom (330): the svg must not clip it
    head = head.replace("<svg ", '<svg overflow="visible" ', 1)
    body, tail = body.rsplit("</svg>", 1)
    svg = (head + '</defs><g transform="translate(%d 0)">' % GX + body + "</g>"
           + '<rect class="ani-ort" x="%s" y="%d" width="146" height="20" fill="none"/>' % (S.fmt(dlx - 73 + GX), TY - 50)
           + "</svg>" + tail)
    labels = [(l[0] + GX,) + tuple(l[1:]) if l[2] != W else l for l in labels]
    return svg, labels


# ------------------------------------------------------------- where tokens come from (before the token lab) ---
# Doc, 30.11.2026: "die Motivation dafür, warum man Token braucht, so erst Paare, dann Dreier, dann Vierer und so
# weiter, dass das irgendwie richtig klar wird"; 27.11.2026: "die Kids fragen immer nach: Warum, wie macht man denn
# die Token? Wo kommen die denn her?". First one slide was all of it - "viel zu voll und zu unklar", and the mini text
# was only a word list (Doc, 30.11.2026, evening) - now three: why tokens (tokens_warum), a real mini text and its
# words (minitext), the counting (zaehlen). Byte-pair encoding (P. Gage 1994; R. Sennrich, B. Haddow, A. Birch 2016),
# run here for real on the mini text Doc confirmed: every word starts as single letters, the pair of neighbours seen
# most often becomes one new token, then everything is counted again. Its first five steps grow one token letter by
# letter - er, ser, sser, asser, Wasser: a pair, then three, four, five, six letters - each without a tie (7, 6, 5, 4,
# 3 times, the runner-up always one less; bpe() asserts there is no tie, zaehlen() that the steps stay these).
BPE_MINITEXT = "Wasser macht nasser. Unser Wasser ist sauber. Besser ist Wasser."
BPE_STEPS = 5
BPE_SENTENCE = "Heute ist das Wetter schön"   # slide 15's sentence: one prediction per letter instead of per word
LETTER_BG = "#E6EEF8"                       # a single letter: the light blue of .boxed (deck.css)
NEW_BG = "#DDEBC4"                          # the token just made: S.GREEN on paper at ~25 %
# GPT-4o's vocabulary o200k_base - the one the token lab and slide 19 cut with (Doc, 01.12.2026: "Sollte man da nicht
# konsistent bleiben?"), counted in gpt-tokenizer 4.1.0's rank list on 01.12.2026: 199,998 tokens, the first 256 the
# single bytes, so 199,742 merges; a few special tokens ("Text zu Ende") come on top
O200K_BYTES, O200K_TOKENS = 256, 199998
# the mini text at 26 px in the deck's font, measured in the deck on 01.12.2026: every word's left edge and width in the
# picture box (the text centred) - for the colour behind each word; punctuation stays uncoloured
MINITEXT_SIZE = 26
MINITEXT_SPANS = [("Wasser", 19.9, 88.89), ("macht", 115.41, 76.1), ("nasser", 198.15, 76.3), ("Unser", 286, 70.98),
                  ("Wasser", 362.71, 88.89), ("ist", 458.23, 26.94), ("sauber", 491.8, 80.08),
                  ("Besser", 583.43, 81.48), ("ist", 671.54, 26.94), ("Wasser", 704.2, 86.98)]
# the words' widths at 16 px, measured the same day - for the colour behind a word in the table (17 px there)
MINITEXT_W16 = {"Wasser": 55.08, "ist": 16.58, "macht": 46.83, "nasser": 48.52, "Unser": 44.06, "sauber": 50.83,
                "Besser": 50.52}
# every word its own colour, the same word the same (Doc, 01.12.2026: "Warum ist auf Folie 17 Wasser gehighlightet? Und
# ist nicht. Macht nicht, nasser. Macht die mal alle bunt."): the token lab's four and three of the deck's own (deck.css
# --violet, --teal, --blue), light grounds on white with a full-colour rim on the letter boxes - (colour, opacity, rim);
# spread so that no two neighbours in the text look alike
WORD_TINTS = {"Wasser": (S.ORANGE, .46, "#D4960F"), "macht": ("#6B3FA0", .28, "#6B3FA0"),
              "nasser": ("#14807A", .30, "#14807A"), "Unser": (S.INK, .25, S.MUTED), "ist": ("#2A6FB0", .32, "#2A6FB0"),
              "sauber": (S.RED, .26, S.RED), "Besser": (S.GREEN, .40, S.GREEN)}   # a little stronger than the lab: a beamer pales


def minitext_words(text=BPE_MINITEXT):
    """The words of the text, cut at spaces and punctuation, as [(word, count)] - most frequent first, then in the
    order they first come."""
    words = re.findall(r"\w+", text)
    n = collections.Counter(words)
    return sorted(n.items(), key=lambda wn: (-wn[1], words.index(wn[0])))


def bpe(text=None, steps=BPE_STEPS, seconds=None):
    """Byte-pair encoding on [(word, count)]: returns the merges [(left, right, count)] and every word's pieces after
    each step, pieces[k][word] (k = 0: single letters). A list passed as `seconds` gets each step's runner-up,
    (left, right, count, tied) - tied: another pair has its count too (the first one seen is named)."""
    text = text or minitext_words()
    words = {w: list(w) for w, _ in text}
    pieces, merges = [{w: list(p) for w, p in words.items()}], []
    for _ in range(steps):
        pairs = collections.Counter()
        for w, n in text:
            for a, b in zip(words[w], words[w][1:]):
                pairs[a, b] += n
        (best, count), (nxt, second) = pairs.most_common(2)
        assert count > second, "a tie at step %d - the slide must not have to explain one" % (len(merges) + 1)
        merges.append(best + (count,))
        if seconds is not None:
            seconds.append(nxt + (second, sum(1 for v in pairs.values() if v == second) > 1))
        for w, p in words.items():
            out, i = [], 0
            while i < len(p):
                if tuple(p[i:i + 2]) == best:
                    out.append(p[i] + p[i + 1])
                    i += 2
                else:
                    out.append(p[i])
                    i += 1
            words[w] = out
        pieces.append({w: list(p) for w, p in words.items()})
    return merges, pieces


def de_int(n):
    """50000 -> 50.000"""
    return "{:,}".format(n).replace(",", ".")


# BPE is greedy (Doc, 01.12.2026: "Schreib den Satz mit gierig auf Folie 18") - the deck shows it on slide C's last
# click as a box over the veiled slide (deck.css .vorhang); the splice writes it. Sources: V. Zouhar u. a., Findings of
# ACL 2023 (greedy BPE against the optimal merges); P. Whittington, G. Bachmann, T. Pimentel, ACL 2025 (finding the
# best tokenisation is NP-complete)
BPE_GIERIG = ("<b>Gierig, aber gut:</b> BPE findet nicht immer die beste Kompression – sie zu finden, wäre praktisch "
              "unmöglich.")


def best_tokens(text, steps):
    """The fewest tokens any `steps` merges of neighbouring pieces can leave in the text [(word, count)] - not only
    the greedy choice: every pair at every step, cut off where even the largest count at every remaining step could
    not beat the best found (a merge never makes a pair more frequent than the largest one before it)."""
    def pairs(state):
        c = collections.Counter()
        for (w, n), p in zip(text, state):
            for a, b in zip(p, p[1:]):
                c[a, b] += n
        return c

    def merge(state, pair):
        out = []
        for p in state:
            o, i = [], 0
            while i < len(p):
                if tuple(p[i:i + 2]) == pair:
                    o.append(p[i] + p[i + 1])
                    i += 2
                else:
                    o.append(p[i])
                    i += 1
            out.append(tuple(o))
        return tuple(out)

    best, seen = [sum(n * len(w) for w, n in text)], set()

    def search(state, k):
        t = sum(n * len(p) for (w, n), p in zip(text, state))
        c = pairs(state)
        if not k or not c:
            best[0] = min(best[0], t)
            return
        if t - k * max(c.values()) >= best[0] or (state, k) in seen:
            return
        seen.add((state, k))
        for pair in sorted(c, key=lambda q: -c[q]):
            search(merge(state, pair), k - 1)
    search(tuple(tuple(w) for w, _ in text), steps)
    return best[0]


def _kommt(g, bis=None):
    """A label's click group: not there before its click, fading in - and gone again from click `bis` on."""
    k = {"g": g, "kommt": True, "sanft": True}
    if bis is not None:
        k["bis"] = bis
    return k


def _left(x0, y, w, text, style, k):
    return (x0 + w / 2, y, w, text, style + ";text-align:left", k)


def _chip(c, labels, x, cy, piece, k, kind, size=17, h=28, pad=6):
    """One token as a box: "letter" light blue, "old" a token made before (light green), "new" the token just made
    (strong green, bold). Returns its width."""
    fill, stroke, width = {"letter": (LETTER_BG, S.MUTED, 1), "old": (GREEN_BG, S.GREEN, 1.4),
                           "new": (NEW_BG, S.GREEN, 2.6)}[kind]
    bw = text_width(piece, size) + 2 * pad
    c.rect(x, cy - h / 2, bw, h, fill=fill, stroke=stroke, width=width, rx=5)
    labels.append((x + bw / 2, cy, bw, piece, css(size, S.INK, "white-space:nowrap" + (";font-weight:700"
                                                                                       if kind == "new" else "")), k))
    return bw


def _chips(c, labels, x, cy, parts, k, new=None, gap=4, **kw):
    for p in parts:
        x += _chip(c, labels, x, cy, p, k, "new" if p == new else "old" if len(p) > 1 else "letter", **kw) + gap


def _group(c, g, draw, bis=None, cls="step kommt sanft"):
    c.raw('<g class="%s"%s%s>' % (cls, ' data-g="%d"' % g if g is not None else "",
                                  ' data-bis="%d"' % bis if bis is not None else ""))
    draw()
    c.raw("</g>")


NUM = "font-family:Orbitron,Raleway,sans-serif;font-weight:700"   # numbers as on the token-lab slide


def tokens_warum():
    """Slide A: why tokens - whole words are too many, single letters too long, tokens lie between. One card per
    click (groups 0-2)."""
    c = S.Canvas(W, H)
    labels = []
    n_chars, n_words = len(BPE_SENTENCE), len(BPE_SENTENCE.split())
    CW, CG, CH, Y = 256, 24, 230, 40
    # Doc, 01.12.2026: "Genau dazwischen stimmt nicht ... die 5 Millionen ... ist ja nur Deutsch" - tokens win on both
    # axes: a fixed vocabulary like letters, texts nearly as short as words (26 words -> 37 tokens measured, o200k)
    cards = [(S.RED, "Ganze Wörter?", "<c2>**Unzählig viele!**</c2>",
              "Allein im Deutschen<nl>über 5 Mio. Wortformen,<nl>dazu alle Sprachen,<nl>Namen, neue Wörter"),
             (S.RED, "Einzelne Buchstaben?", "<c2>**Zu lang!**</c2>",
              "„%s“<nl>%d Zeichen:<nl>%d Vorhersagen statt %d" % (BPE_SENTENCE, n_chars, n_chars, n_words)),
             (S.GREEN, "Tokens?", "<c3>**Das Beste<nl>aus beiden!**</c3>",
              "Fester Wortschatz<nl>wie bei Buchstaben,<nl>kaum länger als Wörter:<nl>etwa 1,4 Tokens pro Wort")]
    for i, (col, ask, answer, body) in enumerate(cards):
        x = i * (CW + CG)
        _group(c, i, lambda: c.rect(x, Y, CW, CH, fill=S.PAPER, stroke=col, width=2.4, rx=12))
        labels += [(x + CW / 2, Y + 40, CW - 20, "**%s**" % ask, css(20), _kommt(i)),
                   (x + CW / 2, Y + 76, CW - 20, answer, css(24), _kommt(i)),
                   (x + CW / 2, Y + (136 if "<nl>" in answer else 128), CW - 24, body, css(16, S.BODY), _kommt(i))]   # below a two-line answer
    svg = c.svg("Drei Karten: ganze Wörter sind zu viele, einzelne Buchstaben zu lang, Tokens liegen dazwischen")
    return svg, labels


# ------------------------------------------------- why tokens: every piece costs a whole pass (after tokens_warum) ---
# Doc, 02.12.2026: "Der Key ist hier wahrscheinlich das Durchrechnen, das ständige Durchrechnen, Vorwärtsrechnen,
# Backpropagation, kostet halt viel mehr. Und auf Wortebene sind es viel zu viele und Token habe ich halt nur die
# 200.000. Das muss rauskommen." On slide A's sentence. The numbers: GPT-3 has 175 billion weights (Brown et al.
# 2020); a pass costs about 2 operations per weight and piece, learning about 6 - forward 2, backpropagation 4
# (Kaplan et al. 2020, "Scaling Laws for Neural Language Models", sec. 2.1) - so learning costs about 3 passes.
GPT3_WEIGHTS = 175 * 10 ** 9
PASS_OPS = 2 * GPT3_WEIGHTS                 # ~350 billion operations for one piece
LEARN_FACTOR = 6 // 2                       # forward + backpropagation: about 3 passes' worth
WORDS_DE = "über 5 Mio."                    # German word forms, as on slide A and the token-lab slide


def warum_tokens():
    """Slide A2: why tokens - one piece costs one pass through the whole network (click 0), learning about three
    (click 1); letters need many passes (2), words too many entries (3), tokens neither (4); the point in a box (5)."""
    c = S.Canvas(W, H)
    c.uid = "wt"                     # own marker ids: f1, f2 ... already stand in the deck, in hidden slides
    labels = []
    toks = TOKEN_PIECES[:5]
    assert "".join(toks) == BPE_SENTENCE                       # "Heute ist das Wetter schön": 5 tokens, o200k
    words = BPE_SENTENCE.split()
    n_chars, n_words, n_tok = len(BPE_SENTENCE), len(words), len(toks)
    assert (n_chars, n_words, n_tok) == (26, 5, 5)
    ops = round(PASS_OPS / 10 ** 9)                            # 350 (billion)

    # 0: one pass - the text so far goes through the whole network, one piece comes out
    CY, CH = 37, 36                                            # the chips' middle and height
    inp = " ".join(words[:-1])
    iw = text_width(inp, 16) + 20
    NX, NW, NH = iw + 38, 144, 78                              # the network's box
    ox = NX + NW + 38
    ow = text_width(words[-1], 16) + 28

    def net():
        c.rect(0, CY - CH / 2, iw, CH, fill=S.PAPER, stroke=S.MUTED, width=1.2, rx=6)
        c.arrow(iw + 6, CY, NX - 6, CY, color=S.INK, width=1.8)
        c.rect(NX, 0, NW, NH, fill=S.PAPER, stroke=S.INK, width=2, rx=12)
        cols = [(NX + 34, (36, 51, 66)), (NX + NW / 2, (31, 44, 57, 70)), (NX + NW - 34, (36, 51, 66))]
        for (xa, ya), (xb, yb) in zip(cols, cols[1:]):
            for a in ya:
                for b in yb:
                    c.line(xa, a, xb, b, color=S.MUTED, width=.8, opacity=.6)
        for x, ys in cols:
            for y in ys:
                c.circle(x, y, 4.2, fill=S.INK, stroke=S.PAPER, width=1.2)
        c.arrow(NX + NW + 6, CY, ox - 6, CY, color=S.INK, width=1.8)
        c.rect(ox, CY - CH / 2, ow, CH, fill="#FCEFCB", stroke="#D4960F", width=1.6, rx=6)   # the new piece
    _group(c, 0, net)
    labels += [(iw / 2, CY, iw, inp, css(16, S.INK, "white-space:nowrap"), _kommt(0)),
               (NX + NW / 2, 15, NW, "das ganze Netz", css(13, S.MUTED, "white-space:nowrap"), _kommt(0)),
               (ox + ow / 2, CY, ow, "<c9>·</c9>" + words[-1],
                css(16, S.INK, "white-space:nowrap;font-weight:700"), _kommt(0))]
    TX = ox + ow + 28                                          # the text beside the picture
    TW = W - TX
    labels += [_left(TX, 14, TW, "**1 Stück = 1 Durchlauf**", css(18), _kommt(0)),
               _left(TX, 38, TW, "GPT-3: rund **%d Milliarden** Rechenschritte" % ops, css(13.5, S.BODY), _kommt(0))]

    # 1: learning - the error runs back through the network (as on the perceptron slide), about 3 passes' worth
    back = "M %s %s C %s %s, %s %s, %s %s" % (S.fmt(ox + ow / 2), CY + CH / 2 + 4, S.fmt(ox + ow / 2), NH + 34,
                                             S.fmt(NX + NW / 2 + 40), NH + 34, S.fmt(NX + NW / 2 + 6), NH + 5)
    _group(c, 1, lambda: c.raw('<path d="%s" fill="none" stroke="%s" stroke-width="2.2" stroke-linecap="round" '
                               'marker-end="url(#%s)"/>' % (back, S.RED, c.arrowhead(S.RED))))
    labels.append(_left(TX, 70, TW, "<c2>**Beim Lernen** auch rückwärts:<nl>Backpropagation, rund **%d-mal** so viel"
                                    "</c2>" % LEARN_FACTOR, css(13.5), _kommt(1)))

    # 2-4: the same sentence as letters, words and tokens - how many passes, how many operations that is (Doc,
    # 02.12.2026: "hinter die Durchläufe noch, wie viele Milliarden Rechenoperationen das ist"), how much to choose from
    RX, R0, RP, RH = 124, 130, 66, 30                          # chips' start, first row's middle, row pitch, height
    VX = 622                                                   # the verdicts' column
    rows = [("Buchstaben", [ch for ch in BPE_SENTENCE], n_chars, False, "256 zur Auswahl", True),
            ("Wörter", words, n_words, True, "%s zur Auswahl" % WORDS_DE, False),
            ("Tokens", toks, n_tok, True, "%s zur Auswahl" % de_int(GPT4O_VOCAB), True)]
    for r, (name, parts, passes, p_ok, choice, c_ok) in enumerate(rows):
        g, cy = 2 + r, R0 + r * RP
        labels.append(_left(0, cy, RX - 8, "**%s**" % name, css(16), _kommt(g)))
        boxes, x = [], RX
        for i, p in enumerate(parts):
            if r == 0:                                         # one narrow box per letter, a space as a pale dot
                bw, gap, txt = 16.4, 1.9, (p if p != " " else "<c9>·</c9>")
                size = 14
            else:
                sp = r == 2 and p.startswith(" ")
                txt = ("<c9>·</c9>" if sp else "") + p.strip()
                bw, gap, size = text_width(p.strip(), 16) + (26 if sp else 18), 5, 16
            boxes.append((x, bw, r == 2 and i))
            labels.append((x + bw / 2, cy, bw, txt, css(size, S.INK, "white-space:nowrap"), _kommt(g)))
            x += bw + gap
        assert x <= VX - 10, (name, x)

        def draw(boxes=boxes, cy=cy, r=r):
            for bx, bw, ti in boxes:
                if r == 2:                                     # tokens in their colours, as on the later slides
                    fill, fo = TOKEN_TINTS[ti % len(TOKEN_TINTS)]
                    for f, o in ((S.PAPER, 1), (fill, fo)):
                        c.raw('<rect x="%s" y="%s" width="%s" height="%d" rx="4" fill="%s" fill-opacity="%g"/>'
                              % (S.fmt(bx), S.fmt(cy - RH / 2), S.fmt(bw), RH, f, o))
                else:
                    c.rect(bx, cy - RH / 2, bw, RH, fill=LETTER_BG if r == 0 else S.PAPER, stroke=S.MUTED,
                           width=1, rx=4)
        _group(c, g, draw)
        pc = "c3" if p_ok else "c2"
        labels += [_left(VX, cy - 19, W - VX, "<%s>**%d Durchläufe**</%s>" % (pc, passes, pc), css(16), _kommt(g)),
                   _left(VX, cy, W - VX, "<%s>= %s Mrd. Rechenschritte</%s>" % (pc, de_int(passes * ops), pc),
                         css(13), _kommt(g)),
                   _left(VX, cy + 19, W - VX, ("<c3>%s</c3>" if c_ok else "<c2>%s</c2>") % choice, css(13),
                         _kommt(g))]

    # 5: the point, in a box like the BPE and the "Brei" slides (.boxed-soft.big)
    BW, BY, BH = 600, R0 + 2 * RP + 38, 59                    # 10 px under the last verdict's bottom line
    assert BY + BH <= 484 - WT_TOP - 6                        # past the picture box (overflow visible), over the source
    _group(c, 5, lambda: c.raw('<rect x="%s" y="%s" width="%d" height="%d" rx="10" fill="%s" fill-opacity=".55" '
                               'stroke="%s" stroke-width="1.2"/>' % (S.fmt((W - BW) / 2), S.fmt(BY), BW, BH, S.PAPER,
                                                                      S.MUTED)))
    big = lambda v: "<f2><z6>**%s**</z6></f2>" % v
    labels += [(W / 2, BY + 15, W, "Tokens: %s Durchläufe **und** nur %s zur Auswahl"
                % (big(n_tok), big(de_int(GPT4O_VOCAB))), css(20), _kommt(5)),
               (W / 2, BY + 46, W, "Mit Buchstaben müsste das Netz denselben Satz %d-mal statt %d-mal durchrechnen."
                % (n_chars, n_tok), css(13, S.MUTED), _kommt(5))]
    # the sources, small at the bottom where a picture's source stands (deck.css .fig-source: top 484)
    labels.append((W / 2, 484 + 7 - WT_TOP, W, "GPT-3: 175 Milliarden Gewichte (Brown u. a. 2020); ein Durchlauf "
                   "≈ 2 Rechenschritte pro Gewicht, Lernen ≈ 6 (Kaplan u. a. 2020)", css(11, S.MUTED), _kommt(0)))
    svg = c.svg("Warum Tokens: Jedes Stück kostet einen Durchlauf durch das ganze Netz (GPT-3: rund %d Milliarden "
                "Rechenschritte), beim Lernen rund %d-mal so viel. „%s“ braucht als Buchstaben %d Durchläufe bei 256 "
                "zur Auswahl, als Wörter %d Durchläufe bei %s zur Auswahl, als Tokens %d Durchläufe bei %s zur Auswahl; "
                "das sind %s, %s und %s Milliarden Rechenschritte"
                % (ops, LEARN_FACTOR, BPE_SENTENCE, n_chars, n_words, WORDS_DE, n_tok, de_int(GPT4O_VOCAB),
                   de_int(n_chars * ops), de_int(n_words * ops), de_int(n_tok * ops)))
    return svg.replace("<svg ", '<svg overflow="visible" ', 1), labels


WT_TOP = 114                                # warum_tokens: the picture box's top in the deck (the splice writes it)


# Slides B and C share one geometry (Doc, 01.12.2026: "dass dieser ganze große Block, der jetzt schön bunt ist, nach
# links rutscht und auf Folie 18 genau an der Stelle erscheint. Auch den großen Satz lassen wir auf Folie 18 oben
# bestehen"): the coloured text on its card, the words with their counts and letter boxes stand on both at the same
# place in the same size - C starts as B ends, only the steps come in on the right. The picture box stands at MT_TOP on
# both (the splice writes it), so the same numbers here are the same pixels there.
MT_TOP = 134                                # picture box top on both slides, deck px (C's title has two lines)
MT_CARD_H, MT_TEXT_Y = 50, 25               # the text's card, the middle of its line
MT_RY, MT_RP = 76, 29                       # the first word row, row pitch
MT_CX, MT_KX = 104, 150                     # left: the count, the letter boxes
MT_LX = 320                                 # right: the start line and the steps (the letter boxes end at ~283)
# the steps' columns (zaehlen) follow from widths measured in the deck (01.12.2026): "7×" 20, "vor W + a 3×" 71 at
# 13 px, "6 Buchstaben" 96 at 15 px, "52 Tokens" 77 - and the widest step in pills; one gap between all of them (Doc,
# 01.12.2026: "nach links und BS ausschreiben", "mach auch rechts Pillen")
MT_GAP = 11
MT_OP = {"+": 10, "→": 16}                  # "+" and "→" between the pills at 17 px, with MT_OPGAP on either side
MT_OPGAP = 6
MT_SUM = MT_RY + 6 * MT_RP + 19             # the rule above "zusammen 10 Wörter"
MT_WORD, MT_BOX, MT_NUM = 17, 16, 15        # type: words, letters in the boxes, numbers (Orbitron)
MT_START = "Am Anfang kennt der Computer nur Buchstaben."


def _tint(c, x, y, w, h, word, rim=0, strength=1, rx=4):
    """A word's colour (WORD_TINTS): white first, so it looks the same on the slide's photo as in the token lab; with
    a rim in the word's colour for a letter box, `strength` times as strong for the token just made."""
    col, op, edge = WORD_TINTS[word]
    c.rect(x, y, w, h, fill=S.PAPER, rx=rx)
    c.raw('<rect x="%s" y="%s" width="%s" height="%s" rx="%d" fill="%s" fill-opacity="%g"%s/>'
          % (S.fmt(x), S.fmt(y), S.fmt(w), S.fmt(h), rx, col, min(.8, op * strength),
             ' stroke="%s" stroke-width="%g"' % (edge, rim) if rim else ""))


def _minitext_card(c, labels, g):
    """The mini text on its white card, every word on its colour - the colours from click g on (None: always)."""
    c.rect(-8, 0, W + 16, MT_CARD_H, fill=S.PAPER, stroke="#C9D3E3", width=1.2, rx=12)
    y = MT_TEXT_Y - 17
    if g is None:
        for word, x, w in MINITEXT_SPANS:
            _tint(c, x - 2, y, w + 4, 34, word)
    else:
        _group(c, g, lambda: [_tint(c, x - 2, y, w + 4, 34, word) for word, x, w in MINITEXT_SPANS])
    labels.append((W / 2, MT_TEXT_Y, W, BPE_MINITEXT, css(MINITEXT_SIZE, S.INK, "white-space:nowrap")))


def _word_rows(c, labels, words, k):
    """The words of the table on their colours (k: the label's click group, None: always)."""
    for i, (w, _) in enumerate(words):
        labels.append(_left(0, MT_RY + i * MT_RP, 100, w, css(MT_WORD), k))
    draw = lambda: [_tint(c, -4, MT_RY + i * MT_RP - 14, MINITEXT_W16[w] * MT_WORD / 16 + 8, 28, w)
                    for i, (w, _) in enumerate(words)]
    if k is None:
        draw()
    else:
        _group(c, k["g"], draw)


def _sum_line(c, labels, words, k, g=None, bis=None, cls="step kommt sanft"):
    """The rule under the counts and "zusammen 10 Wörter"."""
    _group(c, g, lambda: c.line(0, MT_SUM, MT_CX + 40, MT_SUM, S.MUTED, 1.2), bis=bis, cls=cls)
    labels.append(_left(0, MT_SUM + 17, 300, "zusammen **%d** Wörter" % sum(n for _, n in words), css(MT_WORD), k))


def _word_boxes(c, labels, y, parts, word, k, new=None):
    """A word as its pieces, each a box in the word's colour; the piece just made one wider box, stronger, with a
    thicker rim and bold letters (C keeps the words' colours; Doc, 01.12.2026)."""
    x = MT_KX
    for p in parts:
        bw = text_width(p, MT_BOX) + 10
        made = p == new
        _tint(c, x, y - 12.5, bw, 25, word, rim=2.4 if made else 1.3, strength=1.9 if made else 1, rx=5)
        labels.append((x + bw / 2, y, bw, p, css(MT_BOX, S.INK, "white-space:nowrap" + (";font-weight:700" if made
                                                                                          else "")), k))
        x += bw + 4


def _pill(c, labels, x, y, p, k, new=False):
    """A piece in a step on the right of slide C: shaped like the letter boxes on the left, but neutral (a pair is in
    several words, the words' colours belong to the left) - light blue like a letter, the token just made strong
    green and bold like a freshly glued box. Returns its width."""
    bw = text_width(p, MT_BOX) + 10
    c.rect(x, y - 12.5, bw, 25, fill=NEW_BG if new else LETTER_BG, stroke=S.GREEN if new else S.MUTED,
           width=2.4 if new else 1.3, rx=5)
    labels.append((x + bw / 2, y, bw, p, css(MT_BOX, S.INK, "white-space:nowrap" + (";font-weight:700" if new
                                                                                      else "")), k))
    return bw


def _step_pills(c, labels, x, y, a, b, k, draw=True):
    """[a] + [b] → [ab] from x; returns its width (draw=False: only measure)."""
    x0 = x
    for part, kind in ((a, 0), ("+", 1), (b, 0), ("→", 1), (a + b, 2)):
        if kind == 1:
            if draw:
                labels.append((x + MT_OPGAP + MT_OP[part] / 2, y, MT_OP[part] + 4, part, css(MT_WORD, S.MUTED), k))
            x += MT_OP[part] + 2 * MT_OPGAP
        else:
            x += (_pill(c, labels, x, y, part, k, new=kind == 2) if draw else text_width(part, MT_BOX) + 10)
    return x - x0


def minitext():
    """Slide B: the mini text, large; click 0 gives every word its colour (the same word the same), click 1 counts its
    words - each row in its word's colour -, click 2 turns every word into letter boxes, rimmed in that colour - where
    the counting starts. Everything stands where slide C has it."""
    words = minitext_words()
    assert [w for w, _, _ in MINITEXT_SPANS] == re.findall(r"\w+", BPE_MINITEXT)
    assert set(WORD_TINTS) == set(w for w, _ in words) == set(MINITEXT_W16)
    c = S.Canvas(W, H)
    labels = []
    _minitext_card(c, labels, 0)
    # 1: the words and how often each comes
    _word_rows(c, labels, words, _kommt(1))
    for i, (w, n) in enumerate(words):
        labels.append(_left(MT_CX, MT_RY + i * MT_RP, 40, "%d×" % n, css(MT_NUM, S.INK, NUM), _kommt(1)))
    _sum_line(c, labels, words, _kommt(1), g=1)
    # 2: each word as its letters, and where the counting starts - on the right, where C writes its start
    _group(c, 2, lambda: [_word_boxes(c, labels, MT_RY + i * MT_RP, list(w), w, _kommt(2))
                          for i, (w, _) in enumerate(words)])
    labels.append(_left(MT_LX, MT_RY, W - MT_LX, MT_START, css(16, S.MUTED) + ";white-space:nowrap", _kommt(2)))   # one line (Doc, 01.12.2026: "Buchs. hoch")
    svg = c.svg("Mini-Text „%s“, jedes Wort in seiner Farbe, darunter seine Wörter mit ihrer Anzahl: %s, zusammen "
                "%d Wörter, und jedes Wort als Buchstaben-Kästchen in seiner Farbe" % (
                    BPE_MINITEXT, ", ".join("%s %d-mal" % wn for wn in words), sum(n for _, n in words)))
    # overflow visible as on slide C (its box reaches below the picture box): the text's card and the words' colours
    # reach a little past the box's left and right edge - unclipped on both slides, so they stay the same
    return svg.replace("<svg ", '<svg overflow="visible" ', 1), labels


def zaehlen():
    """Slide C: the counting. It starts as slide B ends - the coloured text, the words with their counts and letter
    boxes at the same place; each of clicks 0-4 is one step: the pair seen most often becomes one wider, stronger box
    in every word that has it, the counts of those words turn green, so they add up to the step's number, and the step
    is written down on the right with how many tokens the text has now. Click 5: letters, tokens and words side by
    side, large (in the place of "zusammen 10 Wörter"), and GPT-4o as a small footnote (with the "?" of pop-bpe, added
    in the deck)."""
    words = minitext_words()
    seconds = []
    merges, pieces = bpe(words, seconds=seconds)
    # the steps Doc saw and confirmed (30.11.2026) - a changed text must not change them unnoticed
    assert [(a + b, n) for a, b, n in merges] == [("er", 7), ("ser", 6), ("sser", 5), ("asser", 4), ("Wasser", 3)]
    # and what came second each time (Doc, 01.12.2026: "warum nicht ss? Ist doch auch drin?!" - s + s is there, it
    # loses by one in step 2); in step 5 i + s and s + t tie at 2, i + s is named
    assert seconds == [("s", "e", 6, False), ("s", "s", 5, False), ("a", "s", 4, False), ("W", "a", 3, False),
                       ("i", "s", 2, True)]
    # the compression (Doc, 30.11.2026: "Was an der Folie ja wichtig ist, welche Kompression erreiche ich da
    # eigentlich?"): tokens in the whole text after each step, letters only - no spaces, no punctuation; and the words
    # beside them (Doc: "10 Wörter, jetzt haben wir mehr Token. Ist ja Mist." - tokens lie between the two)
    tokens = [sum(n * len(pieces[k][w]) for w, n in words) for k in range(len(merges) + 1)]
    n_words = sum(n for _, n in words)
    assert tokens[0] == len(re.findall(r"\w", BPE_MINITEXT)) == 52
    assert all(tokens[k - 1] - tokens[k] == merges[k - 1][2] for k in range(1, len(tokens)))   # a step saves its count
    assert tokens == [52, 45, 39, 34, 30, 27]
    assert n_words == len(re.findall(r"\w+", BPE_MINITEXT)) == 10
    # the vocabulary: 15 different letters at the start, one new token per step (Doc, 01.12.2026: "52 Buchstaben ist
    # das nicht misleading? Wieviele verschiedene haben wir?") - 52 is the text's length, 15 its alphabet
    n_alpha = len(set(re.findall(r"\w", BPE_MINITEXT)))
    assert n_alpha == 15 and n_alpha + len(merges) == 20
    # greedy is not always best - here it is: no other five merges leave fewer than 27 tokens (the box on the last
    # click says so in general, Solita says it for the mini text)
    assert best_tokens(words, len(merges)) == tokens[-1]
    c = S.Canvas(W, H)
    labels = []
    g_end = len(merges)                       # the click of the point
    # as slide B ends: the text, the words, the sum - there from the start
    _minitext_card(c, labels, None)
    _word_rows(c, labels, words, None)
    _sum_line(c, labels, words, {"bis": g_end, "sanft": True}, bis=g_end, cls="sanft")
    # state k of every word: k = 0 single letters (as on B), k = 1..5 after step k (click k - 1); each goes when the
    # next comes. The counts: as on B at first, then green where the new token is, quiet elsewhere
    for k in range(len(merges) + 1):
        new = merges[k - 1][0] + merges[k - 1][1] if k else None
        g, bis = (k - 1 if k else None), (k if k < len(merges) else None)
        lab = _kommt(g, bis) if k else {"bis": 0, "sanft": True}
        for i, (w, n) in enumerate(words):
            col = S.INK if not k else S.GREEN if new in pieces[k][w] else S.MUTED
            labels.append(_left(MT_CX, MT_RY + i * MT_RP, 40, "%d×" % n, css(MT_NUM, col, NUM), lab))
        _group(c, g, lambda: [_word_boxes(c, labels, MT_RY + i * MT_RP, pieces[k][w], w, lab, new=new)
                              for i, (w, _) in enumerate(words)], bis=bis,
               cls="step kommt sanft" if k else "sanft")
    # right, row 1 (where B says "Am Anfang ..."): the rule - a pair is two neighbouring pieces of any length, not two
    # letters, and not first all pairs, then all threes (Doc, 01.12.2026: "Wenn wir erst Zweierpaare suchen, warum
    # finden wir es nicht?"); row 2 the start with the text's token count, rows 3-7 one step per click: the pair, how
    # often, the runner-up small and grey, the new token's length in letters, the text's tokens now
    rule_w = max(_step_pills(c, labels, 0, 0, a, b, None, draw=False) for a, b, _ in merges)
    PX = MT_LX
    NX = PX + rule_w + MT_GAP                 # how often
    SX = NX + 20 + MT_GAP                     # the runner-up
    LN = SX + 71 + MT_GAP                     # the new token's length
    TX = LN + 96 + MT_GAP                     # the text's token count
    assert TX + 77 <= W, "52 Tokens must end inside the picture box"
    labels += [_left(MT_LX, MT_RY, W - MT_LX, "Ein **Paar** sind zwei Nachbarstücke, egal wie lang.", css(16), None),
               _left(MT_LX, MT_RY + MT_RP, TX - 8 - MT_LX, "Start: jeder Buchstabe ein Token", css(16, S.MUTED),
                     None),
               _left(TX, MT_RY + MT_RP, 30, str(tokens[0]), css(MT_NUM, S.INK, NUM), None),
               _left(TX + 28, MT_RY + MT_RP, W - TX - 8, "Tokens", css(MT_NUM, S.INK, "white-space:nowrap"), None)]
    for k, ((a, b, n), (sa, sb, sn, _)) in enumerate(zip(merges, seconds), 1):
        y, g = MT_RY + (k + 1) * MT_RP, k - 1
        _group(c, g, lambda: _step_pills(c, labels, PX, y, a, b, _kommt(g)))
        labels += [_left(NX, y, SX - NX - 4, "%d×" % n, css(MT_NUM, S.INK, NUM), _kommt(g)),
                   _left(SX, y, LN - SX - 4, "vor %s + %s %d×" % (sa, sb, sn), css(13, S.MUTED, "white-space:nowrap"),
                         _kommt(g)),
                   _left(LN, y, TX - LN - 4, "%d Buchstaben" % len(a + b), css(MT_NUM, S.MUTED, "white-space:nowrap"),
                         _kommt(g)),
                   # every count with its unit, all in one style (Doc, 01.12.2026: "die 52 im gleichen Stil und immer
                   # Tokens"): the number in Orbitron like the counts, "Tokens" in the text's type 28 px after it
                   _left(TX, y, 30, str(tokens[k]), css(MT_NUM, S.INK, NUM), _kommt(g)),
                   _left(TX + 28, y, W - TX - 8, "Tokens", css(MT_NUM, S.INK, "white-space:nowrap"), _kommt(g))]
    # the point of the slide: letters, tokens, words side by side - numbers as in the token lab - and the sentence
    # under it, together in one box drawn like deck.css .boxed-soft.big (Doc, 01.12.2026: "in eine Box"); the box is
    # as wide as the sentence (505 px at 16 px, the line above it 436, both measured in the deck) plus 20 a side, and
    # stands 16 px under the last row's boxes and 12 px over the footnote, past the picture box's bottom (Doc,
    # 01.12.2026: "box weiter runter") - the svg does not clip, on slide B neither
    BW, BY, BH = 505 + 40, 279, 59
    _group(c, g_end, lambda: c.raw('<rect x="%s" y="%d" width="%d" height="%d" rx="10" fill="%s" fill-opacity=".55" '
                                   'stroke="%s" stroke-width="1.2"/>' % (S.fmt((W - BW) / 2), BY, BW, BH, S.PAPER,
                                                                          S.MUTED)))
    big = lambda v: "<f2><z6>**%d**</z6></f2>" % v
    labels += [(W / 2, BY + 15, W, "%s Zeichen <c2>→</c2> %s Tokens <c2>←</c2> %s Wörter"   # 5 px higher: air above the subtitle (Doc, 01.12.2026: "höher")
                % (big(tokens[0]), big(tokens[-1]), big(n_words)), css(20), _kommt(g_end)),
               (W / 2, BY + 46, W, "Der Wortschatz wächst dafür nur von %d auf %d – ein neues Token pro Schritt."
                % (n_alpha, n_alpha + len(merges)),
                css(13, S.MUTED), _kommt(g_end)),   # a quiet subtitle under the punchline (Doc, 01.12.2026: "Untertitel kleiner")
               # GPT-4o, small at the bottom where a picture's source stands (deck.css .fig-source: top 484, 10 px)
               (W / 2, 484 + 7 - MT_TOP, W, "Ein echtes Sprachmodell macht so weiter: GPT-4o kennt rund %s Tokens."
                % de_int(round(O200K_TOKENS, -3)), css(11, S.MUTED), _kommt(g_end))]
    svg = c.svg("Zählen im Mini-Text, Schritt für Schritt: "
                + ", ".join("%s + %s → %s (%d-mal, noch %d Tokens)" % (a, b, a + b, n, tokens[k + 1])
                            for k, (a, b, n) in enumerate(merges))
                + "; danach: " + ", ".join("%s = %s" % (w, "|".join(pieces[-1][w])) for w, _ in words)
                + "; %d Zeichen, %d Tokens, %d Wörter; Wortschatz %d → %d" % (tokens[0], tokens[-1], n_words, n_alpha, n_alpha + len(merges)))
    assert BY + BH <= 484 - MT_TOP - 10          # 10 px and more above the footnote
    return svg.replace("<svg ", '<svg overflow="visible" ', 1), labels


# ------------------------------------------------------------ a short text cut into its tokens (after zaehlen) ---
# Doc, 30.11.2026: "Machen wir noch eine Folie danach. Wo ein kleiner Text, vielleicht so 3 Zeilen, mal zerlegt wird
# in die Token" - "das jetzt noch farbig eingefärbt. Das ist eine gute Idee." The cut is real: o200k_base (GPT-4o,
# Phi-4-mini) through gpt-tokenizer 4.1.0, the same encoder the token lab loads, run in the lab page on 30.11.2026. A
# token keeps its leading space - the coloured box starts before the word, as on OpenAI's tokenizer page, so no dot
# is needed to show it (Doc, 12.11.2026, on the lab's dot: "sieht komisch aus"). The colours: TOKEN_TINTS.
TOKEN_PIECES = ["Heute", " ist", " das", " Wetter", " schön", ".", " Claude", " schreibt", " einen", " Text",
                " darüber", ",", " und", " in", " den", " W", "ör", "tern", " steckt", " ein", " uns", "icht", "bares",
                " Wasser", "zeichen", ".", " Nur", " wer", " den", " Schlüssel", " kennt", ",", " kann", " es", " nach",
                "weisen", "."]
# the tokens' numbers in o200k_base, in order - gpt-tokenizer 4.1.0 (the token lab's encoder), run on 02.12.2026;
# decode() gave every number its piece and the whole text back; a mouse on a token shows its number (deck.js hoverTok)
# (Doc, 02.12.2026: "auf Folie 20 auch einbauen, dass auf Hover das Hash kommt")
TOKEN_IDS = [128940, 2496, 2331, 65911, 38671, 13, 97481, 114203, 6775, 4564, 50247, 11, 844, 306, 1786, 486, 2877, 1298,
             160444, 1605, 3975, 1837, 144744, 33333, 77968, 13, 42050, 2889, 1786, 127346, 93282, 11, 6250, 878, 5547,
             63835, 13]
assert len(TOKEN_IDS) == len(TOKEN_PIECES)
TOKEN_LINES = (12, 26)                    # the tokens that begin line 2 and line 3 (" und", " Nur"): one sentence-ish each
TOKEN_SIZE = 26                           # type size of the text in px
# advance widths at TOKEN_SIZE in the deck's font ("Deck Punkt", Raleway), measured in the deck on 30.11.2026 - svgfig
# has no font metrics, and boxes that touch must be exactly as wide as their letters
TOKEN_W = {"Heute": 73.4, "ist": 26.94, "das": 42.9, "Wetter": 82.17, "schön": 72.61, ".": 4.92, "Claude": 85.94,
           "schreibt": 96.17, "einen": 66.46, "Text": 49.51, "darüber": 95.33, ",": 5.86, "und": 46.75, "in": 20.81,
           "den": 46.57, "W": 27.19, "ör": 24.61, "tern": 48.02, "steckt": 73.07, "ein": 36.06, "uns": 43.15,
           "icht": 43.68, "bares": 66.74, "Wasser": 89.49, "zeichen": 93.23, "Nur": 44.64, "wer": 45.05,
           "Schlüssel": 115.15, "kennt": 67.21, "kann": 58.2, "es": 27.81, "nach": 58.76, "weisen": 84.54, " ": 6.64}
# the tokens' colours (Doc, 01.12.2026: "mehr Farben in 19"): slide B's seven word colours - the token lab's orange,
# green, navy-grey, red and the deck's blue, teal, violet (deck.css) - and its magenta, as (colour, opacity) on white,
# a little stronger than in the lab for the beamer; in this order no two neighbours look alike (blue and violet, blue
# and navy-grey, teal and green, red and magenta always stand apart), also from a line's end to the next line's start
TOKEN_TINTS = [(S.ORANGE, .50), ("#2A6FB0", .34), (S.RED, .28), ("#14807A", .32), ("#6B3FA0", .30), (S.GREEN, .42),
               (S.INK, .26), ("#A8246E", .26)]


def tok_tint(i):
    """Token i's colour for the hover box (deck.js hoverTok reads --tok-bg and --tok-rim from the label's style): its
    tint as on the slide, the rim as in the token lab - orange darker, navy grey."""
    col, op = TOKEN_TINTS[i % len(TOKEN_TINTS)]
    rgb = tuple(int(col[k:k + 2], 16) for k in (1, 3, 5))
    rim = {S.ORANGE: "#D4960F", S.INK: S.MUTED}.get(col, col)
    return "--tok-bg:rgba(%d,%d,%d,%g);--tok-rim:%s" % (rgb + (op, rim))


def token_words(pieces=TOKEN_PIECES):
    """The words as a reader counts them, each as the list of its token indices: a word starts at a leading space
    (or the text's start), the pieces after it without a space belong to it, punctuation is no word."""
    words = []
    for i, p in enumerate(pieces):
        if not re.search(r"\w", p):
            continue
        if i == 0 or p.startswith(" ") or not words or words[-1][-1] != i - 1:
            words.append([i])
        else:
            words[-1].append(i)
    return words


def text_in_tokens():
    """A text of three lines, cut into its real tokens. Before the first click it reads as plain text (the boxes are
    exactly as wide as their letters); click 0 colours every token, click 1 marks the words that are cut into several
    pieces, click 2 counts characters, tokens and words in a box."""
    text = "".join(TOKEN_PIECES)
    words = token_words()
    c = S.Canvas(W, H)
    labels = []
    kommt = lambda g: {"g": g, "kommt": True, "sanft": True}
    sp, BH, Y0, LP = TOKEN_W[" "], 36, 36, 66        # space width, box height, first line's middle, line pitch
    starts = (0,) + TOKEN_LINES + (len(TOKEN_PIECES),)
    lines = [list(range(a, b)) for a, b in zip(starts, starts[1:])]
    adv = lambda i: TOKEN_W[TOKEN_PIECES[i].lstrip(" ")] + (sp if TOKEN_PIECES[i].startswith(" ") else 0)
    # the letters of the widest line centred; a line's first space hangs left of the margin, so all letters align
    x0 = (W - max(sum(adv(i) for i in ln) - (sp if TOKEN_PIECES[ln[0]].startswith(" ") else 0) for ln in lines)) / 2
    box = {}                                          # token -> (x of its box, x of its letters, x of its end, y)
    for li, ln in enumerate(lines):
        y = Y0 + li * LP
        x = x0 - (sp if TOKEN_PIECES[ln[0]].startswith(" ") else 0)
        for i in ln:
            p = TOKEN_PIECES[i]
            xl = x + (sp if p.startswith(" ") else 0)
            box[i] = (x, xl, x + adv(i), y)
            x += adv(i)
    # the letters: one label per token, there from the start - side by side they read as the plain text; from click 0
    # on (the colours) a mouse on a token shows it with its number, as on the "Brei" slide (7th item, see brei())
    for i, p in enumerate(TOKEN_PIECES):
        bx, xl, xe, y = box[i]
        w = TOKEN_W[p.lstrip(" ")]
        labels.append((xl + w / 2, y, w + 6, p.lstrip(" "), css(TOKEN_SIZE, S.INK, "white-space:nowrap;" + tok_tint(i)),
                       None, {"tok": TOKEN_IDS[i], "sp": p.startswith(" "), "ab": 0}))

    # 0: every token on its own colour, in the lab's order - a white ground first, so the tints look as in the lab and
    # not mixed with the slide's photo; no rim (it would run into the letters), a hair of the slide between two boxes
    def boxes():
        for i in range(len(TOKEN_PIECES)):
            bx, xl, xe, y = box[i]
            fill, fo = TOKEN_TINTS[i % len(TOKEN_TINTS)]
            for f, o in ((S.PAPER, 1), (fill, fo)):
                c.raw('<rect x="%s" y="%s" width="%s" height="%d" rx="3" fill="%s" fill-opacity="%g"/>'
                      % (S.fmt(bx + .7), S.fmt(y - BH / 2), S.fmt(xe - bx - 1.4), BH, f, o))
    c.raw('<g class="step kommt sanft" data-g="0">')
    boxes()
    c.raw("</g>")

    # 1: the words cut into several pieces - a bracket under the letters and how many tokens
    cut = [wd for wd in words if len(wd) > 1]
    c.raw('<g class="step kommt sanft" data-g="1">')
    for wd in cut:
        xa, xb, y = box[wd[0]][1], box[wd[-1]][2], box[wd[0]][3]
        c.path("M %s %s V %s H %s V %s" % (S.fmt(xa + 1), y + BH / 2 + 2, y + BH / 2 + 7, S.fmt(xb - 1),
                                           y + BH / 2 + 2), stroke=S.MUTED, width=1.4)
        labels.append(((xa + xb) / 2, y + BH / 2 + 17, 120, "%d Tokens" % len(wd),
                       css(12.5, S.MUTED, "white-space:nowrap"), kommt(1)))
    c.raw("</g>")
    labels.append((W / 2, 238, W, "Die meisten Wörter sind <b>ein</b> Token. Seltene und lange Wörter werden in "
                                  "<b>Stücke</b> zerlegt.", css(16), kommt(1)))

    # 2: the count in a box like the BPE and the "Brei" slides (.boxed-soft.big): characters → tokens ← words, with a
    # quiet subtitle (Doc, 02.12.2026: "die Box ... so wie die anderen Boxen. Und auch die Pfeile und so. Und die
    # Reihenfolge."); 14 px under the sentence, 18 px over the footnote
    n_chars, n_tok, n_words = len(text), len(TOKEN_PIECES), len(words)
    BW, BY, BH = 600, 262, 59
    assert BY + BH <= H
    _group(c, 2, lambda: c.raw('<rect x="%s" y="%d" width="%d" height="%d" rx="10" fill="%s" fill-opacity=".55" '
                               'stroke="%s" stroke-width="1.2"/>' % (S.fmt((W - BW) / 2), BY, BW, BH, S.PAPER,
                                                                      S.MUTED)))
    big = lambda v: "<f2><z6>**%s**</z6></f2>" % de_int(v)
    labels += [(W / 2, BY + 15, W, "%s Zeichen <c2>→</c2> %s Tokens <c2>←</c2> %s Wörter"
                % (big(n_chars), big(n_tok), big(n_words)), css(20), kommt(2)),
               (W / 2, BY + 46, W, "Das sind rund %s Tokens pro Wort." % ("%.1f" % (n_tok / n_words)).replace(".", ","),
                css(13, S.MUTED), kommt(2))]
    labels.append((W / 2, 346, W, "Echt zerlegt: Wortschatz o200k_base (GPT-4o, Phi-4-mini), wie im Token-Lab",
                   css(11, S.MUTED)))
    svg = c.svg("Der Text „%s“ in %d Tokens zerlegt, jedes Token in einem farbigen Kästchen; in mehrere Stücke "
                "zerfallen: %s; %d Zeichen, %d Tokens, %d Wörter"
                % (text, n_tok, ", ".join("|".join(TOKEN_PIECES[i].strip() for i in wd) for wd in cut),
                   n_chars, n_tok, n_words))
    return svg, labels


# ------------------------------------------------------------------ a real text cut into its tokens (after zaehlen) ---
# Doc, 01.12.2026: "lass uns noch einen 'realen' Text mit z. B. 200 Wörtern tokenizen ... neue Folie". The Grimms'
# "Der süße Brei" (KHM 103) word for word as printed in 1857 (Kinder- und Haus-Märchen, Band 2, 7. Auflage, Göttingen,
# S. 90; public domain), taken from de.wikisource.org - its spelling (gieng, wußte, Armuth, Noth) left as it is. The cut
# is real: o200k_base (GPT-4o) through gpt-tokenizer 4.1.0, the encoder the token lab loads, run in the deck on
# 01.12.2026; BREI_TOKEN_LENGTHS are the tokens' lengths in characters, in order (their ids would need the vocabulary
# to be read back). BREI_W: every piece's advance width at 15 px in the deck's font, measured the same day.
BREI_SOURCE = ("https://de.wikisource.org/wiki/Der_s%C3%BC%C3%9Fe_Brei_(1857)",
               "Text: Brüder Grimm, Kinder- und Haus-Märchen Bd. 2, 1857, S. 90 (gemeinfrei), de.wikisource.org – "
               "Tokens: o200k_base (GPT-4o) wie im Token-Lab")
GPT4O_VOCAB = round(O200K_TOKENS, -3)       # "rund 200.000" (the token-lab slide counts Phi-4-mini's 200.064)
BREI_TEXT = ("Es war einmal ein armes frommes Mädchen, das lebte mit seiner Mutter allein, und sie hatten nichts "
             "mehr zu essen. Da gieng das Kind hinaus in den Wald, und begegnete ihm da eine alte Frau, die wußte "
             "seinen Jammer schon und schenkte ihm ein Töpfchen, zu dem sollt es sagen „Töpfchen, koche,“ so "
             "kochte es guten süßen Hirsenbrei, und wenn es sagte „Töpfchen, steh,“ so hörte es wieder auf zu "
             "kochen. Das Mädchen brachte den Topf seiner Mutter heim, und nun waren sie ihrer Armuth und ihres "
             "Hungers ledig und aßen süßen Brei so oft sie wollten. Auf eine Zeit war das Mädchen ausgegangen, da "
             "sprach die Mutter „Töpfchen, koche,“ da kocht es, und sie ißt sich satt; nun will sie daß das "
             "Töpfchen wieder aufhören soll, aber sie weiß das Wort nicht. Also kocht es fort, und der Brei steigt"
             " über den Rand hinaus und kocht immer zu, die Küche und das ganze Haus voll, und das zweite Haus und"
             " dann die Straße, als wollts die ganze Welt satt machen, und ist die größte Noth, und kein Mensch "
             "weiß sich da zu helfen. Endlich, wie nur noch ein einziges Haus übrig ist, da kommt das Kind heim, "
             "und spricht nur „Töpfchen, steh,“ da steht es und hört auf zu kochen; und wer wieder in die Stadt "
             "wollte, der mußte sich durchessen.")
BREI_TOKEN_LENGTHS = [
    2, 4, 7, 4, 6, 5, 3, 8, 1, 4, 4, 2, 4, 7, 7, 7, 1, 4, 4, 7, 7, 5, 3, 6, 1, 3, 2, 3, 1, 4, 5, 7, 3, 4, 5, 1, 4, 6,
    4, 4, 3, 5, 5, 5, 1, 4, 3, 3, 7, 4, 3, 6, 4, 6, 3, 4, 4, 2, 3, 4, 1, 3, 4, 5, 1, 3, 6, 2, 1, 3, 4, 1, 2, 4, 2, 3,
    3, 4, 3, 6, 3, 3, 4, 3, 3, 1, 1, 4, 5, 3, 6, 2, 1, 3, 4, 1, 5, 2, 3, 4, 2, 3, 7, 4, 3, 3, 4, 1, 4, 8, 8, 4, 4, 1,
    7, 7, 5, 1, 4, 4, 6, 4, 6, 4, 3, 4, 6, 5, 3, 4, 2, 4, 2, 3, 3, 3, 4, 1, 3, 4, 4, 8, 1, 4, 5, 5, 4, 4, 8, 6, 6, 1,
    3, 7, 4, 7, 2, 1, 3, 4, 1, 2, 4, 2, 3, 3, 3, 3, 1, 4, 4, 2, 2, 5, 5, 1, 4, 5, 4, 4, 4, 2, 3, 4, 7, 4, 1, 4, 5, 1,
    5, 4, 5, 4, 5, 6, 1, 5, 3, 3, 3, 5, 1, 4, 4, 4, 1, 7, 5, 4, 5, 7, 4, 3, 3, 6, 3, 1, 4, 6, 4, 4, 6, 5, 5, 1, 4, 4,
    7, 5, 4, 5, 4, 7, 1, 4, 5, 2, 4, 6, 5, 5, 7, 1, 4, 4, 4, 7, 2, 3, 1, 4, 5, 7, 5, 5, 3, 3, 7, 1, 4, 4, 1, 4, 4, 5,
    4, 7, 2, 5, 2, 4, 4, 1, 3, 6, 4, 5, 5, 1, 4, 8, 4, 2, 1, 3, 4, 1, 5, 2, 3, 6, 3, 4, 5, 4, 3, 3, 4, 1, 4, 4, 7, 3,
    4, 6, 7, 1, 4, 4, 2, 5, 6, 5, 1]
BREI_W = {
    " ": 3.84, ",": 3.38, ",“": 6.71, ".": 2.84, ";": 3.09, "Also": 30.4, "Arm": 29.2, "Auf": 23.83, "Bre": 23.82,
    "Da": 18.84, "Das": 26.09, "End": 27.12, "Es": 16.35, "Frau": 30.58, "Haus": 35.33, "Hir": 19.61, "Hung": 37.98,
    "Jam": 29.07, "Kind": 30.98, "Küche": 44.06, "Mensch": 54.8, "Mutter": 46.05, "Mädchen": 65.1, "N": 11.58,
    "Rand": 35.92, "Stadt": 36.53, "Straße": 44.48, "T": 9.15, "Top": 25.66, "Wald": 36.48, "Welt": 32.59,
    "Wort": 33.91, "Zeit": 26.29, "a": 8.18, "aber": 31.51, "allein": 37.14, "als": 19.51, "alte": 25.95,
    "armes": 43.28, "auf": 22.04, "ausge": 42.4, "begeg": 45.39, "brachte": 53.27, "bre": 23.09, "brig": 27.06,
    "chen": 34.52, "cht": 21.94, "chte": 30.6, "da": 17.51, "dann": 34.98, "das": 24.75, "daß": 25.77, "dem": 31.91,
    "den": 26.87, "der": 23.4, "die": 21.39, "durch": 40.24, "ein": 20.8, "eine": 29.61, "einmal": 46.85,
    "einzig": 40.71, "ers": 21.31, "es": 16.05, "essen": 40.83, "f": 4.95, "fort": 23.94, "from": 32.7, "g": 9.27,
    "gangen": 52.99, "ganze": 42.2, "größte": 45.09, "guten": 40.61, "h": 8.74, "hatten": 44.33, "heim": 34.59,
    "helfen": 43.87, "hinaus": 45.08, "hör": 22.94, "hört": 27.97, "i": 3.27, "ien": 20.8, "ig": 12.54, "ihm": 25.8,
    "ihrer": 31.1, "ihres": 33.08, "immer": 44.91, "in": 12.01, "ist": 15.54, "k": 7.95, "kein": 28.35, "ko": 16.48,
    "kommt": 49.01, "kte": 21.65, "leb": 22.14, "led": 22.2, "lich": 24.33, "machen": 56.48, "mehr": 36.6,
    "mer": 27.86, "mes": 29.84, "mit": 22.09, "muß": 30.96, "nete": 31.16, "nicht": 33.94, "nichts": 41.19,
    "noch": 34.65, "nun": 26.39, "nur": 22.91, "oche": 34.71, "oft": 18.78, "oth": 22.59, "sagen": 42.23,
    "sagte": 38.39, "satt": 25.42, "schen": 41.77, "schon": 41.9, "seinen": 45.59, "seiner": 42.12, "sen": 24.79,
    "sich": 27.49, "sie": 19.31, "so": 16.18, "soll": 24.34, "sprach": 46.9, "spricht": 46.97, "steh": 29.69,
    "steht": 34.64, "steigt": 38.51, "sü": 16.16, "t": 5.03, "te": 13.7, "ts": 12.27, "und": 26.98, "uth": 22.68,
    "voll": 24.82, "war": 25.45, "waren": 42.75, "weiß": 32.25, "wenn": 38.2, "wer": 25.99, "wie": 24.27,
    "wieder": 47.66, "will": 23.62, "woll": 29.01, "wollte": 42.7, "wollten": 51.45, "wu": 21.1, "zu": 16.28,
    "zweite": 45.05, "ßen": 25.8, "ßt": 13.2, "ßte": 21.87, "öpf": 23.01, "ören": 31.5, "ü": 8.91, "über": 32.23,
    "„": 5.16}


# the tokens' numbers in o200k_base, in order - from the same encoder the same day; decode(ids) gave the text back
# exactly and every number its piece (checked in the deck); a mouse on a token shows its number (deck.js hoverTok)
BREI_TOKEN_IDS = [
    9960, 3656, 27192, 1605, 124534, 591, 4613, 70469, 11, 2331, 17092, 411, 2403, 26438, 65088, 65718, 11, 844,
    5301, 42900, 30401, 8425, 2434, 111533, 13, 12345, 329, 847, 70, 2331, 14907, 54829, 306, 1786, 57653, 11, 844,
    164756, 53691, 27520, 1033, 4047, 51195, 38349, 11, 1076, 40077, 170074, 30014, 26124, 1159, 12097, 844, 124336,
    15086, 27520, 1605, 353, 164082, 3184, 11, 2434, 2019, 9765, 83, 878, 38683, 4896, 51, 164082, 3184, 11, 372,
    13210, 57168, 813, 3194, 13359, 878, 50747, 20745, 11724, 69426, 8244, 9945, 72, 11, 844, 10032, 878, 48098,
    4896, 51, 164082, 3184, 11, 178645, 57168, 813, 90308, 411, 878, 11809, 2933, 2434, 3194, 3184, 13, 9286, 70469,
    146581, 1786, 8022, 69, 26438, 65088, 52779, 11, 844, 14751, 14936, 5301, 28206, 21709, 1239, 844, 88601, 48726,
    409, 8920, 343, 844, 261, 11724, 20745, 11724, 13014, 72, 813, 26716, 5301, 127865, 13, 11050, 4047, 13383, 3656,
    2331, 70469, 35302, 92254, 11, 1033, 135815, 1076, 65088, 4896, 51, 164082, 3184, 11, 372, 13210, 57168, 1033,
    3194, 3487, 878, 11, 844, 5301, 575, 62918, 3660, 77119, 26, 14751, 738, 5301, 53049, 2331, 353, 164082, 3184,
    11809, 2933, 71, 34424, 9765, 11, 8267, 5301, 39240, 2331, 63983, 3559, 13, 8820, 3194, 3487, 878, 8024, 11, 844,
    1227, 13014, 72, 147142, 5469, 1786, 42375, 54829, 844, 3194, 3487, 11706, 2434, 11, 1076, 79069, 844, 2331,
    50312, 28511, 29024, 11, 844, 2331, 67871, 28511, 844, 10632, 1076, 71184, 11, 3075, 39196, 1561, 1076, 50312,
    23079, 77119, 19070, 11, 844, 2496, 1076, 102433, 478, 1661, 11, 844, 26151, 65106, 39240, 3660, 1033, 2434,
    46560, 13, 6437, 2593, 11, 5700, 6866, 7364, 1605, 69192, 268, 28511, 3318, 70175, 2496, 11, 1033, 25420, 2331,
    14907, 52779, 11, 844, 98845, 6866, 4896, 51, 164082, 3184, 11, 178645, 57168, 1033, 27717, 878, 844, 135341,
    2933, 2434, 3194, 3184, 26, 844, 2889, 11809, 306, 1076, 24643, 53087, 11, 1227, 109450, 411, 3660, 8787, 21222,
    13]

def brei_pieces():
    """The tale as its tokens, each with its leading space."""
    out, i = [], 0
    for n in BREI_TOKEN_LENGTHS:
        out.append(BREI_TEXT[i:i + n])
        i += n
    assert "".join(out) == BREI_TEXT and len(out) == len(BREI_TOKEN_IDS) == 315
    same = {}
    for piece, n in zip(out, BREI_TOKEN_IDS):           # one piece, one number - and no number for two pieces
        assert same.setdefault(piece, n) == n
    assert len(set(same.values())) == len(same)
    return out


def brei():
    """A real text of 222 words cut into its tokens: before the first click it reads as plain text (each token a label
    exactly as wide as its letters, lines broken between words), click 0 colours every token in the token lab's colours,
    click 1 counts letters, tokens and words in a box drawn like slide C's."""
    P = brei_pieces()
    sp, size, BH0, Y0, LP = BREI_W[" "], 15, 21, 12, 23      # space, type size, colour box height, first line, pitch
    # the counts, as on slide C: letters only (no spaces, no punctuation), words as runs of letters
    n_chars, n_words, n_tok = len(re.findall(r"\w", BREI_TEXT)), len(re.findall(r"\w+", BREI_TEXT)), len(P)
    assert (n_chars, n_tok, n_words) == (946, 315, 222)
    ratio = n_tok / n_words
    assert round(ratio, 1) == 1.4
    # lines broken between words: a word is a token with a leading space and the pieces after it
    units = []
    for i, p in enumerate(P):
        if i == 0 or p.startswith(" "):
            units.append([i])
        else:
            units[-1].append(i)
    adv = lambda i: BREI_W[P[i].lstrip(" ")] + (sp if P[i].startswith(" ") else 0)
    lines, x = [[]], 0
    for u in units:
        a, lead = sum(adv(i) for i in u), sp if P[u[0]].startswith(" ") else 0
        if lines[-1] and x + a > W:
            lines.append([])
            x = 0
        x += a - (0 if lines[-1] else lead)
        lines[-1] += u
    assert len(lines) == 11
    c = S.Canvas(W, H)
    labels = []
    box = {}
    for li, ln in enumerate(lines):
        y = Y0 + li * LP
        x = -(sp if P[ln[0]].startswith(" ") else 0)            # a line's first space hangs left of the margin
        for i in ln:
            box[i] = (x, x + (sp if P[i].startswith(" ") else 0), x + adv(i), y)
            x += adv(i)
    # each token's letters as a label; its 7th item is the token for the hover box (the splice writes data-tok,
    # data-tok-sp for a leading space, data-ab="0": only once the colours are there), its colour rides in the style
    for i, p in enumerate(P):
        bx, xl, xe, y = box[i]
        w = BREI_W[p.lstrip(" ")]
        labels.append((xl + w / 2, y, w + 6, p.lstrip(" "), css(size, S.INK, "white-space:nowrap;" + tok_tint(i)), None,
                       {"tok": BREI_TOKEN_IDS[i], "sp": p.startswith(" "), "ab": 0}))

    def colours():
        for i in range(len(P)):
            bx, xl, xe, y = box[i]
            fill, fo = TOKEN_TINTS[i % len(TOKEN_TINTS)]
            for f, o in ((S.PAPER, 1), (fill, fo)):
                c.raw('<rect x="%s" y="%s" width="%s" height="%d" rx="2" fill="%s" fill-opacity="%g"/>'
                      % (S.fmt(bx + .5), S.fmt(y - BH0 / 2), S.fmt(xe - bx - 1), BH0, f, o))
    _group(c, 0, colours)
    # 1: the count, in a box like slide C's (.boxed-soft.big), 16 px under the text
    BW, BY, BH = 600, Y0 + (len(lines) - 1) * LP + BH0 / 2 + 16, 59
    assert BY + BH <= H
    _group(c, 1, lambda: c.raw('<rect x="%s" y="%s" width="%d" height="%d" rx="10" fill="%s" fill-opacity=".55" '
                               'stroke="%s" stroke-width="1.2"/>' % (S.fmt((W - BW) / 2), S.fmt(BY), BW, BH, S.PAPER,
                                                                      S.MUTED)))
    big = lambda v: "<f2><z6>**%d**</z6></f2>" % v
    labels += [(W / 2, BY + 15, W, "%s Zeichen <c2>→</c2> %s Tokens <c2>←</c2> %s Wörter"
                % (big(n_chars), big(n_tok), big(n_words)), css(20), _kommt(1)),
               (W / 2, BY + 46, W, "Das sind nur rund %s Tokens pro Wort; GPT-4o kennt dafür rund %s Tokens."
                % (("%.1f" % ratio).replace(".", ","), de_int(GPT4O_VOCAB)), css(13, S.MUTED), _kommt(1))]
    svg = c.svg("Das Märchen „Der süße Brei“ der Brüder Grimm in %d Tokens zerlegt, jedes Token in einem farbigen "
                "Kästchen; %d Zeichen, %d Tokens, %d Wörter" % (n_tok, n_chars, n_tok, n_words))
    return svg, labels


if __name__ == "__main__":
    fn = globals().get(sys.argv[1] if len(sys.argv) > 1 else "")
    if not fn:
        sys.exit("usage: wasserzeichen_svg.py spielraum|schluessel|bonus|satz|glocke|turnier|tokens_warum|warum_tokens|minitext|zaehlen|text_in_tokens|brei")
    print(fn()[0])
