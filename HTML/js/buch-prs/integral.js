/* js/buch-prs/integral.js — Dari for the widgets of js/buch-integral.js.
 * Loaded by the Dari editions right after js/buch-integral.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('integral', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // stammfunktion (lb5-1): Stammfunktion = تابع اولیه, Schar = خانواده, Steigung = میل, Funktionswert = قیمت تابع
        'Konstante $C$': 'ثابت $C$', 'Schar von Stammfunktionen': 'خانوادهٔ تابع‌های اولیه', 'Die Funktion f': 'تابع f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'بالا: تابع‌های اولیهٔ F + C (تابع انتخاب‌شده روشن). نقطه را بکشید. پایین: f. میل F در آن نقطه پوره همان قیمت تابع f(x₀) است.',
        // bestand (lb5-2): Bestand = موجودی (prs-12), Änderungsrate = میزان تغییر, Zuflussrate = میزان جریان ورودی; units spelled out
        'Wassertank': 'ذخیرهٔ آب', 'Zuflussrate in l/min': 'میزان جریان ورودی به لیتر فی دقیقه', 'Wasser in l': 'آب به لیتر', 'Autofahrt': 'سفر با موتر',
        'v in m/s': 'v به متر فی ثانیه', 's in m': 's به متر', 'Zeit $t$': 'زمان $t$',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
            'تا $t = 6$ آب داخل می‌شود و بعد از آن بیرون می‌رود (میزان تغییر منفی). موجودی در $t = 6$ از همه بیشتر است.',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': 'مساحت زیر گراف سرعت همان فاصلهٔ طی‌شده است.',
        'Änderungsrate mit Fläche': 'میزان تغییر با مساحت', 'Rekonstruierter Bestand': 'موجودی بازسازی‌شده',
        // integral (lb5-2): bestimmtes Integral = انتگرال معین, Grenze = حد (حد پایین / حد بالا)
        'Bestimmtes Integral zwischen zwei Grenzen': 'انتگرال معین میان دو حد',
        // zwischenflaeche (lb5-3): Schnittstelle = نقطهٔ تقاطع
        'Parabel und Gerade': 'پارابول و خط مستقیم', 'Kubik und Parabel': 'تابع درجهٔ سوم و پارابول', 'Sinus und Kosinus': 'ساین و کوساین',
        'Funktionen': 'تابع‌ها', 'Fläche zwischen zwei Graphen': 'مساحت میان دو گراف', 'Zu wenige Schnittstellen im Bild.': 'نقطه‌های تقاطع در تصویر کافی نیستند.',
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // commas between two formulas of one line
        ['$, $', '$، $'],
        // stammfunktion (lb5-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · تابع‌های اولیه $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$، زیرا $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', 'در $x_0 = '], ['$: Steigung von $F$ $= f(', '$: میل $F = f('], ['$, egal welches $C$.', '$، هر قدر که $C$ باشد.'],
        // bestand (lb5-2)
        ['$ · Anfangsbestand $', '$ · موجودی آغازین $'], ['Bestand nach $t = ', 'موجودی بعد از $t = '],
        // integral (lb5-2)
        ['Teilstücke zwischen den Nullstellen: ', 'قطعه‌ها میان صفرها: '],
        ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', 'مساحت میان گراف و محور $x$: $A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · انتگرال کوچک‌تر است، زیرا مساحت‌های زیر محور (سرخ) منفی حساب می‌شوند.'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · دقت کنید: $a > b$ علامه را برعکس می‌کند.'],
        // zwischenflaeche (lb5-3): the whole sentence also as a phrase (a header rule could take "Zu …" first)
        ['$ · Schnittstellen: ', '$ · نقطه‌های تقاطع: '], ['Zu wenige Schnittstellen im Bild.', 'نقطه‌های تقاطع در تصویر کافی نیستند.'],
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // titelbild13 (start page): an aria-label of an SVG only matches as a phrase
        ['Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade',
            'تصویر جلد: منحنی زنگوله‌ای بالای هستوگرام یک آزمون با ساحهٔ رد، یک مستوی در فضا با وکتور نورمال و یک خط مستقیم'],
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // bestand: the units leave the TeX of its own sentences ("$20\,\text{l}$" → "$20$ لیتر") and on the time slider ("4 min", "2,5 s")
        [/\\,\\text\{(l|m)\}\$/g, (m, u) => '$ ' + (u === 'l' ? 'لیتر' : 'متر')], [/^([\d,]+) (min|s)$/, (m, v, u) => v + ' ' + (u === 'min' ? 'دقیقه' : 'ثانیه')],
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
