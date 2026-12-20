/* js/buch-uk/os5.js — Ukrainian for the widgets of js/buch-os5.js.
 * Loaded by the Ukrainian editions right after js/buch-os5.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os5.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os5', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // PLACE (schriftlichos5): the places as nominative plurals, as the bold step heads "<b>Десятки:</b>" (a rule below)
        'Tausendstel': 'Тисячні', 'Hundertstel': 'Соті', 'Zehntel': 'Десяті', 'Einer': 'Одиниці', 'Zehnmillionen': 'Десятки мільйонів',
        'Hundertmillionen': 'Сотні мільйонів', 'Milliarden': 'Мільярди',
        // buildAdd … buildDiv, vorrangSteps: the errors
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            'Друге число більше за перше. У натуральних числах таке віднімання виконати не можна.',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            'Тут другий множник має бути натуральним числом. Якщо треба, поміняй множники місцями.',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': 'Будь ласка, не більше семи цифр у першому множнику й трьох — у другому.',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': 'Тут ти ділиш на одноцифрове число від 1 до 9.',
        'Bitte höchstens acht Ziffern.': 'Будь ласка, не більше восьми цифр.',
        'Durch 0 kann man nicht teilen.': 'На 0 ділити не можна.', 'Ergebnis': 'Результат',
        'Zehner': 'Десятки', 'Hunderter': 'Сотні', 'Tausender': 'Тисячі', 'Zehntausender': 'Десятки тисяч', 'Hunderttausender': 'Сотні тисяч',
        'Millionen': 'Мільйони',
        // book uk-1 mathe5-uk:
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'Обкладинка: куб на рисунку та його розгортка, круг із двома зафарбованими третинами, відображений метелик, вавилонські числа клинописом і числовий промінь',
        // zahlenstrahlos5: числовий промінь, поділка (the step from mark to mark), попереднє / наступне число
        'Erkunden': 'Дослідження', 'Ablesen': 'Зчитування', 'Modus': 'Режим', 'Einteilung': 'Ціна поділки',
        'Welche Zahl ist markiert?': 'Яке число позначено?', 'Zahl': 'Число', 'Neue Aufgabe': 'Нове завдання',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'Лічи поділки від лівого числа. Чому дорівнює крок від поділки до поділки?',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'Перетягуй точку по числовому променю. Що правіше точка, то більше число.',
        // schriftlichos5: додавання, віднімання (доповнення / розмінювання), множення, ділення в стовпчик
        'Addieren': 'Додавання', 'Subtrahieren': 'Віднімання', 'Multiplizieren': 'Множення', 'Dividieren': 'Ділення', 'Rechenart': 'Дія',
        'Ergänzen': 'Доповнення', 'Entbündeln': 'Розмінювання', 'Verfahren': 'Спосіб', 'erste Zahl': 'перше число', 'zweite Zahl': 'друге число',
        'Nächster Schritt': 'Наступний крок', 'Alles zeigen': 'Показати все', 'Von vorn': 'Спочатку',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': 'Введи, будь ласка, два числа, наприклад 4738 і 1296.',
        'Bitte höchstens drei Stellen nach dem Komma.': 'Будь ласка, не більше трьох цифр після коми.',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': 'Будь ласка, числа не більше ніж із дев’ятьма цифрами до коми.',
        // vorrangos5: вираз (Term), порядок дій
        'Eigener Term': 'Свій вираз', 'Alle Schritte': 'Усі кроки',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            'Можна вводити натуральні числа, + − · : і дужки. Замість · можна набрати *, замість : — /.',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.': 'Це не повний вираз. Перевір числа, знаки дій і дужки.',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': 'Підкреслено те, що обчислюємо наступним.',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: the feedback after "Перевірити" (" richtig" is the shared phrase of js/buch-uk.js)
        [' noch nicht', ' ще ні'],
        // buildAdd … buildDiv: the first step (written arithmetic the Ukrainian way: в стовпчик, перенесення, «запиши 4, 1 запам’ятай»,
        // розмінювання = Entbündeln, доповнення = Ergänzen, неповні добутки), прикидка and перевірка
        [' (Übertrag)', ' (перенесення)'], [' (gemerkt)', ' (запам’ятали)'], ['Überschlag: ', 'Прикидка: '], ['Probe: ', 'Перевірка: '],
        ['Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer', 'Запиши числа одне під одним, розряд під розрядом: одиниці під одиницями'],
        [', Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf', ', кома під комою. Порожні місця після коми заповни нулями'],
        ['. Gerechnet wird von rechts nach links.', '. Обчислюємо справа наліво.'],
        ['Schreibe die Zahlen stellengerecht untereinander', 'Запиши числа одне під одним, розряд під розрядом'], [', Komma unter Komma', ', кома під комою'],
        ['. Gerechnet wird von rechts nach links', '. Обчислюємо справа наліво'],
        [', beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.', '; під час розмінювання ти займаєш 1 одиницю наступного розряду й міняєш її на 10.'],
        [', beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?', '; під час доповнення питаєш: скільки бракує від нижнього числа до верхнього?'],
        ['Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal',
            'Запиши множники поруч в один рядок (так роблять у Німеччині). Помнож перший множник по черзі на кожну цифру другого множника'],
        [', zuerst ohne auf das Komma zu achten.', ', спочатку не зважаючи на кому.'],
        // vorrangSteps: the rule of every step (порядок дій)
        ['Klammer zuerst', 'спочатку дужки'], [', darin ', ', у них '], ['Punkt vor Strich', '· і : перед + і −'], ['von links nach rechts', 'зліва направо'],
        ['die letzte Rechnung', 'остання дія'],
        // book uk-1 mathe5-uk:
        // zahlenstrahlos5
        ['Richtig: ', 'Правильно: '],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // buildAdd … buildDiv (schriftlichos5): the bold place before every step, the steps, "(ост. 2)" for the remainder
        ...(() => {
            const P = (n, a, b, c) => BuchUK.plural(n, a, b, c);
            const NOM = { Tausendstel: 'Тисячні', Hundertstel: 'Соті', Zehntel: 'Десяті', Einer: 'Одиниці', Zehner: 'Десятки', Hunderter: 'Сотні',
                Tausender: 'Тисячі', Zehntausender: 'Десятки тисяч', Hunderttausender: 'Сотні тисяч', Millionen: 'Мільйони',
                Zehnmillionen: 'Десятки мільйонів', Hundertmillionen: 'Сотні мільйонів', Milliarden: 'Мільярди' };
            // "1 десяток → 10 одиниць": the place after 1 and after 10
            const ONE = { Einer: 'одиниця', Zehner: 'десяток', Hunderter: 'сотня', Tausender: 'тисяча', Zehntausender: 'десяток тисяч',
                Hunderttausender: 'сотня тисяч', Million: 'мільйон', Zehnmillionen: 'десяток мільйонів', Hundertmillionen: 'сотня мільйонів',
                Milliarden: 'мільярд', Zehntel: 'десята', Hundertstel: 'сота' };
            const TEN = { Einer: 'одиниць', Zehner: 'десятків', Hunderter: 'сотень', Tausender: 'тисяч', Zehntausender: 'десятків тисяч',
                Hunderttausender: 'сотень тисяч', Millionen: 'мільйонів', Zehnmillionen: 'десятків мільйонів', Hundertmillionen: 'сотень мільйонів',
                Zehntel: 'десятих', Hundertstel: 'сотих', Tausendstel: 'тисячних' };
            const alt = o => Object.keys(o).sort((a, b) => b.length - a.length).join('|');
            return [
                [new RegExp('<b>(' + alt(NOM) + '):</b>', 'g'), (m, p) => '<b>' + NOM[p] + ':</b>'],
                [new RegExp('(\\d+) ist kleiner als (\\d+)\\. Entbündle: (.*?)\\. (?=\\d)', 'g'), (m, x, y, ch) => x + ' менше від ' + y + '. Розміняй: ' +
                    ch.replace(new RegExp('1 (' + alt(ONE) + ') → 10 (' + alt(TEN) + ')', 'g'), (z, a, b) => '1 ' + ONE[a] + ' → 10 ' + TEN[b])
                        .replace(/, dann /g, ', потім ') + '. '],
                [/\. Schreibe (\d+) und übertrage (\d+) in die nächste Spalte\./g, '. Запиши $1, а $2 перенеси в наступний стовпчик.'],
                [/Der letzte Übertrag (\d+) kommt vorn ins Ergebnis\./g, 'Останнє перенесення $1 запиши на початку результату.'],
                [/(:<\/b> )?Von (\d+) bis (\d+) sind (\d+)\./g, (m, c, x, y, r) => (c ? c + 'від ' : 'Від ') + x + ' до ' + y + ' — це ' + r + '.'],
                [/\. Übertrag 1 in die nächste Spalte\./g, '. 1 перенеси в наступний стовпчик.'],
                [/ Eine Null ganz vorn schreibt man nicht\./g, ' Нуль на початку числа не пишуть.'],
                [/\. Schreibe (\d+), merke (\d+)\./g, '. Запиши $1, а $2 запам’ятай.'],
                [/\. Das ist die letzte Ziffer: Schreibe (\d+) ganz hin\./g, '. Це остання цифра першого множника: запиши $1 повністю.'],
                [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./g, '. Остання цифра стоїть точно під цифрою $1 другого множника.'],
                [/Addiere die Teilprodukte stellengerecht, so wie sie stehen\. Das ergibt ([^<]+)\./g,
                    'Додай неповні добутки розряд під розрядом так, як вони записані. Виходить $1.'],
                [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: ([^<]+)\./g, (m, n, r) => 'У першому множнику ' + n + ' ' +
                    P(n, 'цифра', 'цифри', 'цифр') + ' після коми, тож у результаті стільки ж: ' + r + '.'],
                [/\. Schreibe (\d+)\./g, '. Запиши $1.'],
                [/<p>Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/g,
                    '<p>Діли зліва направо. Для кожного розряду питай: скільки разів $1 вміщується в число?'],
                [/ Hinten hängst du Nullen an, das ändert den Wert nicht\./g, ' У кінці дописуєш нулі — значення числа від цього не змінюється.'],
                [/Hole die (\d) herunter: (\d+)\. /g, 'Знеси цифру $1: $2. '],
                [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /g, (m, a, b, n, c) => b + ' не вміщується в ' + a +
                    ', тож бери перші ' + n + ' ' + P(n, 'цифру', 'цифри', 'цифр') + ': ' + c + '. '],
                [/, denn (\d+) · (\d) = (\d+)\. /g, ', бо $1 · $2 = $3. '],
                [/Es bleibt (\d+)\./g, 'Остача $1.'], [/Es bleibt nichts übrig\./g, 'Остачі немає.'],
                [/ Hier kommt das Komma: Setze es auch im Ergebnis\./g, ' Тут кома: постав її і в результаті.'],
                [/ Rest (\d+)/g, ' (ост. $1)'],
                [/Die Division geht nicht auf\. Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./g, (m, n) =>
                    'Ділення без остачі не виходить. Обчислення зупинено після ' + n + ' ' + P(n, 'цифри', 'цифр', 'цифр') + ' після коми.'],
                // vorrangSteps: the errors
                [/([\d\u202f ]+) − ([\d\u202f ]+) geht in den natürlichen Zahlen nicht\./g, '$1 − $2 у натуральних числах обчислити не можна.'],
                [/([\d\u202f ]+) : ([\d\u202f ]+) geht nicht ohne Rest auf\. Wähle andere Zahlen\./g, '$1 : $2 не ділиться без остачі. Вибери інші числа.'],
            ];
        })(),
        // book uk-1 mathe5-uk:
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" → "Крок 1 000"), the aria label, the sentences (крок, кроки, кроків)
        [/(<button type="button" data-v="\d+">)Schritt ([\d\u202f ]+)(?=<\/button>)/g, '$1Крок $2'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, 'Числовий промінь від $1 до $2'],
        [/Von ([\d\u202f ]+) bis ([\d\u202f ]+) sind es 10 Schritte, einer ist ([\d\u202f ]+) groß\./, 'Від $1 до $2 — 10 кроків, один крок дорівнює $3.'],
        [/<p>Links steht ([\d\u202f ]+), rechts ([\d\u202f ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/,
            '<p>Ліворуч стоїть $1, праворуч — $2. Між ними 10 однакових кроків.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f ]+)\.<\/p>/,
            (m, s, k, a) => '<p>Крок від поділки до поділки дорівнює <b>' + s + '</b>. Точка лежить на ' + k + ' ' +
                BuchUK.plural(k, 'крок', 'кроки', 'кроків') + ' праворуч від ' + a + '.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">Попереднє число: $1, наступне: $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f ]+) und ([\d\u202f ]+)\.<\/p>/, '<p class="g5-dim">Число лежить між $1 і $2.</p>'],
        // schriftlichos5: the step counter
        [/<p class="g5-dim">Schritt (\d+) von (\d+)<\/p>/g, '<p class="g5-dim">Крок $1 з $2</p>'],
    ]
});
