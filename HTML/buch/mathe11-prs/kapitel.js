/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 11"
 * (buch/mathe11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe11.html: LB 2 → LB 3 → LB 4 → LB 1 →
 * Wahlbereich 3). Book prs-16 (26.12.2026): terms and notation as in tools/buch-prs/estelahat.md (block prs-16 mathe11-prs)
 * and tools/buch-prs/notation.md. Single source for the table of contents (index.html) and the previous/next cards at the
 * end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Berufliches Gymnasium 11',
    short: 'ریاضی BGY 11',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف یازدهم Berufliches Gymnasium (لیسهٔ مسلکی در آلمان، صنف 11 تا 13، که با شهادت‌نامهٔ Abitur ختم می‌شود)، زاکسن: معادله‌ها، تابع‌ها، سیستم‌های معادلات، احتمال و روش‌های عددی – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb2.html', lb: 'بخش آموزشی 2', k: '2', title: 'معادله‌ها، فورمول‌ها، شکل‌ها',
          sub: 'حل مسئله‌ها با وسایل کمکی و بدون آن‌ها', when: 'سپتمبر', ustd: 20 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'تابع‌ها و خاصیت‌های آن‌ها',
          sub: 'ساحهٔ تعریف، صفرهای تابع، صعودی و نزولی بودن، تناظر', when: 'آخر سپتمبر', ustd: 5 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'رشد و زوال',
          sub: 'تابع‌های خطی و تابع‌های نمایی', when: 'اکتوبر · نومبر', ustd: 10 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'تابع‌ها و معادله‌های درجهٔ دوم',
          sub: 'حرکت‌های با تعجیل یکنواخت', when: 'نومبر', ustd: 15 },
        { file: 'lb3-4.html', lb: 'بخش آموزشی 3', k: '3.4', title: 'پدیده‌های متناوب',
          sub: 'تابع‌های ساین', when: 'دسمبر', ustd: 10 },
        { file: 'lb3-5.html', lb: 'بخش آموزشی 3', k: '3.5', title: 'رگرسیون',
          sub: 'ارزیابی سلسله‌های اندازه‌گیری با وسایل دیجیتال', when: 'دسمبر', ustd: 5 },
        { file: 'lb3-6.html', lb: 'بخش آموزشی 3', k: '3.6', title: 'تابع‌های معکوس و لوگاریتم',
          sub: 'تابع جذری، لوگاریتم، معادله‌های نمایی', when: 'جنوری', ustd: 15 },
        { file: 'lb3-7.html', lb: 'بخش آموزشی 3', k: '3.7', title: 'گراف‌ها و پارامترها',
          sub: 'تابع‌های اساسی بدون وسایل کمکی، کشیدن و انتقال دادن', when: 'فبروری · مارچ', ustd: 15 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'سیستم‌های معادلات خطی و ماتریس‌ها',
          sub: 'روش گاوس، ست‌های حل، عملیه‌ها با ماتریس‌ها', when: 'مارچ · اپریل', ustd: 20 },
        { file: 'lb1.html', lb: 'بخش آموزشی 1', k: '1', title: 'احتمال‌های تجربه‌های تصادفی چندمرحله‌ای',
          sub: 'دیاگرام‌های درختی، جدول‌های چهارخانه‌ای، شبیه‌سازی', when: 'اپریل', ustd: 15 },
        { file: 'wb3.html', lb: 'بخش انتخابی 3', k: 'انتخابی', title: 'روش‌های عددی و شبیه‌سازی‌ها',
          sub: 'روش تنصیف، مساحت‌ها به طور تقریبی، روش مونت کارلو', when: 'می · جون', ustd: 10 }
    ]
};
