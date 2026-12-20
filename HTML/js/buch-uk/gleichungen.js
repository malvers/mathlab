/* js/buch-uk/gleichungen.js — Ukrainian for the widgets of js/buch-gleichungen.js.
 * Loaded by the Ukrainian editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gleichungen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gleichungen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // waage (the placeholder; Umformung, Tipp, Zurück are words of js/buch-uk.js)
        'z. B. −3 oder :4 oder −2x': 'напр. −3 або :4 або −2x', 'Anwenden': 'Застосувати', 'Neue Gleichung': 'Нове рівняння',
        // book uk-4 mathe8-uk:
        // waage (Umformung = перетворення; 'Tipp', 'Zurück' are words of js/buch-uk.js)
        'z. B. −3 oder :4 oder −2x': 'напр. −3, :4 або −2x', 'Anwenden': 'Застосувати', 'Neue Gleichung': 'Нове рівняння',
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // koerper (Kegel = конус; the areas S_біч, S_повн of the Ukrainian school instead of the German M, O, as the chapter text)
        'Zylinder': 'Циліндр', 'Kegel': 'Конус', 'Kugel': 'Куля', 'Radius $r$ in cm': 'Радіус $r$, см', 'Höhe $h$ in cm': 'Висота $h$, см',
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // waage (Lösung = корінь рівняння; the sentences with L = ℝ and L = { } as the Ukrainian textbooks say them)
        ['Gelöst: $x = ', 'Розв’язано: $x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$. Зроби перевірку: підстав це значення в перший рядок.'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, $L = \\mathbb{R}$.', 'Обидві частини однакові: коренем є будь-яке число.'],
        ['Widerspruch: Es gibt keine Lösung, $L = \\{\\,\\}$.', 'Суперечність: рівняння не має коренів.'],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', 'Запиши перетворення, яке хочеш застосувати до <b>обох</b> частин.'],
        ['Das verstehe ich nicht. Beispiele: ', 'Не розумію. Приклади: '], ['Hinter dem Rechenzeichen fehlt eine Zahl.', 'Після знака дії бракує числа.'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', 'Множити на $x$ або ділити на $x$ ризиковано: $x$ може дорівнювати $0$.'],
        ['Durch $0$ darf man nicht teilen.', 'Ділити на $0$ не можна.'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', 'Множення на $0$ перетворює будь-яке рівняння на $0 = 0$, і вся інформація губиться.'],
        ['Bring alle $x$ auf eine Seite: ', 'Перенеси всі $x$ в одну частину: '], ['Bring die Zahl auf die andere Seite: ', 'Перенеси число в іншу частину: '],
        ['Teile durch die Zahl vor dem $x$: ', 'Поділи на число перед $x$: '],
        // book uk-4 mathe8-uk:
        // waage (the whole sentences with L = ℝ and L = { }: «будь-яке число є коренем», «коренів немає», as the chapter text)
        ['Gelöst: $x = ', 'Розв’язано: $x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$. Зроби перевірку: підстав це значення в перший рядок.'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, $L = \\mathbb{R}$.', 'Обидві частини однакові: коренем є будь-яке число.'],
        ['Widerspruch: Es gibt keine Lösung, $L = \\{\\,\\}$.', 'Суперечність: рівняння не має коренів.'],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', 'Запиши перетворення, яке хочеш застосувати до <b>обох</b> частин.'],
        ['Das verstehe ich nicht. Beispiele: ', 'Не розумію. Приклади: '], ['Hinter dem Rechenzeichen fehlt eine Zahl.', 'Після знака дії бракує числа.'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', 'Множити на $x$ або ділити на $x$ ризиковано: $x$ може дорівнювати $0$.'],
        ['Durch $0$ darf man nicht teilen.', 'Ділити на $0$ не можна.'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', 'Множення на $0$ перетворює будь-яке рівняння на $0 = 0$, і вся інформація губиться.'],
        ['Bring alle $x$ auf eine Seite: ', 'Перенеси всі $x$ в одну частину: '], ['Bring die Zahl auf die andere Seite: ', 'Перенеси число в іншу частину: '],
        ['Teile durch die Zahl vor dem $x$: ', 'Поділи на число перед $x$: '],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // koerper: the aria-label, the formulas under the picture (the units are Cyrillic already by the geometrie rule of uk-5)
        ['Skizze des Körpers', 'Ескіз тіла'],
        ['M = 2\\pi r h \\approx ', 'S_\\text{біч} = 2\\pi r h \\approx '], ['O = 2\\pi r^2 + 2\\pi r h \\approx ', 'S_\\text{повн} = 2\\pi r^2 + 2\\pi r h \\approx '],
        ['Mantellinie $s = \\sqrt{r^2 + h^2} \\approx ', 'Твірна $s = \\sqrt{r^2 + h^2} \\approx '], ['O = \\pi r^2 + \\pi r s \\approx ', 'S_\\text{повн} = \\pi r^2 + \\pi r s \\approx '],
        ['O = 4 \\pi r^2 \\approx ', 'S = 4 \\pi r^2 \\approx '],
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    ]
});
