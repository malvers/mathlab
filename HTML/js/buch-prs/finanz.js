/* js/buch-prs/finanz.js — Dari for the widgets of js/buch-finanz.js.
 * Loaded by the Dari editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-5 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('finanz', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins (Zins = ربح, Zinseszins = ربح مرکب, einfache Verzinsung = ربح ساده, Kapital = سرمایه, Zinssatz = نرخ ربح, Laufzeit = مدت)
        'Startkapital $K_0$ in €': 'سرمایهٔ اولیه $K_0$ به یورو', 'Zinssatz $p$': 'نرخ ربح $p$', 'Laufzeit $n$': 'مدت $n$',
        'Jahre': 'سال‌ها', 'Kapital in €': 'سرمایه به یورو', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'سرمایه سال به سال: ربح مرکب و ربح ساده',
        'mit Zinseszins &nbsp;': 'با ربح مرکب &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'ربح ساده (بالای ربح، ربح داده نمی‌شود)',
        'doppeltes Startkapital': 'دو برابر سرمایهٔ اولیه',
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins
        ['Zinseszins: $', 'ربح مرکب: $'], ['Einfache Verzinsung: $', 'ربح ساده: $'],
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins: the slider "20 J." → «20 سال», the gain of the compound interest, the doubling time; money after a formula is یورو
        [/^(\d+) J\.$/, (m, n) => n + ' سال'],
        [/\$ € · Zinseszins bringt <b>([^<]*)<\/b> mehr/g, (m, v) => '$ یورو · ربح مرکب <b>' + v + '</b> بیشتر می‌دهد'],
        [/Verdopplung nach \$n = \\dfrac\{\\ln 2\}\{\\ln q\} \\approx ([^$]*)\$ Jahren \(Faustregel \$72 : p \\approx ([^$]*)\$\)/g,
            (m, a, b) => 'دو برابر شدن بعد از $n = \\dfrac{\\ln 2}{\\ln q} \\approx ' + a + '$ سال (قاعدهٔ سرانگشتی $72 : p \\approx ' + b + '$)'],
        [/\$ €(?=<\/p>| ·)/g, '$$ یورو'],
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ]
});
