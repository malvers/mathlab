/* js/buch-nl/os7.js — Dutch for the widgets of js/buch-os7.js.
 * Loaded by the Dutch editions right after js/buch-os7.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os7', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os7/*)
        // book nl-16 mathe7-nl:
        // tageszinsos7: K, Z, p stay (said once on lb1-2)
        'Kapital $K$': 'Kapitaal $K$', 'Tage $t$': 'Dagen $t$', 'Jahr': 'Jaar', 'Tage': 'dagen', 'Tag': 'dag',
        // quadrantos7
        'keine': 'geen', 'nur P': 'alleen P', 'an der x-Achse': 'in de x-as', 'an der y-Achse': 'in de y-as', 'am Ursprung': 'in de oorsprong', 'Spiegeln': 'Spiegelen',
        // dichteos7 ('Stoff', 'Länge $a$', 'Breite $b$' are in gy7 and gleichungen)
        'Holz': 'Hout', 'Fichtenholz': 'Vurenhout', 'Eis': 'IJs', 'Aluminium': 'Aluminium', 'Eisen': 'IJzer', 'Gold': 'Goud', 'Höhe $c$': 'Hoogte $c$',
        // parkettos7 (the four plain names as in gy7)
        'Dreiecke': 'Driehoeken', 'Quadrate': 'Vierkanten', 'Sechsecke': 'Zeshoeken', 'Fünfecke': 'Vijfhoeken',
        'Parkett': 'Vlakvulling', 'Achtecke und Quadrate': 'Achthoeken en vierkanten', 'Sechsecke und Dreiecke': 'Zeshoeken en driehoeken',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os7/*)
        // book nl-16 mathe7-nl:
        // titelbildos7
        ['Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm', 'Omslag: een honderdveld met 25 lichte hokjes, een vlakvulling van zeshoeken, een getallenlijn van min 3 tot 3, een prisma en een cirkeldiagram'],
        // tageszinsos7
        ['Zinssatz $p\\,\\%$', 'Rentepercentage $p\\%$'],
        ['Zinsjahr mit 360 Tagen, davon ', 'Rentejaar met 360 dagen, waarvan '], [' Tage; Jahreszinsen und Tageszinsen als Säulen', ' dagen; rente per jaar en rente voor deze dagen als staven'],
        ['Jahreszinsen: $Z', 'Rente per jaar: $Z'], ['für $', 'voor $'], ['$ Tage: $Z', '$ dagen: $Z'], ['$ Tag: $Z', '$ dag: $Z'], [' Tage', ' dagen'], [' Tag', ' dag'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.', 'Banken rekenen meestal met een rentejaar van 360 dagen en met 30 dagen per maand. Pas aan het eind wordt op hele centen afgerond.'],
        // quadrantos7
        ['Koordinatensystem mit vier Quadranten, Punkt P(', 'Assenstelsel met vier kwadranten, punt P('], [')$ liegt ', ')$ ligt '], ['auf einer Achse', 'op een as'],
        ['im I. Quadranten', 'in kwadrant I'], ['im II. Quadranten', 'in kwadrant II'], ['im III. Quadranten', 'in kwadrant III'], ['im IV. Quadranten', 'in kwadrant IV'],
        ['Spiegelpunkt: $P', 'Gespiegeld punt: $P'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', 'Bij spiegelen in de x-as krijgt de y-coördinaat het andere toestandsteken.'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', 'Bij spiegelen in de y-as krijgt de x-coördinaat het andere toestandsteken.'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', 'Bij spiegelen in de oorsprong krijgen beide coördinaten het andere toestandsteken.'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).', 'Sleep P. Eerst komt de x-coördinaat (naar rechts of naar links), dan de y-coördinaat (naar boven of naar beneden).'],
        // dichteos7
        ['Quader aus Holz, ', 'Balk van hout, '], ['Quader aus Eis, ', 'Balk van ijs, '], ['Quader aus Aluminium, ', 'Balk van aluminium, '],
        ['Quader aus Eisen, ', 'Balk van ijzer, '], ['Quader aus Gold, ', 'Balk van goud, '], [' cm mal ', ' cm bij '], ['Quader aus ', 'Balk van '], ['Dichte von ', 'Dichtheid van '],
        ['Volumen: $V', 'Inhoud: $V'], ['Masse: $m', 'Massa: $m'],
        ['Dichte von Fichtenholz: $', 'Dichtheid van vurenhout: $'], ['Dichte von Eis: $', 'Dichtheid van ijs: $'], ['Dichte von Aluminium: $', 'Dichtheid van aluminium: $'],
        ['Dichte von Eisen: $', 'Dichtheid van ijzer: $'], ['Dichte von Gold: $', 'Dichtheid van goud: $'],
        ['Die Dichte ist kleiner als die von Wasser ($1', 'De dichtheid is kleiner dan die van water ($1'], ['Die Dichte ist größer als die von Wasser ($1', 'De dichtheid is groter dan die van water ($1'],
        ['$): Der Körper schwimmt.', '$): het voorwerp drijft.'], ['$): Der Körper geht unter.', '$): het voorwerp zinkt.'],
        // parkettos7 (the \cdot of the widget is already \times here: geometrie nl0)
        ['Parkett: Dreiecke', 'Vlakvulling: driehoeken'], ['Parkett: Quadrate', 'Vlakvulling: vierkanten'], ['Parkett: Sechsecke', 'Vlakvulling: zeshoeken'],
        ['Parkett: Fünfecke', 'Vlakvulling: vijfhoeken'], ['Parkett: Achtecke und Quadrate', 'Vlakvulling: achthoeken en vierkanten'], ['Parkett: Sechsecke und Dreiecke', 'Vlakvulling: zeshoeken en driehoeken'],
        ['Parkett: ', 'Vlakvulling: '], ['An einer Ecke: ', 'In één hoekpunt: '],
        ['6 Dreiecke: $', '6 driehoeken: $'], ['4 Quadrate: $', '4 vierkanten: $'], ['3 Sechsecke: $', '3 zeshoeken: $'], ['3 Fünfecke: $', '3 vijfhoeken: $'],
        ['$ – es bleibt eine Lücke von $', '$ – er blijft een gat van $'], ['$. 4 Fünfecke: $', '$. 4 vijfhoeken: $'], ['$, das ist zu viel.', '$, dat is te veel.'],
        ['2 Achtecke und 1 Quadrat: $', '2 achthoeken en 1 vierkant: $'], ['2 Sechsecke und 2 Dreiecke: $', '2 zeshoeken en 2 driehoeken: $'],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            'Een vlakvulling bedekt het vlak zonder gaten en zonder overlap. Dat lukt alleen als de hoeken in elk hoekpunt samen precies $360^\\circ$ zijn. '],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.', 'Met maar één soort regelmatige veelhoeken lukt dat bij driehoeken, vierkanten en zeshoeken.'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', 'Vlakvulling met een vervormde vierkante tegel'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            'Sleep het <b>rode</b> punt: de linkerrand buigt, de rechterrand krijgt precies dezelfde vorm. Sleep het <b>paarse</b> punt: onder- en bovenrand veranderen samen.'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            'Wat aan de ene kant wordt weggehaald, komt er aan de overstaande kant bij. Daarom heeft de tegel altijd dezelfde oppervlakte als het vierkant – en vult hij het vlak zonder gaten.'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'Zo werkte M. C. Escher: hij veranderde randen van een veelhoek, verschoof of draaide de verandering naar een andere rand en tekende in de tegel een dier.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-16 mathe7-nl:
        // tageszinsos7: the day labels of the strip and the slider value
        [/>(\d+) Tage</g, '>$1 dagen<'], [/>1 Tag</g, '>1 dag<'], [/^(\d+) Tage$/, '$1 dagen'], [/^1 Tag$/, '1 dag'],
    ]
});
