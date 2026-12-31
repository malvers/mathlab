/* js/buch-ar/gleichungen.js — Arabic for the widgets of js/buch-gleichungen.js.
 * Loaded by the Arabic editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gleichungen.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gleichungen', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // ungleichung (GY 8): Relationszeichen = إشارة المتباينة, Zahlenstrahl = مستقيم الأعداد, Probe = التحقق
        'Relationszeichen': 'إشارة المتباينة', '$a$ (Zahl vor dem $x$)': '$a$ (العدد قبل $x$)', '$c$ (rechte Seite)': '$c$ (الطرف الأيمن)',
        'Probe': 'التحقق',
        // book ar-6 mathegy7-ar:
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // (end ar-16)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        ['Zahlenstrahl mit der Lösungsmenge', 'مستقيم الأعداد مع مجموعة الحل'],
        ['durch eine negative Zahl: Das Zeichen dreht sich um!', 'على عدد سالب: تنقلب إشارة المتباينة!'],
        ['Zieh die <b>Probe</b> über den Zahlenstrahl. $x = ', 'اسحب <b>التحقق</b> على مستقيم الأعداد. $x = '],
        // book ar-6 mathegy7-ar:
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // (end ar-16)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // ungleichung: the sentences around the parked spans are rules; the solution set stays L = {…} as the German book writes it
        [/<span class="ug-op">heißt \$/g, () => '<span class="ug-op">أي $'],
        [/Das stimmt für jede Zahl: <span class="b-res">/g, () => 'هذا صحيح لكل عدد: <span class="b-res">'],
        [/Das stimmt für keine Zahl: <span class="b-res">/g, () => 'هذا غير صحيح لأي عدد: <span class="b-res">'],
        [/\$ ist <b class="ug-yes">wahr<\/b>: Die Zahl gehört zur Lösungsmenge\./g, () => '$ <b class="ug-yes">صحيحة</b>: العدد ينتمي إلى مجموعة الحل.'],
        [/\$ ist <b class="ug-no">falsch<\/b>: Die Zahl gehört nicht dazu\./g, () => '$ <b class="ug-no">خاطئة</b>: العدد لا ينتمي إليها.'],
        // book ar-6 mathegy7-ar:
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // (end ar-16)
    ]
});
