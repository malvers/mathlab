/* js/buch-tr/os6.js — Turkish for the widgets of js/buch-os6.js.
 * Loaded by the Turkish editions right after js/buch-os6.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os6', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // TANS (tangramos6): the names of the seven tans (as gy6 says Kare, Paralelkenar)
        'großes Dreieck': 'büyük üçgen', 'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen', 'Quadrat': 'Kare', 'Parallelogramm': 'Paralelkenar',
        // book tr-14 mathe5-tr:
        // wuerfelbauos6: a solid of unit cubes (yapı planı, önden / sağdan görünüm; hacim, yüzey alanı)
        'Treppe': 'Merdiven', 'Turm': 'Kule', 'Mauer': 'Duvar', 'Selbst bauen': 'Kendin yap', 'Körper': 'Cisim', 'vorne': 'ön',
        'Körper aus Würfeln im Schrägbild': 'Küplerden oluşan cismin eğik görünümü', 'Bauplan: Draufsicht mit den Höhen': 'Yapı planı: yükseklikleriyle üstten görünüm',
        'Bauplan': 'Yapı planı', 'von vorn': 'önden', 'von rechts': 'sağdan',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            "Yapı planında bir kareye dokun: Sayı, orada üst üste kaç küp durduğunu söyler (3'e kadar, sonra yine 0). Ayrıt uzunluğu 1 cm.",
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book tr-14 mathe5-tr:
        // wuerfelbauos6
        ['</b> Würfel · Volumen $', '</b> küp · hacim $'], ['$ · Oberfläche $', '$ · yüzey alanı $'],
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
    ]
});
