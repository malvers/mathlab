/* js/buch-nl/spiele.js — Dutch for the widgets of js/buch-spiele.js.
 * Loaded by the Dutch editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('spiele', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // the games of spielstreuung (GY 10, OS 10): Münzwette = muntweddenschap, Los = lot; 'Glücksrad' is in js/buch-nl/stochastik.js
        'Münzwette': 'Muntweddenschap', 'Los': 'Lot',
        'Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.': 'Inzet € 1. Kop: € 2 terug, munt: niets.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.': 'Inzet € 1. Met kans $\\tfrac{1}{10}$ krijg je € 10 terug, anders niets.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.': 'Inzet € 1. Met kans $\\tfrac{1}{100}$ krijg je € 100 terug, anders niets.',
        // the random variables on two dice (the keys of verteilung, also read by other widgets): 'Augensumme' is in js/buch-nl/stochastik.js
        'Differenz': 'Verschil', 'Maximum': 'Maximum', 'Anzahl Sechsen': 'Aantal zessen',
        // book nl-12 mathegy8-nl:
        // verteilung (chapter 2.1: two dice; 'Augensumme', 'Zufallsgröße' and the aria label of the bar chart are in js/buch-nl/stochastik.js)
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': 'De 36 uitkomsten van twee dobbelstenen met de waarde van de toevalsvariabele',
        '2. Würfel →': '2e dobbelsteen →',
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // what the random variables on two dice say
        ['die Summe der beiden Augenzahlen', 'de som van de twee aantallen ogen'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'het verschil van de twee aantallen ogen, het grootste min het kleinste'],
        ['die größere der beiden Augenzahlen', 'het grootste van de twee aantallen ogen'], ['wie viele der beiden Würfel eine Sechs zeigen', 'hoeveel van de twee dobbelstenen een zes laten zien'],
        // book nl-12 mathegy8-nl:
        // verteilung: "$X$ = die Summe der beiden Augenzahlen. Tippe auf ein Feld oder einen Wert." (the variables are the nl0 lines)
        ['. Tippe auf ein Feld oder einen Wert.', '. Tik op een vakje of een waarde.'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.', ' van de 36 even waarschijnlijke uitkomsten horen erbij. Alle kansen samen zijn $1$.'],
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-12 mathegy8-nl:
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
