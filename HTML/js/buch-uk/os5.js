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
        // stepper (bruchteilos5, halbesos5): чисельник, знаменник, ціле
        'Zähler': 'Чисельник', 'Nenner': 'Знаменник', 'Ganzes': 'Ціле',
        // MOTIF (bandos5): the three motifs
        'Fahne': 'Прапорець', 'Schlüssel': 'Ключ', 'Blume': 'Квітка',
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
        // zehnerpotenzos5: степені числа 10, показник степеня, відокремити нулі; the screen of a calculator
        'Zehnerpotenzen': 'Степені числа 10', 'Nullen abtrennen': 'Відокремити нулі', 'Ansicht': 'Вигляд', 'Hochzahl': 'Показник степеня',
        'Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.':
            'Введи, будь ласка, натуральне число, у якому не більше ніж 15 цифр, наприклад 4 700 000.',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.': 'Число не закінчується нулем. Тут не можна відокремити степінь числа 10.',
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.': 'Перед знаком множення вже немає нулів у кінці: це найкоротший запис.',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': 'Так це число показує калькулятор із 10 розрядами:',
        'Anzeige des Taschenrechners': 'Екран калькулятора', 'Die Zahl passt in die Anzeige.': 'Число вміщується на екрані.',
        // quadratos5: піднесення до квадрата, добування кореня, плитки
        'Quadrieren': 'Піднесення до квадрата', 'Wurzel ziehen': 'Добування кореня', 'Richtung': 'Напрям', 'Seitenlänge n': 'Довжина сторони n',
        'Anzahl Plättchen': 'Кількість плиток', 'Bitte eine Zahl von 1 bis 440 eingeben.': 'Введи, будь ласка, число від 1 до 440.',
        '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.': '1 ряд з 1 плитки утворює квадрат з 1 плитки.',
        // probierenos5: підстав, корінь рівняння, розв’язки нерівності
        'Aufgabe': 'Завдання', 'Einsetzen': 'Підстав', 'Alle Zahlen prüfen': 'Перевірити всі числа',
        'Zahlenstrahl mit den eingesetzten Zahlen': 'Числовий промінь із підставленими числами', 'stimmt!': 'правильно!',
        'Nimm eine größere Zahl.': 'Візьми більше число.', 'Nimm eine kleinere Zahl.': 'Візьми менше число.',
        'erfüllt die Ungleichung.': 'задовольняє нерівність.', 'erfüllt sie nicht.': 'не задовольняє її.',
        // teilbarkeitos5: ознаки подільності, сума цифр, дільники, просте / складене число
        'Zufallszahl': 'Випадкове число', 'Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.': 'Введи, будь ласка, натуральне число від 1 до 999 999 999.',
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': 'Число 1 має лише один дільник. Воно не є простим.',
        // bruchteilos5: частина від цілого, групи
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            'Ціле можна поділити на однакові групи, лише якщо воно кратне знаменнику. Тому воно змінюється стрибками.',
        'Alle Gruppen: Das ist das Ganze.': 'Усі групи: це ціле.', 'Genau die Hälfte.': 'Рівно половина.',
        // halbesos5: порівняння дробів без обчислень
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': 'Дві смужки дробів одна під одною з позначкою половини',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': 'Зафарбовані довжини однакові: це два записи одного й того самого числа.',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            'Тут допоможе рисунок: довша зафарбована смужка належить більшому дробу. Точно перевірити це ти зможеш у 6 класі, коли зводитимеш дроби до спільного знаменника.',
        // rundenos5: округлення десяткових дробів до цілих, десятих, сотих (лупа)
        'auf Ganze': 'до цілих', 'auf Zehntel': 'до десятих', 'auf Hundertstel': 'до сотих', 'Runden': 'Округлення', 'Neue Zahl': 'Нове число',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            'Числовий промінь показує лише частину між двома можливими результатами, як під лупою. Перетягни точку.',
        // wuerfelnetzos5: розгортка куба, грані, гральний кубик
        'Zufälliges Netz': 'Випадкова розгортка', 'Alles löschen': 'Очистити все',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            'Натискай на квадрати, щоб додати або прибрати їх. Шість з’єднаних квадратів перевіряються одразу.',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': 'Куб має 6 граней, тому кожна розгортка куба складається з 6 квадратів.',
        'Die Quadrate hängen nicht alle zusammen.': 'Не всі квадрати з’єднані між собою.',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': 'Кожен квадрат має прилягати до іншого цілою стороною.',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            'Якщо скласти, червоні квадрати лягли б один на одного, а одна грань куба лишилася б відкритою.',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            'Числа показують, як були б позначені грані грального кубика: протилежні грані мають однаковий колір і разом дають 7.',
        // bandos5: орнамент-стрічка, паралельне перенесення, симетрія відносно осей; рівні (deckungsgleich) фігури
        'Motiv': 'Мотив', 'Bewegung': 'Рух', 'Verschieben': 'Перенесення', 'Spiegeln, senkrechte Achsen': 'Симетрія, вертикальні осі',
        'Spiegeln, waagerechte Achse': 'Симетрія, горизонтальна вісь', 'Verschiebungspfeil': 'Стрілка перенесення',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': 'Усі мотиви рівні: однакова форма, однаковий розмір.',
        // zahlzeichenos5: бирка й таблиця підрахунку, вавилонський клинопис
        'Kerbholz und Strichliste': 'Бирка й таблиця підрахунку', 'Babylonische Keilschrift': 'Вавилонський клинопис', 'Zahlzeichen': 'Знаки чисел',
        'Auf 0': 'До 0', 'eins weniger': 'на один менше', 'eins mehr': 'на один більше',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            'На бирці кожна п’ята зарубка довша. Тож не треба лічити кожну зарубку окремо — лише п’ятірки.',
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
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', 'Усі способи запису: '], ['Die Zahl ist zu lang. Der Rechner zeigt ', 'Число задовге. Калькулятор показує '],
        // quadratos5
        ['Umgekehrt: ', 'Навпаки: '], ['$, denn $', '$, бо $'], ['$ ist zu klein, $', '$ — замало, $'], ['$ ist zu groß. ', '$ — забагато. '],
        // probierenos5
        ['Einsetzen: ', 'Підставляємо: '], [' ist zu klein.', ' — замало.'], [' ist zu groß.', ' — забагато.'],
        ['. Mit der Umkehraufgabe geht es direkt: ', '. Оберненою дією — одразу: '], ['Alle Lösungen: ', 'Усі розв’язки: '],
        [', … und jede größere Zahl.', ', … і кожне більше число.'], ['Bisher gefundene Lösungen: ', 'Уже знайдені розв’язки: '],
        ['Noch keine Lösung gefunden.', 'Розв’язків ще не знайдено.'], [' Eine Ungleichung hat oft viele Lösungen.', ' Нерівність часто має багато розв’язків.'],
        // teilbarkeitos5
        ['Quersumme ', 'Сума цифр '], ['Durch 2 und durch 3 teilbar.', 'Ділиться на 2 і на 3.'],
        ['Durch 2, aber nicht durch 3 teilbar.', 'Ділиться на 2, але не ділиться на 3.'], ['Durch 3, aber nicht durch 2 teilbar.', 'Ділиться на 3, але не ділиться на 2.'],
        ['Weder durch 2 noch durch 3 teilbar.', 'Не ділиться ні на 2, ні на 3.'], ['<b>Alle Teiler</b> (', '<b>Усі дільники</b> ('],
        // rundenos5 (the same pieces as zahlenstrahl5 in gy5.js)
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'Якщо це 5, 6, 7, 8 або 9, округлюємо <b>в більший бік</b>.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'Якщо це 0, 1, 2, 3 або 4, округлюємо <b>в менший бік</b>.'],
        // wuerfelnetzos5
        ['<b>Kein Würfelnetz.</b>', '<b>Це не розгортка куба.</b>'], ['<b>Ein Würfelnetz!</b>', '<b>Це розгортка куба!</b>'],
        // bandos5
        ['<b>Verschiebung:</b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite. Alle Motive zeigen in dieselbe Richtung.',
            '<b>Паралельне перенесення:</b> кожен мотив отримують із попереднього тим самим перенесенням праворуч на ширину клітинки. Усі мотиви напрямлені однаково.'],
        ['<b>Spiegelung an senkrechten Achsen:</b> Jedes Motiv ist das Spiegelbild seines Nachbarn. Die grünen Linien sind die Spiegelachsen. Jedes zweite Motiv ist umgeklappt.',
            '<b>Симетрія відносно вертикальних осей:</b> кожен мотив — дзеркальне відображення сусіднього. Зелені лінії — осі симетрії. Кожен другий мотив перевернутий.'],
        ['<b>Spiegelung an einer waagerechten Achse:</b> Die untere Reihe ist das Spiegelbild der oberen. Oben und unten ist vertauscht, links und rechts nicht.',
            '<b>Симетрія відносно горизонтальної осі:</b> нижній ряд — дзеркальне відображення верхнього. Верх і низ помінялися місцями, а лівий і правий бік — ні.'],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            'Вертикальний клин означає 1, кутовий клин — 10. Кожен розряд ліворуч «важить» у 60 разів більше.'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', ' Для порожнього розряду довго не було окремого знака: видно було лише проміжок.'],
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
        // stepper: the aria labels of − and + ("Zähler A kleiner" → "Зменшити чисельник A")
        [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, w, ab, d) => (d === 'kleiner' ? 'Зменшити ' : 'Збільшити ') +
            ({ 'Zähler': 'чисельник', 'Nenner': 'знаменник', 'Ganzes': 'ціле' })[w] + (ab || '')],
        // NTH (halbesos5): the names of the parts as Ukrainian says them, «п’яті частини», and the denominator they stand for
        ...(() => {
            const P = (n, a, b, c) => BuchUK.plural(n, a, b, c);
            const NAME = { 'Ganze': 'цілі', 'Halbe': 'половини', 'Drittel': 'третини', 'Viertel': 'чверті', 'Fünftel': 'п’яті частини', 'Sechstel': 'шості частини',
                'Siebtel': 'сьомі частини', 'Achtel': 'восьмі частини', 'Neuntel': 'дев’яті частини', 'Zehntel': 'десяті частини', 'Elftel': 'одинадцяті частини',
                'Zwölftel': 'дванадцяті частини' };
            const DEN = { 'Ganze': 1, 'Halbe': 2, 'Drittel': 3, 'Viertel': 4, 'Fünftel': 5, 'Sechstel': 6, 'Siebtel': 7, 'Achtel': 8, 'Neuntel': 9, 'Zehntel': 10,
                'Elftel': 11, 'Zwölftel': 12 };
            const N = '(' + Object.keys(NAME).join('|') + ')';
            const up = s => s[0].toUpperCase() + s.slice(1);
            const CMP = { 'weniger als': 'менше від', 'mehr als': 'більше за', 'genau': 'дорівнює' };
            return [
                [new RegExp('<b>Gleicher Nenner:</b> Beide Male sind es ' + N + ', also gleich große Stücke\\. Es kommt nur darauf an, wie viele: '), (m, x) =>
                    '<b>Однакові знаменники:</b> в обох дробах це ' + NAME[x] + ', тобто частини однакового розміру. Важливо лише, скільки їх: '],
                [new RegExp('<b>Gleicher Zähler:</b> Beide Male sind es (\\d+) Stücke?\\. ' + N + ' sind größer als ' + N + ': Je größer der Nenner, desto kleiner die Stücke\\.'),
                    (m, k, x, y) => '<b>Однакові чисельники:</b> в обох дробах ' + k + ' ' + P(k, 'частина', 'частини', 'частин') + '. ' + up(NAME[x]) + ' більші за ' + NAME[y] +
                        ': що більший знаменник, то менші частини.'],
                [/<b>Vergleich mit 1:<\/b> /, '<b>Порівняння з 1:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Ganzes/g, (m, c) => '$ ' + ({ 'weniger als': 'менше від 1', 'mehr als': 'більше за 1', 'genau': 'дорівнює 1' })[c]],
                [/<b>Vergleich mit einem Halben:<\/b> /, '<b>Порівняння з половиною:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Halbes/g, (m, c) => '$ ' + ({ 'weniger als': 'менше від половини', 'mehr als': 'більше за половину', 'genau': 'дорівнює половині' })[c]],
                [/, denn (\d+) ist (weniger als|mehr als|genau) die Hälfte von (\d+)\./, (m, a, c, n) => ', бо ' + a + ' ' +
                    ({ 'weniger als': 'менше від половини числа', 'mehr als': 'більше за половину числа', 'genau': 'дорівнює половині числа' })[c] + ' ' + n + '.'],
                [new RegExp('<b>Was fehlt zum Ganzen\\?</b> Bei A (?:fehlt|fehlen) (\\d+) ' + N + ', bei B (\\d+) ' + N + '\\. ' + N + ' sind kleiner, also fehlt bei ([AB]) weniger\\.'),
                    (m, a, x, b, y, z, w) => '<b>Скільки бракує до цілого?</b> В A бракує $\\tfrac{' + a + '}{' + DEN[x] + '}$, у B — $\\tfrac{' + b + '}{' + DEN[y] + '}$. ' +
                        up(NAME[z]) + ' менші, тож ' + (w === 'A' ? 'в A' : 'у B') + ' бракує менше.'],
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
        // zehnerpotenzos5: "Показник степеня 6 означає: 6 множників 10, тобто 6 нулів. Це <b>мільйон</b>."; the zeros still to split off
        ...(() => {
            const P = (n, a, b, c) => BuchUK.plural(n, a, b, c);
            const TEN = { 'eins': 'один', 'zehn': 'десять', 'hundert': 'сто', 'tausend': 'тисяча', 'zehntausend': 'десять тисяч', 'hunderttausend': 'сто тисяч',
                'eine Million': 'мільйон', 'zehn Millionen': 'десять мільйонів', 'hundert Millionen': 'сто мільйонів', 'eine Milliarde': 'мільярд',
                'zehn Milliarden': 'десять мільярдів', 'hundert Milliarden': 'сто мільярдів', 'eine Billion': 'трильйон' };
            return [
                [/Die Hochzahl (\d+) sagt: \d+ Faktor(?:en)? 10, also (eine Null|\d+ Nullen)\. Das ist <b>([^<]+)<\/b>\./, (m, n, z, w) =>
                    'Показник степеня ' + n + ' означає: ' + n + ' ' + P(n, 'множник', 'множники', 'множників') + ' 10, тобто ' + n + ' ' +
                    P(n, 'нуль', 'нулі', 'нулів') + '. Це <b>' + (TEN[w] || w) + '</b>.'],
                [/Du kannst noch (\d+) Nullen? mehr abtrennen\./, (m, n) => 'Можна відокремити ще ' + n + ' ' + P(n, 'нуль', 'нулі', 'нулів') + '.'],
                [/: Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./, (m, n) => ': перенеси кому на ' + n + ' ' +
                    P(n, 'розряд', 'розряди', 'розрядів') + ' праворуч — і матимеш це число.'],
                // quadratos5: rows and tiles (ряд, ряди, рядів; плитка), the aria label of the picture
                [/^(\d+) mal \d+ Plättchen(?: und (\d+) weitere)?$/, (m, n, e) => 'Квадрат із плиток ' + n + ' на ' + n + (e ? ' і ще ' + e + ' ' + BuchUK.plural(e, 'плитка', 'плитки', 'плиток') : '')],
                [/(\d+) Reihen mit je \d+ Plättchen ergeben ein Quadrat aus (\d+) Plättchen\./, (m, n, v) => n + ' ' + P(n, 'ряд', 'ряди', 'рядів') + ' по ' + n + ' ' +
                    P(n, 'плитці', 'плитки', 'плиток') + ' утворюють квадрат із ' + v + ' ' + P(v, 'плитки', 'плиток', 'плиток') + '.'],
                [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 — квадрат натурального числа: плитки утворюють квадрат зі стороною $2.'],
                [/(\d+) ist keine Quadratzahl\./, '$1 — не квадрат натурального числа.'],
                [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, 'Зайвих плиток: $1, до наступного квадрата бракує $2.'],
                [/(\\sqrt\{[^}]*\}\$) liegt zwischen (\d+) und (\d+)\./, '$1 лежить між $2 і $3.'],
                // probierenos5: the root of an equation, the number of solutions of an inequality
                [/<p>Lösung: \$/g, () => '<p>Корінь рівняння: $'],
                [/ \((\d+) Zahlen\)\./, (m, n) => ' (' + n + ' ' + P(n, 'число', 'числа', 'чисел') + ').'],
                // teilbarkeitos5: the rule heads and the reasons
                [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, no) => '<b>' + (no ? 'не ділиться на ' : 'ділиться на ') + d + ':</b>'],
                [/Die letzte Ziffer (\d) ist (un)?gerade\./, (m, d, un) => 'Остання цифра ' + d + ' — ' + (un ? 'непарна.' : 'парна.')],
                [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./, (m, z, no) => 'Дві останні цифри утворюють число ' + z +
                    ', воно ' + (no ? 'не ' : '') + 'ділиться на 4.'],
                [/Die letzte Ziffer ist (\d)(\.|, nicht 0 oder 5\.|, nicht 0\.)/g, (m, d, e) => 'Остання цифра — ' + d +
                    (e === '.' ? '.' : e.indexOf('5') > 0 ? ', а не 0 чи 5.' : ', а не 0.')],
                [/ ist (nicht )?durch (\d+) teilbar\./g, (m, no, d) => ' ' + (no ? 'не ' : '') + 'ділиться на ' + d + '.'],
                [/([\d\u202f ]+) ist eine Primzahl: genau zwei Teiler\./, '$1 — просте число: рівно два дільники.'],
                [/<p class="g5-dim">([\d\u202f ]+) ist keine Primzahl\.<\/p>/, '<p class="g5-dim">$1 — складене число.</p>'],
            ];
        })(),
        // bruchteilos5: "$\tfrac23$ від 24 — це 16", поділи ціле на 3 однакові групи, візьми 2 групи
        [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:ist|sind) gefärbt$/, 'Зафарбовано $1 з $2 груп по $3'],
        [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+) sind (\d+)\./g, '$1 від $2 — це $3.'],
        [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+)/g, '$1 від $2'],
        [/1\. Teile das Ganze in (\d+) gleich große Gruppen: /, (m, n) => '1. Поділи ціле на ' + n + ' ' +
            BuchUK.plural(n, 'однакову групу', 'однакові групи', 'однакових груп') + ': '],
        [/2\. Nimm (\d+) Gruppen?: /, (m, z) => '2. Візьми ' + z + ' ' + BuchUK.plural(z, 'групу', 'групи', 'груп') + ': '],
        // rundenos5: округлено до десятих, вирішує цифра сотих; the middle mark and the aria label
        [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) => 'Округлено до ' +
            ({ 'Ganze': 'цілих', 'Zehntel': 'десятих', 'Hundertstel': 'сотих' })[a] + '. Вирішує цифра ' + ({ 'Zehntel': 'десятих', 'Hundertstel': 'сотих', 'Tausendstel': 'тисячних' })[b] + ': '],
        [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Ganze|Zehntel|Hundertstel) gerundet wurde\./, (m, a) => 'Нуль у кінці залишаємо: він показує, що число округлено до ' +
            ({ 'Ganze': 'цілих', 'Zehntel': 'десятих', 'Hundertstel': 'сотих' })[a] + '.'],
        [/>Mitte ([\d\u202f ,]+)</g, '>Середина $1<'],
        [/^Zahlenstrahl zwischen (.+) und (.+)$/, 'Числовий промінь між $1 і $2'],
        // wuerfelnetzos5: the count of squares (квадрат, квадрати, квадратів), the aria label, the nets found
        [/<p>Wähle 6 Quadrate aus(?:, es fehlen noch (\d+))?\.<\/p>/, (m, k) => '<p>Вибери 6 квадратів' + (k ? ', бракує ще ' + k : '') + '.</p>'],
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, 'Це $1 квадратів. А куб має лише 6 граней.'],
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, (m, n) => 'Сітка, на якій вибрано ' + n + ' ' + BuchUK.plural(n, 'квадрат', 'квадрати', 'квадратів')],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, 'Знайдено: $1 з 11 різних розгорток куба.'],
        // bandos5: the aria label with the motif
        [/^Bandornament aus dem Motiv (Fahne|Schlüssel|Blume)$/, (m, k) => 'Орнамент-стрічка з мотиву «' + ({ 'Fahne': 'прапорець', 'Schlüssel': 'ключ', 'Blume': 'квітка' })[k] + '»'],
        // zahlzeichenos5: п’ятірки й окремі риски (plural forms), the aria labels
        [/(\d+) Fünferbündel/g, (m, n) => n + ' ' + BuchUK.plural(n, 'п’ятірка', 'п’ятірки', 'п’ятірок')],
        [/ und (\d+) (?:einzelner Strich|einzelne Striche)/g, (m, r) => ' і ' + r + ' ' + BuchUK.plural(r, 'окрема риска', 'окремі риски', 'окремих рисок')],
        [/<p>(\d+) (?:einzelner Strich|einzelne Striche)/g, (m, r) => '<p>' + r + ' ' + BuchUK.plural(r, 'окрема риска', 'окремі риски', 'окремих рисок')],
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, (m, n) => 'Бирка й таблиця підрахунку: ' + n + ' ' + BuchUK.plural(n, 'риска', 'риски', 'рисок')],
        [/^Die Zahl (\d+) in babylonischer Keilschrift$/, 'Число $1 вавилонським клинописом'],
    ]
});
