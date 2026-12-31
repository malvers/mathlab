/* js/buch-ar/integral.js — Arabic for the widgets of js/buch-integral.js.
 * Loaded by the Arabic editions right after js/buch-integral.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/integral.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('integral', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // stammfunktion (lb5-1): Stammfunktion = الدالة الأصلية, Schar = عائلة, Steigung = الميل, Funktionswert = قيمة الدالة
        'Konstante $C$': 'الثابت $C$', 'Schar von Stammfunktionen': 'عائلة الدوال الأصلية', 'Die Funktion f': 'الدالة f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'في الأعلى: الدوال الأصلية F + C (المختارة فاتحة). اسحب النقطة. في الأسفل: f. ميل F عند النقطة يساوي تمامًا قيمة الدالة f(x₀).',
        // bestand (lb5-2): Bestand = الكمية المتراكمة, Änderungsrate = معدل التغيّر, Zuflussrate = معدل التدفّق; units spelled out
        'Wassertank': 'خزان الماء', 'Zuflussrate in l/min': 'معدل التدفّق باللتر في الدقيقة', 'Wasser in l': 'الماء باللتر', 'Autofahrt': 'رحلة بالسيارة',
        'v in m/s': 'v بالمتر في الثانية', 's in m': 's بالمتر', 'Zeit $t$': 'الزمن $t$',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
            'حتى $t = 6$ يتدفّق الماء إلى الخزان، وبعد ذلك يخرج منه (معدل تغيّر سالب). الكمية المتراكمة أكبر ما تكون عند $t = 6$.',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': 'المساحة تحت التمثيل البياني للسرعة هي المسافة المقطوعة.',
        'Änderungsrate mit Fläche': 'معدل التغيّر مع المساحة', 'Rekonstruierter Bestand': 'الكمية المتراكمة المُعاد بناؤها',
        // integral (lb5-2): bestimmtes Integral = التكامل المحدّد, Grenze = الحد (الحد الأدنى / الحد الأعلى)
        'Bestimmtes Integral zwischen zwei Grenzen': 'التكامل المحدّد بين حدّين',
        // zwischenflaeche (lb5-3): Schnittstelle = نقطة التقاطع
        'Parabel und Gerade': 'قطع مكافئ ومستقيم', 'Kubik und Parabel': 'دالة تكعيبية وقطع مكافئ', 'Sinus und Kosinus': 'الجيب وجيب التمام',
        'Funktionen': 'الدوال', 'Fläche zwischen zwei Graphen': 'المساحة بين تمثيلين بيانيين', 'Zu wenige Schnittstellen im Bild.': 'لا توجد في الصورة نقاط تقاطع كافية.',
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // commas between two formulas of one line
        ['$, $', '$، $'],
        // stammfunktion (lb5-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · الدوال الأصلية $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$، لأن $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', 'عند $x_0 = '], ['$: Steigung von $F$ $= f(', '$: ميل $F$ يساوي $f('], ['$, egal welches $C$.', '$، أيًّا كان $C$.'],
        // bestand (lb5-2)
        ['$ · Anfangsbestand $', '$ · الكمية الابتدائية $'], ['Bestand nach $t = ', 'الكمية المتراكمة بعد $t = '],
        // integral (lb5-2)
        ['Teilstücke zwischen den Nullstellen: ', 'الأجزاء بين أصفار الدالة: '],
        ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', 'المساحة بين التمثيل البياني ومحور $x$: $A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · التكامل أصغر، لأن المساحات تحت المحور (بالأحمر) تُحسَب سالبة.'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · انتبه: $a > b$ يقلب الإشارة.'],
        // zwischenflaeche (lb5-3): the whole sentence also as a phrase (a header rule could take "Zu …" first)
        ['$ · Schnittstellen: ', '$ · نقاط التقاطع: '], ['Zu wenige Schnittstellen im Bild.', 'لا توجد في الصورة نقاط تقاطع كافية.'],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // titelbild13 (start page): an aria-label of an SVG only matches as a phrase
        ['Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade',
            'صورة الغلاف: منحنى جرسي فوق المدرّج التكراري لاختبار مع منطقة الرفض، ومستوى في الفضاء مع المتّجه العمودي ومستقيم'],
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // bestand: the units leave the TeX of its own sentences ("$20\,\text{l}$" → "$20$ لتر") and on the time slider ("4 min", "2,5 s");
        // Arabic counting forms on the slider: 3–10 whole units take the plural (4 دقائق، 5 ثوانٍ), the rest the singular
        [/\\,\\text\{(l|m)\}\$/g, (m, u) => '$ ' + (u === 'l' ? 'لتر' : 'متر')],
        [/^([\d,]+) (min|s)$/, (m, v, u) => v + ' ' + (/^([3-9]|10)$/.test(v) ? (u === 'min' ? 'دقائق' : 'ثوانٍ') : (u === 'min' ? 'دقيقة' : 'ثانية'))],
        // all four widgets of this block: a line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:0 0 6px">)(?=\$)/g, '$1\u200f'],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
