/* js/buch-tr/bgy12lk.js — Turkish for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Turkish editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr1-prep (13.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('bgy12lk', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book tr-4 mathe12lk-tr:
        // titelbildbgy12lk: the cover of the start page (BGY 12 Leistungskurs)
        'Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt':
            'Kapak resmi: çubuklarının üzerinde merdiven biçiminde bir dağılım fonksiyonu, değme noktasında yerini teğetine bırakan bir eğri ve ağırlık merkeziyle bir üçgen piramit',
        // verteilungsfunktion (lb1-2): Verteilungsfunktion = dağılım fonksiyonu, Wahrscheinlichkeitsfunktion = olasılık fonksiyonu
        'Gesuchte Wahrscheinlichkeit': 'Aranan olasılık', 'Wahrscheinlichkeitsfunktion als Stabdiagramm': 'Çubuk grafik olarak olasılık fonksiyonu',
        'Verteilungsfunktion als Treppenfunktion': 'Basamak fonksiyonu olarak dağılım fonksiyonu',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book tr-4 mathe12lk-tr:
        // verteilungsfunktion: "$X$ = Anzahl Wappen bei drei Münzwürfen. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', 'üç madeni para atışında tura sayısı'], ['Augenzahl eines Würfels', 'bir zarın üst yüzündeki sayı'],
        ['Gewinn in € (Auszahlung minus 2 € Einsatz)', '€ cinsinden kazanç (ödeme eksi 2 € oyun bedeli)'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '. Üstte olasılık fonksiyonu'], [', unten die Verteilungsfunktion', ', altta dağılım fonksiyonu'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-4 mathe12lk-tr:
    ]
});
