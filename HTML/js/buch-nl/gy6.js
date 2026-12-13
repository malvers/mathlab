/* js/buch-nl/gy6.js — Dutch for the widgets of js/buch-gy6.js.
 * Loaded by the Dutch editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy6', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // titelbildgy6 (the cover of GY 6)
        'Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild':
            'Omslag: een cirkel met drie gekleurde achtsten, de priemgetallen tot 30 als lichtende stippen, een driehoek met zijn drie hoeken en de evenwijdige lijn door de top, een driehoekig prisma in schuin aanzicht',
        // book nl-10 mathegy6-nl:
        // bruchbild6: teller, noemer; "kommagetal" for the German Dezimalzahl
        'Zähler': 'Teller', 'Nenner': 'Noemer', 'Kreis': 'Cirkel', 'Streifen': 'Strook', 'Bild': 'Afbeelding',
        'Der Bruch ist eine natürliche Zahl.': 'De breuk is een natuurlijk getal.',
        'Zähler kleiner': 'Teller kleiner', 'Zähler größer': 'Teller groter', 'Nenner kleiner': 'Noemer kleiner', 'Nenner größer': 'Noemer groter',
        // mengen6: ℕ (with 0, as in Dutch schools) and ℚ⁺ "de gebroken getallen"; the reasons of the twelve numbers
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'Venndiagram: de natuurlijke getallen liggen binnen de gebroken getallen',
        'Richtig.': 'Goed.', 'Noch nicht.': 'Nog niet.', 'Noch einmal': 'Nog een keer',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'Reken de waarde uit: is dat een geheel getal zonder rest?',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'Ligt het getal misschien tussen twee natuurlijke getallen?',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': 'in $\\mathbb{N}$ (en dus ook in $\\mathbb{Q}^+$)',
        'nur in $\\mathbb{Q}^+$': 'alleen in $\\mathbb{Q}^+$',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            '5 is een natuurlijk getal, en elk natuurlijk getal is ook een gebroken getal: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$ ligt tussen 0 en 1. Dat is geen natuurlijk getal.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$ ligt tussen 0 en 1.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. De breuk ziet er alleen anders uit dan de 3.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'Op school hoort de 0 bij de natuurlijke getallen.',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$ ligt tussen 2 en 3.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$ ligt tussen 0 en 1.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. De nul achter de komma verandert niets.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$ ligt tussen 4 en 5.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: de natuurlijke getallen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: de gebroken getallen, dus alle getallen die je als breuk $\\tfrac{p}{q}$ kunt schrijven.<br>Elk natuurlijk getal is ook een gebroken getal: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
        // bruchop6: the four operations ("gedeeld door" as Dutch pupils read ":")
        'plus': 'plus', 'minus': 'min', 'mal': 'keer', 'durch': 'gedeeld door', 'Rechenart': 'Bewerking',
        'Zähler 1': 'Teller 1', 'Nenner 1': 'Noemer 1', 'Zähler 2': 'Teller 2', 'Nenner 2': 'Noemer 2',
        'erster Zähler kleiner': 'eerste teller kleiner', 'erster Zähler größer': 'eerste teller groter',
        'erster Nenner kleiner': 'eerste noemer kleiner', 'erster Nenner größer': 'eerste noemer groter',
        'zweiter Zähler kleiner': 'tweede teller kleiner', 'zweiter Zähler größer': 'tweede teller groter',
        'zweiter Nenner kleiner': 'tweede noemer kleiner', 'zweiter Nenner größer': 'tweede noemer groter',
        'Das Ergebnis wäre kleiner als null.': 'De uitkomst zou kleiner zijn dan nul.',
        'Für das Bild sind die Zahlen zu groß.': 'De getallen zijn te groot voor de afbeelding.',
        'Das Bild zeigt nur Brüche bis 1.': 'De afbeelding laat alleen breuken tot 1 zien.',
        'Mal null ist null.': 'Keer nul is nul.', 'Durch null kann man nicht teilen.': 'Door nul kun je niet delen.',
        '1. Bruch': '1e breuk', '2. Bruch': '2e breuk', 'Ergebnis': 'Uitkomst', 'Grün': 'Groen',
        'Streifenbild der Rechnung': 'De som in stroken', 'Rechteckbild: ein Teil von einem Teil': 'Rechthoek: een deel van een deel',
        'Wie oft passt der zweite Bruch in den ersten?': 'Hoe vaak past de tweede breuk in de eerste?',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': 'Teller keer teller, noemer keer noemer. Vooraf vereenvoudigen scheelt werk.',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': 'Je deelt door een breuk door te vermenigvuldigen met het omgekeerde.',
        // vorrang6: the five sums and the steps (a step after "Nu:" starts in lower case; "Jetzt:" and the steps with a formula are phrases)
        'Punkt vor Strich': '× en : vóór + en −', 'Klammern zuerst': 'Eerst haakjes', 'Mit Komma': 'Met komma',
        'Von links nach rechts': 'Van links naar rechts', 'Rechenvorteil': 'Handig rekenen', 'Aufgabe': 'Som',
        'Nächster Schritt': 'Volgende stap', 'Von vorn': 'Opnieuw', 'Fertig.': 'Klaar.',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': 'Klaar. Met de haakjes komt er iets anders uit dan zonder.',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': 'Klaar. Wie gewoon van links naar rechts rekent, krijgt ten onrechte $6$.',
        'Jetzt die Strichrechnung.': 'de plussom.',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': 'verdeeleigenschap: $\\tfrac25$ buiten de haakjes halen.',
        // probieren6
        'Einsetzen': 'Invullen', 'Alle Werte prüfen': 'Alle waarden controleren',
        'Zahlenstrahl: grün erfüllt, rot nicht': 'Getallenlijn: groen voldoet, rood niet',
        'Passt.': 'Past.', 'Passt nicht.': 'Past niet.',
        'Probe: Einsetzen ergibt eine wahre Aussage.': 'Controle: invullen geeft een ware bewering.',
        'Die linke Seite ist zu klein.': 'Het linkerlid is te klein.', 'Die linke Seite ist zu groß.': 'Het linkerlid is te groot.',
        // pfeile6: Dutch names for the pupils (Lena → Lotte; Max and Tom are Dutch names too), meerduidig / eenduidig / één-op-één
        'Schüler → Vorname': 'Leerling → voornaam', 'Vorname → Schüler': 'Voornaam → leerling', 'Schüler → Sitzplatz': 'Leerling → zitplaats',
        'Zahl → Teiler': 'Getal → delers', 'Zahl → Doppeltes': 'Getal → dubbele', 'Zahl → Rest bei : 3': 'Getal → rest bij : 3',
        'Lena Berg': 'Lotte Bos', 'Tom Klein': 'Tom de Jong', 'Lena Roth': 'Lotte de Wit', 'Max Vogel': 'Max Visser', 'Lena': 'Lotte',
        'Zuordnung': 'Verband', 'Platz 1': 'Plaats 1', 'Platz 2': 'Plaats 2', 'Platz 3': 'Plaats 3', 'Platz 4': 'Plaats 4',
        'Welche Art von Zuordnung ist das?': 'Welke soort verband is dit?',
        'mehrdeutig': 'meerduidig', 'eindeutig': 'eenduidig', 'eineindeutig': 'één-op-één',
        'Richtig:': 'Goed:', 'Nicht ganz.': 'Niet helemaal.',
        // zufall6 (the die and the coin side "Zahl" are rules below: "Würfel" is also the cube, "Zahl" also a number; kop/munt)
        'Münze': 'Munt', 'Glücksrad': 'Rad van fortuin', 'Versuch': 'Poging', 'Kopf': 'Kop', 'Rot': 'Rood', 'Blau': 'Blauw',
        '1-mal': '1 keer', '10-mal': '10 keer', '100-mal': '100 keer', 'Löschen': 'Wissen',
        'Säulendiagramm der relativen Häufigkeiten': 'Staafdiagram van de relatieve frequenties',
        'absolut': 'absoluut', 'relativ': 'relatief', 'in %': 'in %',
        // darstellung6
        'Kerze': 'Kaars', 'Temperatur': 'Temperatuur', 'Fahrradverleih': 'Fietsverhuur', 'Zeile wählen': 'Rij kiezen',
        'Zeit in h': 'Tijd in uur', 'Höhe in cm': 'Hoogte in cm', 'Uhrzeit': 'Tijdstip', 'Temperatur in °C': 'Temperatuur in °C',
        'Leihzeit in h': 'Huurtijd in uur', 'Preis in €': 'Prijs in €',
        'Wortform:': 'In woorden:', 'Tabelle:': 'Tabel:', 'Gleichung:': 'Formule:',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': 'Geen. De temperatuur kun je alleen meten, niet uitrekenen.',
        // proportional6
        'direkt proportional': 'recht evenredig', 'indirekt proportional': 'omgekeerd evenredig', 'keins von beiden': 'geen van beide',
        'Äpfel': 'Appels', 'Kuchen': 'Taart', 'Taxi': 'Taxi', 'Beispiel': 'Voorbeeld',
        'Masse in kg': 'Massa in kg', 'Personen': 'Personen', 'Stück pro Person': 'Stukken per persoon', 'Strecke in km': 'Afstand in km',
        // dreisatz6 (the amounts with their unit, "4 Pumpen", and the arrows "↓ · 5" are rules below)
        'Pumpen': 'Pompen', 'Hefte': 'Schriften', 'Futter': 'Voer', 'Antwort:': 'Antwoord:',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': '3 kg appels kost € 7,50. Hoeveel kost 5 kg?',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': '4 pompen pompen een bassin in 6 uur leeg. Hoe lang doen 3 pompen erover?',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': '5 schriften kosten € 4. Hoeveel kosten 8 schriften?',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': 'Een voorraad voer is genoeg voor 12 konijnen voor 10 dagen. Hoe lang is hij genoeg voor 8 konijnen?',
        '5 kg Äpfel kosten 12,50 €.': '5 kg appels kost € 12,50.', '3 Pumpen brauchen 8 Stunden.': '3 pompen doen er 8 uur over.',
        '8 Hefte kosten 6,40 €.': '8 schriften kosten € 6,40.', 'Für 8 Kaninchen reicht das Futter 15 Tage.': 'Voor 8 konijnen is het voer 15 dagen genoeg.',
        'Schritt 1: Schreib auf, was du weißt.': 'Stap 1: schrijf op wat je weet.', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': 'Stap 3: reken door naar de gevraagde hoeveelheid.',
        // winkelsumme6
        'Dreieck': 'Driehoek', 'Beweisfigur': 'Bewijsfiguur', 'Ansicht': 'Weergave',
        'Dreieck mit seinen Innenwinkeln': 'Driehoek met zijn hoeken',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': 'Driehoek met zijn hoeken en de evenwijdige lijn door C',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            'Sleep aan de hoekpunten. De hoeken veranderen, hun som blijft. De waarden zijn afgerond op hele graden.',
        // konstruktion6: the Dutch congruence cases ZZZ, ZHZ, HZH (Z zijde, H hoek); ZzH = two sides and the angle opposite the larger one (German SsW)
        'sss': 'ZZZ', 'sws': 'ZHZ', 'wsw': 'HZH', 'SsW': 'ZzH', 'www': 'HHH', 'Gegeben': 'Gegeven',
        'Seite $a$': 'Zijde $a$', 'Seite $b$': 'Zijde $b$', 'Seite $c$': 'Zijde $c$',
        'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Winkel $\\beta$': 'Hoek $\\beta$', 'Seite $a$ gegenüber $\\alpha$': 'Zijde $a$ tegenover $\\alpha$',
        'Genau ein Dreieck.': 'Precies één driehoek.', 'Kein Dreieck.': 'Geen driehoek.', 'Zwei Dreiecke.': 'Twee driehoeken.',
        'Unendlich viele Dreiecke.': 'Oneindig veel driehoeken.',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            'De cirkels om $A$ met $r = b$ en om $B$ met $r = a$ snijden elkaar boven $c$ in precies één punt.',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': 'Op het been van $\\alpha$ pas je $b$ af. Het eindpunt is $C$.',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            'De cirkel om $B$ snijdt het been twee keer. De gegevens leggen de driehoek niet vast.',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': 'De zijde $a$ die tegenover de hoek ligt, is de grootste: $a \\geq c$.',
        'Der Kreis berührt den Schenkel nur.': 'De cirkel raakt het been alleen.',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': 'De cirkel om $B$ bereikt het been niet.',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            'Ze hebben allemaal dezelfde vorm, maar verschillende groottes. Drie hoeken leggen geen driehoek vast.',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            'De derde hoek ken je toch al: $\\gamma = 180^\\circ - \\alpha - \\beta$. Er ontbreekt een lengte.',
        // seitenwinkel6
        'Dreieck aus drei Stäben': 'Driehoek van drie stokjes', 'Die Stäbe ergeben kein Dreieck': 'De stokjes vormen geen driehoek',
        // linien6 (Dutch letters: M for the centre of the circumscribed circle, Z for the centroid; rules below)
        'Mittelsenkrechten': 'Middelloodlijnen', 'Winkelhalbierende': 'Bissectrices', 'Höhen': 'Hoogtelijnen', 'Seitenhalbierende': 'Zwaartelijnen', 'Linien': 'Lijnen',
        // flaeche6: vlieger for the German Drachenviereck, basis for the Grundseite
        'Parallelogramm': 'Parallellogram', 'Trapez': 'Trapezium', 'Drachenviereck': 'Vlieger', 'Figur': 'Figuur',
        'Grundseite $g$': 'Basis $g$', 'Höhe $h$': 'Hoogte $h$', 'Seite $a$': 'Zijde $a$', 'Seite $c$': 'Zijde $c$', 'Diagonale $e$': 'Diagonaal $e$', 'Diagonale $f$': 'Diagonaal $f$',
        'Zerlegen und verschieben': 'Knippen en verschuiven',
        // kreisdiagramm6: the survey "hoe kom je naar school?"
        'zu Fuß': 'lopend', 'Fahrrad': 'fiets', 'Bus oder Bahn': 'bus of trein', 'Anteil': 'Deel', 'Winkel': 'Hoek', 'zusammen': 'samen',
        // vierecke6 ("gleichschenkliges" / "Trapez" in two lines keep the Dutch order "gelijkbenig trapezium"; the sentence is a rule below)
        'Quadrat': 'Vierkant', 'Rechteck': 'Rechthoek', 'Raute': 'Ruit', 'Viereck': 'Vierhoek', 'gleichschenkliges': 'gelijkbenig',
        'gleichschenkliges Trapez': 'Gelijkbenig trapezium', 'Haus der Vierecke': 'Huis van de vierhoeken',
        'parallele Seiten': 'evenwijdige zijden', 'gleich lange Seiten': 'even lange zijden', 'rechte Winkel': 'rechte hoeken', 'Symmetrieachsen': 'symmetrieassen',
        'Diagonalen halbieren sich': 'diagonalen delen elkaar middendoor', 'Diagonalen senkrecht': 'diagonalen loodrecht', 'Diagonalen gleich lang': 'diagonalen even lang',
        '2 Paare': '2 paar', '1 Paar': '1 paar', 'alle vier': 'alle vier', 'je zwei gegenüber': 'de overstaande, telkens twee', 'keine nötig': 'niet nodig',
        'keins nötig': 'niet nodig', 'die beiden Schenkel': 'de twee opstaande zijden', 'je zwei benachbarte': 'de aangrenzende, telkens twee',
        'nur eine die andere': 'alleen de ene de andere', 'mindestens 1': 'minstens 1', 'ja': 'ja', 'nein': 'nee',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            'De <b>vierhoek</b> staat helemaal onderaan: hij heeft alleen vier hoekpunten en vier zijden nodig, verder niets.',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            'Tik op een vierhoek in het huis. Wat lager staat, is algemener, wat hoger staat, heeft meer eigenschappen.',
        // prisma6 (scheve projectie = Schrägbild, uitslag = Netz; the letters G, M, O, u stay German as in the book)
        'Dreiecksprisma': 'Driehoekig prisma', 'Quader': 'Balk', 'Trapezprisma': 'Trapeziumprisma', 'Sechseckprisma': 'Zeshoekig prisma',
        'Schrägbild': 'Scheve projectie', 'Netz': 'Uitslag',
        'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Höhe $h$ des Prismas': 'Hoogte $h$ van het prisma',
        // sieb6 and primfaktor6 (ggT = ggd, kgV = kgv)
        'Nächste Primzahl': 'Volgend priemgetal', 'Alle Schritte': 'Alle stappen', 'Von vorn': 'Opnieuw',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': '1 is geen priemgetal: het heeft maar één deler. Tik op „Volgend priemgetal”.',
        'Sieb des Eratosthenes: die Zahlen von 1 bis 100': 'Zeef van Eratosthenes: de getallen van 1 tot en met 100',
        'Vielfache von 2': 'Veelvouden van 2', 'von 3': 'van 3', 'von 5': 'van 5', 'von 7': 'van 7',
        'ggT': 'ggd', 'kgV': 'kgv',
        'Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.': 'Voer voor $a$ een natuurlijk getal van 2 tot 9999 in.',
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book nl-10 mathegy6-nl:
        // flaeche6: the picture's name and the four explanations
        [': zerlegen und verschieben', ': knippen en verschuiven'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.', 'De afgeknipte driehoek schuift naar rechts. Het parallellogram wordt een rechthoek met dezelfde basis en dezelfde hoogte.'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.', 'Een kopie van de driehoek draait om het midden van een zijde. Samen vormen ze een parallellogram. De driehoek is daar de helft van.'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.', 'Een kopie van het trapezium draait om het midden van een opstaande zijde. Samen vormen ze een parallellogram met de basis $a + c$.'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.', 'De vier driehoeken in de vlieger klappen naar buiten. Samen met de vlieger vullen ze de rechthoek uit de twee diagonalen: de vlieger is precies de helft.'],
        // kreisdiagramm6: picture, table head, survey and the angle sentence
        ['Kreisdiagramm: Wie kommst du zur Schule?', 'Cirkeldiagram: hoe kom je naar school?'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', 'Enquête in een klas: hoe kom je naar school?'],
        ['Winkel = Anteil · 360°. ', 'Hoek = deel × 360°. '],
        ['Eine Person entspricht hier $', 'Eén persoon komt hier overeen met $'],
        // bruchbild6 (after the rules: × for the product)
        ['Bruch: $', 'Breuk: $'], ['Dezimalzahl: $', 'Kommagetal: $'], ['Prozent: $', 'Procent: $'],
        ['Der gekürzte Nenner ', 'De vereenvoudigde noemer '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', ' heeft alleen de priemfactoren 2 en 5. Teller en noemer keer $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. Het kommagetal <b>houdt op</b>.'],
        [' enthält den Primfaktor $', ' bevat de priemfactor $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$. De noemer 10, 100, 1000 … maken lukt niet: het kommagetal is <b>repeterend</b>.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ und $5 \\in \\mathbb{N}$", "…, aber $x \\notin \\mathbb{N}$"
        ['$ und $', '$ en $'], [', aber $', ', maar $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$: bij de gebroken getallen lukt deze aftreksom niet. Negatieve getallen leer je in klas 7 kennen.'],
        ['Hauptnenner: $', 'Kleinste gemeenschappelijke noemer: $'], ['$ (das kleinste gemeinsame Vielfache von $', '$ (het kleinste gemeenschappelijke veelvoud van $'],
        ['$ von $', '$ van $'], ['$ Kästchen. Das ist $', '$ hokjes. Dat is $'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$: hoe vaak past niets in iets? Op die vraag is geen antwoord. Door $0$ deel je nooit.'],
        ['$ passt $', '$ past $'], ['$-mal in $', '$ keer in $'],
        // vorrang6 (after the rule × for the product)
        ['<b>Jetzt:</b> ', '<b>Nu:</b> '], ['Punktrechnung zuerst: $', 'eerst de keersom: $'], ['Hauptnenner 4: $', 'gelijknamig maken met noemer 4: $'],
        ['Die Klammer zuerst: $', 'eerst de haakjes: $'], ['Punkt vor Strich: $', 'keer gaat vóór min: $'],
        ['Zwei Punktrechnungen: die linke zuerst. $', 'twee keer- of deelsommen: de linker eerst. $'],
        ['Fertig. Ohne Ausklammern: $', 'Klaar. Zonder buiten haakjes halen: $'], ['$, mehr Arbeit.', '$, meer werk.'],
        // probieren6: "$x = 2$: $… = …$, und $… < …$"
        [', und $', ', en $'], ['Es passen: ', 'Passend: '], ['Bisher passt keiner.', 'Tot nu toe past er geen.'],
        // pfeile6: the labels inside the picture's aria label, the reasons
        ['Pfeildarstellung: ', 'Pijlendiagram: '],
        ['Schüler → Vorname', 'leerling → voornaam'], ['Vorname → Schüler', 'voornaam → leerling'], ['Schüler → Sitzplatz', 'leerling → zitplaats'],
        ['Zahl → Teiler', 'getal → delers'], ['Zahl → Doppeltes', 'getal → dubbele'], ['Zahl → Rest bei : 3', 'getal → rest bij deling door 3'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            'Van elk element links vertrekt precies één pijl, en rechts komt bij elk element precies één pijl aan. Ook terug is het verband eenduidig.'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', 'Van elk element links vertrekt precies één pijl. '],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            '<b>meerduidig:</b> van een element vertrekken meerdere pijlen. <b>eenduidig:</b> van elk element precies één. <b>één-op-één:</b> eenduidig, en ook terug eenduidig.'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            'Relatieve frequentie = absolute frequentie : aantal pogingen. De stippellijn laat de kans zien'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', ' (rood is het halve rad, blauw een derde, groen een zesde)'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '. Hoe meer pogingen, hoe dichter de staven er meestal bij komen.'],
        // darstellung6
        ['Eine Kerze ist 20 cm hoch. Jede Stunde brennt sie 2,5 cm herunter.', 'Een kaars is 20 cm hoog. Elk uur brandt hij 2,5 cm op.'],
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', 'Op een herfstdag wordt elke twee uur de temperatuur gemeten.'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', 'Een fiets huren kost € 3 per uur.'],
        ['Diagramm: ', 'Diagram: '], ['Gewählt: ', 'Gekozen: '],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            'De kaars brandt gelijkmatig op, ook tussen de hele uren. Daarom mag je de punten met een lijn verbinden.'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            'De stippellijn verbindt alleen de meetpunten. Wat er tussendoor gebeurde, weet je niet precies.'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', 'Je betaalt alleen voor hele uren, daarom zijn er alleen losse punten.'],
        // proportional6 (after the rule × for the product)
        ['Graph der Zuordnung ', 'Grafiek van het verband '],
        ['Äpfel: 1 kg kostet 2,50 €', 'Appels: 1 kg kost € 2,50'], ['24 Stück Kuchen werden gerecht verteilt', '24 stukken taart worden eerlijk verdeeld'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', 'Taxi: € 3 instaptarief en € 2 per km'], ['. Zieh den gelben Punkt.', '. Sleep het gele punt.'],
        ['Der Quotient $y : x$ ist immer $2{,}5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            'Het quotiënt $y : x$ is steeds $2{,}5$: <b>recht evenredig</b>. De grafiek is een rechte lijn door de oorsprong.'],
        ['Das Produkt $x \\times y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            'Het product $x \\times y$ is steeds $24$: <b>omgekeerd evenredig</b>. Twee keer zoveel personen, half zoveel taart.'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            'Hoe meer kilometers, hoe duurder. Maar het quotiënt verandert: <b>niet evenredig</b>. De lijn gaat niet door de oorsprong.'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', 'Stap 2: reken terug naar 1. '],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', 'recht evenredig: aan beide kanten reken je met hetzelfde getal.'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            'omgekeerd evenredig: rechts reken je omgekeerd. Van „: 4” links wordt „× 4” rechts.'],
        // winkelsumme6
        ['Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha\'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta\'$ und $\\beta$. ',
            'De stippellijn is evenwijdig aan $\\overline{AB}$. $\\alpha\'$ en $\\alpha$ zijn Z-hoeken bij evenwijdige lijnen, dus even groot. Net zo $\\beta\'$ en $\\beta$. '],
        ['Zusammen mit $\\gamma$ bilden $\\alpha\'$ und $\\beta\'$ einen gestreckten Winkel: $180^\\circ$.', 'Samen met $\\gamma$ vormen $\\alpha\'$ en $\\beta\'$ een gestrekte hoek: $180^\\circ$.'],
        // konstruktion6: the criteria, the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            '<b>Congruentiegeval ZZZ:</b> als twee driehoeken gelijk zijn in alle drie de zijden, dan zijn ze congruent.'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            '<b>Congruentiegeval ZHZ:</b> als twee driehoeken gelijk zijn in twee zijden en de ingesloten hoek, dan zijn ze congruent.'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            '<b>Congruentiegeval HZH:</b> als twee driehoeken gelijk zijn in een zijde en de twee aanliggende hoeken, dan zijn ze congruent.'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            '<b>Congruentiegeval ZzH:</b> als twee driehoeken gelijk zijn in twee zijden en de hoek die tegenover de <b>grootste</b> van die zijden ligt, dan zijn ze congruent.'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', 'De vrije benen van de hoeken snijden elkaar in $C$. '],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '. Voor $\\gamma$ blijft niets over, de benen lopen uit elkaar.'],
        ['$\\alpha + \\beta$ ist schon $', '$\\alpha + \\beta$ is al $'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', 'De cirkels raken elkaar alleen op de langste zijde.'],
        ['Die Kreise treffen sich nicht.', 'De cirkels snijden elkaar niet.'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', 'Alle zijden even lang: alle hoeken $60^\\circ$. '],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            'Twee zijden zijn even lang: de driehoek is gelijkbenig, en de basishoeken zijn even groot.'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            'De twee kortste stokjes zijn samen precies even lang als het langste: ze liggen plat op hem. Dat is geen driehoek.'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', 'De twee kortste stokjes komen niet bij elkaar, hoe je ze ook draait.'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>Driehoeksongelijkheid:</b> twee zijden samen moeten altijd langer zijn dan de derde.'],
        // linien6: the aria label and the explanations (M and Z as in Dutch schools)
        ['Dreieck mit seinen Mittelsenkrechten', 'Driehoek met zijn middelloodlijnen'], ['Dreieck mit seinen Winkelhalbierende', 'Driehoek met zijn bissectrices'],
        ['Dreieck mit seinen Höhen', 'Driehoek met zijn hoogtelijnen'], ['Dreieck mit seinen Seitenhalbierende', 'Driehoek met zijn zwaartelijnen'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            'Elk punt van een middelloodlijn ligt even ver van de twee hoekpunten. Hun snijpunt $M$ ligt even ver van <b>alle drie de hoekpunten</b>: het middelpunt van de omgeschreven cirkel.'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' Bij een stomphoekige driehoek ligt $M$ buiten de driehoek.'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' Bij een rechthoekige driehoek ligt $M$ precies op de langste zijde.'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' Bij een scherphoekige driehoek ligt $M$ binnen de driehoek.'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            'Elk punt van een bissectrice ligt even ver van de twee benen. Hun snijpunt $I$ ligt even ver van <b>alle drie de zijden</b>: het middelpunt van de ingeschreven cirkel. Het ligt altijd binnen de driehoek.'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            'Een hoogtelijn is de loodlijn uit een hoekpunt op de overstaande zijde. De drie hoogtelijnen snijden elkaar in één punt $H$.'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' Bij een stomphoekige driehoek ligt $H$ buiten de driehoek: je moet de zijden verlengen (stippellijn).'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' Bij een rechthoekige driehoek is $H$ het hoekpunt met de rechte hoek.'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            'Een zwaartelijn verbindt een hoekpunt met het midden van de overstaande zijde. Hun snijpunt $Z$ is het zwaartepunt: een driehoek van karton kun je daar op een naaldpunt laten balanceren.'],
        // prisma6: the three result lines (the formula letters stay German), the explanations
        ['Grundfläche $G ', 'Grondvlak $G '], ['\\,\\text{cm}^2$, Umfang der Grundfläche $u ', '\\,\\text{cm}^2$, omtrek van het grondvlak $u '],
        ['Mantel $M = ', 'Manteloppervlakte $M = '], ['Oberfläche $O = ', 'Totale oppervlakte $O = '], ['Volumen $V = ', 'Inhoud $V = '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            'Cavalièreperspectief: het grondvlak ligt voor op ware grootte. De ribben naar achteren lopen onder $45^\\circ$ en zijn half zo lang. Onzichtbare ribben zijn gestippeld.'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            'De uitslag bestaat uit de twee grondvlakken en de mantel. De mantel is een rechthoek: zo breed als de omtrek $u$, zo hoog als $h$.'],
        // sieb6
        ['$ ist größer als 100. Alles, was noch übrig ist, ist eine Primzahl. <b>Fertig: 25 Primzahlen bis 100.</b>', '$ is groter dan 100. Alles wat nog over is, is een priemgetal. <b>Klaar: 25 priemgetallen tot 100.</b>'],
        ['Gefunden: ', 'Gevonden: '], [' Primzahlen. Gestrichen: ', ' priemgetallen. Doorgestreept: '],
        // primfaktor6
        ['Zahl $a$ ', 'Getal $a$ '], ['Zahl $b$ ', 'Getal $b$ '], ['Faktorbaum von ', 'Factorboom van '],
        ['$ ist eine <b>Primzahl</b>.', '$ is een <b>priemgetal</b>.'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            'De ggd bestaat uit de priemfactoren die in <b>beide</b> ontbindingen voorkomen. Het kgv bevat elke priemfactor zo vaak als hij <b>maximaal</b> voorkomt. '],
        ['Damit kürzt man: $', 'Daarmee vereenvoudig je: $'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', 'De twee getallen hebben geen gemeenschappelijke deler behalve 1.'],
        // kreisdiagramm6: the aria labels of the steppers ("zu Fuß kleiner")
        ['zu Fuß größer', 'lopend groter'], ['zu Fuß kleiner', 'lopend kleiner'], ['Fahrrad größer', 'fiets groter'], ['Fahrrad kleiner', 'fiets kleiner'],
        ['Bus oder Bahn größer', 'bus of trein groter'], ['Bus oder Bahn kleiner', 'bus of trein kleiner'], ['Auto größer', 'auto groter'],
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // flaeche6: the figure's name in front of the aria label (the label itself is nl-10)
        ['Parallelogramm: zerlegen und verschieben', 'Parallellogram: knippen en verschuiven'], ['Trapez: zerlegen und verschieben', 'Trapezium: knippen en verschuiven'],
        ['Drachenviereck: zerlegen und verschieben', 'Vlieger: knippen en verschuiven'], ['Dreieck: zerlegen und verschieben', 'Driehoek: knippen en verschuiven'],
        // proportional6 on pages that also load gy7: its money rule writes "€\u00a03" before these phrases run
        ['Ein Fahrrad kostet €\u00a03 pro Stunde Leihzeit.', 'Een fiets huren kost € 3 per uur.'],
        ['Äpfel: 1 kg kostet €\u00a02,50', 'Appels: 1 kg kost € 2,50'], ['Taxi: €\u00a03 Grundgebühr und €\u00a02 pro km', 'Taxi: € 3 instaptarief en € 2 per km'],
        // book nl-17 mathe8-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money with the euro sign in front, as Dutch schools write it ("7,50 €" in a table cell → "€ 7,50")
        [/>(\d+(?:,\d\d)?) €</g, '>€ $1<'],
        // book nl-10 mathegy6-nl:
        // vierecke6: "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …" - Dutch "elk" (het-words) / "elke" (de-words), always "een"
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\.<\/p>/g, (m, s, list) => {
            const N = { 'Quadrat': ['vierkant', 'Elk'], 'Rechteck': ['rechthoek', 'Elke'], 'Raute': ['ruit', 'Elke'], 'Parallelogramm': ['parallellogram', 'Elk'],
                'gleichschenkliges Trapez': ['gelijkbenig trapezium', 'Elk'], 'gleichschenklige Trapez': ['gelijkbenig trapezium', 'Elk'],
                'Drachenviereck': ['vlieger', 'Elke'], 'Trapez': ['trapezium', 'Elk'], 'Viereck': ['vierhoek', 'Elke'] };
            const L = list.split(', ').map(x => { const k = x.replace(/^eine?s? /, ''); return N[k] ? 'een ' + N[k][0] : x; });
            return (N[s] ? N[s][1] : 'Elk') + ' <b>' + (N[s] ? N[s][0] : s) + '</b> is ook ' + (L.length > 1 ? L.slice(0, -1).join(', ') + ' en ' + L[L.length - 1] : L[0]) + '.</p>';
        }],
        // kreisdiagramm6: the two table heads that are not plain words
        [/<th>Anzahl<\/th>/g, '<th>Aantal</th>'], [/<th>Prozent<\/th>/g, '<th>Procent</th>'],
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, 'Afbeelding van de breuk $1/$2'],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, 'Nul stukken van $1 is niets: $$0$$.'],
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>/g, 'Getal $1 van $2: waar hoort <b>'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig\./g, 'Alle getallen zijn ingedeeld, $1 van de $2 meteen bij de eerste poging goed.'],
        [/Alle Zahlen sind einsortiert\./g, 'Alle getallen zijn ingedeeld.'],
        // bruchop6: "Erst gleichnamig machen, dann die Zähler addieren. Der Nenner bleibt."
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)\. Der Nenner bleibt\./g,
            (m, v) => 'Eerst gelijknamig maken, dan de tellers ' + (v === 'addieren' ? 'optellen' : 'aftrekken') + '. De noemer blijft.'],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist\./g, (m, r, x) =>
            'Gezocht zijn alle getallen waarvoor het linkerlid ' + (r === 'kleiner' ? 'kleiner' : 'groter') + ' is dan ' + x + '.'],
        [/Geprüft: (\d+) von (\d+) Werten\. /g, (m, a, b) => (a === '1' ? 'Gecontroleerd: 1 van de ' : 'Gecontroleerd: ' + a + ' van de ') + b + ' waarden. '],
        // pfeile6: the type and the reasons, with the Dutch name of Lena
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)\. /g, (m, k) => 'Het verband is ' +
            ({ 'mehrdeutig': 'meerduidig', 'eindeutig, aber nicht eineindeutig': 'eenduidig, maar niet één-op-één', 'eineindeutig': 'één-op-één' })[k] + '. '],
        [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, (m, x, n) => 'Van „' + ({ 'Lena': 'Lotte' }[x] || x) + '” vertrekken ' + n + ' pijlen.'],
        [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, (m, x, n) =>
            'Maar bij „' + ({ 'Lena': 'Lotte' }[x] || x) + '” komen ' + n + ' pijlen aan, terug is het verband dus niet eenduidig.'],
        // zufall6: the die (the cube of other books has the same word), the coin side "Zahl" (munt), the number of trials
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button><button type="button" data-v="rad">)/g, '$1Dobbelsteen$2'],
        [/(<td>|<text class="d-num"[^>]*>)Zahl(<\/)/g, '$1Munt$2'],
        [/>(\d+) Versuche</g, (m, n) => '>' + n + (n === '1' ? ' poging' : ' pogingen') + '<'],
        // darstellung6: "Gewählt: Uhrzeit 12 → Temperatur 14."
        [/Gewählt: Uhrzeit /g, 'Gewählt: tijdstip '], [/ → Temperatur /g, ' → temperatuur '],
        // dreisatz6: "4 Pumpen" → "4 pompen", "1 Kaninchen" → "1 konijn"; the arrows "↓ · 5" → "↓ × 5"
        [/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage)</g, (m, n, u) => '>' + n + ' ' +
            ({ 'Pumpen': ['pomp', 'pompen'], 'Hefte': ['schrift', 'schriften'], 'Kaninchen': ['konijn', 'konijnen'], 'Tage': ['dag', 'dagen'] })[u][n === '1' ? 0 : 1] + '<'],
        [/(↓ )· (?=\d)/g, '$1× '],
        // konstruktion6: the sentence with the two lengths, the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d,]+) cm lang, die längste ([\d,]+) cm\. /g, 'De twee kortste zijden zijn samen $1 cm lang, de langste $2 cm. '],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => 'Constructie uit ' + ({ sss: 'ZZZ', sws: 'ZHZ', wsw: 'HZH', SsW: 'ZzH', www: 'HHH' })[k]],
        // linien6: the Dutch letters of the points (M centre of the circumscribed circle, Z centroid), the line under the buttons
        [/(r="5.5" fill="#F5C242"\/><text class="g-pt"[^>]*>)([US])(<\/text>)/g, (m, a, p, b) => a + (p === 'U' ? 'M' : 'Z') + b],
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · snijpunt $' +
            ({ U: 'M', I: 'I', H: 'H', S: 'Z' })[p] + '$: ' + ({ 'Umkreismittelpunkt': 'middelpunt omgeschreven cirkel', 'Inkreismittelpunkt': 'middelpunt ingeschreven cirkel',
                'Höhenschnittpunkt': 'hoogtepunt', 'Schwerpunkt': 'zwaartepunt' })[w]],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste\. /g,
            (m, s1, w, s2) => 'Tegenover de <span class="g-lam">langste zijde $' + s1 + '$</span> ligt de <span class="g-lam">grootste hoek $' + w + '$</span>, tegenover de <span class="g-cy">kortste zijde $' + s2 + '$</span> de kleinste. '],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders" - the genitive s is part of the source)
        [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
            ({ 'Dreiecksprisma': 'Driehoekig prisma', 'Quader': 'Balk', 'Trapezprisma': 'Trapeziumprisma', 'Sechseckprisma': 'Zeshoekig prisma' })[k] +
            ' in scheve projectie: grondvlak voor op ware grootte, diepte onder 45 graden en half zo lang'],
        [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) => 'Uitslag van ' +
            ({ 'Dreiecksprisma': 'het driehoekige prisma', 'Quader': 'de balk', 'Trapezprisma': 'het trapeziumprisma', 'Sechseckprisma': 'het zeshoekige prisma' })[k] +
            ': twee grondvlakken en de mantel van rechthoeken'],
        // sieb6: the message after a step (digits and the list vary)
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl\. Gestrichen werden ihre Vielfachen ab \$(\d+) \\(?:cdot|times) (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)\.( Kleinere Vielfache wie \$(\d+)\$ waren schon weg\.)?/g,
            (m, p, a, b, c, n, list, more, w) => 'De $' + p + '$ is niet doorgestreept, dus een priemgetal. Doorgestreept worden de veelvouden vanaf $' + a + ' \\times ' + b + ' = ' + c + '$: ' +
                n + ' getallen (' + list + ').' + (more ? ' Kleinere veelvouden zoals $' + w + '$ waren al weg.' : '')],
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
    ]
});
