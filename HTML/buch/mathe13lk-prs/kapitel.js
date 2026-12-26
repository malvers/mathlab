/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 13"
 * (Leistungskurs, buch/mathe13lk/). Book prs-23 (title, short, description, the start page and the entries lb3-1 … wp1-1)
 * and prs-23b (the entries wp1-2 … abi), 26.12.2026. Prepared by the orchestrator with the German entries: each translator
 * puts lb, title, sub and when of her own entries into Dari (the file names, k and ustd stay). Terms and notation as in
 * tools/buch-prs/estelahat.md and tools/buch-prs/notation.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Berufliches Gymnasium 13 · کورس پیشرفته',
    short: 'ریاضی BGY 13 کورس پیشرفته',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف سیزدهم Berufliches Gymnasium (لیسهٔ مسلکی در آلمان، صنف 11 تا 13، که با شهادت‌نامهٔ Abitur ختم می‌شود)، کورس پیشرفته (Leistungskurs)، زاکسن: حساب انتگرال با قضیهٔ اساسی و اجسام دورانی، متحول‌های تصادفی با توزیع نورمال، احصائیهٔ استنباطی، هر دو بخش انتخابی – خط‌های مستقیم و مستوی‌ها در فضا یا ماتریس‌ها با مدل لئونتیف و مدل‌های جمعیت –، کاربردهای دیگر و یک فصل برای آمادگی Abitur – با لابراتوارها، شبیه‌سازی‌ها، گرافیک سه‌بعدی و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'تابع‌های اولیه',
          sub: 'مشتق‌گیری معکوس، ثبوت، قاعده‌های انتگرال‌گیری، 1/x و ln|x|، CAS', when: 'اگست · سپتمبر', ustd: 10 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'انتگرال معین و قضیهٔ اساسی',
          sub: 'موجودی بازسازی‌شده، خاصیت‌ها، تابع انتگرالی، قضیهٔ اساسی با ثبوت', when: 'سپتمبر', ustd: 10 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'مساحت‌ها',
          sub: 'میان گراف و محور x، میان دو گراف، مساحت‌ها با پارامتر', when: 'اکتوبر', ustd: 8 },
        { file: 'lb3-4.html', lb: 'بخش آموزشی 3', k: '3.4', title: 'انتگرال‌گیری عددی و اجسام دورانی',
          sub: 'روش مستطیل‌ها و روش ذوزنقه‌ها، حجم در دوران به دور محور x', when: 'اکتوبر · نومبر', ustd: 10 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'متحول‌های تصادفی با توزیع نورمال',
          sub: 'منحنی زنگوله‌ای، تابع کثافت و تابع توزیع، قیمت متوقعه، انحراف معیاری، قاعده‌های σ', when: 'نومبر', ustd: 12 },
        { file: 'lb5-1.html', lb: 'بخش آموزشی 5', k: '5.1', title: 'جامعهٔ احصائیوی و نمونه',
          sub: 'تخمین و آزمون، اوسط نمونه و واریانس نمونه', when: 'دسمبر', ustd: 5 },
        { file: 'lb5-2.html', lb: 'بخش آموزشی 5', k: '5.2', title: 'آزمون‌های معنی‌داری',
          sub: 'آزمون‌های یک‌طرفه و دوطرفه، ساحهٔ رد، خطای نوع اول و نوع دوم، اطمینان احصائیوی', when: 'دسمبر · جنوری', ustd: 10 },
        { file: 'wp1-1.html', lb: 'بخش انتخابی 1', k: 'W1.1', title: 'خط‌های مستقیم و مستوی‌ها',
          sub: 'معادله‌های پارامتری، ضرب وکتوری، معادلهٔ مختصاتی، شکل نورمال هسه', when: 'جنوری', ustd: 9 },
        { file: 'wp1-2.html', lb: 'Wahlpflicht 1', k: 'W1.2', title: 'Lagebeziehungen und Schnittwinkel',
          sub: 'Punkt, Gerade, Ebene: Schnittmengen, Spurpunkte, Spurgeraden, Schnittwinkel', when: 'Januar · Februar', ustd: 9 },
        { file: 'wp1-3.html', lb: 'Wahlpflicht 1', k: 'W1.3', title: 'Abstände, Prismen und Pyramiden',
          sub: 'Abstand Punkt–Ebene, Gerade–Ebene, Ebene–Ebene, Oberfläche und Volumen', when: 'Februar', ustd: 7 },
        { file: 'wp2-1.html', lb: 'Wahlpflicht 2', k: 'W2.1', title: 'Matrizen multiplizieren und invertieren',
          sub: 'Matrizenprodukt, Einheitsmatrix, inverse Matrix, Gleichungssysteme mit der Inversen', when: 'Januar', ustd: 8 },
        { file: 'wp2-2.html', lb: 'Wahlpflicht 2', k: 'W2.2', title: 'Verflechtungen und das Leontief-Modell',
          sub: 'Gozintographen, mehrstufige Produktion, Kostenrechnung, Input-Output-Analyse', when: 'Januar · Februar', ustd: 9 },
        { file: 'wp2-3.html', lb: 'Wahlpflicht 2', k: 'W2.3', title: 'Populationsmodelle',
          sub: 'Übergangsmatrizen, Potenzen von Matrizen, Grenzmatrix und Fixvektor, zyklische Entwicklung', when: 'Februar', ustd: 8 },
        { file: 'lb7-1.html', lb: 'Lernbereich 7', k: '7.1', title: 'Biquadratische Gleichungen und Funktionenscharen',
          sub: 'Substitution, Scharen, Parameter und Lösungsvielfalt, Ortskurven', when: 'Februar · März', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Lernbereich 7', k: '7.2', title: 'Parameter und Extremwerte in Raum und Wirtschaft',
          sub: 'Gleichungssysteme mit Parameter, Drehmatrizen, kürzeste Abstände, Kosten, Erlös und Gewinn', when: 'März', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'Fit fürs Abitur',
          sub: 'Checklisten, Fehlerfallen und Aufgaben im Abiturformat des Leistungskurses aus 11, 12 und 13', when: 'März · April', ustd: 0 }
    ]
};
