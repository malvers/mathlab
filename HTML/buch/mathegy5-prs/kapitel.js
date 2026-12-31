/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Gymnasium 5"
 * (buch/mathegy5/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy5.html: LB 1 → LB 2 → LB 3 →
 * LB 4 → LB 5 → Wahlbereich 3; 4 Ustd./week, 104 + 8 Ustd.). Book prs-2 (25.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-2 mathegy5-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Gymnasium 5',
    short: 'ریاضی GY 5',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف پنجم Gymnasium (نوعی مکتب در آلمان از صنف 5 تا 12 که با شهادت‌نامهٔ Abitur ختم می‌شود)، زاکسن: اعداد بزرگ، تقریب، خواص عملیه‌ها، طاقت‌ها، قاسم‌ها و اعداد اولیه، کسرها، اعداد اعشاری و فیصد، مختصات، زاویه‌ها، تناظر و انعکاس، مستطیل‌ها و مکعب مستطیل‌ها، کمیت‌ها در زندگی روزمره و اعداد مصری‌ها، رومی‌ها و مایاها – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'اعداد بزرگ',
          sub: 'جدول قیمت مقامی، محور اعداد، تخمین، تقریب، مقایسه و ترتیب', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'محاسبه با اعداد طبیعی',
          sub: 'خواص عملیه‌ها و راه‌های آسان محاسبه، تخمین، طاقت‌ها، تقسیم', when: 'سپتمبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'قاسم‌ها و اعداد اولیه',
          sub: 'قاسم‌ها و مضرب‌ها، قواعد قابلیت تقسیم، غربال اراتوستن، اجزای ضربی اولیه', when: 'سپتمبر · اکتوبر', ustd: 3 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'کسرها',
          sub: 'نمایش حصه‌ها، اختصار و توسیع کسرها، کسرهای واقعی و غیر واقعی، مقایسه', when: 'نومبر', ustd: 12 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'اعداد اعشاری و فیصد',
          sub: 'دهم، صدم، هزارم، تبدیل، فیصد، ترتیب و تقریب', when: 'نومبر · دسمبر', ustd: 8 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'محاسبه با اعداد اعشاری',
          sub: 'جمع و تفریق، جابه‌جایی علامهٔ اعشاری، ضرب و تقسیم، اوسط', when: 'دسمبر', ustd: 7 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'مختصات و زاویه‌ها',
          sub: 'سیستم مختصات، خطوط موازی و عمود، اندازه‌گیری زاویه، انواع زاویه، جوره‌های زاویه', when: 'جنوری · فبروری', ustd: 12 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'تناظر و انعکاس',
          sub: 'نقش‌ها، تناظر محوری و مرکزی، انتقال، دوران، انعکاس نسبت به خط', when: 'فبروری · مارچ', ustd: 10 },
        { file: 'lb4-1.html', lb: 'بخش آموزشی 4', k: '4.1', title: 'مستطیل‌ها',
          sub: 'محیط و مساحت، واحدات مساحت، اشکال مرکب', when: 'مارچ · اپریل', ustd: 8 },
        { file: 'lb4-2.html', lb: 'بخش آموزشی 4', k: '4.2', title: 'مکعب مستطیل',
          sub: 'نماها، تصویر مایل، شکل باز شده، حجم، واحدات ظرفیت، مساحت سطوح، پروژهٔ بسته‌بندی', when: 'اپریل · می', ustd: 14 },
        { file: 'lb5.html', lb: 'بخش آموزشی 5', k: '5', title: 'ریاضی در زندگی روزمره',
          sub: 'تبدیل کمیت‌ها، قیمت‌های تقریبی، جدول حرکت، سؤال‌های فرمی، یک پروژه', when: 'می · جون', ustd: 10 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'شمردن و محاسبه – دیروز و امروز',
          sub: 'مصری‌ها، رومی‌ها و مایاها، آدام ریس، سیستم دوتایی', when: 'جون', ustd: 8 }
    ]
};
