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
        ['Quader aus Eisen, ', 'Balk van ijzer, '], ['Quader aus Gold, ', 'Balk van goud, '], [' cm mal ', ' cm bij '],
        ['Volumen: $V', 'Inhoud: $V'], ['Masse: $m', 'Massa: $m'],
        ['Dichte von Fichtenholz: $', 'Dichtheid van vurenhout: $'], ['Dichte von Eis: $', 'Dichtheid van ijs: $'], ['Dichte von Aluminium: $', 'Dichtheid van aluminium: $'],
        ['Dichte von Eisen: $', 'Dichtheid van ijzer: $'], ['Dichte von Gold: $', 'Dichtheid van goud: $'],
        ['Die Dichte ist kleiner als die von Wasser ($1', 'De dichtheid is kleiner dan die van water ($1'], ['Die Dichte ist größer als die von Wasser ($1', 'De dichtheid is groter dan die van water ($1'],
        ['$): Der Körper schwimmt.', '$): het voorwerp drijft.'], ['$): Der Körper geht unter.', '$): het voorwerp zinkt.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-16 mathe7-nl:
        // tageszinsos7: the day labels of the strip and the slider value
        [/>(\d+) Tage</g, '>$1 dagen<'], [/>1 Tag</g, '>1 dag<'], [/^(\d+) Tage$/, '$1 dagen'], [/^1 Tag$/, '1 dag'],
    ]
});
