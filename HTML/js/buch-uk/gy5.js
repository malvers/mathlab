/* js/buch-uk/gy5.js — Ukrainian for the widgets of js/buch-gy5.js.
 * Loaded by the Ukrainian editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy5.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy5', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book uk-1 mathe5-uk:
        // stellenwert5: таблиця розрядів with the class heads МЛРД, МІЛЬЙОНИ, ТИСЯЧІ, ОДИНИЦІ (the column letters С Д О are a rule)
        'MRD.': 'МЛРД', 'MILLIONEN': 'МІЛЬЙОНИ', 'TAUSENDER': 'ТИСЯЧІ', 'EINER': 'ОДИНИЦІ',
        'Zufallszahl': 'Випадкове число', 'Alles auf 0': 'Усе на 0', 'plus': 'плюс', 'minus': 'мінус',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'Натискай ▲ або ▼, щоб змінити цифру. Одиниця кожного розряду в десять разів більша за одиницю сусіднього розряду праворуч.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'Натуральне число: після коми цифр немає.',
        // zahlenstrahl5: the places as nominative plurals (десятки, сотні …, as the os5 steps "Десятки:"), округлити в більший /
        // менший бік
        'Zehner': 'Десятки', 'Hunderter': 'Сотні', 'Tausender': 'Тисячі', 'Zehntausender': 'Десятки тисяч',
        'Hunderttausender': 'Сотні тисяч', 'Millionen': 'Мільйони', 'Runden auf': 'Округлити до розряду', 'Neue Zahl': 'Нове число',
        'Mitte': 'Середина',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'Перетягни точку. Якщо вона точно посередині або правіше, округлюємо в більший бік, інакше — в менший.',
        // sieb5: решето Ератосфена, закреслити, розклад на прості множники
        'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.':
            'Натисни на число: ти побачиш усі його дільники й розклад на прості множники.',
        'Starte das Sieb mit „Nächster Schritt“.': 'Запусти решето кнопкою «Наступний крок».',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': 'Число 1 <b>не є простим</b>: у нього лише один дільник.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': 'Число 2 — перше просте число. Усі кратні йому числа 4, 6, 8, … закреслено.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': 'Число 3 — наступне просте число. Кратні йому числа 6, 9, 12, … закреслено.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': 'Число 5 — наступне просте число. Закреслено: 10, 15, 20, …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.':
            'Число 7 — наступне просте число. Нові закреслені: 49, 77, 91 та інші кратні 7.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'Готово! Наступним було б число 11, але 11 · 11 = 121 — це вже більше за 100. Усі незакреслені числа — <b>прості</b>: їх 25.',
        'Die 1 hat nur sich selbst als Teiler.': 'Число 1 має лише один дільник — саме себе.',
        'Zerlegung in Primfaktoren': 'Розклад на прості множники',
        // bruch5: круг, прямокутник, смужка; розширити (помножити чисельник і знаменник), скоротити; правильний / неправильний дріб,
        // мішане число
        'Kreis': 'Круг', 'Rechteck': 'Прямокутник', 'Streifen': 'Смужка', 'Bild': 'Рисунок', 'weniger': 'менше', 'mehr': 'більше',
        'Zähler': 'Чисельник', 'Nenner': 'Знаменник', 'Erweitern mit 2': 'Розширити на 2', 'mit 3': 'на 3', 'Kürzen': 'Скоротити',
        'Null Teile: der Bruch hat den Wert 0.': 'Нуль частин: дріб дорівнює 0.',
        'Ein <b>echter Bruch</b>: weniger als ein Ganzes.': '<b>Правильний дріб</b>: менше від цілого.',
        'Genau <b>ein Ganzes</b>.': 'Рівно <b>одне ціле</b>.', 'Der Bruch lässt sich nicht weiter kürzen.': 'Дріб уже нескоротний.',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            'Вводь дроби на зразок 3/4 або десяткові дроби на зразок 0,7, а також числа, більші за 1, — до 3.',
        'Zahlenstrahl mit zwei Zahlen': 'Числовий промінь із двома числами',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'Введи, будь ласка, два числа від 0 до 3, наприклад 3/4 або 0,7.',
        // einheiten5: сходинки одиниць (довжина, маса, час, площа, об’єм); the unit symbols in Cyrillic are a rule
        'Länge': 'Довжина', 'Masse': 'Маса', 'Zeit': 'Час', 'Fläche': 'Площа', 'Volumen': 'Об’єм', 'Größe': 'Величина', 'Wert': 'Значення',
        'von Einheit': 'з одиниці', 'in Einheit': 'в одиницю', 'in': 'в',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': 'Введи, будь ласка, число, наприклад 3,5.',
        'Gleiche Einheit, nichts zu tun.': 'Та сама одиниця — нічого перетворювати не треба.',
        'Bei Flächen ist die Umrechnungszahl immer 100.': 'Для одиниць площі сусідні одиниці завжди відрізняються в 100 разів.',
        'Bei Volumen ist die Umrechnungszahl immer 1000.': 'Для одиниць об’єму сусідні одиниці завжди відрізняються в 1000 разів.',
        'Achtung: Bei der Zeit gibt es keine Zehnerschritte.': 'Увага: одиниці часу відрізняються не в 10 разів.',
        // komma5: кома переміщується
        'Neu': 'Спочатку',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            'Під час множення на 10 кожна цифра зсувається на один розряд ліворуч, під час ділення — праворуч. Коротко кажуть: кома переміщується.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'неможливо: цифри вийшли б за межі таблиці.',
        // mittel5: середнє арифметичне як вирівнювання
        'Ausgleichen': 'Вирівняти', 'Neue Werte': 'Нові значення', 'Mittelwert': 'Середнє', 'Säulen mit dem Mittelwert': 'Стовпчики із середнім значенням',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'Тягни стовпчики вгору або вниз. «Вирівняти» розподіляє все чесно: кожен стовпчик отримує однаково.',
        'Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).': 'Те, що було над лінією (сірий пунктир), точно заповнює проміжки (жовті).',
        // winkel5: вимірювання та оцінювання кутів, сторони кута, проти годинникової стрілки; the kinds of angle are a rule
        'Messen': 'Вимірювання', 'Schätzen': 'Оцінювання', 'Modus': 'Режим', 'Deine Schätzung': 'Твоя оцінка', 'Schätzung in Grad': 'Оцінка в градусах',
        'Neuer Winkel': 'Новий кут', 'Ausgezeichnet': 'Чудово', 'Bitte eine Zahl eingeben.': 'Введи, будь ласка, число.',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            'Тягни за кінець другої сторони кута. Кут вимірюють проти годинникової стрілки, від горизонтальної сторони.',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': 'Яка величина цього кута? Оціни без вимірювання й натисни «Перевірити».',
        // koord5: система координат, вузли сітки, паралельні й перпендикулярні прямі
        'Geraden ein/aus': 'Прямі: показати / сховати', 'Finde den Punkt': 'Знайди точку',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            'Перетягуй точки. Вони «прилипають» до вузлів сітки. Спочатку праворуч (x), потім угору (y).',
        'Koordinatensystem mit vier Punkten': 'Система координат із чотирма точками',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'g ∥ h: прямі <b>паралельні</b>, вони ніколи не перетинаються.',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'g ⊥ h: прямі <b>перпендикулярні</b>.',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'g і h не паралельні й не перпендикулярні. Спробуй розташувати їх паралельно або перпендикулярно.',
        // quader5: прямокутний паралелепіпед, об’ємний рисунок, розгортка, одиничні кубики; the faces of the net
        'Schrägbild': 'Об’ємний рисунок', 'Netz': 'Розгортка', 'Einheitswürfel': 'Одиничні кубики', 'Ansicht': 'Вигляд',
        'Länge a (cm)': 'Довжина a (см)', 'Breite b (cm)': 'Ширина b (см)', 'Höhe c (cm)': 'Висота c (см)',
        'hinten': 'ззаду', 'oben': 'зверху', 'vorn': 'спереду', 'unten': 'знизу', 'links': 'ліворуч', 'rechts': 'праворуч',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'Протилежні грані мають однаковий колір: вони рівні.',
        'Alle Kanten gleich lang: ein Würfel.': 'Усі ребра однакові: це куб.',
        // rechteck5: площа S і периметр P (the letters are a rule), розбиття або доповнення
        'Zusammengesetzte Figur': 'Складена фігура', 'Figur': 'Фігура', 'Zerlegen': 'Розбиття', 'Ergänzen': 'Доповнення', 'Weg': 'Спосіб',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': 'Тягни за вершину. Клітинка має довжину 1 см і ширину 1 см, тобто площу 1 см².',
        'Ein Quadrat: alle vier Seiten gleich lang.': 'Квадрат: усі чотири сторони однакові.', 'Zerlegen in zwei Rechtecke:': 'Розбиваємо на два прямокутники:',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': 'Доповнюємо до великого прямокутника й віднімаємо зайвий шматок:',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            'Дивовижно: периметр такий самий, як у цілого прямокутника, бо «сходинка» має таку саму довжину, як відсутні сторони.',
        // spiegel5: осьова симетрія, паралельне перенесення, поворот навколо точки Z, загадка; точка-образ, образ фігури
        'Spiegelung': 'Осьова симетрія', 'Verschiebung': 'Перенесення', 'Drehung': 'Поворот', 'Rätsel': 'Загадка', 'Bewegung': 'Рух',
        'Achse senkrecht': 'Вісь вертикальна', 'waagerecht': 'горизонтальна', 'schräg': 'похила', 'Achse': 'Вісь', 'Drehwinkel': 'Кут повороту',
        'Neues Rätsel': 'Нова загадка', 'Figur und Bildfigur im Koordinatensystem': 'Фігура та її образ у системі координат',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            'Тягни вісь симетрії. Кожна точка-образ лежить на перпендикулярі до осі на тій самій відстані від неї, що й точка.',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': 'Тягни за вістря стрілки: кожна точка зсувається так само, як показує стрілка.',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': 'Вибери кут повороту. Фігуру повертають проти годинникової стрілки навколо точки Z.',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': 'Який рух переводить жовту фігуру в зелену?',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            'Образ має такий самий розмір, але він <b>перевернутий</b>: напрям обходу A → B → C → D змінюється на протилежний.',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': 'Кожна точка залишається на тій самій відстані від Z. Фігура не перевертається.',
        'Tippe auf deine Antwort.': 'Натисни на свою відповідь.',
        'Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.':
            'Підказка: якщо фігура перевернута, це осьова симетрія. Якщо всі сторони напрямлені так само, як раніше, це паралельне перенесення.',
        // symmetrie5: майстерня візерунків (симетрія відносно осі й відносно точки)
        'Achse waagerecht': 'Вісь горизонтальна', 'zwei Achsen': 'дві осі', 'Punkt': 'Точка', 'Symmetrie': 'Симетрія', 'Leeren': 'Очистити',
        'Beispiel': 'Приклад', 'Muster-Werkstatt': 'Майстерня візерунків',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            'Натискай на клітинки, щоб зафарбувати їх. Симетричні клітинки зафарбовуються самі.',
        // zahlschrift5: єгипетські знаки, римські цифри, цифри майя, двійкова система
        'Ägypten': 'Єгипет', 'Rom': 'Рим', 'Maya': 'Майя', 'Zweiersystem': 'Двійкова система', 'Zahlschrift': 'Запис чисел',
        'eins weniger': 'на один менше', 'eins mehr': 'на один більше',
        'Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.':
            'Кожен знак пишуть стільки разів, скільки потрібно. Порядок не важливий, нуль не потрібен. Риска — 1, пута — 10, мотузка — 100, лотос — 1000.',
        'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.':
            'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Якщо менший знак стоїть перед більшим, його віднімають: IV = 4, XC = 90, CM = 900.',
        'Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.':
            'Майя лічили двадцятками. Крапка = 1, риска = 5. Знизу вгору кожен ярус «важить» у двадцять разів більше. Для порожнього ярусу в них був знак нуля — мушля.',
        'Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.':
            'У двійковій системі є лише цифри 0 і 1. Кожен розряд «важить» удвічі більше, ніж сусідній праворуч. Так обчислюють комп’ютери.',
        // linien5: лічильна дошка Адама Різе з лініями й жетонами; викласти, додати, згрупувати
        'erste Zahl': 'перше число', 'zweite Zahl': 'друге число', 'Legen': 'Викласти', 'Dazulegen': 'Додати', 'Bündeln': 'Згрупувати',
        'Alles bündeln': 'Згрупувати все', 'Linienbrett mit Rechenpfennigen': 'Лічильна дошка з лініями й жетонами',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': 'Усе згруповано. Тепер можна зчитати результат.',
        'Rot markiert: Hier muss noch gebündelt werden.': 'Позначено червоним: тут ще треба згрупувати.',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            'П’ять жетонів на лінії замінюють одним жетоном у полі над нею, два жетони в полі — одним на наступній лінії. Так обчислювали 500 років тому.',
        // book uk-2 mathe6-uk:
        // winkelpaare5 (mathe6 lb3-1): вертикальні, суміжні, відповідні, (внутрішні) різносторонні кути
        'Scheitelwinkel': 'Вертикальні кути', 'Nebenwinkel': 'Суміжні кути', 'Stufenwinkel': 'Відповідні кути', 'Wechselwinkel': 'Різносторонні кути',
        'Winkelpaar': 'Пара кутів', 'Anderes Paar': 'Інша пара', 'h kippen': 'Нахилити h',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            'Потягни точку на прямій s, щоб повернути її. Після «Нахилити h» прямі g і h уже не паралельні.',
        'Zwei Geraden g und h, geschnitten von s': 'Дві прямі g і h, які перетинає пряма s',
        // book uk-7 mathegy5-uk:
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'Обкладинка: прямокутний паралелепіпед з одиничних кубиків, круг із трьома восьмими, кут зі шкалою, відображений дельтоїд, числовий промінь і цифри майя',
        // zahlschrift5, linien5: the label of the number slider
        'Zahl': 'Число',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book uk-1 mathe5-uk:
        // stellenwert5 (the number in words is the uk0 rule)
        ['Als Zehnerbruch: ', 'Звичайним дробом: '],
        // zahlenstrahl5
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'Якщо це 5, 6, 7, 8 або 9, округлюємо <b>в більший бік</b>.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'Якщо це 0, 1, 2, 3 або 4, округлюємо <b>в менший бік</b>.'],
        // bruch5
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', '<b>Неправильний дріб</b>: більше за ціле'], [', als gemischte Zahl $', ', у вигляді мішаного числа $'],
        ['Als Dezimalzahl: ', 'Десятковим дробом: '], [' · in Prozent: ', ' · у відсотках: '], ['Als Dezimalzahl ungefähr ', 'Десятковим дробом приблизно '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. Знаменник має простий множник, відмінний від 2 і 5, тому десятковий дріб нескінченний.'],
        // bruchstrahl5
        ['$ und $', '$ і $'], ['. Jetzt vergleicht man nur die Zähler: ', '. Тепер порівнюємо лише чисельники: '], ['Als Dezimalzahlen: ', 'Десятковими дробами: '],
        ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. Що правіше на числовому промені, то більше число.'],
        // einheiten5
        ['Rechnung: ', 'Обчислення: '],
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.',
            'Сходинками вниз до меншої одиниці: числове значення збільшується, тому <b>множимо</b>.'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.',
            'Сходинками вгору до більшої одиниці: числове значення зменшується, тому <b>ділимо</b>.'],
        // mittel5
        ['Mittelwert ', 'Середнє арифметичне '], ['Summe: ', 'Сума: '], ['Geteilt durch die Anzahl: ', 'Ділимо на кількість: '],
        // winkel5
        ['Deine Schätzung: ', 'Твоя оцінка: '],
        // koord5
        [' geht durch A und B, ', ' проходить через A і B, '], [' durch C und D.', ' — через C і D.'],
        ['Getroffen! A liegt auf ', 'Влучно! A лежить у точці '], ['<b>Aufgabe:</b> Zieh A auf den Punkt ', '<b>Завдання:</b> перетягни A в точку '],
        // quader5
        ['Alle 12 Kanten zusammen: ', 'Усі 12 ребер разом: '],
        // spiegel5
        ['Spiegelachse ', 'Вісь симетрії '], ['schräg durch ', 'похила через точку '],
        // book uk-2 mathe6-uk:
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            'Вертикальні кути лежать один навпроти одного при тій самій точці перетину. Вони <b>завжди рівні</b>.'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            'Суміжні кути лежать поруч при тій самій точці перетину й разом утворюють розгорнутий кут: їхня сума <b>завжди 180°</b>.'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            'Відповідні кути лежать при різних точках перетину з того самого боку від s і з того самого боку від прямих. '],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            'Різносторонні кути лежать при різних точках перетину по різні боки від s і між прямими. '],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', 'При <b>паралельних</b> прямих вони <b>рівні</b>.'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', 'Оскільки g і h <b>не паралельні</b>, ці кути різні.'],
        // book uk-7 mathegy5-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // the numbers in words of the helper wort() (stellenwert5) as Ukrainian writes them: чотири мільйони двадцять шість
        // тисяч п’ятсот дев’яносто дев’ять (тисяча is feminine: одна тисяча, дві тисячі; мільйон, мільярд masculine, the plural
        // forms by BuchUK.plural); a decimal number is read the Ukrainian school way, «три цілих сорок сім тисячних» for 3,047
        ...(() => {
            const ONES = ['', 'один', 'два', 'три', 'чотири', 'п’ять', 'шість', 'сім', 'вісім', 'дев’ять', 'десять', 'одинадцять', 'дванадцять',
                'тринадцять', 'чотирнадцять', 'п’ятнадцять', 'шістнадцять', 'сімнадцять', 'вісімнадцять', 'дев’ятнадцять'];
            const TENS = ['', '', 'двадцять', 'тридцять', 'сорок', 'п’ятдесят', 'шістдесят', 'сімдесят', 'вісімдесят', 'дев’яносто'];
            const HUND = ['', 'сто', 'двісті', 'триста', 'чотириста', 'п’ятсот', 'шістсот', 'сімсот', 'вісімсот', 'дев’ятсот'];
            // 1 … 999; fem: одна, дві (before тисяча, ціла, десята)
            const u1000 = (n, fem) => {
                const r = n % 100, w = [HUND[Math.floor(n / 100)]];
                if (r < 20) w.push(ONES[r]); else w.push(TENS[Math.floor(r / 10)], ONES[r % 10]);
                const s = w.filter(Boolean).join(' ');
                return fem ? s.replace(/(^| )один$/, '$1одна').replace(/(^| )два$/, '$1дві') : s;
            };
            const P = (n, a, b, c) => BuchUK.plural(n, a, b, c);
            const words = (n, fem) => {
                if (!n) return 'нуль';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(u1000(g[3]) + ' ' + P(g[3], 'мільярд', 'мільярди', 'мільярдів'));
                if (g[2]) p.push(u1000(g[2]) + ' ' + P(g[2], 'мільйон', 'мільйони', 'мільйонів'));
                if (g[1]) p.push(u1000(g[1], true) + ' ' + P(g[1], 'тисяча', 'тисячі', 'тисяч'));
                if (g[0]) p.push(u1000(g[0], fem));
                return p.join(' ');
            };
            const num = s => +s.replace(/[\s.\u202f\u00a0]/g, '');
            const G = '\\d[\\d\\u202f\\u00a0 ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(','), ip = num(i), fp = +f;
                    return a + n + b + 'Читаємо: ' + (f && fp
                        ? words(ip, true) + ' ' + P(ip, 'ціла', 'цілих', 'цілих') + ' ' + words(fp, true) + ' ' +
                            P(fp, ...[['десята', 'десятих', 'десятих'], ['сота', 'сотих', 'сотих'], ['тисячна', 'тисячних', 'тисячних']][f.length - 1])
                        : words(ip));
                }],
            ];
        })(),
        // points in the plain text of the widgets (koord5, spiegel5): A(2 | 1) → A(2; 1), as Ukrainian schools write them (the TeX points
        // $P(2 \mid 3)$ are the rule of js/buch-uk.js)
        [/\(([-−]?\d+(?:,\d+)?) \| ([-−]?\d+(?:,\d+)?)\)/g, '($1; $2)'],
        // book uk-1 mathe5-uk:
        // stellenwert5: the column letters С Д О (сотні, десятки, одиниці) in every class, as Ukrainian tables write them; the
        // tables with a comma (stellenwert5 dezimal) get Т С Д О | д с т (тисячі … одиниці | десяті, соті, тисячні) and a row of
        // heads ЦІЛА ЧАСТИНА | ПІСЛЯ КОМИ - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'О', HM: 'С', ZM: 'Д', M: 'О', HT: 'С', ZT: 'Д', T: 'О', H: 'С', Z: 'Д', E: 'О' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">([\s\S]*?)<\/table>/g, (m, body) => {
            const P = { ZT: 'ДТ', T: 'Т', H: 'С', Z: 'Д', E: 'О', z: 'д', h: 'с', t: 'т' };
            const n = [0, 0];
            body = body.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (x, a, k, b) => { n[/^(ZT|[THZE])$/.test(k) ? 0 : 1]++; return a + P[k] + b; });
            const g = (c, w) => c ? '<th colspan="' + c + '">' + w + '</th>' : '';
            return '<table class="g5-sw g5-sw-dez"><tr class="g5-sw-g">' + g(n[0], 'ЦІЛА ЧАСТИНА') + g(n[1], 'ПІСЛЯ КОМИ') + '</tr>' + body + '</table>';
        }],
        [/Das sind (\d+) Stellen\./, (m, n) => 'У цьому числі ' + n + ' ' + BuchUK.plural(n, 'цифра', 'цифри', 'цифр') + '.'],
        [/Das ist 1 Stelle\./, 'У цьому числі 1 цифра.'],
        // zahlenstrahl5: округлено до десятків, сотень …
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'Округлено до ' +
            ({ 'Zehner': 'десятків', 'Hunderter': 'сотень', 'Tausender': 'тисяч', 'Zehntausender': 'десятків тисяч',
                'Hunderttausender': 'сотень тисяч', 'Millionen': 'мільйонів' })[p] + '. Вирішує цифра праворуч від цього розряду: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, 'Числовий промінь із числом $1 між $2 і $3'],
        // sieb5: the divisors of the tapped number (дільник, дільники, дільників), "N — просте число"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, (m, n, l, k) => '<b>Дільники числа ' + n + ':</b> ' + l + ' (' + k + ' ' +
            BuchUK.plural(k, 'дільник', 'дільники', 'дільників') + ')'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 — просте число</span>: рівно два дільники, 1 і $2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => ({ 'Kreis': 'Круг', 'Streifen': 'Смужка', 'Rechteck': 'Прямокутник' })[f] +
            ' для дробу ' + z + '/' + n],
        [/, genau (\d+) Ganze\./, ', тобто рівно $1.'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, 'Якщо скоротити на $1, вийде $2.'],
        // bruchstrahl5
        [/^Zahl ([AB])$/, 'Число $1'],
        [/Auf denselben Nenner (\d+) gebracht: /, 'Зводимо до спільного знаменника $1: '],
        // einheiten5: the units in Cyrillic (notatsiia.md) in the options, on the staircase and after the numbers of the result; the day
        // has no Ukrainian symbol: «доб.»
        ...(() => {
            const U = { 'km': 'км', 'm': 'м', 'dm': 'дм', 'cm': 'см', 'mm': 'мм', 't': 'т', 'kg': 'кг', 'g': 'г', 'mg': 'мг', 'd': 'доб.', 'h': 'год', 'min': 'хв',
                's': 'с', 'km²': 'км²', 'ha': 'га', 'a': 'а', 'm²': 'м²', 'dm²': 'дм²', 'cm²': 'см²', 'mm²': 'мм²', 'm³': 'м³', 'dm³': 'дм³', 'cm³': 'см³', 'mm³': 'мм³' };
            const K = '(' + Object.keys(U).sort((a, b) => b.length - a.length).join('|') + ')';
            return [
                [new RegExp('(<option value="\\d+">)' + K + '(</option>)', 'g'), (m, a, u, b) => a + U[u] + b],
                [/<svg[^>]*aria-label="Einheitentreppe [^"]*"[\s\S]*?<\/svg>/g, s => s.replace(new RegExp('(<text class="g-pt"[^>]*>)' + K + '(</text>)', 'g'), (m, a, u, b) => a + U[u] + b)],
                [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) => 'Сходинки одиниць: ' +
                    ({ 'Länge': 'довжина', 'Masse': 'маса', 'Zeit': 'час', 'Fläche': 'площа', 'Volumen': 'об’єм' })[k]],
                [new RegExp('(<p class="g5-big">[^<$]*\\d) ' + K + '( [=≈] [^<$]*\\d) ' + K + '</p>', 'g'), (m, a, u, b, v) => a + ' ' + U[u] + b + ' ' + U[v] + '</p>'],
            ];
        })(),
        // komma5: the column letters of the table (ДТ = десятки тисяч), the heads ЦІЛА ЧАСТИНА | ПІСЛЯ КОМИ come from the table rule above
        // winkel5: the kinds of angle (гострий, прямий, тупий, розгорнутий, повний; нульовий; більший за розгорнутий), the tip for big angles,
        // the feedback on the estimate, the aria label
        ...(() => {
            const K = { 'Nullwinkel': 'нульовий кут', 'spitzer Winkel': 'гострий кут', 'rechter Winkel': 'прямий кут', 'stumpfer Winkel': 'тупий кут',
                'gestreckter Winkel': 'розгорнутий кут', 'überstumpfer Winkel': 'кут, більший за розгорнутий', 'Vollwinkel': 'повний кут' };
            const A = '(' + Object.keys(K).join('|') + ')';
            return [
                [new RegExp('<p>Ein <b>' + A + '</b>', 'g'), (m, k) => '<p>Це <b>' + K[k] + '</b>'],
                [new RegExp('Es ist ein ' + A + '\\.', 'g'), (m, k) => 'Це ' + K[k] + '.'],
                [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./, 'Порада: виміряй решту до повного кута, $1°, і обчисли 360° − $2°.'],
                [/, nur (\d+)° daneben!/, ', помилка лише $1°!'], [/Gut, (\d+)° daneben\./, 'Добре, помилка $1°.'],
                [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, 'Помилка $1°. Порівняй із 90° і 180°: де між ними лежить цей кут?'],
                [/^Winkel von (\d+) Grad$/, 'Кут $1°'],
            ];
        })(),
        // the lengths, areas and volumes of the widgets in Cyrillic (notatsiia.md): "24 cm²" → "24 см²", "\text{ cm}^2" → "\text{ см}^2"
        [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß²³])/g, (m, d, u, p) => d + ' ' + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м' })[u] + p],
        [/\\text\{( ?)(mm|cm|dm|km|m)\}/g, (m, s, u) => '\\text{' + s + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м' })[u] + '}'],
        // rechteck5 and quader5: the area S (German A), the perimeter P (German u) and the surface area S (German O) as Ukrainian textbooks
        // write them; the volume V stays
        [/<p class="g5-big">A = /g, '<p class="g5-big">S = '], [/\$A = a \\cdot b = /g, '$$S = a \\cdot b = '],
        [/<p class="g5-big">u = /g, '<p class="g5-big">P = '], [/\$u = 2 \\cdot a \+ 2 \\cdot b = /g, '$$P = 2 \\cdot a + 2 \\cdot b = '],
        [/<p class="g5-big">O = /g, '<p class="g5-big">S = '], [/\$O = 2 \\cdot \(ab \+ ac \+ bc\)/g, '$$S = 2 \\cdot (ab + ac + bc)'],
        [/^Rechteck aus (\d+) Einheitsquadraten$/, (m, n) => 'Прямокутник із ' + n + ' ' + BuchUK.plural(n, 'одиничного квадрата', 'одиничних квадратів', 'одиничних квадратів')],
        [/<p>Das ist 1 Reihe mit (\d+) Kästchen\.<\/p>/, (m, a) => '<p>Це 1 ряд з ' + a + ' ' + BuchUK.plural(a, 'клітинки', 'клітинок', 'клітинок') + '.</p>'],
        [/<p>Das sind (\d+) Reihen mit je (\d+) Kästchen\.<\/p>/, (m, b, a) => '<p>Це ' + b + ' ' + BuchUK.plural(b, 'ряд', 'ряди', 'рядів') + ' по ' + a + ' ' +
            BuchUK.plural(a, 'клітинці', 'клітинки', 'клітинок') + '.</p>'],
        [/<p>Zusammen (\d+) (cm²|см²)<\/p>/, '<p>Разом $1 см²</p>'],
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'Прямокутний паралелепіпед $1 × $2 × $3'],
        [/(\d+) Schicht(?:en)? mit je (\d+) · (\d+) = (\d+) Würfeln\./g, (m, c, a, b, n) => c + ' ' + BuchUK.plural(c, 'шар', 'шари', 'шарів') + ' по ' + a + ' · ' + b +
            ' = ' + n + ' ' + BuchUK.plural(n, 'кубику', 'кубики', 'кубиків') + '.'],
        // spiegel5: the shift (на 2 праворуч і на 1 угору), the turn about Z, the answer of the quiz; the colour swatches of symmetrie5
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, x, h, y, v) => 'Кожна точка зсувається на ' + x + ' ' +
            (h === 'links' ? 'ліворуч' : 'праворуч') + ' і на ' + y + ' ' + (v === 'unten' ? 'вниз' : 'угору') + '.'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, 'Поворот навколо точки Z$1 на $2°.'],
        [/(Richtig|Nicht ganz\.), es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\.|Es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\./g,
            (m, a, x, y) => {
                const NM = { 'eine Spiegelung': 'осьова симетрія', 'eine Verschiebung': 'паралельне перенесення', 'eine Drehung': 'поворот' };
                return x ? 'Правильно, це ' + NM[x] + '.' : 'Це ' + NM[y] + '.';
            }],
        [/Nicht ganz\. (?=Це )/, 'Не зовсім. '],
        [/^Farbe (\d)$/, 'Колір $1'],
        // zahlschrift5: the aria label; linien5: the messages of the board
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) => 'Число ' + v + ' ' +
            ({ 'aegypten': 'єгипетськими знаками', 'rom': 'римськими цифрами', 'maya': 'цифрами майя', 'binaer': 'у двійковій системі' })[k]],
        [/Fünf Pfennige auf der Linie ([\d\u202f ]+) werden zu einem im Feld ([\d\u202f ]+)\./, 'П’ять жетонів на лінії $1 замінюють одним у полі $2.'],
        [/Zwei Pfennige im Feld ([\d\u202f ]+) werden zu einem auf der Linie ([\d\u202f ]+)\./, 'Два жетони в полі $1 замінюють одним на лінії $2.'],
        [/<p>([\d\u202f ]+) ist gelegt\.<\/p>/, '<p>Число $1 викладено.</p>'],
        [/<p>([\d\u202f ]+) dazugelegt\. Jetzt muss gebündelt werden\.<\/p>/, '<p>Додано $1. Тепер треба згрупувати.</p>'],
        // book uk-2 mathe6-uk:
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'Прямі g і h ' + (n ? 'не паралельні.' : 'паралельні.')],
        // book uk-7 mathegy5-uk:
        // einheiten5: a unit rule of another block turns the first unit of the result line (3,5 km²) into Cyrillic before the
        // uk-1 rule above can match the whole line, so the second one stayed Latin ("= 350 ha"); convert what is left, only
        // inside the result paragraph and only right after a number
        ...(() => {
            const U = { 'km': 'км', 'm': 'м', 'dm': 'дм', 'cm': 'см', 'mm': 'мм', 't': 'т', 'kg': 'кг', 'g': 'г', 'mg': 'мг', 'd': 'доб.', 'h': 'год', 'min': 'хв',
                's': 'с', 'km²': 'км²', 'ha': 'га', 'a': 'а', 'm²': 'м²', 'dm²': 'дм²', 'cm²': 'см²', 'mm²': 'мм²', 'm³': 'м³', 'dm³': 'дм³', 'cm³': 'см³', 'mm³': 'мм³' };
            const K = '(' + Object.keys(U).sort((a, b) => b.length - a.length).join('|') + ')';
            const R = new RegExp('(\\d) ' + K + '(?= [=≈]|</p>)', 'g');
            return [[/<p class="g5-big">[^<$]*<\/p>/g, s => s.replace(R, (m, d, u) => d + ' ' + U[u])]];
        })(),
    ]
});
