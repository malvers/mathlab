/* js/buch-uk/spiele.js — Ukrainian for the widgets of js/buch-spiele.js.
 * Loaded by the Ukrainian editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/spiele.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('spiele', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // the random variables on two dice (RV, the keys of verteilung) and the games of spielstreuung (GAMES); Wappen / Zahl = герб / число
        'Augensumme': 'Сума очок', 'Zufallsgröße': 'Випадкова величина', 'Differenz': 'Різниця', 'Maximum': 'Більше число', 'Anzahl Sechsen': 'Кількість шісток',
        'Glücksrad': 'Колесо фортуни', 'Münzwette': 'Парі на монету', 'Los': 'Лотерейний квиток',
        'Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.': 'Ставка 1 €. Герб: повертають 2 €, число: нічого.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.': 'Ставка 1 €. З імовірністю $\\tfrac{1}{10}$ повертають 10 €, інакше нічого.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.': 'Ставка 1 €. З імовірністю $\\tfrac{1}{100}$ повертають 100 €, інакше нічого.',
        // book uk-2 mathe6-uk:
        // book uk-6 mathe10-uk:
        // verteilung (lb3)
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'Розподіл імовірностей у вигляді стовпчастої діаграми',
        // spielstreuung (lb3): the eight players and their balances
        'Spiel': 'Гра', 'Noch einmal spielen': 'Зіграти ще раз', 'Runde': 'Раунд', 'Kontostand in €': 'Рахунок, €',
        'Kontostände von acht Spielern über hundert Runden': 'Рахунки восьми гравців за сто раундів',
        // fairesspiel (lb3): Pasch = дубль, Einsatz = ставка, Auszahlung = виплата
        'Einsatz $e$': 'Ставка $e$', 'Auszahlung bei Pasch': 'Виплата за дубль', 'Auszahlung bei Summe 7': 'Виплата за суму 7',
        'Fairen Einsatz einstellen': 'Справедлива ставка', '1000 Spiele': '1000 ігор', 'Ergebnis': 'Результат', 'Pasch': 'Дубль', 'Summe 7': 'Сума 7', 'sonst': 'інше',
        'Gewinn $x_i$ in €': 'Виграш $x_i$, €',
        'Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.': 'Запусти гру 1000 разів і порівняй середній виграш із математичним сподіванням.',
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // the sentences of the random variables (RV.say): "$X$ = die Summe der beiden Augenzahlen."
        ['die Summe der beiden Augenzahlen', 'сума чисел, що випали на двох кубиках'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'різниця чисел на двох кубиках: більше мінус менше'],
        ['die größere der beiden Augenzahlen', 'більше з двох чисел, що випали'],
        ['wie viele der beiden Würfel eine Sechs zeigen', 'на скількох із двох кубиків випала шістка'],
        // book uk-2 mathe6-uk:
        // book uk-6 mathe10-uk:
        // verteilung
        ['Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße', '36 результатів двох кубиків зі значенням випадкової величини'],
        ['2. Würfel →', '2-й кубик →'], ['. Tippe auf ein Feld oder einen Wert.', '. Торкнися клітинки або значення.'],
        ['Alle Wahrscheinlichkeiten zusammen ergeben $1$.', 'Сума всіх імовірностей дорівнює $1$.'],
        // spielstreuung (σ = середнє квадратичне відхилення, V(X) → D(X))
        ['Gewinn $X$ pro Spiel: $', 'Виграш $X$ за гру: $'], ['$ € mit $', '$ € з імовірністю $'],
        [' = 0$: Das Spiel ist <b>fair</b>.', ' = 0$: гра <b>справедлива</b>.'],
        ['Standardabweichung $\\sigma = \\sqrt{V(X)} \\approx ', 'середнє квадратичне відхилення $\\sigma = \\sqrt{D(X)} \\approx '],
        ['$ € · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', '$ € · штрихова лінія: $\\pm\\sigma\\sqrt{n}$, після 100 раундів $\\pm '],
        ['Kontostände nach 100 Runden: ', 'Рахунки після 100 раундів: '],
        [' €. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            ' €. Математичне сподівання однакове, але що більше $\\sigma$, то далі одне від одного ті, хто виграв, і ті, хто програв: <b>$\\sigma$ вимірює ризик.</b>'],
        // fairesspiel: the rules of the game (help) and the verdict before " Fair wäre der Einsatz …"
        ['Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.',
            'На шкільному святі кидають два кубики. <b>Дубль</b> (два однакові числа) приносить перший приз, <b>сума очок 7</b> — другий, усе інше — нічого. Ставка в будь-якому разі пропадає.'],
        ['Das Spiel ist <b>fair</b>.', 'Гра <b>справедлива</b>.'],
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // book uk-2 mathe6-uk:
        // book uk-6 mathe10-uk:
        // the expected value M(X) as in the chapter text (German E(X)), in spielstreuung and fairesspiel
        [/\$E\(X\) = /g, '$M(X) = '],
        // verteilung: "· 6 der 36 gleich wahrscheinlichen Ergebnisse gehören dazu." (no verb agreement with the number)
        [/ · (\d+) der 36 gleich wahrscheinlichen Ergebnisse gehören dazu\./g, ' · Рівноймовірних результатів, що сюди належать: $1 із 36.'],
        // fairesspiel: the verdict, the fair stake and the simulation
        [/Für die Spielerin oder den Spieler <b>(un)?günstig<\/b>: Die Klasse (verdient|verliert) im Mittel ([-\d,]+) € pro Spiel\./g,
            (m, un, v, x) => 'Для гравчині чи гравця це <b>' + (un ? 'невигідно' : 'вигідно') + '</b>: клас у середньому ' + (v === 'verdient' ? 'заробляє' : 'втрачає') + ' ' + x + ' € за гру.'],
        [/ Fair wäre der Einsatz \$e = /g, ' Справедливою була б ставка $e = '],
        [/Gespielt: ([\d.]+) Spiele, mittlerer Gewinn <b>([^<]*) €<\/b> pro Spiel \(Erwartungswert ([^)]*) €\)\./g,
            (m, n, g, e) => 'Зіграно ігор: ' + n.replace(/\./g, '\u202f') + ', середній виграш <b>' + g + ' €</b> за гру (математичне сподівання ' + e + ' €).'],
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
