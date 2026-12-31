/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Gymnasium 11"
 * (Grundkurs, buch/mathegy11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy11.html: LB 1 with
 * LB 2 before the conditions part, Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4; 4 Ustd./week). The numbers follow
 * the Lehrplan, so chapter 2 comes between 1.4 and 1.5. Book prs-13 (26.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-13 mathegy11-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Gymnasium 11',
    short: 'ریاضی GY 11',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف یازدهم Gymnasium (نوعی مکتب در آلمان از صنف 5 تا 12 که با شهادت‌نامهٔ Abitur ختم می‌شود)، کورس اساسی، زاکسن: لیمت‌ها، مشتق و قاعده‌های مشتق‌گیری، بررسی تابع‌ها، تابع‌ها از روی شرط‌ها، مسئله‌های قیمت اعظمی و اصغری و رگرسیون، ماتریس‌ها و روش گاوس–جوردن، روش‌های عددی، وکتورها، خط‌های مستقیم و مستوی‌ها در فضا، تجربه‌های تصادفی چندمرحله‌ای و توزیع دوحده‌ای – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'لیمت‌ها و متمادیت',
          sub: 'رفتار در بی‌نهایت، لیمت در یک نقطه، قضیه‌های لیمت، متمادیت', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'میزان تغییر و مشتق',
          sub: 'قاطع و مماس، خارج قسمت تفاضل‌ها و خارج قسمت دیفرنسیالی، تابع مشتق', when: 'سپتمبر', ustd: 8 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'قاعده‌های مشتق‌گیری',
          sub: 'قاعدهٔ طاقت، قاعدهٔ ضریب و قاعدهٔ جمع، eˣ، ln x و sin x، قاعدهٔ ضرب و قاعدهٔ زنجیری', when: 'سپتمبر · اکتوبر', ustd: 12 },
        { file: 'lb1-4.html', lb: 'بخش آموزشی 1', k: '1.4', title: 'بررسی تابع‌ها',
          sub: 'صعودی و نزولی بودن، اکستریمم‌ها، نقطه‌های انعطاف، تناظر، قطب‌ها و مجانب‌ها', when: 'اکتوبر · نومبر', ustd: 12 },
        { file: 'lb2.html', lb: 'بخش آموزشی 2', k: '2', title: 'ماتریس‌ها',
          sub: 'نوشتن به شکل ماتریس، ضرب، روش گاوس–جوردن، دوران‌ها', when: 'نومبر · دسمبر', ustd: 6 },
        { file: 'lb1-5.html', lb: 'بخش آموزشی 1', k: '1.5', title: 'تابع‌های سفارشی',
          sub: 'تابع‌ها از روی شرط‌ها، مسئله‌های قیمت اعظمی و اصغری، رگرسیون', when: 'دسمبر · جنوری', ustd: 12 },
        { file: 'wb2.html', lb: 'بخش انتخابی 2', k: 'انتخابی', title: 'روش‌های عددی',
          sub: 'حل گرافیکی معادله‌ها، روش تنصیف، روش نیوتن', when: 'جنوری · فبروری', ustd: 8 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'وکتورها در فضا',
          sub: 'سیستم کمیات وضعیهٔ فضایی، محاسبه با وکتورها، وابستگی خطی', when: 'فبروری · مارچ', ustd: 12 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'خط‌های مستقیم در فضا',
          sub: 'شکل پارامتری، امتحان نقطه، نقطه‌های اثر، وضعیت دو خط مستقیم نسبت به هم', when: 'مارچ', ustd: 8 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'مستوی‌ها',
          sub: 'شکل پارامتری، شکل بدون پارامتر، وضعیت خط مستقیم و مستوی', when: 'اپریل', ustd: 12 },
        { file: 'lb4-1.html', lb: 'بخش آموزشی 4', k: '4.1', title: 'تجربه‌های تصادفی چندمرحله‌ای',
          sub: 'مدل ظرف، قاعده‌های مسیر، جدول چهارخانه‌ای، استقلال احتمالی، شبیه‌سازی', when: 'اپریل · می', ustd: 6 },
        { file: 'lb4-2.html', lb: 'بخش آموزشی 4', k: '4.2', title: 'توزیع دوحده‌ای',
          sub: 'زنجیره‌های برنولی، ضریب دوحده‌ای، احتمال‌های تجمعی، قیمت متوقعه و پراکندگی', when: 'می · جون', ustd: 12 }
    ]
};
