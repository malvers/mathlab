/* js/buch-tr/integral.js — Turkish for the widgets of js/buch-integral.js.
 * Loaded by the Turkish editions right after js/buch-integral.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package tr2-prep (08.11.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('integral', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book tr-3 mathe13-tr:
        // the cover of the start page (BGY 13)
        'Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade':
            'Kapak resmi: ret bölgeli bir testin histogramı üzerinde çan eğrisi, uzayda normal vektörüyle bir düzlem ve bir doğru',
        // stammfunktion (lb3-1): Stammfunktion = ilkel fonksiyon, Schar = aile, Steigung = eğim
        'Konstante $C$': 'Sabit $C$', 'Schar von Stammfunktionen': 'İlkel fonksiyonlar ailesi', 'Die Funktion f': 'f fonksiyonu',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'Üstte: F + C ilkel fonksiyonları (seçilen parlak). Noktayı sürükle. Altta: f. F\'nin noktadaki eğimi tam olarak f(x₀) fonksiyon değeridir.',
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book tr-3 mathe13-tr:
        // stammfunktion (lb3-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · ilkel fonksiyonlar $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$, çünkü $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', '$x_0 = '], ['$: Steigung von $F$ $= f(', '$ noktasında: $F$\'nin eğimi $= f('], ['$, egal welches $C$.', '$, $C$ ne olursa olsun.'],
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-3 mathe13-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
    ]
});
