/* js/buch-nl/stochastik.js — Dutch for the widgets of js/buch-stochastik.js.
 * Loaded by the Dutch editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3 (08.11.2026): what every book needs goes below the nl0 line, what one book needs below its own comment
 * line, every entry ending with a comma. Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('stochastik', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        'Baumdiagramm': 'Kansboom',
        'gerade · Vielfaches von 3': 'even · veelvoud van 3',
        'Primzahl · größer als 6': 'priemgetal · groter dan 6',
        'unvereinbar': 'disjunct',
        // book nl-1 mathe11-nl:
        // baum-hero, baum, schnelltest, vierfeld-trainer, simulation, ziegen
        'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'Kansboom: twee knikkers zonder terugleggen',
        'Rot': 'Rood', 'eine rote Kugel weniger': 'één rode knikker minder', 'eine rote Kugel mehr': 'één rode knikker meer',
        'eine blaue Kugel weniger': 'één blauwe knikker minder', 'eine blaue Kugel mehr': 'één blauwe knikker meer',
        'Anzahl der Züge': 'Aantal trekkingen', '2 Züge': '2 trekkingen', '3 Züge': '3 trekkingen', 'Ziehen': 'Trekken',
        'ohne Zurücklegen': 'zonder terugleggen', 'mit Zurücklegen': 'met terugleggen', 'Urne:': 'Vaas:',
        'Ereignis wählen:': 'Kies een gebeurtenis:', 'Ereignis': 'Gebeurtenis', 'Baumdiagramm der Urne': 'Kansboom van de vaas', 'unmöglich': 'onmogelijk',
        'beide Rot': 'beide rood', 'alle Rot': 'alle rood', 'genau einmal Rot': 'precies één keer rood', 'mindestens einmal Rot': 'minstens één keer rood',
        'keinmal Rot': 'geen enkele keer rood', 'beide gleich': 'beide gelijk', 'alle gleich': 'alle gelijk', 'leeren': 'wissen',
        'Anteil der Erkrankten': 'Aandeel zieken', 'Test erkennt Kranke (Sensitivität)': 'Test herkent zieken (sensitiviteit)',
        'Test erkennt Gesunde (Spezifität)': 'Test herkent gezonden (specificiteit)', 'Darstellung': 'Weergave',
        'Anzahlen (von 10 000)': 'Aantallen (van 10.000)', 'Wahrscheinlichkeiten': 'Kansen', 'Anzahlen': 'Aantallen',
        'positiv $T^+$': 'positief $T^+$', 'negativ $T^-$': 'negatief $T^-$', 'krank $K$': 'ziek $Z$', 'gesund $\\overline{K}$': 'gezond $\\overline{Z}$',
        'krank': 'ziek', 'gesund': 'gezond', 'Baumdiagramm: krank oder gesund, dann Testergebnis': 'Kansboom: ziek of gezond, dan de testuitslag',
        'Neue Tafel': 'Nieuwe tabel', 'A und B': 'A en B', 'A und nicht B': 'A en niet B', 'nicht A und B': 'niet A en B', 'nicht A und nicht B': 'niet A en niet B',
        'A gesamt': 'totaal A', 'nicht A gesamt': 'totaal niet A', 'B gesamt': 'totaal B', 'nicht B gesamt': 'totaal niet B', 'gesamt': 'totaal',
        'Münze': 'Munt', 'Würfel': 'Dobbelsteen', 'Zwei Würfel': 'Twee dobbelstenen', 'Urne': 'Vaas', 'Wappen': 'kop', 'Sechs': 'zes', 'Augensumme 7': 'som van de ogen 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'beide rood (3 rood, 2 blauw, zonder terugleggen)',
        'mindestens eine Sechs in vier Würfen': 'minstens één zes in vier worpen', 'Zufallsversuch': 'Kansexperiment', 'Durchführen:': 'Uitvoeren:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'Relatieve frequentie afhankelijk van het aantal herhalingen',
        'VERSUCHE n': 'HERHALINGEN n', 'TREFFER': 'TREFFERS', 'REL. HÄUFIGKEIT': 'REL. FREQUENTIE', 'WAHRSCHEINLICHKEIT': 'KANS',
        'Noch kein Versuch – starte mit +1 oder +10.': 'Nog geen herhaling – begin met +1 of +10.',
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'Achter één deur staat een auto, achter de twee andere elk een geit. Kies een deur.',
        'Neues Spiel': 'Nieuw spel', '1000 Spiele vom Rechner spielen lassen': 'De computer 1000 spellen laten spelen',
        'Strategie': 'Strategie', 'Spiele': 'Spellen', 'Autos': 'Auto\u2019s', 'Gewinnquote': 'Winstpercentage',
        'du: bleiben': 'jij: blijven', 'du: wechseln': 'jij: wisselen', 'Rechner: bleiben': 'computer: blijven', 'Rechner: wechseln': 'computer: wisselen',
        // book nl-2 mathe12-nl:
        // unabhaengig (lb1-1): "unvereinbar" = "disjunct" as in nl0, "abhängig" = "afhankelijk"
        'Unabhängig machen': 'Maak onafhankelijk', 'Unvereinbar machen': 'Maak disjunct',
        'Einheitsquadrat: Anteil von A in B und in nicht B': 'Eenheidsvierkant: aandeel van A in B en in niet B',
        // histo-hero, zufallsgroesse (lb1-2): Zufallsgröße = toevalsvariabele, Erwartungswert = verwachtingswaarde, Varianz = variantie,
        // Standardabweichung = standaardafwijking, Einsatz = inzet, Auszahlung = uitbetaling, Gewinn = winst; money "€ 1,75" (rule below)
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'Histogram van een kansverdeling', 'Histogramm einer Binomialverteilung': 'Histogram van een binomiale verdeling',
        'Drei Münzen': 'Drie munten', 'Augensumme': 'Som van de ogen', 'Glücksrad': 'Rad van fortuin', 'Zufallsgröße': 'Toevalsvariabele', 'Einsatz': 'Inzet',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'Kansverdeling als staafdiagram', 'Spielen:': 'Spelen:',
        'SPIELE n': 'SPELLEN n', 'MITTELWERT': 'GEMIDDELDE', 'ERWARTUNGSWERT': 'VERWACHTINGSWAARDE', 'LETZTE': 'LAATSTE',
        // bernoulli-baum, binomial (lb1-3): Treffer = succes, Niete = mislukking; the tree letters T/N → S/M (rule below)
        'Stufen $n$:': 'Stappen $n$:', 'Anzahl der Stufen': 'Aantal stappen', 'Trefferwahrscheinlichkeit $p$': 'Succeskans $p$',
        'Genau $k$ Treffer:': 'Precies $k$ successen:', 'Anzahl der Treffer': 'Aantal successen', 'Baumdiagramm einer Bernoulli-Kette': 'Kansboom van een Bernoulli-experiment',
        'Anzahl der Versuche $n$': 'Aantal herhalingen $n$', 'Was wird berechnet?': 'Wat wordt er berekend?', 'Histogramm der Binomialverteilung': 'Histogram van de binomiale verdeling',
        // book nl-3 mathe13-nl:
        // stichprobe (lb4-1): Grundgesamtheit = populatie, Stichprobe = steekproef, Umfang = omvang, relative Häufigkeit = relatieve frequentie
        'Anteil in der Grundgesamtheit $p$': 'Aandeel in de populatie $p$', 'Stichprobenumfang $n$': 'Steekproefomvang $n$',
        'Stichproben ziehen:': 'Steekproeven trekken:', 'Noch keine Stichprobe gezogen.': 'Nog geen steekproef getrokken.',
        'Verteilung der relativen Häufigkeiten vieler Stichproben': 'Verdeling van de relatieve frequenties van veel steekproeven',
        // signifikanztest (lb4-2): Signifikanztest = significantietoets, Nullhypothese = nulhypothese, Signifikanzniveau = significantieniveau,
        // Ablehnungsbereich = kritiek gebied (letter K, German A with a bar), Fehler 1./2. Art = fout van de eerste / tweede soort
        'Nullhypothese $p_0$': 'Nulhypothese $p_0$', 'Test:': 'Toets:', 'Art des Tests': 'Soort toets',
        'linksseitig': 'linkszijdig', 'rechtsseitig': 'rechtszijdig', 'zweiseitig': 'tweezijdig',
        'Signifikanzniveau $\\alpha$:': 'Significantieniveau $\\alpha$:', 'Signifikanzniveau': 'Significantieniveau',
        'Beobachtete Trefferzahl $k$': 'Waargenomen aantal successen $k$',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': 'Binomiale verdeling onder de nulhypothese met kritiek gebied',
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // venn
        'Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.':
            'Een rad van fortuin heeft 12 even grote vakken: $\\Omega = \\{1, 2, \\ldots, 12\\}$. Kies een voorbeeld of stel $A$ en $B$ zelf samen: kies een gebeurtenis en tik dan getallen aan.',
        'Vorlage': 'Voorbeeld',
        'Ereignis bearbeiten': 'Gebeurtenis bewerken',
        'Verknüpfung:': 'Bewerking:',
        'Verknüpfung': 'Bewerking',
        'Mengendiagramm der Ereignisse A und B': 'Venndiagram van de gebeurtenissen A en B',
        'Die Zahlen, die in beiden Ereignissen liegen.': 'De getallen die in beide gebeurtenissen liggen.',
        // urne
        'Kugeln $n$': 'Knikkers $n$',
        'Ziehungen $k$': 'Trekkingen $k$',
        'n kleiner': 'n kleiner', 'n größer': 'n groter', 'k kleiner': 'k kleiner', 'k größer': 'k groter',
        'mit Reihenfolge': 'met volgorde',
        'ohne Reihenfolge': 'zonder volgorde',
        'Reihenfolge': 'Volgorde',
        'Zurücklegen': 'Terugleggen',
        'Einmal ziehen': 'Eén keer trekken',
        'URNE': 'VAAS',
        // pascal
        '$n$ (Zeile)': '$n$ (rij)',
        '$k$ (Stelle)': '$k$ (plaats)',
        'Pascalsches Dreieck bis zur Zeile 10': 'Driehoek van Pascal tot en met rij 10',
        // venn: the two buttons of the event choice (seg labels, not seen by check.mjs)
        '$A$ bearbeiten': '$A$ bewerken', '$B$ bearbeiten': '$B$ bewerken',
        // book nl-7 mathefos12-nl:
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // venn: what the operation says, inside the sentence "$A \cup B$ (…) $= …$"
        ['$A$ oder $B$ (oder beide)', '$A$ of $B$ (of allebei)'],
        ['$A$ und $B$', '$A$ en $B$'],
        ['nicht $A$', 'niet $A$'],
        ['weder $A$ noch $B$', 'noch $A$ noch $B$'],
        ['nicht $A$ und nicht $B$', 'niet $A$ en niet $B$'],
        ['nicht beide', 'niet allebei'],
        ['nicht $A$ oder nicht $B$', 'niet $A$ of niet $B$'],
        // book nl-1 mathe11-nl:
        // baum, schnelltest, vierfeld-trainer, simulation, ziegen
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'Klik op de eindpunten van de routes (rechts in de boom) of kies hierboven een gebeurtenis. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'Het boek rekent de productregel en de somregel voor je voor.'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>Productregel</b> (vermenigvuldigen langs de route):'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>Somregel</b> (routes optellen):'],
        ['aber nur <b>', 'maar slechts <b>'], ['</b> davon sind wirklich krank.', '</b> daarvan zijn echt ziek.'],
        ['Anteil der Kranken unter den positiv Getesteten: ', 'Aandeel zieken onder de positief geteste mensen: '],
        [' alles richtig', ' alles goed'], ['Ereignis: <b>', 'Gebeurtenis: <b>'], ['Zuletzt: ', 'Laatste: '],
        ['TÜR', 'DEUR'], ['Tür', 'Deur'], ['Gewonnen – das Auto! ', 'Gewonnen – de auto! '], ['Leider eine Ziege. ', 'Helaas een geit. '],
        ['Du hast gewechselt.', 'Je hebt gewisseld.'], ['Du bist geblieben.', 'Je bent gebleven.'],
        // book nl-2 mathe12-nl:
        // unabhaengig
        ['$ und $', '$ en $'],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>Onafhankelijk:</b> of $B$ nu optreedt of niet, het aandeel van $A$ blijft gelijk. In het vierkant ligt de grens in beide kolommen even hoog.'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>Disjunct</b> ($A \\cap B = \\emptyset$) en dus <b>afhankelijk</b>: als $B$ optreedt, kan $A$ niet meer optreden.'],
        // zufallsgroesse: the help "$X$ = …." and the results (the euro rule has already turned "1 €" into "€ 1")
        ['Augensumme zweier Würfel', 'som van de ogen van twee dobbelstenen'], ['Augenzahl', 'aantal ogen'], ['Anzahl Wappen', 'aantal keer kop'],
        ['Gewinn = Auszahlung − Einsatz', 'winst = uitbetaling − inzet'], ['Gewinn bei € 1 Einsatz', 'winst bij € 1 inzet'],
        [' Auszahlungen € 0, € 1, € 2, € 10 mit den Wahrscheinlichkeiten ', ' Uitbetalingen € 0, € 1, € 2, € 10 met de kansen '],
        [' Du setzt € 1 auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du € 1 Gewinn, sonst ist der Einsatz weg.',
            ' Je zet € 1 in op een getal, daarna worden drie dobbelstenen gegooid. Voor elke dobbelsteen met jouw getal krijg je € 1 winst, anders ben je je inzet kwijt.'],
        ['Erwartungswert: ', 'Verwachtingswaarde: '], ['Varianz: ', 'Variantie: '], [' · Standardabweichung: ', ' · Standaardafwijking: '],
        [' · Das Spiel ist <b>fair</b>.', ' · Het spel is <b>eerlijk</b>.'],
        // bernoulli-baum, binomial
        ['$ · jeder hat die Wahrscheinlichkeit $', '$ · elke route heeft de kans $'], ['Formel von Bernoulli: $', 'Formule van Bernoulli: $'],
        ['$X$ ist binomialverteilt mit $n = ', '$X$ is binomiaal verdeeld met $n = '],
        ['Erwartungswert $\\mu', 'Verwachtingswaarde $\\mu'], [' · Standardabweichung $\\sigma', ' · Standaardafwijking $\\sigma'],
        // book nl-3 mathe13-nl:
        // stichprobe
        [' Stichproben vom Umfang ', ' steekproeven met omvang '], [' Stichprobe vom Umfang ', ' steekproef met omvang '],
        [' · letzte: $h = ', ' · laatste: $h = '], ['$ (gold)', '$ (goud)'], ['Mittelwert der $h$: $', 'Gemiddelde van de $h$: $'],
        ['$ · Standardabweichung der $h$: $', '$ · standaardafwijking van de $h$: $'], ['Theorie: $', 'Theorie: $'],
        ['$. Viermal so großes $n$ halbiert die Streuung.', '$. Een vier keer zo grote $n$ halveert de spreiding.'],
        // signifikanztest
        [' Fehler 2. Art zeigen: wahres $p$ =', ' Fout van de tweede soort tonen: ware $p$ ='], ['$ gegen $H_1\\colon ', '$ tegen $H_1\\colon '],
        ['Ablehnungsbereich (rot): $\\overline{A} = ', 'Kritiek gebied (rood): $K = '],
        ['$ · tatsächliche Irrtumswahrscheinlichkeit $\\approx ', '$ · werkelijke kans op een fout van de eerste soort $\\approx '], ['Beobachtet $k = ', 'Waargenomen $k = '],
        ['<b>$H_0$ wird abgelehnt.</b> Das Ergebnis ist signifikant.', '<b>$H_0$ wordt verworpen.</b> Het resultaat is significant.'],
        ['<b>$H_0$ wird nicht abgelehnt.</b> Das beweist aber nicht, dass $H_0$ stimmt.', '<b>$H_0$ wordt niet verworpen.</b> Dat bewijst echter niet dat $H_0$ klopt.'],
        ['Ist in Wahrheit $p = ', 'Is in werkelijkheid $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$ (violet), dan wordt $H_0$ met kans $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ ten onrechte aangenomen (fout van de tweede soort).'],
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // venn: disjunct events
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ en $B$ zijn <b>disjunct</b> ($A \\cap B = \\emptyset$), er wordt niets dubbel geteld.'],
        ['$A \\cap B = \\emptyset$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$A \\cap B = \\emptyset$: de gebeurtenissen zijn <b>disjunct</b>, ze kunnen niet samen optreden.'],
        ['Regel von de Morgan: $', 'Regel van De Morgan: $'],
        ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. Kies de andere kant en vergelijk: het is dezelfde verzameling.'],
        // urne (the examples as a whole are rules below; the pieces for tools/buch-en/check.mjs)
        ['Variation mit Wiederholung', 'Rangschikking met herhaling'],
        ['Permutation (alle Kugeln, mit Reihenfolge)', 'Permutatie (alle knikkers, met volgorde)'],
        ['Variation ohne Wiederholung', 'Rangschikking zonder herhaling'],
        ['Kombination ohne Wiederholung', 'Combinatie zonder herhaling'],
        ['Kombination mit Wiederholung', 'Combinatie met herhaling'],
        ['</b> · Beispiel: ', '</b> · voorbeeld: '],
        ['Anzahl der Möglichkeiten: ', 'Aantal mogelijkheden: '],
        ['Gezogen: <b>', 'Getrokken: <b>'],
        ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'Uitkomsten als rijtjes $(\\ldots)$: de volgorde telt.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'Uitkomsten als verzamelingen $\\{\\ldots\\}$: de volgorde telt niet.'],
        [' Genau dafür gibt es die Formel.', ' Precies daarvoor is er de formule.'],
        ['ein Zahlenschloss mit ', 'een cijferslot met '],
        [' Rädern zu je ', ' wieltjes van elk '],
        [' Ziffern', ' cijfers'],
        [' Personen stellen sich in eine Reihe', ' personen gaan in een rij staan'],
        ['ein Siegerpodest: ', 'een podium: '],
        [' Startern auf die Plätze 1 bis ', ' deelnemers op de plaatsen 1 tot en met '],
        ['Lotto: ', 'Lotto: '],
        [' Zahlen, die Reihenfolge der Ziehung zählt nicht', ' getallen, de volgorde van de trekking telt niet'],
        [' Kugeln Eis aus ', ' bolletjes ijs uit '],
        [' Sorten, eine Sorte darf mehrfach vorkommen', ' smaken, een smaak mag vaker voorkomen'],
        [' Möglichkeiten sind zu viele zum Auflisten.', ' mogelijkheden zijn te veel om op te sommen.'],
        // pascal
        [': So viele Möglichkeiten gibt es, $', ': zoveel mogelijkheden zijn er om $'],
        ['$ aus $', '$ uit $'],
        ['$ auszuwählen.', '$ te kiezen.'],
        ['Summenregel (grün umrandet): $', 'Somregel (groen omrand): $'],
        ['$ auswählen heißt $', '$ kiezen betekent $'],
        ['Pascalsches Dreieck bis zur Zeile ', 'Driehoek van Pascal tot en met rij '],
        ['Die Mitte der Zeile: $', 'Het midden van de rij: $'],
        ['}$ ist hier sein eigenes Spiegelbild.', '}$ is hier zijn eigen spiegelbeeld.'],
        // book nl-7 mathefos12-nl:
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-1 mathe11-nl:
        // the letters in the trees: R/B (rood/blauw) stay; K/G (krank/gesund) → Z/G (ziek/gezond)
        [/(font-weight:700">)K(<\/text>)/g, '$1Z$2'],
        // simulator: coin W/Z (Wappen/Zahl) → K/M (kop/munt)
        [/(margin-right:10px">)W</g, '$1K<'], [/(margin-right:10px">)Z</g, '$1M<'],
        // four-field trainer: "3 von 5 richtig" → "3 van 5 goed"
        [/(\d+) von (\d+) richtig/g, '$1 van $2 goed'],
        // rapid test
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[.\u00a0\u202f ]000 Personen – /g, (m, n) => 'Positief getest worden <b>' + n + '</b> van 10.000 mensen – '],
        // goats (before the header rule "^Zu " of js/buch-nl.js)
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'De presentator weet waar de auto staat, en opent deur $1: een geit. Blijf je of wissel je?'],
        [/Bei Tür (\d) bleiben/g, 'Bij deur $1 blijven'], [/Zu Tür (\d) wechseln/g, 'Naar deur $1 wisselen'],
        // book nl-2 mathe12-nl:
        // unabhaengig: the conditional probability the Dutch way, P_B(A) → P(A | B) (after the point rule of js/buch-nl.js,
        // so the \mid stays); "B verändert die Wahrscheinlichkeit von A nach oben" → "B maakt de kans op A groter"
        [/\$P_B\(A\) = /g, '$P(A \\mid B) = '], [/\$P_\{\\overline\{B\}\}\(A\)/g, '$P(A \\mid \\overline{B})'],
        [/<b>Abhängig:<\/b> \$B\$ verändert die Wahrscheinlichkeit von \$A\$ nach (oben|unten)\./g,
            (m, d) => '<b>Afhankelijk:</b> $B$ maakt de kans op $A$ ' + (d === 'oben' ? 'groter' : 'kleiner') + '.'],
        // zufallsgroesse: money the Dutch way, the sign in front with a no-break space: "1,75 €" → "€ 1,75", "-0,25 €" → "€ -0,25"
        [/(^|[^\d.,])([-−]?\d+(?:,\d+)?) €/g, '$1€ $2'],
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$) € pro Spiel\./g,
            (m, w, x) => ' · Op de lange duur <b>' + (w === 'verlierst' ? 'verlies' : 'win') + '</b> je gemiddeld € ' + x + ' per spel.'],
        // bernoulli-baum: "Pfade mit genau 2 Treffern: …" → "Routes met precies 2 successen: …"
        [/Pfade mit genau (\d+) Treffern: /g, (m, k) => 'Routes met precies ' + k + (k === '1' ? ' succes: ' : ' successen: ')],
        // bernoulli-baum: the letters of the tree T/N (Treffer/Niete) → S/M (succes/mislukking), only inside this tree, so the
        // letters of the urn trees stay
        [/^(<svg class="st-tree"[^>]*aria-label="Baumdiagramm einer Bernoulli-Kette">)([\s\S]*)$/, (m, head, body) => head + body
            .replace(/(font-weight:700">)([TN])(<\/text>)/g, (x, a, l, b) => a + (l === 'T' ? 'S' : 'M') + b)
            .replace(/(<text x="10" y="20">)([TN]+)(<\/text>)/g, (x, a, k, b) => a + k.replace(/[TN]/g, l => (l === 'T' ? 'S' : 'M')) + b)],
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // urne: the examples with their numbers (singular for 1)
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, (m, k, n) => 'een cijferslot met ' + k + (k === '1' ? ' wieltje' : ' wieltjes') + ' van elk ' + n + ' cijfers'],
        [/(\d+) Personen stellen sich in eine Reihe/g, (m, n) => n + (n === '1' ? ' persoon gaat' : ' personen gaan') + ' in een rij staan'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, (m, k, n, p) => 'een podium: ' + k + ' van ' + n + ' deelnemers ' + (p === '1' ? 'op plaats 1' : 'op de plaatsen 1 tot en met ' + p)],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, 'Lotto: $1 uit $2 getallen, de volgorde van de trekking telt niet'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, (m, k, n) => k + (k === '1' ? ' bolletje' : ' bolletjes') + ' ijs uit ' + n + ' smaken, een smaak mag vaker voorkomen'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\./g, '$1 mogelijkheden zijn te veel om op te sommen.'],
        // pascal: "$, denn $2$ auswählen heißt $3$ weglassen."
        [/\$, denn \$(\d+)\$ auswählen heißt \$(\d+)\$ weglassen\./g, (m, k, r) => '$, want $' + k + '$ kiezen betekent $' + r + '$ weglaten.'],
        // book nl-7 mathefos12-nl:
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
