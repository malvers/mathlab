/* js/buch-uk/finanz.js — Ukrainian for the widgets of js/buch-finanz.js.
 * Loaded by the Ukrainian editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/finanz.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('finanz', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book uk-3 mathe7-uk:
        // zins (капітал K, відсоткова ставка p, строк n; складні / прості відсотки)
        'Startkapital $K_0$ in €': 'Початковий капітал $K_0$, €', 'Zinssatz $p$': 'Відсоткова ставка $p$', 'Laufzeit $n$': 'Строк $n$',
        'Jahre': 'Роки', 'Kapital in €': 'Капітал, €', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'Капітал рік за роком: складні й прості відсотки',
        'mit Zinseszins &nbsp;': 'зі складними відсотками &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'прості відсотки (на відсотки відсотків не нараховують)',
        'doppeltes Startkapital': 'подвоєний початковий капітал',
        // book uk-4 mathe8-uk:
        // zins (Zinseszins = складні відсотки, einfache Verzinsung = прості відсотки; the letters K_0, p, n, q as in the chapter text)
        'Startkapital $K_0$ in €': 'Початковий вклад $K_0$, €', 'Zinssatz $p$': 'Відсоткова ставка $p$', 'Laufzeit $n$': 'Строк $n$',
        'Jahre': 'Роки', 'Kapital in €': 'Вклад, €', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'Вклад рік за роком: складні й прості відсотки',
        'mit Zinseszins &nbsp;': 'складні відсотки &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'прості відсотки (на відсотки відсотки не нараховують)',
        'doppeltes Startkapital': 'подвоєний початковий вклад',
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-18 mathefos11-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book uk-3 mathe7-uk:
        // zins
        ['Zinseszins: $', 'Складні відсотки: $'], ['Einfache Verzinsung: $', 'Прості відсотки: $'],
        // book uk-4 mathe8-uk:
        // zins
        ['Zinseszins: $', 'Складні відсотки: $'], ['Einfache Verzinsung: $', 'Прості відсотки: $'],
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-18 mathefos11-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book uk-3 mathe7-uk:
        // zins: the slider "20 J." with the Ukrainian plural, the gain of the compound interest, the doubling time (a fraction takes «року»)
        [/^(\d+) J\.$/, (m, n) => n + ' ' + BuchUK.plural(n, 'рік', 'роки', 'років')],
        [/\$ € · Zinseszins bringt <b>([^<]+)<\/b> mehr/g, '$$ € · складні відсотки дають на <b>$1</b> більше'],
        [/Verdopplung nach \$n = (\\dfrac\{\\ln 2\}\{\\ln q\} \\approx )([\d{},]+)\$ Jahren \(Faustregel \$/g, (m, f, v) => 'Подвоєння через $n = ' + f + v + '$ ' +
            (/,/.test(v) ? 'року' : BuchUK.plural(v, 'рік', 'роки', 'років')) + ' (практичне правило $'],
        // book uk-4 mathe8-uk:
        // zins: the slider "20 J.", the gain of the compound interest, the doubling time (через 23,4 року)
        [/^(\d+) J\.$/, '$1 р.'],
        [/ · Zinseszins bringt <b>([^<]*)<\/b> mehr/g, (m, v) => ' · складні відсотки дають на <b>' + v.replace(/(\d)\.(?=\d{3})/g, '$1\u202f') + '</b> більше'],
        [/Verdopplung nach \$n = \\dfrac\{\\ln 2\}\{\\ln q\} \\approx ([^$]*)\$ Jahren \(Faustregel \$72 : p \\approx ([^$]*)\$\)/g,
            'Подвоєння через $$n = \\dfrac{\\ln 2}{\\ln q} \\approx $1$$ року (правило «72»: $$72 : p \\approx $2$$)'],
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-18 mathefos11-uk:
    ]
});
