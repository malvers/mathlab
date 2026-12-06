#!/usr/bin/env python3
"""Weltbevölkerung - ein Diagramm aus Starr, Biology (1997), neu gezeichnet - for Doc's physics deck
"Energiegewinnung", slide "Aufgaben Energieformen und -verbrauch".

Doc, 06.12.2026: the AI rebuild had no Pestdelle and no axis labels, the book must be cited, ideally with its
cover, "in unserem Deckformat". HTML only (inline SVG figures in welt_svg.py):

    python3 tools/pptx/html_deck.py build_weltbevoelkerung.py     # -> HTML/decks/weltbevoelkerung.html
"""
import os
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from omml import MathDeck
from tables import TINT_ORANGE
import welt_svg as WS
from html_deck import bullet_list
from deck_markup import markup

WIKI = "https://en.wikipedia.org/wiki/Estimates_of_historical_world_population"

d = MathDeck("weltbevoelkerung.pptx")

d.title("Physik — Energie und Verbrauch", "Die Weltbevölkerung",
        "Ein Diagramm aus dem Lehrbuch — neu gezeichnet, mit Pestdelle")

d.figure("Weltbevölkerung seit 14 000 v. Chr.", *WS.bevoelkerung(),
         source=("Quellen: bis 1940 Gapminder (McEvedy & Jones 1978, Biraben 1980); 1950 UN; ab 1960 Starr (1997), "
                 "S. 637 — Stützpunkte geradlinig verbunden", WIKI))

rows = [["Zeit", "Geschätzte Weltbevölkerung", "Verdopplungszeit (Jahre)"],
        ["bis 8000 v. Chr.", "5 000 000", "1 500"],
        ["1650 n. Chr.", "500 000 000", "200"],
        ["1850", "1 000 000 000", "80"],
        ["1930", "2 000 000 000", "45"],
        ["1960", "3 000 000 000", "30"],
        ["1975", "4 000 000 000", "15"],
        ["1987", "5 000 000 000", "12"],
        ["2025 (Prognose)", "8 500 000 000", "—"]]
d.table_top("Wie schnell verdoppelt sich die Menschheit?", rows, [230, 300, 286],
            [("Die **Verdopplungszeit** schrumpft von 1 500 Jahren auf **12 Jahre**", 0),
             ("Tabelle aus Starr, Biology (1997), S. 637 — Zahlen unverändert, ins Deutsche übertragen", 0)],
            marks={8: TINT_ORANGE}, font_size=14, align=[None, "r", "r"])

# Quelle: citation left, cover right (Open Library cover OL979803M, Doc's OK 06.12.2026)
cite, _ = bullet_list([
    ("**Starr, Cecie**: Biology: Concepts and Applications", 0),
    ("3. Auflage, Belmont (Kalifornien): Wadsworth Publishing 1997 (ISBN 0-534-50440-X)", 0),
    ("Abbildung zum Bevölkerungswachstum auf **S. 637**; die Werte 1995 = 5,7 und 2025 = 8,5 Mrd. weisen auf diese Auflage", 0),
    ("Hier: nach Starr, **neu gezeichnet**; Vorgeschichte und Pest nach McEvedy & Jones (1978), Biraben (1980)", 0),
])
d._slide("content", '<h3>%s</h3><div class="rules"></div><div class="body" style="width:560px">%s</div>'
         '<img src="img/starr-biology-3.jpg" alt="Cover: Starr, Biology: Concepts and Applications, 3. Aufl. 1997" '
         'style="position:absolute;left:690px;top:150px;width:200px;height:auto;border-radius:4px;'
         'box-shadow:0 4px 14px rgba(14,36,78,.35)">'
         '<p style="position:absolute;left:670px;top:400px;width:240px;margin:0;text-align:center;font-size:10px;'
         'color:#6E7E9F">Cover: Open Library (OL979803M)</p>'
         % (markup("Quelle: das Lehrbuch"), cite))

d.bullets("Aufgabe: Energieformen und -verbrauch", [
    ("Das Diagramm zeigt die Entwicklung der Weltbevölkerung.", 0),
    ("Hat sich der Trend so fortgesetzt? Erstelle ein Diagramm.", 0),
    ("Erörtert, welche (extremen) Herausforderungen auf die Menschheit zukommen.", 0),
    ("An welchen Lösungen wird gearbeitet in Bezug auf Energie?", 0),
])

d.figure("Wie ging es weiter? Prognose und Wirklichkeit", *WS.vergleich(),
         source=("Quellen: UN (6 Mrd. 12.10.1999, 7 Mrd. 31.10.2011, 8 Mrd. 15.11.2022; 1995, 2025 nach UN-Tabelle bei "
                 "Wikipedia „World population“); Prognose: Starr (1997)",
                 "https://en.wikipedia.org/wiki/World_population"))

d.save()
