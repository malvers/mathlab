/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 13"
 * (buch/mathe13/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 → LB 4 → Wahlpflicht 1 →
 * LB 6 → Abiturvorbereitung; Grundkurs, Abiturjahrgang). The chapter numbers stay those of the German book (W.1 … W.3 =
 * Wahlpflicht 1, «بخش انتخابی 1»; A = Abitur). Book prs-21 (26.12.2026): terms and notation as in tools/buch-prs/estelahat.md
 * (block prs-21 mathe13-prs) and tools/buch-prs/notation.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Berufliches Gymnasium 13',
    short: 'ریاضی BGY 13',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف سیزدهم Berufliches Gymnasium (لیسهٔ مسلکی در آلمان، صنف 11 تا 13، که با شهادت‌نامهٔ Abitur ختم می‌شود)، زاکسن: حساب انتگرال، احصائیهٔ استنباطی با آزمون‌های معنی‌داری، هندسهٔ تحلیلی خط‌های مستقیم و مستوی‌ها در فضای سه‌بعدی، کاربردهای دیگر و یک فصل برای آمادگی Abitur – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'تابع‌های اولیه',
          sub: 'مشتق‌گیری معکوس، انتگرال نامعین، قاعده‌های انتگرال‌گیری', when: 'اگست · سپتمبر', ustd: 12 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'انتگرال معین',
          sub: 'موجودی بازسازی‌شده، خاصیت‌ها، قضیهٔ اساسی', when: 'سپتمبر', ustd: 8 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'مساحت‌ها',
          sub: 'میان گراف و محور x، میان دو گراف', when: 'آخر سپتمبر · اکتوبر', ustd: 8 },
        { file: 'lb3-4.html', lb: 'بخش آموزشی 3', k: '3.4', title: 'انتگرال‌گیری عددی و کاربردها',
          sub: 'روش مستطیل‌ها و روش ذوزنقه‌ها، مسئله‌های گوناگون', when: 'اکتوبر · نومبر', ustd: 8 },
        { file: 'lb4-1.html', lb: 'بخش آموزشی 4', k: '4.1', title: 'جامعهٔ احصائیوی و نمونه',
          sub: 'تخمین و آزمون، اوسط نمونه و واریانس نمونه', when: 'نومبر', ustd: 4 },
        { file: 'lb4-2.html', lb: 'بخش آموزشی 4', k: '4.2', title: 'آزمون‌های معنی‌داری',
          sub: 'فرضیه‌ها، ساحهٔ رد، خطای نوع اول و نوع دوم', when: 'نومبر · دسمبر', ustd: 8 },
        { file: 'wp1-1.html', lb: 'بخش انتخابی 1', k: 'W.1', title: 'خط‌های مستقیم و مستوی‌ها',
          sub: 'معادله‌های پارامتری، وکتور نورمال با ضرب وکتوری', when: 'دسمبر', ustd: 8 },
        { file: 'wp1-2.html', lb: 'بخش انتخابی 1', k: 'W.2', title: 'معادلهٔ مختصاتی و وضعیت‌ها نسبت به هم',
          sub: 'نقطه، خط مستقیم، مستوی: وضعیت، نقطه‌های تقاطع، نقطه‌های اثر', when: 'جنوری', ustd: 8 },
        { file: 'wp1-3.html', lb: 'بخش انتخابی 1', k: 'W.3', title: 'زاویه‌های تقاطع، منشورها و هرم‌ها',
          sub: 'زاویه میان خط‌های مستقیم و مستوی‌ها، مساحت تمام سطوح و حجم', when: 'جنوری', ustd: 4 },
        { file: 'lb6.html', lb: 'بخش آموزشی 6', k: '6', title: 'کاربردهای دیگر',
          sub: 'خانوادهٔ توابع، پارامتر در سیستم معادلات، مصارف و مفاد، فاصله‌ها', when: 'آخر جنوری · فبروری', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'آماده برای Abitur',
          sub: 'چک‌لیست‌ها و سؤال‌ها به شکل Abitur از هر سه سال', when: 'فبروری · اپریل', ustd: 0 }
    ]
};
