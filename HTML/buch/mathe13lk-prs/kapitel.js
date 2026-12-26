/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 13"
 * (Leistungskurs, buch/mathe13lk/). Book prs-23 (title, short, description, the start page and the entries lb3-1 … wp1-1)
 * and prs-23b (the entries wp1-2 … abi), 26.12.2026. Prepared by the orchestrator with the German entries: each translator
 * puts lb, title, sub and when of her own entries into Dari (the file names, k and ustd stay). Terms and notation as in
 * tools/buch-prs/estelahat.md and tools/buch-prs/notation.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Mathematik · Berufliches Gymnasium 13 · Leistungskurs',
    short: 'Mathematik 13 LK',
    lang: 'prs',
    druck: false,
    description: 'Interaktives Lehrbuch Mathematik für das Berufliche Gymnasium, Jahrgangsstufe 13, Leistungskurs (Sachsen): Integralrechnung mit Hauptsatz und Rotationskörpern, normalverteilte Zufallsgrößen, beurteilende Statistik, beide Wahlpflichtbereiche – Geraden und Ebenen im Raum oder Matrizen mit Leontief-Modell und Populationsmodellen –, weitere Anwendungen und ein Kapitel zur Abiturvorbereitung, mit Labs, Simulationen, 3D-Grafik und Selbsttests mit sofortiger Rückmeldung.',
    chapters: [
        { file: 'lb3-1.html', lb: 'Lernbereich 3', k: '3.1', title: 'Stammfunktionen',
          sub: 'Rückwärts ableiten, Nachweis, Integrationsregeln, 1/x und ln|x|, CAS', when: 'August · September', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Lernbereich 3', k: '3.2', title: 'Das bestimmte Integral und der Hauptsatz',
          sub: 'Rekonstruierter Bestand, Eigenschaften, Integralfunktion, Hauptsatz mit Beweis', when: 'September', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Lernbereich 3', k: '3.3', title: 'Flächeninhalte',
          sub: 'Zwischen Graph und x-Achse, zwischen zwei Graphen, Flächen mit Parameter', when: 'Oktober', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Lernbereich 3', k: '3.4', title: 'Numerische Integration und Rotationskörper',
          sub: 'Rechteck- und Trapezmethode, Volumen bei Rotation um die x-Achse', when: 'Oktober · November', ustd: 10 },
        { file: 'lb4.html', lb: 'Lernbereich 4', k: '4', title: 'Normalverteilte Zufallsgrößen',
          sub: 'Glockenkurve, Dichte- und Verteilungsfunktion, Erwartungswert, Standardabweichung, σ-Regeln', when: 'November', ustd: 12 },
        { file: 'lb5-1.html', lb: 'Lernbereich 5', k: '5.1', title: 'Grundgesamtheit und Stichprobe',
          sub: 'Schätzen und Testen, Stichprobenmittel und Stichprobenvarianz', when: 'Dezember', ustd: 5 },
        { file: 'lb5-2.html', lb: 'Lernbereich 5', k: '5.2', title: 'Signifikanztests',
          sub: 'Ein- und zweiseitige Tests, Ablehnungsbereich, Fehler 1. und 2. Art, statistische Sicherheit', when: 'Dezember · Januar', ustd: 10 },
        { file: 'wp1-1.html', lb: 'Wahlpflicht 1', k: 'W1.1', title: 'Geraden und Ebenen',
          sub: 'Parametergleichungen, Vektorprodukt, Koordinatengleichung, Hessesche Normalform', when: 'Januar', ustd: 9 },
        { file: 'wp1-2.html', lb: 'بخش انتخابی 1', k: 'W1.2', title: 'وضعیت‌ها نسبت به هم و زاویه‌های تقاطع',
          sub: 'نقطه، خط مستقیم، مستوی: مجموعه‌های تقاطع، نقطه‌های اثر، خط‌های اثر، زاویه‌های تقاطع', when: 'جنوری · فبروری', ustd: 9 },
        { file: 'wp1-3.html', lb: 'بخش انتخابی 1', k: 'W1.3', title: 'فاصله‌ها، منشورها و هرم‌ها',
          sub: 'فاصلهٔ نقطه و مستوی، خط مستقیم و مستوی، مستوی و مستوی، مساحت تمام سطوح و حجم', when: 'فبروری', ustd: 7 },
        { file: 'wp2-1.html', lb: 'بخش انتخابی 2', k: 'W2.1', title: 'ضرب و معکوس کردن ماتریس‌ها',
          sub: 'حاصل ضرب ماتریس‌ها، ماتریس واحد، ماتریس معکوس، سیستم معادلات با ماتریس معکوس', when: 'جنوری', ustd: 8 },
        { file: 'wp2-2.html', lb: 'بخش انتخابی 2', k: 'W2.2', title: 'زنجیره‌های تولید و مدل لئونتیف',
          sub: 'گراف‌های گوزینتو، تولید چندمرحله‌ای، حساب مصارف، تحلیل ورودی–خروجی', when: 'جنوری · فبروری', ustd: 9 },
        { file: 'wp2-3.html', lb: 'بخش انتخابی 2', k: 'W2.3', title: 'مدل‌های نفوس',
          sub: 'ماتریس‌های انتقال، توان‌های ماتریس‌ها، ماتریس لیمت و وکتور ثابت، تغییر دوره‌ای', when: 'فبروری', ustd: 8 },
        { file: 'lb7-1.html', lb: 'بخش آموزشی 7', k: '7.1', title: 'معادله‌های دومجذوری و خانواده‌های توابع',
          sub: 'تعویض متحول، خانواده‌ها، پارامتر و تعداد حل‌ها، منحنی‌های مکان', when: 'فبروری · مارچ', ustd: 8 },
        { file: 'lb7-2.html', lb: 'بخش آموزشی 7', k: '7.2', title: 'پارامتر و قیمت‌های اعظمی و اصغری در فضا و اقتصاد',
          sub: 'سیستم معادلات با پارامتر، ماتریس‌های دوران، کوتاه‌ترین فاصله‌ها، مصارف، عاید و مفاد', when: 'مارچ', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'آماده برای Abitur',
          sub: 'چک‌لیست‌ها، دام‌های اشتباه و سؤال‌ها به شکل Abitur کورس پیشرفته از صنف‌های 11، 12 و 13', when: 'مارچ · اپریل', ustd: 0 }
    ]
};
