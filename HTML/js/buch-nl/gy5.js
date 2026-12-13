/* js/buch-nl/gy5.js — Dutch for the widgets of js/buch-gy5.js.
 * Loaded by the Dutch editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy5', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // titelbildgy5 (the cover of GY 5)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'Omslag: een balk van eenheidskubusjes, een cirkel met drie achtste, een hoek met een gradenboog, een gespiegelde vlieger, een getallenlijn en Maya-cijfers',
        // stellenwert5: plaatswaardetabel, the groups MLD. MILJOENEN DUIZENDEN EENHEDEN (the column letters are a rule below)
        'MRD.': 'MLD.', 'MILLIONEN': 'MILJOENEN', 'TAUSENDER': 'DUIZENDEN', 'EINER': 'EENHEDEN',
        'Zufallszahl': 'Toevalsgetal', 'Alles auf 0': 'Alles op 0', 'plus': 'plus', 'minus': 'min',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'Tik op ▲ of ▼ om een cijfer te veranderen. Elke plaats is tien keer zoveel waard als de plaats rechts ervan.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'Een natuurlijk getal, geen cijfers achter de komma.',
        // zahlenstrahl5: afronden op tientallen, honderdtallen … (naar boven / naar beneden afronden)
        'Zehner': 'Tientallen', 'Hunderter': 'Honderdtallen', 'Tausender': 'Duizendtallen', 'Zehntausender': 'Tienduizendtallen',
        'Hunderttausender': 'Honderdduizendtallen', 'Millionen': 'Miljoenen', 'Runden auf': 'Afronden op', 'Neue Zahl': 'Nieuw getal', 'Mitte': 'Midden',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'Sleep het punt. Ligt het precies in het midden of rechts daarvan, dan rond je naar boven af, anders naar beneden.',
        // quader5: balk, scheve projectie, uitslag, eenheidskubusjes; the faces of the net; V and O stay (Doc, 29.11.2026: "G M O u bleiben")
        'Schrägbild': 'Scheve projectie', 'Netz': 'Uitslag', 'Einheitswürfel': 'Eenheidskubusjes', 'Ansicht': 'Weergave',
        'Länge a (cm)': 'Lengte a (cm)', 'Breite b (cm)': 'Breedte b (cm)', 'Höhe c (cm)': 'Hoogte c (cm)',
        'hinten': 'achter', 'oben': 'boven', 'vorn': 'voor', 'unten': 'onder', 'links': 'links', 'rechts': 'rechts',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'Tegenover elkaar liggende vlakken hebben dezelfde kleur: ze zijn even groot.',
        'Alle Kanten gleich lang: ein Würfel.': 'Alle ribben even lang: een kubus.',
        // sieb5: de zeef van Eratosthenes, wegstrepen, ontbinding in priemfactoren
        'Nächster Schritt': 'Volgende stap', 'Von vorn': 'Opnieuw',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.': 'Tik op een getal: je ziet al zijn delers en zijn ontbinding in priemfactoren.',
        'Starte das Sieb mit „Nächster Schritt“.': 'Start de zeef met „Volgende stap”.',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': '1 is <b>geen priemgetal</b>: het heeft maar één deler.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': '2 is het eerste priemgetal. Al zijn veelvouden 4, 6, 8, … zijn weggestreept.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': '3 is het volgende priemgetal. Zijn veelvouden 6, 9, 12, … zijn weggestreept.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': '5 is het volgende priemgetal. Weggestreept: 10, 15, 20, …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.': '7 is het volgende priemgetal. Nieuw weggestreept: 49, 77, 91 en de andere veelvouden.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'Klaar! Het volgende getal zou 11 zijn, maar 11 × 11 = 121 ligt al boven 100. Alle overgebleven getallen zijn <b>priemgetallen</b>: het zijn er 25.',
        'Die 1 hat nur sich selbst als Teiler.': '1 heeft alleen zichzelf als deler.',
        'Zerlegung in Primfaktoren': 'Ontbinding in priemfactoren',
        // bruch5: teller, noemer, vereenvoudigen; "erweitern" = teller en noemer met hetzelfde getal vermenigvuldigen (mathegy6-nl)
        'Kreis': 'Cirkel', 'Rechteck': 'Rechthoek', 'Streifen': 'Strook', 'Bild': 'Afbeelding', 'Zähler': 'Teller', 'Nenner': 'Noemer',
        'weniger': 'minder', 'mehr': 'meer', 'Erweitern mit 2': 'Teller en noemer × 2', 'mit 3': '× 3', 'Kürzen': 'Vereenvoudigen',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            'Typ breuken zoals 3/4 of kommagetallen zoals 0,7, ook getallen groter dan 1, tot en met 3.',
        'Zahlenstrahl mit zwei Zahlen': 'Getallenlijn met twee getallen', 'Zahl A': 'Getal A', 'Zahl B': 'Getal B',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'Typ twee getallen tussen 0 en 3, bijvoorbeeld 3/4 of 0,7.',
        // komma5: the reset button (also the "Neu" of later widgets that reset to the start: Opnieuw)
        'Neu': 'Opnieuw',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            'Bij vermenigvuldigen met 10 schuift elk cijfer één plaats naar links, bij delen naar rechts. Kort gezegd: de komma verschuift.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'niet mogelijk: de cijfers zouden uit de tabel vallen.',
        // mittel5: het gemiddelde als eerlijk verdelen
        'Ausgleichen': 'Gelijk maken', 'Neue Werte': 'Nieuwe waarden', 'Säulen mit dem Mittelwert': 'Staven met het gemiddelde',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'Sleep de staven hoger of lager. „Gelijk maken” verdeelt alles eerlijk: elke staaf krijgt evenveel.',
        // winkel5: meten en schatten, benen, tegen de klok in; the kinds of angle are a rule below (inspringende hoek 180°-360°)
        'Messen': 'Meten', 'Schätzen': 'Schatten', 'Modus': 'Modus', 'Deine Schätzung': 'Jouw schatting', 'Schätzung in Grad': 'Schatting in graden',
        'Neuer Winkel': 'Nieuwe hoek', 'Bitte eine Zahl eingeben.': 'Typ een getal.', 'Ausgezeichnet': 'Uitstekend',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            'Sleep aan het eind van het tweede been. Je meet tegen de klok in, vanaf het liggende been.',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': 'Hoe groot is deze hoek? Schat zonder te meten en tik op „Controleren”.',
        // winkelpaare5: overstaande hoeken, nevenhoeken, F-hoeken, Z-hoeken (mathegy6-nl, mathegy7-nl, mathegy8-nl)
        'Scheitelwinkel': 'Overstaande hoeken', 'Nebenwinkel': 'Nevenhoeken', 'Stufenwinkel': 'F-hoeken', 'Wechselwinkel': 'Z-hoeken',
        'Winkelpaar': 'Hoekenpaar', 'Anderes Paar': 'Ander paar', 'h kippen': 'h kantelen',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            'Sleep het punt op de lijn s om hem te draaien. Met „h kantelen” zijn g en h niet meer evenwijdig.',
        'Zwei Geraden g und h, geschnitten von s': 'Twee lijnen g en h, gesneden door s',
        // koord5: assenstelsel, roosterpunten, evenwijdig en loodrecht
        'Geraden ein/aus': 'Lijnen aan/uit', 'Finde den Punkt': 'Zoek het punt', 'Koordinatensystem mit vier Punkten': 'Assenstelsel met vier punten',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            'Sleep de punten. Ze klikken vast op de roosterpunten. Eerst naar rechts (x), dan naar boven (y).',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'g ∥ h: de lijnen zijn <b>evenwijdig</b>, ze snijden elkaar nooit.',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'g ⊥ h: de lijnen staan <b>loodrecht</b> op elkaar.',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'g en h zijn niet evenwijdig en ook niet loodrecht. Probeer ze evenwijdig of loodrecht te zetten.',
        // spiegel5: spiegeling, verschuiving, draaiing om het draaipunt O (German Z, as the centre O of mathegy8-nl), raadsel
        'Spiegelung': 'Spiegeling', 'Verschiebung': 'Verschuiving', 'Drehung': 'Draaiing', 'Rätsel': 'Raadsel', 'Bewegung': 'Beweging',
        'Achse senkrecht': 'As verticaal', 'waagerecht': 'horizontaal', 'schräg': 'schuin', 'Achse': 'As', 'Drehwinkel': 'Draaihoek',
        'Neues Rätsel': 'Nieuw raadsel',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            'Sleep aan de spiegelas. Elk beeldpunt ligt op de loodlijn op de as, even ver ervan af.',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': 'Sleep aan de punt van de pijl: elk punt wordt over dezelfde pijl verschoven.',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': 'Stel de draaihoek in. Er wordt tegen de klok in gedraaid om het punt O.',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': 'Welke beweging brengt de gele figuur op de groene?',
        'Figur und Bildfigur im Koordinatensystem': 'Figuur en beeldfiguur in het assenstelsel',
        'Tippe auf deine Antwort.': 'Tik op je antwoord.',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            'De beeldfiguur is even groot, maar <b>omgeklapt</b>: de omloopzin A → B → C → D draait om.',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': 'Elk punt blijft even ver van O af. De figuur wordt niet omgeklapt.',
        // symmetrie5: patronenwerkplaats
        'Achse waagerecht': 'As horizontaal', 'zwei Achsen': 'twee assen', 'Punkt': 'Punt', 'Symmetrie': 'Symmetrie', 'Leeren': 'Leegmaken',
        'Muster-Werkstatt': 'Patronenwerkplaats',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            'Tik op hokjes om ze te kleuren. De gespiegelde hokjes kleuren vanzelf mee.',
        // rechteck5: oppervlakte A en omtrek u (the German letters stay, said once on the page), splitsen of aanvullen
        'Zusammengesetzte Figur': 'Samengestelde figuur', 'Figur': 'Figuur', 'Zerlegen': 'Splitsen', 'Ergänzen': 'Aanvullen', 'Weg': 'Manier',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': 'Sleep aan het hoekpunt. Een hokje is 1 cm lang en 1 cm breed, dus 1 cm² groot.',
        'Ein Quadrat: alle vier Seiten gleich lang.': 'Een vierkant: alle vier de zijden even lang.',
        'Zerlegen in zwei Rechtecke:': 'Splitsen in twee rechthoeken:',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': 'Aanvullen tot een grote rechthoek en het ontbrekende stuk aftrekken:',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            'Verrassend: de omtrek is even groot als bij de hele rechthoek, omdat de trede net zo lang is als de ontbrekende zijden.',
        // einheiten5: de trap van de eenheden (lengte, massa, tijd, oppervlakte, inhoud); the day stays d
        'Länge': 'Lengte', 'Masse': 'Massa', 'Zeit': 'Tijd', 'Fläche': 'Oppervlakte', 'Volumen': 'Inhoud', 'Größe': 'Grootheid',
        'Wert': 'Waarde', 'von Einheit': 'van eenheid', 'in Einheit': 'naar eenheid',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': 'Typ een getal, bijvoorbeeld 3,5.',
        'Gleiche Einheit, nichts zu tun.': 'Dezelfde eenheid, niets te doen.',
        // zahlschrift5: Egyptisch, Romeins, Maya, tweetallig stelsel
        'Ägypten': 'Egypte', 'Rom': 'Rome', 'Maya': 'Maya', 'Zweiersystem': 'Tweetallig', 'Zahlschrift': 'Getalschrift', 'Zahl': 'Getal',
        'eins weniger': 'een minder', 'eins mehr': 'een meer',
        // linien5: het lijnenbord van Adam Ries met rekenpenningen; leggen, erbij leggen, bundelen
        'erste Zahl': 'eerste getal', 'zweite Zahl': 'tweede getal',
        'Legen': 'Leggen', 'Dazulegen': 'Erbij leggen', 'Bündeln': 'Bundelen', 'Alles bündeln': 'Alles bundelen',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            'Vijf penningen op een lijn worden één penning in het vak erboven, twee penningen in een vak worden één op de volgende lijn. Zo rekende men 500 jaar geleden.',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': 'Alles gebundeld. Nu kun je de uitkomst aflezen.',
        'Rot markiert: Hier muss noch gebündelt werden.': 'Rood gemarkeerd: hier moet nog gebundeld worden.',
        'Linienbrett mit Rechenpfennigen': 'Lijnenbord met rekenpenningen',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // stellenwert5 (the number in words is the nl0 rule)
        ['Als Zehnerbruch: ', 'Als tiendelige breuk: '],
        // zahlenstrahl5 (and rundenos5 of js/buch-os5.js)
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'Bij 5, 6, 7, 8 of 9 rond je <b>naar boven</b> af.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'Bij 0, 1, 2, 3 of 4 rond je <b>naar beneden</b> af.'],
        // quader5 (the nl0 rule has already made "4 · (a + b + c)" into "4 × (a + b + c)")
        ['Alle 12 Kanten zusammen: ', 'Alle 12 ribben samen: '],
        // bruch5: echte / onechte breuk, gemengd getal, kommagetal
        ['Null Teile: der Bruch hat den Wert 0.', 'Nul delen: de breuk heeft de waarde 0.'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', 'Een <b>echte breuk</b>: minder dan een geheel.'],
        ['Genau <b>ein Ganzes</b>.', 'Precies <b>een geheel</b>.'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', 'Een <b>onechte breuk</b>: meer dan een geheel'],
        [', als gemischte Zahl $', ', als gemengd getal $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', 'De breuk kun je niet verder vereenvoudigen.'],
        ['Als Dezimalzahl: ', 'Als kommagetal: '], [' · in Prozent: ', ' · in procenten: '],
        ['Als Dezimalzahl ungefähr ', 'Als kommagetal ongeveer '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. De noemer heeft een andere priemfactor dan 2 en 5, daarom houdt het kommagetal niet op.'],
        // bruchstrahl5
        ['$ und $', '$ en $'], ['Jetzt vergleicht man nur die Zähler: ', 'Nu vergelijk je alleen de tellers: '],
        ['Als Dezimalzahlen: ', 'Als kommagetallen: '], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. Verder naar rechts op de getallenlijn betekent groter.'],
        // mittel5
        ['Mittelwert', 'Gemiddelde'], ['Summe: ', 'Som: '], ['Geteilt durch die Anzahl: ', 'Gedeeld door het aantal: '],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', 'Wat boven de lijn uitstak (grijs gestippeld), vult precies de gaten (geel).'],
        // winkel5
        ['Deine Schätzung: ', 'Jouw schatting: '],
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            'Overstaande hoeken liggen bij hetzelfde snijpunt tegenover elkaar. Ze zijn <b>altijd even groot</b>.'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            'Nevenhoeken liggen bij hetzelfde snijpunt naast elkaar en vormen samen een gestrekte hoek: samen zijn ze <b>altijd 180°</b>.'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            'F-hoeken liggen bij verschillende snijpunten aan dezelfde kant van s en aan dezelfde kant van de lijnen. '],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            'Z-hoeken liggen bij verschillende snijpunten aan verschillende kanten van s en tussen de lijnen. '],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', 'Bij <b>evenwijdige</b> lijnen zijn ze <b>even groot</b>.'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', 'Omdat g en h <b>niet evenwijdig</b> zijn, zijn ze niet even groot.'],
        // koord5
        ['Getroffen! A liegt auf ', 'Raak! A ligt op '], ['<b>Aufgabe:</b> Zieh A auf den Punkt ', '<b>Opdracht:</b> sleep A naar het punt '],
        // spiegel5
        ['Spiegelachse ', 'Spiegelas '], ['schräg durch ', 'schuin door '],
        ['Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.',
            'Tip: is de figuur omgeklapt, dan is het een spiegeling. Wijzen alle zijden dezelfde kant op als eerst, dan is het een verschuiving.'],
        // einheiten5
        ['Rechnung: ', 'Berekening: '],
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.', 'De trap af naar de kleinere eenheid: het getal wordt groter, je <b>vermenigvuldigt</b>.'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.', 'De trap op naar de grotere eenheid: het getal wordt kleiner, je <b>deelt</b>.'],
        ['Bei Flächen ist die Umrechnungszahl immer 100.', 'Bij oppervlaktematen is het omrekengetal altijd 100.'],
        ['Bei Volumen ist die Umrechnungszahl immer 1000.', 'Bij inhoudsmaten is het omrekengetal altijd 1000.'],
        ['Achtung: Bei der Zeit gibt es keine Zehnerschritte.', 'Let op: bij tijd zijn er geen stappen van 10.'],
        // zahlschrift5: the Egyptian signs streep, boog, touw, lotusbloem (as the chapter K)
        ['Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.',
            'Elk teken schrijf je zo vaak op als het nodig is. De volgorde maakt niet uit, een nul heb je niet nodig. Streep 1, boog 10, touw 100, lotusbloem 1000.'],
        ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.',
            'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Staat een kleiner teken vóór een groter, dan trek je het af: IV = 4, XC = 90, CM = 900.'],
        ['Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.',
            'De Maya\'s telden met twintigen. Punt = 1, streep = 5. Van onder naar boven is elk niveau twintig keer zoveel waard. Voor een leeg niveau hadden ze een teken voor nul, de schelp.'],
        ['Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.',
            'In het tweetallig stelsel zijn er alleen de cijfers 0 en 1. Elke plaats is twee keer zoveel waard als de plaats rechts ervan. Zo rekenen computers.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // the numbers in words of the helper wort() (stellenwert5), as Dutch writes them (Taalunie): one word up to
        // "duizend", a space after "duizend", "miljoen" and "miljard" apart (vier miljoen zevenhonderdachtendertigduizend
        // tweehonderdzestien), the diaeresis in tweeëntwintig, drieëntwintig; a decimal number is read digit by digit after
        // "komma" (drie komma nul vier zeven), as the German widget does; read from the number above the words
        ...(() => {
            const U = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien',
                'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
            const T = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
            const u100 = n => n < 20 ? U[n] : (n % 10 ? U[n % 10] + (n % 10 === 2 || n % 10 === 3 ? 'ën' : 'en') : '') + T[Math.floor(n / 10)];
            const u1000 = n => (n >= 100 ? (n >= 200 ? U[Math.floor(n / 100)] : '') + 'honderd' : '') + (n % 100 ? u100(n % 100) : '');
            const words = n => {
                if (!n) return 'nul';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(u1000(g[3]) + ' miljard');
                if (g[2]) p.push(u1000(g[2]) + ' miljoen');
                if (g[1]) p.push((g[1] === 1 ? '' : u1000(g[1])) + 'duizend');
                if (g[0]) p.push(u1000(g[0]));
                return p.join(' ');
            };
            const soft = s => s.replace(/honderd(?=[a-zë])/g, 'honderd­').replace(/([a-zë])duizend/g, '$1­duizend');
            const num = s => +s.replace(/[\s. ]/g, '');
            const G = '\\d[\\d\\u202f ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + soft(words(num(n)))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(','), d = f.replace(/0+$/, '');
                    return a + n + b + 'Je zegt: ' + words(num(i)) + (d ? ' komma ' + d.split('').map(c => U[+c]).join(' ') : '');
                }],
            ];
        })(),
        // × for the product in the plain text of the widgets (Dutch primary school and brugklas, as the geometrie rule for
        // \cdot): "2 · 3 · 5", "4 · (a + b + c)"; a dot between a number and a capital letter stays (the Roman line "M = 1000 · D = 500")
        [/(\d|\)) · (?=[\d(])/g, '$1 × '],
        // points in the plain text of the widgets (koord5, spiegel5): A(2 | 1) → A(2, 1), with a decimal comma A(1,5; 2), as Dutch
        // schools write them (the TeX points $P(2 \mid 3)$ are the rule of js/buch-nl.js)
        [/\(([-−]?\d+(?:,\d+)?) \| ([-−]?\d+(?:,\d+)?)\)/g, (m, x, y) => '(' + x + (/,/.test(x + y) ? '; ' : ', ') + y + ')'],
        // × also after a unit ("5 cm · 4 cm" in rechteck5) and at the start of a label ("· 1000" on the steps of einheiten5)
        [/(\d (?:mm|cm|dm|m|km)[²³]?) · (?=\d)/g, '$1 × '], [/(<text[^>]*>)· (?=\d)/g, '$1× '],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // stellenwert5: the column letters of the plaatswaardetabel, E T H for eenheden, tientallen, honderdtallen, D TD HD for
        // the thousands, M TM HM for the millions, Mld (German Mrd); in the table with a comma (stellenwert5 dezimal, komma5)
        // t h d for tienden, honderdsten, duizendsten - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'Mld', HM: 'HM', ZM: 'TM', M: 'M', HT: 'HD', ZT: 'TD', T: 'D', H: 'H', Z: 'T', E: 'E' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">[\s\S]*?<\/table>/g, t => {
            const P = { ZT: 'TD', T: 'D', H: 'H', Z: 'T', E: 'E', z: 't', h: 'h', t: 'd' };
            return t.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/Das sind (\d+) Stellen\./, 'Dat zijn $1 cijfers.'], [/Das ist 1 Stelle\./, 'Dat is 1 cijfer.'],
        // zahlenstrahl5
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'Afgerond op ' +
            ({ 'Zehner': 'tientallen', 'Hunderter': 'honderdtallen', 'Tausender': 'duizendtallen', 'Zehntausender': 'tienduizendtallen',
                'Hunderttausender': 'honderdduizendtallen', 'Millionen': 'miljoenen' })[p] + '. Het cijfer rechts daarvan beslist: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, 'Getallenlijn met het getal $1 tussen $2 en $3'],
        // quader5: the aria label, the layers of unit cubes (after the nl0 rule: "3 × 3")
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'Balk van $1 bij $2 bij $3'],
        [/(\d+) Schicht(?:en)? mit je (\d+) [·×] (\d+) = (\d+) Würfeln\./g, (m, c, a, b, n) => c + (c === '1' ? ' laag van ' : ' lagen van elk ') + a + ' × ' + b + ' = ' + n + ' kubusjes.'],
        // sieb5: the divisors of the tapped number, "N is een priemgetal"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, (m, n, l, k) => '<b>Delers van ' + n + ':</b> ' + l + ' (' + k + (k === '1' ? ' deler' : ' delers') + ')'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 is een priemgetal</span>: precies twee delers, 1 en $2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => 'De breuk ' + z + '/' + n + ' als ' +
            ({ 'Kreis': 'cirkel', 'Streifen': 'strook', 'Rechteck': 'rechthoek' })[f]],
        [/, genau (\d+) Ganze\./, ', precies $1 gehelen.'],
        [/Kürzen mit (\d+) ergibt /, 'Teller en noemer gedeeld door $1 geeft '],
        // bruchstrahl5
        [/Auf denselben Nenner (\d+) gebracht: /, 'Gelijknamig gemaakt, met noemer $1: '],
        // komma5: × on the multiplication buttons ("· 10"); the line "24,5 · 10 =" gets its × from the nl0 rule
        [/(<button type="button" class="b-btn" data-o="m" data-k="\d+">)· /g, '$1× '],
        // winkel5: the kinds of angle (scherpe, rechte, stompe, gestrekte, inspringende, volle hoek; nulhoek)
        ...(() => {
            const K = { 'Nullwinkel': 'nulhoek', 'spitzer Winkel': 'scherpe hoek', 'rechter Winkel': 'rechte hoek', 'stumpfer Winkel': 'stompe hoek',
                'gestreckter Winkel': 'gestrekte hoek', 'überstumpfer Winkel': 'inspringende hoek', 'Vollwinkel': 'volle hoek' };
            const KS = Object.keys(K).join('|');
            return [
                [new RegExp('<p>Ein <b>(' + KS + ')</b>(: )?'), (m, k, c) => '<p>Een <b>' + K[k] + '</b>' + (c ? ': ' : '')],
                [new RegExp('Es ist ein (' + KS + ')\\.'), (m, k) => 'Het is een ' + K[k] + '.'],
            ];
        })(),
        [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./,
            'Tip voor het meten: meet wat er tot de volle hoek ontbreekt, $1°, en reken 360° − $2°.'],
        [/, nur (\d+)° daneben!/, ', maar $1° ernaast!'], [/Gut, (\d+)° daneben\./, 'Goed, $1° ernaast.'],
        [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, '$1° ernaast. Vergelijk met 90° en 180°: waar ligt de hoek daartussen?'],
        [/^Winkel von (\d+) Grad$/, 'Hoek van $1 graden'],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'g en h zijn ' + (n ? 'niet evenwijdig.' : 'evenwijdig.')],
        // koord5
        [/<\/span> geht durch A und B, (<span[^>]*>h<\/span>) durch C und D\./, '</span> gaat door A en B, $1 door C en D.'],
        // spiegel5: the steps of a translation, the draaipunt O (the label Z of this widget only: cyan, 13px), the quiz answer
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, a, lr, b, du) => 'Elk punt gaat ' + a + ' naar ' +
            (lr === 'links' ? 'links' : 'rechts') + ' en ' + b + ' naar ' + (du === 'oben' ? 'boven' : 'beneden') + '.'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, 'Draaiing om O$1 over $2°.'],
        [/(<text class="g-pt"[^>]*style="fill:#7fd8ee;font-size:13px">)Z(<\/text>)/g, '$1O$2'],
        [/(Richtig, es ist|Nicht ganz\. Es ist) eine (Spiegelung|Verschiebung|Drehung)\./, (m, p, k) => (p[0] === 'R' ? 'Goed, het is een ' : 'Niet helemaal. Het is een ') +
            ({ 'Spiegelung': 'spiegeling', 'Verschiebung': 'verschuiving', 'Drehung': 'draaiing' })[k] + '.'],
        // symmetrie5: the colours
        [/^Farbe (\d)$/, 'Kleur $1'],
        // rechteck5: the rows of unit squares, the total, the aria label
        [/Das ist 1 Reihe mit (\d+) Kästchen\./, (m, k) => 'Dat is 1 rij met ' + k + (k === '1' ? ' hokje.' : ' hokjes.')],
        [/Das sind (\d+) Reihen mit je (\d+) Kästchen\./, (m, r, k) => 'Dat zijn ' + r + ' rijen met elk ' + k + (k === '1' ? ' hokje.' : ' hokjes.')],
        [/<p>Zusammen (\d+) cm²/, '<p>Samen $1 cm²'],
        [/^Rechteck aus (\d+) Einheitsquadraten$/, (m, n) => 'Rechthoek van ' + n + (n === '1' ? ' eenheidsvierkantje' : ' eenheidsvierkantjes')],
        // einheiten5: the aria label of the stairs
        [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) => 'Trap van de eenheden voor ' +
            ({ 'Länge': 'lengte', 'Masse': 'massa', 'Zeit': 'tijd', 'Fläche': 'oppervlakte', 'Volumen': 'inhoud' })[k]],
        // zahlschrift5: the aria label
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) => 'Het getal ' + v + ' in ' +
            ({ aegypten: 'Egyptische cijfers', rom: 'Romeinse cijfers', maya: 'Maya-cijfers', binaer: 'het tweetallig stelsel' })[k]],
        // linien5
        [/Fünf Pfennige auf der Linie (\d[\d  ]*) werden zu einem im Feld (\d[\d  ]*)\./, 'Vijf penningen op de lijn $1 worden één in het vak $2.'],
        [/Zwei Pfennige im Feld (\d[\d  ]*) werden zu einem auf der Linie (\d[\d  ]*)\./, 'Twee penningen in het vak $1 worden één op de lijn $2.'],
        [/(\d[\d  ]*) ist gelegt\./, '$1 is gelegd.'],
        [/(\d[\d  ]*) dazugelegt\. Jetzt muss gebündelt werden\./, '$1 erbij gelegd. Nu moet er gebundeld worden.'],
    ]
});
