/* js/buch-uk/gy6.js — Ukrainian for the widgets of js/buch-gy6.js.
 * Loaded by the Ukrainian editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy6.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy6', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book uk-2 mathe6-uk:
        // bruchbild6: чисельник, знаменник (the words of gy5), скінченний / періодичний десятковий дріб
        'Der Bruch ist eine natürliche Zahl.': 'Дріб є натуральним числом.',
        // mengen6: ℕ (with 0, as in German schools - said once) and ℚ⁺ «дробові числа»; the reasons of the twelve numbers
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'Діаграма множин: натуральні числа лежать усередині дробових чисел',
        'Richtig.': 'Правильно.', 'Noch nicht.': 'Ще ні.', 'Noch einmal': 'Ще раз',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'Обчисли значення: чи це ціле число без остачі?',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'А може, число лежить між двома натуральними числами?',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': 'у $\\mathbb{N}$ (а отже, і в $\\mathbb{Q}^+$)',
        'nur in $\\mathbb{Q}^+$': 'лише в $\\mathbb{Q}^+$',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            '5 — натуральне число, а кожне натуральне число є також дробовим: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$ лежить між 0 і 1. Це не натуральне число.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$ лежить між 0 і 1.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. Дріб лише записаний інакше, ніж 3.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'У німецькій школі 0 належить до натуральних чисел (в українських підручниках натуральні числа починаються з 1).',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$ лежить між 2 і 3.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$ лежить між 0 і 1.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. Нуль після коми нічого не змінює.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$ лежить між 4 і 5.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: натуральні числа $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: дробові числа, тобто всі числа, які можна записати дробом $\\tfrac{p}{q}$.<br>Кожне натуральне число є також дробовим: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
        // bruchop6: the four operations (плюс, мінус as gy5; «помножити», «поділити» as one reads "2 помножити на 3")
        'mal': 'помножити', 'durch': 'поділити', 'Rechenart': 'Дія',
        'Zähler 1': 'Чисельник 1', 'Nenner 1': 'Знаменник 1', 'Zähler 2': 'Чисельник 2', 'Nenner 2': 'Знаменник 2',
        'Das Ergebnis wäre kleiner als null.': 'Результат був би меншим від нуля.',
        'Für das Bild sind die Zahlen zu groß.': 'Для рисунка числа завеликі.',
        'Das Bild zeigt nur Brüche bis 1.': 'Рисунок показує лише дроби до 1.',
        'Mal null ist null.': 'Добуток із нулем дорівнює нулю.', 'Durch null kann man nicht teilen.': 'На нуль ділити не можна.',
        '1. Bruch': '1-й дріб', '2. Bruch': '2-й дріб', 'Ergebnis': 'Результат',
        'Streifenbild der Rechnung': 'Обчислення на смужках', 'Rechteckbild: ein Teil von einem Teil': 'Прямокутник: частина від частини',
        'Wie oft passt der zweite Bruch in den ersten?': 'Скільки разів другий дріб уміщується в першому?',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': 'Чисельник множимо на чисельник, знаменник — на знаменник. Якщо спочатку скоротити, буде менше роботи.',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': 'Щоб поділити на дріб, множать на обернене до нього число.',
        // vorrang6: the five sums and the steps (a step after «Зараз:» starts in lower case); «· і : перед + і −» as the pilot's widget
        'Punkt vor Strich': '· і : перед + і −', 'Klammern zuerst': 'Спочатку дужки', 'Mit Komma': 'З комою',
        'Von links nach rechts': 'Зліва направо', 'Rechenvorteil': 'Зручний спосіб', 'Aufgabe': 'Завдання', 'Fertig.': 'Готово.',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': 'Готово. З дужками виходить інший результат, ніж без них.',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': 'Готово. Хто обчислює просто зліва направо, помилково отримує $6$.',
        'Jetzt die Strichrechnung.': 'додавання.',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': 'розподільний закон: виносимо $\\tfrac25$ за дужки.',
        // probieren6: систематичний добір, підстановка
        'Einsetzen': 'Підстав', 'Alle Werte prüfen': 'Перевірити всі значення',
        'Zahlenstrahl: grün erfüllt, rot nicht': 'Числовий промінь: зелене підходить, червоне — ні',
        'Passt.': 'Підходить.', 'Passt nicht.': 'Не підходить.',
        'Probe: Einsetzen ergibt eine wahre Aussage.': 'Перевірка: після підстановки виходить правильна рівність.',
        'Die linke Seite ist zu klein.': 'Ліва частина замала.', 'Die linke Seite ist zu groß.': 'Ліва частина завелика.',
        // pfeile6: Ukrainian names for the pupils (Lena → Олена, Tom → Тарас, Max → Максим); однозначна / взаємно однозначна / багатозначна
        'Schüler → Vorname': 'Учень → ім’я', 'Vorname → Schüler': 'Ім’я → учень', 'Schüler → Sitzplatz': 'Учень → місце',
        'Zahl → Teiler': 'Число → дільники', 'Zahl → Doppeltes': 'Число → подвоєне', 'Zahl → Rest bei : 3': 'Число → остача від ділення на 3',
        'Lena Berg': 'Олена Бондар', 'Tom Klein': 'Тарас Коваль', 'Lena Roth': 'Олена Ткач', 'Max Vogel': 'Максим Мельник', 'Lena': 'Олена', 'Max': 'Максим', 'Tom': 'Тарас',
        'Zuordnung': 'Відповідність', 'Platz 1': 'Місце 1', 'Platz 2': 'Місце 2', 'Platz 3': 'Місце 3', 'Platz 4': 'Місце 4',
        'Welche Art von Zuordnung ist das?': 'Який це вид відповідності?',
        'mehrdeutig': 'багатозначна', 'eindeutig': 'однозначна', 'eineindeutig': 'взаємно однозначна',
        'Richtig:': 'Правильно:', 'Nicht ganz.': 'Не зовсім.',
        // darstellung6: словами, таблиця, рівняння; the axis labels with the unit after a comma (Час, год)
        'Kerze': 'Свічка', 'Temperatur': 'Температура', 'Fahrradverleih': 'Прокат велосипедів', 'Zeile wählen': 'Пара значень',
        'Zeit in h': 'Час, год', 'Höhe in cm': 'Висота, см', 'Uhrzeit': 'Час доби', 'Temperatur in °C': 'Температура, °C',
        'Leihzeit in h': 'Час прокату, год', 'Preis in €': 'Ціна, €',
        'Wortform:': 'Словами:', 'Tabelle:': 'Таблиця:', 'Gleichung:': 'Рівняння:',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': 'Немає. Температуру можна лише виміряти, а не обчислити.',
        // proportional6: прямо / обернено пропорційна; the axis labels with the unit after a comma
        'direkt proportional': 'прямо пропорційна', 'indirekt proportional': 'обернено пропорційна', 'keins von beiden': 'жодна з двох',
        'Äpfel': 'Яблука', 'Kuchen': 'Пиріг', 'Taxi': 'Таксі',
        'Masse in kg': 'Маса, кг', 'Personen': 'Кількість осіб', 'Stück pro Person': 'Шматків на особу', 'Strecke in km': 'Відстань, км',
        // dreisatz6: зведення до одиниці (the amounts with their unit, "4 Pumpen" → "4 насоси", are a rule below)
        'Pumpen': 'Насоси', 'Hefte': 'Зошити', 'Futter': 'Корм', 'Antwort:': 'Відповідь:',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': '3 кг яблук коштують 7,50 €. Скільки коштують 5 кг?',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': '4 насоси викачують воду з басейну за 6 годин. Скільки часу потрібно 3 насосам?',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': '5 зошитів коштують 4 €. Скільки коштують 8 зошитів?',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': 'Запасу корму вистачає 12 кроликам на 10 днів. На скільки днів його вистачить 8 кроликам?',
        '5 kg Äpfel kosten 12,50 €.': '5 кг яблук коштують 12,50 €.', '3 Pumpen brauchen 8 Stunden.': '3 насосам потрібно 8 годин.',
        '8 Hefte kosten 6,40 €.': '8 зошитів коштують 6,40 €.', 'Für 8 Kaninchen reicht das Futter 15 Tage.': '8 кроликам корму вистачить на 15 днів.',
        'Schritt 1: Schreib auf, was du weißt.': 'Крок 1: запиши, що тобі відомо.', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': 'Крок 3: перейди від одиниці до шуканої кількості.',
        // winkelsumme6: внутрішні кути, рисунок до доведення
        'Dreieck': 'Трикутник', 'Beweisfigur': 'Рисунок до доведення', 'Ansicht': 'Вигляд',
        'Dreieck mit seinen Innenwinkeln': 'Трикутник і його внутрішні кути',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': 'Трикутник, його внутрішні кути й паралельна пряма через C',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            'Тягни за вершини. Кути змінюються, а їхня сума — ні. Значення округлено до цілих градусів.',
        // konstruktion6: the Ukrainian criteria ССС, СКС, КСК, ССК (С сторона, К кут; ССК = two sides and the angle opposite the larger one, German SsW), ККК
        'sss': 'ССС', 'sws': 'СКС', 'wsw': 'КСК', 'SsW': 'ССК', 'www': 'ККК', 'Gegeben': 'Дано',
        'Seite $a$': 'Сторона $a$', 'Seite $b$': 'Сторона $b$', 'Seite $c$': 'Сторона $c$',
        'Winkel $\\alpha$': 'Кут $\\alpha$', 'Winkel $\\beta$': 'Кут $\\beta$', 'Seite $a$ gegenüber $\\alpha$': 'Сторона $a$ навпроти $\\alpha$',
        'Genau ein Dreieck.': 'Рівно один трикутник.', 'Kein Dreieck.': 'Трикутника не існує.', 'Zwei Dreiecke.': 'Два трикутники.',
        'Unendlich viele Dreiecke.': 'Безліч трикутників.',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            'Кола з центром $A$ і радіусом $r = b$ та з центром $B$ і радіусом $r = a$ перетинаються над $c$ рівно в одній точці.',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': 'На стороні кута $\\alpha$ відкладають $b$. Кінець відрізка — точка $C$.',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            'Коло з центром $B$ перетинає сторону кута двічі. Ці дані не задають трикутник однозначно.',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': 'Протилежна сторона $a$ більша: $a \\geq c$.',
        'Der Kreis berührt den Schenkel nur.': 'Коло лише дотикається до сторони кута.',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': 'Коло з центром $B$ не дістає до сторони кута.',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            'Усі мають однакову форму, але різні розміри. Три кути не задають трикутник.',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            'Третій кут і так відомий: $\\gamma = 180^\\circ - \\alpha - \\beta$. Бракує довжини.',
        // seitenwinkel6: три палички
        'Dreieck aus drei Stäben': 'Трикутник із трьох паличок', 'Die Stäbe ergeben kein Dreieck': 'Із паличок не складається трикутник',
        // flaeche6: дельтоїд (German Drachenviereck); g (основа) and h (висота) stay, as the picture draws them; the area S is a rule
        'Trapez': 'Трапеція', 'Drachenviereck': 'Дельтоїд',
        'Grundseite $g$': 'Основа $g$', 'Höhe $h$': 'Висота $h$', 'Diagonale $e$': 'Діагональ $e$', 'Diagonale $f$': 'Діагональ $f$',
        'Zerlegen und verschieben': 'Розрізати й перекласти',
        // prisma6: об’ємний рисунок, розгортка; the letters S_осн, S_біч, S_повн, P_осн of the Ukrainian textbooks (German G, M, O, u) are phrases and rules
        'Dreiecksprisma': 'Трикутна призма', 'Quader': 'Прямокутний паралелепіпед', 'Trapezprisma': 'Призма з трапецією', 'Sechseckprisma': 'Шестикутна призма',
        'Prisma': 'Призма', 'Grundkante $a$': 'Ребро основи $a$', 'Höhe $h$ des Prismas': 'Висота призми $h$',
        // zufall6: випадковий експеримент, монета (герб / число), гральний кубик (a rule: "Würfel" is also the cube), колесо фортуни;
        // the sectors in the feminine as the engine's 'Blau': 'Синя' (червона / синя / зелена частина)
        'Münze': 'Монета', 'Glücksrad': 'Колесо фортуни', 'Versuch': 'Експеримент', 'Kopf': 'Герб', 'Zahl': 'Число', 'Rot': 'Червона', 'Grün': 'Зелена',
        '1-mal': '1 раз', '10-mal': '10 разів', '100-mal': '100 разів', 'Löschen': 'Очистити',
        'Säulendiagramm der relativen Häufigkeiten': 'Стовпчаста діаграма відносних частот',
        'absolut': 'абсолютна', 'relativ': 'відносна', 'in %': 'у %',
        // book uk-3 mathe7-uk:
        // kreisdiagramm6: the survey «Як ти добираєшся до школи?»
        'zu Fuß': 'пішки', 'Fahrrad': 'велосипед', 'Bus oder Bahn': 'автобус або поїзд', 'Auto': 'автомобіль', 'Anteil': 'Частка', 'Winkel': 'Кут', 'zusammen': 'разом',
        // vierecke6 (Haus der Vierecke = дім чотирикутників; the node "gleichschenkliges / Trapez" in two lines and the sentence "Jedes … ist auch …"
        // are rules below; Quadrat, Parallelogramm (os6.js), Trapez, Drachenviereck (gy6.js uk-2), Rechteck (gy7.js) are words of other blocks)
        'Quadrat': 'Квадрат', 'Raute': 'Ромб', 'Viereck': 'Чотирикутник', 'Parallelogramm': 'Паралелограм', 'Rechteck': 'Прямокутник',
        'gleichschenkliges Trapez': 'Рівнобічна трапеція', 'Haus der Vierecke': 'Дім чотирикутників',
        'parallele Seiten': 'паралельні сторони', 'gleich lange Seiten': 'рівні сторони', 'rechte Winkel': 'прямі кути', 'Symmetrieachsen': 'осі симетрії',
        'Diagonalen halbieren sich': 'діагоналі діляться навпіл', 'Diagonalen senkrecht': 'діагоналі перпендикулярні', 'Diagonalen gleich lang': 'діагоналі рівні',
        '2 Paare': '2 пари', '1 Paar': '1 пара', 'alle vier': 'усі чотири', 'je zwei gegenüber': 'протилежні попарно', 'keine nötig': 'не потрібні',
        'keins nötig': 'не потрібно', 'die beiden Schenkel': 'дві бічні сторони', 'je zwei benachbarte': 'сусідні попарно',
        'nur eine die andere': 'лише одна ділить іншу', 'mindestens 1': 'щонайменше 1', 'ja': 'так', 'nein': 'ні',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            '<b>Чотирикутник</b> стоїть у самому низу: йому потрібні лише чотири вершини й чотири сторони, більше нічого.',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            'Торкнися чотирикутника в домі. Що нижче, те загальніше; що вище, те має більше властивостей.',
        // flaeche6: the name of its switch (a word of gy5.js on the pages of grade 6)
        'Figur': 'Фігура',
        // prisma6: the switch Schrägbild / Netz (Netz = розгортка; a word of gy5.js on the pages of grade 6)
        'Netz': 'Розгортка',
        // vierecke6: the nominative of the node "gleichschenkliges Trapez" (used by the sentence rule above, here as a whole label too)
        'gleichschenklige Trapez': 'рівнобічна трапеція',
        // book uk-4 mathe8-uk:
        // the gy6 helpers outside every widget that check.mjs counts for every page with gy6 (vierecke6, linien6; as the os6 words)
        'Parallelogramm': 'Паралелограм', 'Quadrat': 'Квадрат', 'Rechteck': 'Прямокутник',
        // book uk-8 mathegy6-uk:
        // bruchbild6: the GY 6 pages load gy6 without gy5, so the gy5 words of uk-1 are repeated here (same Ukrainian)
        'Zähler': 'Чисельник', 'Nenner': 'Знаменник', 'Kreis': 'Круг', 'Streifen': 'Смужка', 'Bild': 'Рисунок',
        // vorrang6, probieren6 (the gy5 / gy7 buttons, same Ukrainian, for pages without those modules)
        'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        // prisma6: the switch Schrägbild / Netz ('Schrägbild' is a word of gy5.js, which the GY 6 pages do not load; same Ukrainian)
        'Schrägbild': 'Об’ємний рисунок',
        // bruchop6: the operation switch ('plus', 'minus' are words of gy5.js, which the GY 6 pages do not load; same Ukrainian)
        'plus': 'плюс', 'minus': 'мінус',
        // sieb6 and primfaktor6 (ggT = НСД, kgV = НСК, notatsiia.md; 'Alle Schritte' as gy7 / gy8 / os5)
        'Nächste Primzahl': 'Наступне просте число', 'Alle Schritte': 'Усі кроки',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': '1 не є простим числом: воно має лише один дільник. Натисни «Наступне просте число».',
        'Vielfache von 2': 'кратні 2', 'von 3': '3', 'von 5': '5', 'von 7': '7',
        'ggT': 'НСД', 'kgV': 'НСК',
        // linien6: the buttons and the bold name above the explanation (the module's LIN table; the points keep U, I, H, S as the widget draws them)
        'Mittelsenkrechten': 'Серединні перпендикуляри', 'Winkelhalbierende': 'Бісектриси', 'Höhen': 'Висоти', 'Seitenhalbierende': 'Медіани', 'Linien': 'Лінії',
        // dreisatz6: the geometrie unit rule (uk-5) turns "3 kg" into "3 кг" before the words are tried, so the uk-2 keys are repeated in their converted form
        '3 кг Äpfel kosten 7,50 €. Wie viel kosten 5 кг?': '3 кг яблук коштують 7,50 €. Скільки коштують 5 кг?',
        '5 кг Äpfel kosten 12,50 €.': '5 кг яблук коштують 12,50 €.',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy6/*)
        ['Äpfel: 1 кг kostet 2,50 €', 'Яблука: 1 кг коштує 2,50 €'],
        // book uk-2 mathe6-uk:
        // bruchbild6
        ['Bruch: $', 'Дріб: $'], ['Dezimalzahl: $', 'Десятковий дріб: $'], ['Prozent: $', 'У відсотках: $'],
        ['Der gekürzte Nenner ', 'Знаменник нескоротного дробу '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', ' не має простих множників, крім 2 і 5. Розширюємо на $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. Десятковий дріб <b>скінченний</b>.'],
        ['$ enthält den Primfaktor $', '$ має простий множник $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$. До 10, 100, 1000 … розширити не можна: десятковий дріб <b>періодичний</b>.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ і $5 \\in \\mathbb{N}$", "…, але $x \\notin \\mathbb{N}$"
        ['$ und $', '$ і $'], [', aber $', ', але $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$: серед дробових чисел таке віднімання неможливе. Від’ємні числа ти вивчатимеш у 7 класі.'],
        ['Hauptnenner: $', 'Найменший спільний знаменник: $'], ['$ (das kleinste gemeinsame Vielfache von $', '$ (найменше спільне кратне чисел $'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$: скільки разів «ніщо» вміщується в чомусь? На це запитання немає відповіді. На $0$ ніколи не ділять.'],
        // vorrang6
        ['<b>Jetzt:</b> ', '<b>Зараз:</b> '], ['Punktrechnung zuerst: $', 'спочатку множення: $'], ['Hauptnenner 4: $', 'найменший спільний знаменник 4: $'],
        ['Die Klammer zuerst: $', 'спочатку дужки: $'], ['Punkt vor Strich: $', 'множення раніше за віднімання: $'],
        ['Zwei Punktrechnungen: die linke zuerst. $', 'ділення й множення: спочатку те, що ліворуч. $'],
        ['Fertig. Ohne Ausklammern: $', 'Готово. Без винесення за дужки: $'], ['$, mehr Arbeit.', '$ — більше роботи.'],
        // probieren6: "$x = 2$: $… = …$, і $… < …$"
        [', und $', ', і $'], ['Es passen: ', 'Підходять: '], ['Bisher passt keiner.', 'Поки що не підходить жодне.'],
        // pfeile6: the picture's aria label (the names of the six maps in lower case), the reasons
        ['Pfeildarstellung: ', 'Стрілкова діаграма: '],
        ['Schüler → Vorname', 'учень → ім’я'], ['Vorname → Schüler', 'ім’я → учень'], ['Schüler → Sitzplatz', 'учень → місце'],
        ['Zahl → Teiler', 'число → дільники'], ['Zahl → Doppeltes', 'число → подвоєне'], ['Zahl → Rest bei : 3', 'число → остача від ділення на 3'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            'Від кожного елемента ліворуч виходить рівно одна стрілка, і до кожного елемента праворуч приходить рівно одна стрілка. У зворотному напрямку відповідність теж однозначна.'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', 'Від кожного елемента ліворуч виходить рівно одна стрілка. '],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            '<b>багатозначна:</b> від якогось елемента виходить кілька стрілок. <b>однозначна:</b> від кожного — рівно одна. <b>взаємно однозначна:</b> однозначна, і в зворотному напрямку теж однозначна.'],
        // darstellung6
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', 'Осіннього дня кожні дві години вимірюють температуру.'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', 'Прокат велосипеда коштує 3 € за годину.'],
        ['Diagramm: ', 'Діаграма: '], ['Gewählt: ', 'Вибрано: '],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            'Свічка горить рівномірно, також і між повними годинами. Тому точки можна з’єднати лінією.'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            'Пунктир лише з’єднує точки вимірювань. Що було між ними, точно не відомо.'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', 'Платять лише за цілі години, тому є тільки окремі точки.'],
        // proportional6
        ['Graph der Zuordnung ', 'Графік відповідності: '],
        ['Äpfel: 1 kg kostet 2,50 €', 'Яблука: 1 кг коштує 2,50 €'], ['24 Stück Kuchen werden gerecht verteilt', '24 шматки пирога ділять порівну'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', 'Таксі: 3 € за посадку і 2 € за км'], ['. Zieh den gelben Punkt.', '. Потягни жовту точку.'],
        ['Der Quotient $y : x$ ist immer $2{,}5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            'Частка $y : x$ завжди дорівнює $2{,}5$: <b>пряма пропорційність</b>. Графік — пряма, що проходить через початок координат.'],
        ['Das Produkt $x \\cdot y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            'Добуток $x \\cdot y$ завжди дорівнює $24$: <b>обернена пропорційність</b>. Удвічі більше людей — удвічі менше пирога кожному.'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            'Чим більше кілометрів, тим дорожче. Але частка змінюється: <b>не пропорційна</b>. Пряма не проходить через початок координат.'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', 'Крок 2: зведи до одиниці. '],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', 'Пряма пропорційність: з обома сторонами виконують ту саму дію з тим самим числом.'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            'Обернена пропорційність: праворуч виконують протилежну дію. «: 4» ліворуч стає «· 4» праворуч.'],
        // winkelsumme6
        ["Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta'$ und $\\beta$. ",
            "Пунктирна пряма паралельна $\\overline{AB}$. $\\alpha'$ і $\\alpha$ — різносторонні кути при паралельних прямих, тому вони рівні. Так само $\\beta'$ і $\\beta$. "],
        ["Zusammen mit $\\gamma$ bilden $\\alpha'$ und $\\beta'$ einen gestreckten Winkel: $180^\\circ$.", "Разом із $\\gamma$ кути $\\alpha'$ і $\\beta'$ утворюють розгорнутий кут: $180^\\circ$."],
        // konstruktion6: the criteria, the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            '<b>Ознака рівності ССС:</b> якщо три сторони одного трикутника відповідно дорівнюють трьом сторонам іншого, то такі трикутники рівні.'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            '<b>Ознака рівності СКС:</b> якщо дві сторони й кут між ними одного трикутника відповідно дорівнюють двом сторонам і куту між ними іншого, то такі трикутники рівні.'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            '<b>Ознака рівності КСК:</b> якщо сторона й два прилеглі до неї кути одного трикутника відповідно дорівнюють стороні й двом прилеглим до неї кутам іншого, то такі трикутники рівні.'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            '<b>Ознака рівності ССК:</b> якщо дві сторони одного трикутника й кут навпроти <b>більшої</b> з них відповідно дорівнюють двом сторонам і такому самому куту іншого, то такі трикутники рівні.'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', 'Вільні сторони кутів перетинаються в точці $C$. '],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '. Для $\\gamma$ нічого не залишається, сторони кутів розходяться.'],
        ['$\\alpha + \\beta$ ist schon $', '$\\alpha + \\beta$ уже дорівнює $'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', 'Кола лише дотикаються на найдовшій стороні.'],
        ['Die Kreise treffen sich nicht.', 'Кола не перетинаються.'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', 'Усі сторони рівні: усі кути по $60^\\circ$. '],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            'Дві сторони рівні: трикутник рівнобедрений, і кути при основі рівні.'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            'Дві коротші палички разом рівно такої довжини, як найдовша: вони лягають на неї пласко. Це не трикутник.'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', 'Дві коротші палички не дістають одна до одної, хоч як їх повертай.'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>Нерівність трикутника:</b> дві сторони разом завжди мають бути довшими за третю.'],
        // flaeche6: the picture's name and the four explanations
        ['Parallelogramm: zerlegen und verschieben', 'Паралелограм: розрізаємо й перекладаємо'], ['Dreieck: zerlegen und verschieben', 'Трикутник: розрізаємо й перекладаємо'],
        ['Trapez: zerlegen und verschieben', 'Трапеція: розрізаємо й перекладаємо'], ['Drachenviereck: zerlegen und verschieben', 'Дельтоїд: розрізаємо й перекладаємо'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.',
            'Відрізаний трикутник зсувається праворуч. Паралелограм перетворюється на прямокутник із тією самою основою й тією самою висотою.'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.',
            'Копія трикутника повертається навколо середини однієї зі сторін. Разом вони утворюють паралелограм. Трикутник — його половина.'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.',
            'Копія трапеції повертається навколо середини бічної сторони. Разом вони утворюють паралелограм з основою $a + c$.'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.',
            'Чотири трикутники дельтоїда відкидаються назовні. Вони заповнюють рівно половину прямокутника, сторони якого — дві діагоналі.'],
        // prisma6: the four result lines (the gy5 unit rule has already made \text{cm} Cyrillic), the explanations
        ['Grundfläche $G ', 'Площа основи $S_\\text{осн} '], ['$, Umfang der Grundfläche $u ', '$, периметр основи $P_\\text{осн} '],
        ['Mantel $M = u \\cdot h ', 'Бічна поверхня $S_\\text{біч} = P_\\text{осн} \\cdot h '],
        ['Oberfläche $O = 2 \\cdot G + M ', 'Повна поверхня $S_\\text{повн} = 2 \\cdot S_\\text{осн} + S_\\text{біч} '],
        ['Volumen $V = G \\cdot h ', 'Об’єм $V = S_\\text{осн} \\cdot h '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            'Косокутна проєкція: основа спереду в натуральну величину. Ребра, що йдуть углиб, проведено під кутом $45^\\circ$, і вони вдвічі коротші. Невидимі ребра — штрихові.'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            'Розгортка складається з двох основ і бічної поверхні. Бічна поверхня — прямокутник: його ширина дорівнює периметру основи $P_\\text{осн}$, а висота — $h$.'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            'Відносна частота = абсолютна частота : кількість експериментів. Пунктирна лінія показує ймовірність'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', ' (червона частина — половина колеса, синя — третина, зелена — шоста частина)'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '. Чим більше експериментів, тим ближче до неї зазвичай підходять стовпчики.'],
        // book uk-3 mathe7-uk:
        // kreisdiagramm6: picture, survey, the angle sentence, the aria labels of the steppers ("zu Fuß kleiner")
        ['Kreisdiagramm: Wie kommst du zur Schule?', 'Кругова діаграма: як ти добираєшся до школи?'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', 'Опитування в класі: як ти добираєшся до школи?'],
        ['Winkel = Anteil · 360°. ', 'Кут = частка · 360°. '], ['Eine Person entspricht hier $', 'Тут одній людині відповідає $'],
        ['zu Fuß größer', 'пішки — більше'], ['zu Fuß kleiner', 'пішки — менше'], ['Fahrrad größer', 'велосипед — більше'], ['Fahrrad kleiner', 'велосипед — менше'],
        ['Bus oder Bahn größer', 'автобус або поїзд — більше'], ['Bus oder Bahn kleiner', 'автобус або поїзд — менше'], ['Auto größer', 'автомобіль — більше'],
        ['Auto kleiner', 'автомобіль — менше'],
        // book uk-4 mathe8-uk:
        // book uk-8 mathegy6-uk:
        // titelbildgy6 (the cover of GY 6; a phrase, as the covers of os6/os8)
        // sieb6: the picture's name
        ['Sieb des Eratosthenes: die Zahlen von 1 bis 100', 'Решето Ератосфена: числа від 1 до 100'],
        // primfaktor6: the two inputs, the prime case, the explanation and the hint for a wrong input
        ['Zahl $a$ ', 'Число $a$ '], ['Zahl $b$ ', 'Число $b$ '],
        ['$ ist eine <b>Primzahl</b>.', '$ — <b>просте число</b>.'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            'НСД складається з простих множників, які є в <b>обох</b> розкладах. НСК містить кожен простий множник стільки разів, скільки він трапляється <b>щонайбільше</b>. '],
        ['Damit kürzt man: $', 'Так скорочують дріб: $'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', 'Ці два числа не мають спільних дільників, крім 1.'],
        ['Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.', 'Введи для $a$ натуральне число від 2 до 9999.'],
        // linien6: the aria label and the explanations
        ['Dreieck mit seinen Mittelsenkrechten', 'Трикутник із серединними перпендикулярами'], ['Dreieck mit seinen Winkelhalbierende', 'Трикутник із бісектрисами'],
        ['Dreieck mit seinen Höhen', 'Трикутник із висотами'], ['Dreieck mit seinen Seitenhalbierende', 'Трикутник із медіанами'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            'Кожна точка серединного перпендикуляра рівновіддалена від двох вершин. Точка перетину $U$ рівновіддалена від <b>усіх трьох вершин</b>: це центр описаного кола.'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' У тупокутному трикутнику $U$ лежить зовні.'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' У прямокутному трикутнику $U$ лежить точно на найдовшій стороні.'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' У гострокутному трикутнику $U$ лежить усередині.'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            'Кожна точка бісектриси рівновіддалена від двох сторін кута. Точка перетину бісектрис $I$ рівновіддалена від <b>усіх трьох сторін</b>: це центр вписаного кола. Він завжди лежить усередині.'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            'Висота — це перпендикуляр, опущений з вершини на протилежну сторону. Три висоти перетинаються в одній точці $H$.'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' У тупокутному трикутнику $H$ лежить зовні: сторони треба продовжити (штрихова лінія).'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' У прямокутному трикутнику $H$ — це вершина прямого кута.'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            'Медіана сполучає вершину із серединою протилежної сторони. Точка перетину медіан $S$ — центр ваги: трикутник із картону можна втримати в цій точці на вістрі голки.'],
        ['Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild',
            'Обкладинка: круг із трьома кольоровими восьмими частинами, прості числа до 30 у вигляді яскравих точок, трикутник із трьома кутами й паралельною прямою через вершину, трикутна призма на об’ємному рисунку'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book uk-2 mathe6-uk:
        // the aria labels of the steppers: "Zähler kleiner" → "Зменшити чисельник", "erster Nenner größer" → "Збільшити перший знаменник"
        [/^(erster |zweiter )?(Zähler|Nenner)( [12])? (kleiner|größer)$/, (m, o, w, k, d) => (d === 'kleiner' ? 'Зменшити ' : 'Збільшити ') +
            (o ? (o === 'erster ' ? 'перший ' : 'другий ') : '') + (w === 'Zähler' ? 'чисельник' : 'знаменник') + (k || '')],
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, (m, z, n) => 'Рисунок дробу ' + z + '/' + n],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, (m, n) => 'Нуль частин із ' + n + ' — це нічого: $0$.'],
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>/g, (m, i, n) => 'Число ' + i + ' з ' + n + ': куди належить <b>'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig\./g, (m, k, n) => 'Усі числа розподілено, ' + k + ' з ' + n + ' — правильно з першої спроби.'],
        [/Alle Zahlen sind einsortiert\./g, 'Усі числа розподілено.'],
        // bruchop6: the steps of the sums, the green cells of the product (accusative plural), the division "вміщується … 3 рази"
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)\. Der Nenner bleibt\./g,
            (m, v) => 'Спочатку звести до спільного знаменника, потім ' + (v === 'addieren' ? 'додати' : 'відняти') + ' чисельники. Знаменник залишається тим самим.'],
        [/<span class="g-phi">[^<]*<\/span>: \$(\d+)\$ von \$(\d+)\$ Kästchen\. Das ist \$([^$]*)\$ von \$([^$]*)\$\./g, (m, k, n, a, b) =>
            '<span class="g-phi">Зеленим</span> зафарбовано $' + k + '$ ' + BuchUK.plural(k, 'клітинку', 'клітинки', 'клітинок') + ' із $' + n + '$. Це $' + a + '$ від $' + b + '$.'],
        [/\$([^$]*)\$ passt \$([^$]*)\$-mal in \$([^$]*)\$\./g, (m, a, k, b) =>
            '$' + a + '$ уміщується в $' + b + '$ $' + k + '$ ' + (/^\d+$/.test(k) ? BuchUK.plural(k, 'раз', 'рази', 'разів') : 'раза') + '.'],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist\./g, (m, r, x) =>
            'Шукаємо всі числа, для яких ліва частина ' + (r === 'kleiner' ? 'менша від ' : 'більша за ') + x + '.'],
        [/Geprüft: (\d+) von (\d+) Werten\. /g, (m, k, n) => 'Перевірено: ' + k + ' з ' + n + ' значень. '],
        // pfeile6: the type and the reasons ("Від «Олена» виходять 2 стрілки"), with the Ukrainian name of Lena
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)\. /g, (m, k) => 'Відповідність ' +
            ({ 'mehrdeutig': 'багатозначна', 'eindeutig, aber nicht eineindeutig': 'однозначна, але не взаємно однозначна', 'eineindeutig': 'взаємно однозначна' })[k] + '. '],
        [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, (m, x, n) => 'Від «' + ({ 'Lena': 'Олена' }[x] || x) + '» ' +
            BuchUK.plural(n, 'виходить', 'виходять', 'виходить') + ' ' + n + ' ' + BuchUK.plural(n, 'стрілка', 'стрілки', 'стрілок') + '.'],
        [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, (m, x, n) => 'Але до «' + ({ 'Lena': 'Олена' }[x] || x) + '» ' +
            BuchUK.plural(n, 'приходить', 'приходять', 'приходить') + ' ' + n + ' ' + BuchUK.plural(n, 'стрілка', 'стрілки', 'стрілок') + ', тож у зворотному напрямку відповідність не однозначна.'],
        // darstellung6: the candle (the gy5 unit rule has already made "cm" Cyrillic), "Gewählt: Uhrzeit 12 → Temperatur 14." (the table heads are the words above)
        [/Eine Kerze ist 20 (?:cm|см) hoch\. Jede Stunde brennt sie 2,5 (?:cm|см) herunter\./g, 'Свічка має висоту 20 см. Щогодини вона згоряє на 2,5 см.'],
        [/Gewählt: Uhrzeit (\S+) → Temperatur /g, 'Gewählt: час $1 → температура '],
        // dreisatz6: the amounts with their unit and the Ukrainian plural ("4 насоси", "1 зошит", "120 днів", "6 год", "3 кг")
        [/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage|kg|h)</g, (m, n, u) => '>' + n + ' ' + ({ 'kg': 'кг', 'h': 'год' }[u] ||
            BuchUK.plural(n, ...({ 'Pumpen': ['насос', 'насоси', 'насосів'], 'Hefte': ['зошит', 'зошити', 'зошитів'], 'Kaninchen': ['кролик', 'кролики', 'кроликів'],
                'Tage': ['день', 'дні', 'днів'] })[u])) + '<'],
        // konstruktion6: the sentence with the two lengths (the gy5 unit rule has already made "cm" Cyrillic), the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d,]+) (?:cm|см) lang, die längste ([\d,]+) (?:cm|см)\. /g, 'Дві коротші сторони разом мають довжину $1 см, а найдовша — $2 см. '],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => 'Побудова за ' + ({ sss: 'ССС', sws: 'СКС', wsw: 'КСК', SsW: 'ССК', www: 'ККК' })[k]],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste\. /g,
            (m, s1, w, s2) => 'Навпроти <span class="g-lam">найдовшої сторони $' + s1 + '$</span> лежить <span class="g-lam">найбільший кут $' + w + '$</span>, навпроти <span class="g-cy">найкоротшої $' + s2 + '$</span> — найменший. '],
        // flaeche6: the area S (German A) in the four formulas, as the page writes it
        [/<br>\$A = (?=g \\cdot h|\\tfrac12 \\cdot)/g, () => '<br>$S = '],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders" - the genitive s is part of the source), S_осн and S_біч in the pictures
        [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
            ({ 'Dreiecksprisma': 'Трикутна призма', 'Quader': 'Прямокутний паралелепіпед', 'Trapezprisma': 'Призма з трапецією', 'Sechseckprisma': 'Шестикутна призма' })[k] +
            ' на об’ємному рисунку: основа спереду в натуральну величину, глибина під кутом 45 градусів і вдвічі коротша'],
        [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) => 'Розгортка ' +
            ({ 'Dreiecksprisma': 'трикутної призми', 'Quader': 'прямокутного паралелепіпеда', 'Trapezprisma': 'призми з трапецією', 'Sechseckprisma': 'шестикутної призми' })[k] +
            ': дві основи й бічна поверхня з прямокутників'],
        [/(<text class="g-area"[^>]*>)([GM])(<\/text>)/g, (m, a, l, b) => a + 'S<tspan font-size="65%" dy="4">' + (l === 'G' ? 'осн' : 'біч') + '</tspan>' + b],
        // zufall6: the die (a rule: "Würfel" is also the cube of other books), the number of trials
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button><button type="button" data-v="rad">)/g, '$1Кубик$2'],
        [/>(\d+) Versuche</g, (m, n) => '>' + n + ' ' + BuchUK.plural(n, 'експеримент', 'експерименти', 'експериментів') + '<'],
        // book uk-3 mathe7-uk:
        // kreisdiagramm6: the two table heads that are not plain words
        [/<th>Anzahl<\/th>/g, '<th>Кількість</th>'], [/<th>Prozent<\/th>/g, '<th>Відсоток</th>'],
        // vierecke6: the node "рівнобічна / трапеція" in two lines (Trapez is already a word: \u0003…\u0004), and
        // "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …" → "Кожен <b>квадрат</b> є також прямокутником, ромбом, … і чотирикутником."
        [/>gleichschenkliges(<\/text><text class="g6-nodetxt"[^>]*>)(?:Trapez|\u0003\d+\u0004)(?=<\/text>)/g, '>Рівнобічна$1трапеція'],
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\./g, (m, s, list) => {
            const NOM = { 'Quadrat': ['квадрат', 'm'], 'Rechteck': ['прямокутник', 'm'], 'Raute': ['ромб', 'm'], 'Parallelogramm': ['паралелограм', 'm'],
                'gleichschenklige Trapez': ['рівнобічна трапеція', 'f'], 'Drachenviereck': ['дельтоїд', 'm'], 'Trapez': ['трапеція', 'f'], 'Viereck': ['чотирикутник', 'm'] };
            const INS = { 'Quadrat': 'квадратом', 'Rechteck': 'прямокутником', 'Raute': 'ромбом', 'Parallelogramm': 'паралелограмом',
                'gleichschenkliges Trapez': 'рівнобічною трапецією', 'Drachenviereck': 'дельтоїдом', 'Trapez': 'трапецією', 'Viereck': 'чотирикутником' };
            const n = NOM[s] || [s, 'm'];
            const items = list.split(', ').map(x => INS[x.replace(/^eine? /, '')] || x.replace(/^eine? /, ''));
            const last = items.pop();
            return (n[1] === 'f' ? 'Кожна' : 'Кожен') + ' <b>' + n[0] + '</b> є також ' + (items.length ? items.join(', ') + ' і ' : '') + last + '.';
        }],
        // book uk-4 mathe8-uk:
        // book uk-8 mathegy6-uk:
        // sieb6: the message after a step (the prime, the first multiple, how many, the list) with the Ukrainian plural, the count line and the end
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl\. Gestrichen werden ihre Vielfachen ab \$(\d+) \\cdot (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)\.( Kleinere Vielfache wie \$(\d+)\$ waren schon weg\.)?/g,
            (m, p, a, b, c, n, list, more, w) => 'Число $' + p + '$ не викреслене, отже, воно просте. Викреслюємо його кратні, починаючи з $' + a + ' \\cdot ' + b + ' = ' + c + '$: ' +
                n + ' ' + BuchUK.plural(n, 'число', 'числа', 'чисел') + ' (' + list + ').' + (more ? ' Менші кратні, як-от $' + w + '$, уже викреслено.' : '')],
        [/Schon \$([^$]*)\$ ist größer als 100\. Alles, was noch übrig ist, ist eine Primzahl\. <b>Fertig: 25 Primzahlen bis 100\.<\/b>/g,
            (m, x) => 'Уже $' + x + '$ більше за 100. Усі числа, що залишилися, прості. <b>Готово: 25 простих чисел до 100.</b>'],
        [/Gefunden: (\d+) Primzahlen\. Gestrichen: /g, (m, n) => 'Знайдено простих чисел: ' + n + '. Викреслено: '],
        // primfaktor6: the name of the tree (НСД(a, b) keeps the comma: the math is masked while the rules run - engine wish)
        [/Faktorbaum von (\d+)/g, (m, n) => 'Дерево множників числа ' + n],
        // linien6: the line under the buttons, "· Schnittpunkt $U$: Umkreismittelpunkt" (U, I, H, S stay as the picture draws them)
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · точка перетину $' + p + '$: ' +
            ({ 'Umkreismittelpunkt': 'центр описаного кола', 'Inkreismittelpunkt': 'центр вписаного кола', 'Höhenschnittpunkt': 'точка перетину висот',
                'Schwerpunkt': 'центр ваги' })[w]],
    ]
});
