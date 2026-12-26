/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 12"
 * (buch/mathe12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe12.html: LB 1 → LB 2 → LB 5;
 * Grundkurs, Kurshalbjahre 12/I and 12/II). Book prs-19 (26.12.2026): terms and notation as in tools/buch-prs/estelahat.md
 * (block prs-19 mathe12-prs) and tools/buch-prs/notation.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Berufliches Gymnasium 12',
    short: 'ریاضی BGY 12',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف دوازدهم Berufliches Gymnasium (لیسهٔ مسلکی در آلمان، صنف 11 تا 13، که با شهادت‌نامهٔ Abitur ختم می‌شود)، زاکسن: متحول‌های تصادفی گسسته و توزیع دوحده‌ای، حساب دیفرنسیال از لیمت‌ها تا مسئله‌های قیمت اعظمی و اصغری، و هندسهٔ وکتوری در فضا – با لابراتوارها، شبیه‌سازی‌ها، گرافیک سه‌بعدی و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'احتمال شرطی',
          sub: 'دیاگرام‌های درختی، جدول‌های چهارخانه‌ای، استقلال احتمالی', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'متحول‌های تصادفی',
          sub: 'توزیع احتمال، قیمت متوقعه، واریانس، بازی‌های عادلانه', when: 'سپتمبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'توزیع دوحده‌ای',
          sub: 'زنجیره‌های برنولی، ضریب دوحده‌ای، احتمال‌های تجمعی', when: 'اکتوبر · نومبر', ustd: 20 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'لیمت‌ها',
          sub: 'رفتار در بی‌نهایت، مجانب‌ها، متمادیت', when: 'نومبر · دسمبر', ustd: 8 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'مشتق',
          sub: 'میزان‌های تغییر، از خط قاطع تا مماس، مشتق‌گیری گرافیکی', when: 'دسمبر', ustd: 8 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'قاعده‌های مشتق‌گیری',
          sub: 'قاعدهٔ طاقت، قاعدهٔ جمع و قاعدهٔ ضریب ثابت، eˣ و sin x، حاصل ضرب‌های ساده', when: 'جنوری', ustd: 12 },
        { file: 'lb2-4.html', lb: 'بخش آموزشی 2', k: '2.4', title: 'صعودی و نزولی بودن، اکستریمم‌ها، نقطه‌های انعطاف',
          sub: 'آنچه f′ و f″ دربارهٔ گراف نشان می‌دهند', when: 'جنوری · مارچ', ustd: 12 },
        { file: 'lb2-5.html', lb: 'بخش آموزشی 2', k: '2.5', title: 'بررسی گراف‌ها',
          sub: 'تناظر، مجانب‌ها، مماس‌ها و خط‌های نورمال، تابع‌ها در متن', when: 'مارچ', ustd: 12 },
        { file: 'lb2-6.html', lb: 'بخش آموزشی 2', k: '2.6', title: 'شناسنامهٔ تابع‌ها و مسئله‌های قیمت اعظمی و اصغری',
          sub: 'تابع‌ها از روی شرط‌ها، پیدا کردن بهترین حالت', when: 'اپریل · می', ustd: 20 },
        { file: 'lb5-1.html', lb: 'بخش آموزشی 5', k: '5.1', title: 'وکتورها در فضا',
          sub: 'نقطه‌ها و وکتورها، محاسبه با وکتورها، طول، نقطهٔ وسط', when: 'می · جون', ustd: 12 },
        { file: 'lb5-2.html', lb: 'بخش آموزشی 5', k: '5.2', title: 'ضرب سکالری و زاویه',
          sub: 'عمود بودن، زاویهٔ میان وکتورها، ثبوت‌ها در چهارضلعی‌ها', when: 'جون · جولای', ustd: 8 }
    ]
};
