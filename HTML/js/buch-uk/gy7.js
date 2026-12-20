/* js/buch-uk/gy7.js — Ukrainian for the widgets of js/buch-gy7.js.
 * Loaded by the Ukrainian editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy7.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy7', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // prozent7 (Grundwert = ціле G, Prozentwert = частина W, Prozentsatz = відсоток p %, terminolohiia uk-3; the sentences with numbers are rules)
        'Grundwert $G$': 'Ціле $G$', 'Prozentsatz $p\\,\\%$': 'Відсоток $p\\,\\%$', 'Änderung um': 'Зміна на',
        'Danach um denselben Prozentsatz zurück': 'Потім назад на той самий відсоток', 'Balken vor und nach der Änderung': 'Смуги до і після зміни',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'Три основні задачі:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$',
        'Neuer Wert:': 'Нове значення:',
        // diagramm7 (стовпчаста / лінійна / кругова діаграма; the class election with Ukrainian names)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Як ти добираєшся до школи? Опитування в класі', 'Antworten': 'Відповіді', 'zu Fuß': 'пішки',
        'Fahrrad': 'велосипед', 'Bus, Bahn': 'автобус, поїзд', 'Auto': 'автомобіль', 'Klassensprecherwahl: Stimmen': 'Вибори старости класу: голоси', 'Stimmen': 'Голоси',
        'Anna': 'Анна', 'Ben': 'Богдан', 'Cem': 'Семен', 'Dana': 'Дарина',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'Висота соняшника, виміряна щотижня',
        'Säulendiagramm': 'Стовпчаста діаграма', 'Liniendiagramm': 'Лінійна діаграма', 'Kreisdiagramm': 'Кругова діаграма', 'Diagramm': 'Діаграма',
        'Woche': 'Тиждень', 'Winkel': 'Кут', 'Anteil': 'Частка', 'weniger': 'менше', 'mehr': 'більше', 'cm': 'см',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Лінійна діаграма тут не підходить: категорії не мають порядку, і між ними немає проміжних значень.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Кругова діаграма тут не підходить: вона показує частки одного цілого. Висоти за окремі тижні разом не утворюють змістовного цілого.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Лінійна діаграма підходить: вона показує, як величина змінюється з часом.',
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // prozent7: the check and the way back
        ['Probe: $', 'Перевірка: $'], ['Zurückrechnen auf den Grundwert: $', 'Назад до цілого: $'],
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // prozent7: the hundred square, the bars, the values (G, W, p %), increase and decrease "на" / "до", the way back
        [/(\d+) von 100 Feldern/g, '$1 зі 100 клітинок'],
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => 'Поле зі 100 клітинок, зафарбовано ' + n + (s ? ', і смуга відсотків' : '')],
        [/>vorher 100 % · /g, '>було 100 % · '], [/>nachher (\d+) % · /g, '>стало $1 % · '], [/>zurück (\d+) % · /g, '>назад $1 % · '],
        [/Grundwert \$G = ([^$]+)\$ · Prozentsatz \$p\\,\\% = ([^$]+)\$/g, 'Ціле $$G = $1$$ · відсоток $$p\\,\\% = $2$$'],
        [/Prozentwert (<span class="g-lam">)\$W = (\d+)\\,\\% \\text\{ von \} /g, 'Частина $1$$W = $2\\,\\% \\text{ від } '],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$/g, (m, k, a, b) =>
            (k === 'Steigerung' ? 'Підвищення' : 'Зниження') + ' на $' + a + '\\,\\%$ означає ' + (k === 'Steigerung' ? 'підвищення' : 'зниження') +
            ' <b>до</b> $' + b + '\\,\\%$. Множник дорівнює $'],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'Потім ' + (v === 'senken' ? 'знизити' : 'підвищити') + ' на $' + p + '\\,\\%$: '],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            'Це <b class="g-warn">не</b> старе значення! Другі $$$1\\,\\%$$ беруть від іншого цілого.'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Як ти добираєшся до школи? Опитування в класі',
            'Klassensprecherwahl: Stimmen': 'Вибори старости класу, голоси', 'Höhe einer Sonnenblume, jede Woche gemessen': 'Висота соняшника, виміряна щотижня' }[t] || t) +
            ': ' + ({ Säulendiagramm: 'стовпчаста діаграма', Liniendiagramm: 'лінійна діаграма', Kreisdiagramm: 'кругова діаграма' }[c])],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g, (m, n, u) => 'Разом: ' + n + ' ' +
            (u === 'Antworten' ? BuchUK.plural(n, 'відповідь', 'відповіді', 'відповідей') : BuchUK.plural(n, 'голос', 'голоси', 'голосів')) +
            ' = 100 % = 360°. На круговій діаграмі 1 % відповідає рівно 3,6°.'],
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ]
});
