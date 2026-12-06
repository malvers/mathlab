#!/usr/bin/env python3
"""The Weltbevoelkerung deck's figures as SVG - drawn with svgfig, embedded inline in the deck.

    python3 tools/pptx/welt_svg.py bevoelkerung      # prints the <svg> markup

Doc, 06.12.2026: the AI rebuild of the Starr figure had no Pestdelle and no axis labels. This is our own
drawing. Each function returns (svg, labels): shapes and tick numbers as SVG, every word as an HTML label
(centre x, centre y, width, text[, css]) in the 816 x 330 picture box (rule 23, like ai_svg.py).

DATA (millions of people; every value comes from a named source, see the deck's source lines):
- up to 1940: Gapminder's compilation of McEvedy & Jones (1978) and Biraben (1980), as tabulated in
  Wikipedia "Estimates of historical world population" - the series that shows the Black Death
  (1340: 443, 1400: 374); HYDE 2010 steps by centuries and shows no dip.
- 1950: UN (2 525 million); 1960, 1975, 1987, 1995: the textbook (Starr 1997: 3, 4, 5 billion; 5.7 for 1995).
Straight lines join the points - between them nothing is attested.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "aufgaben"))
import svgfig as S

W, H = 816, 330
G = "#0E244E"
SOFT = "#DCE4F0"

# (year, millions)
DATA = [(-10000, 4), (-5000, 5), (-4000, 7), (-3000, 14), (-2000, 27), (-1000, 50), (-200, 150), (1, 170),
        (200, 190), (400, 190), (600, 200), (700, 207), (800, 224), (900, 226), (1000, 254), (1100, 301),
        (1200, 400), (1250, 416), (1300, 432), (1340, 443), (1400, 374), (1500, 460), (1600, 579),
        (1650, 579), (1700, 679), (1750, 770), (1800, 985), (1850, 1278), (1900, 1645), (1920, 1924),
        (1930, 2100), (1940, 2324), (1950, 2525), (1960, 3000), (1975, 4000), (1987, 5000), (1995, 5700)]


def _lab(x, y, w, text, css=""):
    return (x, y, w, text, css) if css else (x, y, w, text)


def bevoelkerung():
    """The long view 14 000 BC - AD 2000 with the zoom on the Black Death."""
    c = S.Canvas(W, H)
    L, R, T, B = 70, 790, 16, 282          # plot window
    X0, X1, YM = -14000, 2000, 6.0
    X = lambda yr: L + (yr - X0) * (R - L) / float(X1 - X0)
    Y = lambda mio: B - (mio / 1000.0) * (B - T) / YM
    labels = []
    # grid + y axis
    for v in range(0, 7):
        c.line(L, Y(v * 1000), R, Y(v * 1000), SOFT, 1, cap="butt")
        c.line(L - 4, Y(v * 1000), L, Y(v * 1000), G, 1.2)
        c.text(L - 8, Y(v * 1000) + 4, str(v), 12, S.MUTED, "end")
    c.line(L, T, L, B, G, 1.4)
    c.line(L, B, R, B, G, 1.4)
    for yr in range(-14000, 2001, 2000):
        c.line(X(yr), B, X(yr), B + 5, G, 1.2)
        c.text(X(yr), B + 18, "{:,}".format(abs(yr)).replace(",", " "), 11.5, S.MUTED)
    # v. Chr. / n. Chr. brackets under the numbers
    c.line(X(-14000), B + 27, X(0) - 3, B + 27, S.MUTED, 1.1)
    c.line(X(0) + 3, B + 27, X(2000), B + 27, S.MUTED, 1.1)
    for xx in (X(-14000), X(0) - 3, X(0) + 3, X(2000)):
        c.line(xx, B + 23, xx, B + 27, S.MUTED, 1.1)
    labels += [_lab((X(-14000) + X(0)) / 2, B + 41, 200, "Jahr (v. Chr.)", "font-size:13px;color:#0E244E"),
               _lab((X(0) + X(2000)) / 2 + 2, B + 41, 110, "Jahr (n. Chr.)", "font-size:13px;color:#0E244E")]
    labels += [_lab(L - 52, (T + B) / 2, 250, "Weltbevölkerung in Milliarden",
                    "transform:rotate(-90deg);font-size:13px;color:#0E244E")]
    # the curve as a filled area
    pts = [(X(yr), Y(m)) for yr, m in DATA]
    area = pts + [(pts[-1][0], B), (pts[0][0], B)]
    c.poly(area, stroke="none", width=0, fill=S.RED, opacity=0.32)
    c.poly(pts, stroke=S.RED, width=2.2, close=False)
    # marks 1975 and 1995 (book)
    for yr, mio, txt in ((1975, 4000, "1975: 4 Mrd."), (1995, 5700, "1995: 5,7 Mrd.")):
        c.line(X(yr) - 60, Y(mio), X(yr) - 4, Y(mio), S.ORANGE, 2.2)
        c.circle(X(yr), Y(mio), 4.6, fill=S.ORANGE, stroke=G, width=1.4)
        labels.append(_lab(X(yr) - 118, Y(mio), 100, txt, "font-size:13px;color:#0E244E;text-align:right"))

    # the three epochs of the book
    def epoch(yr, text, lx, ly, w, tip_y):
        c.arrow(lx, ly, X(yr), tip_y, S.GREEN, 1.8)
        labels.append(_lab(lx, ly - 24, w, text, "font-size:12.5px;color:#0E244E"))
    epoch(-9000, "Domestikation von Pflanzen und Tieren (vor 11 000 Jahren)", X(-9000), 250, 190, Y(5) - 3)
    epoch(-5200, "agrarisch geprägte Stadtgesellschaften", X(-5200), 250, 150, Y(5) - 3)
    c.arrow(752, 214, X(1800) - 2, Y(985) - 4, S.GREEN, 1.8)
    labels.append(_lab(655, 202, 200, "Beginn der industriellen und wissenschaftlichen Revolution",
                       "font-size:12.5px;color:#0E244E;background:rgba(255,255,255,.72);border-radius:4px;padding:2px 4px"))
    # zoom box on the main axis and the inset
    zx0, zx1 = X(1200), X(1600)
    c.rect(zx0, Y(600), zx1 - zx0, Y(300) - Y(600), fill="none", stroke=S.GREEN, width=1.4)
    ix, iy, iw, ih = 96, 16, 330, 182
    c.line(zx0, Y(600), ix + iw, iy, S.GREEN, 1, opacity=0.6)
    c.line(zx0, Y(300), ix + iw, iy + ih, S.GREEN, 1, opacity=0.6)
    c.rect(ix, iy, iw, ih, fill=S.PAPER, stroke=S.GREEN, width=1.8, rx=6)
    pl, pr, pt, pb = ix + 46, ix + iw - 16, iy + 52, iy + ih - 34
    a0, a1, m0, m1 = 1200, 1600, 300, 600
    px = lambda yr: pl + (yr - a0) * (pr - pl) / float(a1 - a0)
    py = lambda m: pb - (m - m0) * (pb - pt) / float(m1 - m0)
    for m in range(300, 601, 100):
        c.line(pl, py(m), pr, py(m), SOFT, 1, cap="butt")
        c.text(pl - 6, py(m) + 4, str(m), 11, S.MUTED, "end")
    for yr in range(1200, 1601, 100):
        c.line(px(yr), pb, px(yr), pb + 4, G, 1.1)
        c.text(px(yr), pb + 16, str(yr), 11, S.MUTED)
    c.line(pl, pt - 4, pl, pb, G, 1.2)
    c.line(pl, pb, pr, pb, G, 1.2)
    ip = [(px(y), py(m)) for y, m in DATA if a0 <= y <= a1]
    c.poly(ip + [(ip[-1][0], pb), (ip[0][0], pb)], stroke="none", width=0, fill=S.RED, opacity=0.28)
    c.poly(ip, stroke=S.RED, width=2.4, close=False)
    for y, m in ((1340, 443), (1400, 374)):
        c.circle(px(y), py(m), 4.2, fill=S.ORANGE, stroke=G, width=1.3)
    labels += [_lab(ix + iw / 2, iy + 14, iw - 20, "Ausschnitt: der Schwarze Tod (Pest) 1347–1351",
                    "font-size:13px;color:#B02418;font-weight:600"),
               _lab(px(1340) - 6, py(443) - 15, 120, "1340: 443 Mio.", "font-size:11.5px;color:#0E244E"),
               _lab(px(1400) - 4, py(374) + 14, 120, "1400: 374 Mio.", "font-size:11.5px;color:#0E244E"),
               _lab(px(1455), py(545), 150, "−69 Mio. (rund −16 %)",
                    "font-size:11.5px;color:#B02418;font-weight:600"),
               _lab(pl + 4, pt - 14, 40, "Mio.", "font-size:11px"),
               _lab(pr - 24, pb + 28, 120, "Jahr n. Chr.", "font-size:11px")]
    return c.svg("Weltbevölkerung 14 000 v. Chr. bis 2000 n. Chr. mit Ausschnitt zum Schwarzen Tod"), labels


def vergleich():
    """Book projection 2025 against the UN figures 1995-2025."""
    c = S.Canvas(W, H)
    L, R, T, B = 90, 770, 24, 276
    X0, X1, Y0, Y1 = 1985, 2030, 4.5, 9.0
    X = lambda yr: L + (yr - X0) * (R - L) / float(X1 - X0)
    Y = lambda v: B - (v - Y0) * (B - T) / (Y1 - Y0)
    labels = []
    for v in range(5, 10):
        c.line(L, Y(v), R, Y(v), SOFT, 1, cap="butt")
        c.line(L - 4, Y(v), L, Y(v), G, 1.2)
        c.text(L - 8, Y(v) + 4, str(v), 12, S.MUTED, "end")
    for yr in range(1990, 2031, 5):
        c.line(X(yr), B, X(yr), B + 5, G, 1.2)
        c.text(X(yr), B + 18, str(yr), 12, S.MUTED)
    c.line(L, T, L, B, G, 1.4)
    c.line(L, B, R, B, G, 1.4)
    book = [(1987, 5.0), (1995, 5.7), (2025, 8.5)]
    un = [(1995, 5.735), (1999, 6.0), (2011, 7.0), (2022, 8.0), (2025, 8.232)]
    c.poly([(X(a), Y(b)) for a, b in book], stroke=S.ORANGE, width=3, close=False)
    c.poly([(X(a), Y(b)) for a, b in un], stroke=S.RED, width=3, close=False)
    for a, b in book:
        c.circle(X(a), Y(b), 5.2, fill=S.PAPER, stroke=S.ORANGE, width=2.6)
    for a, b in un:
        c.circle(X(a), Y(b), 4.6, fill=S.RED, stroke=S.PAPER, width=1.4)
    labels += [_lab(L - 52, (T + B) / 2, 220, "Weltbevölkerung in Milliarden",
                    "transform:rotate(-90deg);font-size:13px;color:#0E244E"),
               _lab((L + R) / 2, B + 38, 80, "Jahr", "font-size:13px;color:#0E244E"),
               _lab(X(2025) - 125, Y(8.5) - 22, 240, "Prognose des Buches: 8,5 Mrd. (2025)",
                    "font-size:12.5px;color:#D4960F;font-weight:600;text-align:right"),
               _lab(X(2025) - 10, Y(8.232) + 50, 150, "UN: 2025 ≈ 8,2 Mrd.",
                    "font-size:12.5px;color:#B02418;font-weight:600"),
               _lab(X(1999) + 48, Y(6.0) + 20, 100, "1999: 6 Mrd.", "font-size:12px;color:#0E244E"),
               _lab(X(2011) + 48, Y(7.0) + 20, 100, "2011: 7 Mrd.", "font-size:12px;color:#0E244E"),
               _lab(X(2022) - 58, Y(8.0) + 18, 100, "2022: 8 Mrd.", "font-size:12px;color:#0E244E"),
               _lab(X(1995) + 6, Y(5.7) + 22, 120, "1995: 5,7 Mrd.", "font-size:12px;color:#0E244E"),
               _lab(X(1987) + 34, Y(5.0) + 20, 100, "1987: 5 Mrd.", "font-size:12px;color:#0E244E")]
    return c.svg("Prognose des Buches und tatsächliche Entwicklung der Weltbevölkerung"), labels


if __name__ == "__main__":
    print(globals()[sys.argv[1]]()[0])
