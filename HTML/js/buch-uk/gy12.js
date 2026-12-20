/* js/buch-uk/gy12.js — Ukrainian for the widgets of js/buch-gy12.js.
 * Loaded by the Ukrainian editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy12.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy12', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book uk-17 mathe13lk-uk:
        // book uk-21 mathegy12-uk:
        // summen (lb5-2, wb5): Untersumme / Obersumme = нижня / верхня сума (letters U, O kept), Streifen = смуга
        'Rechtecke links': 'Ліві прямокутники', 'Rechtecke rechts': 'Праві прямокутники', 'Rechtecke Mitte': 'Середні прямокутники', 'Trapeze': 'Трапеції',
        'Verfahren': 'Спосіб', 'Näherung': 'Наближення', 'Anzahl der Streifen $n$': 'Кількість смуг $n$', 'Streifen unter einem Funktionsgraphen': 'Смуги під графіком функції',
        // schaetzen (lb6): Stichprobe = вибірка, Stichprobenumfang = обсяг вибірки, Sollwert = номінальне значення (номінал)
        'Stichprobenumfang $n$': 'Обсяг вибірки $n$', 'Neue Stichprobe': 'Нова вибірка', '+1000 Stichproben': '+1000 вибірок', 'Anzahl': 'Кількість',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'Об’єми наповнення у вибірці як точкова діаграма з їхнім середнім і номінальним значенням',
        'Sollwert': 'Номінал', 'ml': 'мл',
        // book uk-23 mathegy12lk-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book uk-17 mathe13lk-uk:
        // book uk-21 mathegy12-uk:
        // summen (lb5-2, wb5)
        ['Untersumme (grün) $U_{', 'Нижня сума (зелена) $U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · верхня сума (червона, над нею) $O_{'], ['$ · Unterschied $', '$ · різниця $'],
        ['Dazwischen liegt immer $', 'Між ними завжди лежить $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.', '$. Що більше смуг, то ближче $U_n$ і $O_n$ одна до одної; їхня спільна границя — інтеграл.'],
        ['$ · genauer Wert $', '$ · точне значення $'], [' (ohne Stammfunktion, nur numerisch)', ' (без первісної, лише чисельно)'],
        ['Hier ist das Verfahren schon exakt.', 'Тут метод уже дає точне значення.'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'Удвічі більше смуг: похибка зменшується приблизно в $'], ['$ kleiner.</p>', '$ раза.</p>'],
        // schaetzen (lb6)
        ['$ ml · $s^2 = ', '$ мл · $s^2 = '], ['$ (wahr: ', '$ (справжнє: '], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$s^2$ з $\\tfrac{1}{n-1}$: $'], ['$, mit $\\tfrac1n$: $', '$, з $\\tfrac1n$: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', 'Ділення на $n$ у середньому дає замале значення — з множником $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'Автомат у середньому наливає $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ мл із середнім квадратичним відхиленням $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ мл. Але контролерка цього не знає: вона оцінює обидва значення за вибіркою.'],
        // book uk-23 mathegy12lk-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book uk-17 mathe13lk-uk:
        // book uk-21 mathegy12-uk:
        // summen: the table head (never a bare word for "Fehler")
        [/<th>Fehler<\/th>/g, '<th>Похибка</th>'],
        // summen (wb5): the method name at the start of the sentence ("Trapeze mit $n = 4$: …")
        [/(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) (?:mit|при) \$n = /g, (m, k) => ({ 'Rechtecke links': 'Ліві прямокутники', 'Rechtecke rechts': 'Праві прямокутники',
            'Rechtecke Mitte': 'Середні прямокутники', 'Trapeze': 'Трапеції' })[k] + ' при $n = '],
        // schaetzen: the list of the sample with its unit and the number of values, the runs (Ukrainian plural), the unit after s
        [/Stichprobe: ([^<]*?) ml(?=<\/p>|$)/g, 'Вибірка: $1 мл'], [/ \((\d+) Werte\)/g, (m, n) => ' (' + n + ' ' + BuchUK.plural(+n, 'значення', 'значення', 'значень') + ')'],
        [/(\$s \\approx [^$]*\$) ml/g, '$1 мл'],
        [/Im Mittel über (\d+) Stichproben: /g, (m, n) => 'У середньому за ' + n + ' ' + BuchUK.plural(+n, 'вибірку', 'вибірки', 'вибірок') + ': '],
        // book uk-23 mathegy12lk-uk:
    ]
});
