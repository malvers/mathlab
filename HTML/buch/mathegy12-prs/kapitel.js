/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Gymnasium 12"
 * (Grundkurs, buch/mathegy12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12.html: LB 5 →
 * Wahlbereich 5 → LB 6 → LB 7 → LB 8 → Abitur; 4 Ustd./week). The numbers follow the Lehrplan (5.x = Lernbereich 5 …),
 * the elective is «انتخابی», the Abitur training A. Book prs-14 (26.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-14 mathegy12-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Gymnasium 12',
    short: 'ریاضی GY 12',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف دوازدهم Gymnasium (نوعی مکتب در آلمان از صنف 5 تا 12 که با شهادت‌نامهٔ Abitur ختم می‌شود)، کورس اساسی، زاکسن: حساب انتگرال از جست‌وجوی تابع‌های اولیه تا مساحت میان دو گراف، انتگرال‌گیری عددی، تخمین و آزمون‌های معناداری، فاصله‌ها و زاویه‌ها در فضا به شکل واقعی سه‌بعدی، فاصله‌های اکستریمم، انعکاس‌ها، خانوادهٔ تابع‌ها و خانوادهٔ خط‌های مستقیم و آمادگی برای Abitur – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb5-1.html', lb: 'بخش آموزشی 5', k: '5.1', title: 'تابع‌های اولیه و انتگرال‌گیری',
          sub: 'عکس مشتق‌گیری، انتگرال‌های اساسی، قاعده‌های انتگرال‌گیری، تابع درونی خطی، CAS', when: 'اگست · سپتمبر', ustd: 12 },
        { file: 'lb5-2.html', lb: 'بخش آموزشی 5', k: '5.2', title: 'انتگرال معین',
          sub: 'موجودی از روی میزان تغییر، مجموع بالایی و مجموع پایینی، خاصیت‌ها، قضیهٔ اساسی، تابع انتگرالی', when: 'سپتمبر', ustd: 8 },
        { file: 'lb5-3.html', lb: 'بخش آموزشی 5', k: '5.3', title: 'مساحت‌ها',
          sub: 'مساحت میان گراف و محور x، میان دو گراف، حدهای نامعلوم، سؤال‌های عبارتی', when: 'سپتمبر · اکتوبر', ustd: 8 },
        { file: 'wb5.html', lb: 'بخش انتخابی 5', k: 'انتخابی', title: 'انتگرال‌گیری عددی',
          sub: 'تاریخ حساب انتگرال، روش مستطیل‌ها و روش ذوزنقه‌ها، دقت', when: 'اکتوبر · نومبر', ustd: 8 },
        { file: 'lb6.html', lb: 'بخش آموزشی 6', k: '6', title: 'احصائیهٔ استنباطی',
          sub: 'نمونه‌ها، تخمین حصه‌ها، اوسط و واریانس، آزمون‌های معناداری یک‌طرفه و دوطرفه', when: 'نومبر', ustd: 12 },
        { file: 'lb7-1.html', lb: 'بخش آموزشی 7', k: '7.1', title: 'ضرب سکالری، ضرب وکتوری و شکل نورمال',
          sub: 'زاویه و تصویر، وکتور عمود و مساحت، شکل نورمال و شکل مختصاتی', when: 'دسمبر', ustd: 8 },
        { file: 'lb7-2.html', lb: 'بخش آموزشی 7', k: '7.2', title: 'زاویه‌های تقاطع',
          sub: 'خط مستقیم و خط مستقیم، خط مستقیم و مستوی، مستوی و مستوی، میلان‌ها در اجسام', when: 'جنوری', ustd: 8 },
        { file: 'lb7-3.html', lb: 'بخش آموزشی 7', k: '7.3', title: 'فاصله‌ها',
          sub: 'نقطه و نقطه، پای عمود، فاصلهٔ نقطه از مستوی، شکل نورمال هسه، کاربردها', when: 'جنوری', ustd: 8 },
        { file: 'lb8-1.html', lb: 'بخش آموزشی 8', k: '8.1', title: 'فاصله‌های اکستریمم و انعکاس‌ها',
          sub: 'تابع فاصله، نقطه و خط مستقیم، نقطه و منحنی، انعکاس نسبت به نقطه و مستوی، کوتاه‌ترین راه‌ها', when: 'فبروری', ustd: 8 },
        { file: 'lb8-2.html', lb: 'بخش آموزشی 8', k: '8.2', title: 'مساحت‌ها و خانواده‌ها',
          sub: 'مساحت به سه راه، خانوادهٔ تابع‌ها و منحنی‌های مکان، خانوادهٔ خط‌های مستقیم، سؤال‌های ترکیبی', when: 'مارچ', ustd: 12 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'آماده برای Abitur',
          sub: 'چک‌لیست‌ها، دام‌های اشتباه و سؤال‌ها به شکل Abitur از صنف‌های 11 و 12', when: 'اپریل', ustd: 0 }
    ]
};
