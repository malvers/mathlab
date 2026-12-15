/* js/buch-tr/gy7.js — Turkish for the widgets of js/buch-gy7.js.
 * Loaded by the Turkish editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('gy7', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // the solids of BODY and the 3D stage; "Würfel" (the cube) is a rule below, tied to the markup of the widgets: in other
        // books "Würfel" is the die (js/buch-tr/stochastik.js, gy6.js zufall6)
        'Quader': 'Dikdörtgenler prizması', 'Dreiecksprisma': 'Üçgen prizma', 'Sechseckprisma': 'Altıgen prizma', 'Quadratische Pyramide': 'Kare piramit',
        'Quadr. Pyramide': 'Kare piramit', 'Dreieckspyramide': 'Üçgen piramit', 'Pyramidenstumpf': 'Kesik piramit', 'Tetraeder': 'Tetrahedron',
        'Oktaeder': 'Oktahedron', 'Dodekaeder': 'Dodekahedron', 'Ikosaeder': 'İkosahedron', 'Körper in 3D': '3B cisim', 'Ziehen zum Drehen': 'Döndürmek için sürükle',
        // book tr-11 mathegy7-tr:
        // titelbildgy7
        'Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl':
            'Kapak resmi: çapı üzerinde dik üçgen bulunan bir çember, eğik görünümde bir piramit, bir ikosahedron, bir daire grafiği ve bir sayıyla onun toplamaya göre tersini gösteren bir sayı doğrusu',
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book tr-11 mathegy7-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB, as gy6.js): the division sign ÷ in the formulas the widgets write ("3{,}6 : 0{,}4", "(-12) : 4")
        [/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '],
        // the cube of BODY: the button of faltnetz7 (followed by the next solid, never by the wheel of gy6.js zufall6, where it is the die),
        // the name in bold before the counts ("<b>Würfel</b> · Ecken", "<b>Würfel</b>: 6 Vierecke") - a parked word of another module too
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(?=<\/button><button type="button" data-v="(?:quader|oktaeder)">)/g, '$1Küp'],
        [/<b>Würfel<\/b>(?= · Ecken|: )/g, '<b>Küp</b>'],
        // book tr-11 mathegy7-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ]
});
