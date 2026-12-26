/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Berufliches Gymnasium 12 ·
 * Leistungskurs" (buch/mathe12lk/), in the order of the school year (Lehrplan Berufliches Gymnasium Mathematik, Sachsen, 2026,
 * Leistungskurs: LB 1 → LB 2 → LB 6 in Jahrgangsstufe 12). Book prs-22 (26.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-22 mathe12lk-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Berufliches Gymnasium 12 · کورس پیشرفته',
    short: 'ریاضی BGY 12 کورس پیشرفته',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف دوازدهم Berufliches Gymnasium (لیسهٔ مسلکی در آلمان، صنف 11 تا 13، که با شهادت‌نامهٔ Abitur ختم می‌شود)، کورس پیشرفته (Leistungskurs)، زاکسن: متحول‌های تصادفی گسسته با تابع توزیع و توزیع دوحده‌ای، حساب دیفرنسیال از لیمت‌ها و متمادیت از طریق قاعدهٔ ضرب و قاعدهٔ زنجیری تا رگرسیون و مسئله‌های قیمت اعظمی و اصغری، و هندسهٔ وکتوری در فضا – با ثبوت‌ها، لابراتوارها، گرافیک سه‌بعدی و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'احتمال شرطی',
          sub: 'دیاگرام‌های درختی، جدول‌های چهارخانه‌ای، قضیهٔ بیز، استقلال احتمالی', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'متحول‌های تصادفی',
          sub: 'تابع احتمال و تابع توزیع، قیمت متوقعه، واریانس', when: 'سپتمبر · اکتوبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'توزیع دوحده‌ای',
          sub: 'زنجیره‌های برنولی، علامهٔ مجموع، دریافت n و p، کمیت‌های مشخصه', when: 'اکتوبر · نومبر', ustd: 20 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'لیمت‌ها و متمادیت',
          sub: 'رفتار در بی‌نهایت، لیمت در یک نقطه، نقطه‌های عدم متمادیت', when: 'نومبر · دسمبر', ustd: 10 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'مشتق',
          sub: 'میزان‌های تغییر، خارج قسمت دیفرنسیالی، تقریب خطی', when: 'دسمبر · جنوری', ustd: 12 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'قاعده‌های مشتق‌گیری',
          sub: 'قاعدهٔ طاقت، قاعدهٔ ضریب ثابت و قاعدهٔ جمع، eˣ، ln x، sin x، cos x', when: 'جنوری', ustd: 12 },
        { file: 'lb2-4.html', lb: 'بخش آموزشی 2', k: '2.4', title: 'قاعدهٔ ضرب و قاعدهٔ زنجیری',
          sub: 'مشتق حاصل ضرب‌ها و تابع‌های مرکب، جذرها و تابع‌های نمایی', when: 'فبروری', ustd: 12 },
        { file: 'lb2-5.html', lb: 'بخش آموزشی 2', k: '2.5', title: 'صعودی و نزولی بودن، اکستریمم‌ها، نقطه‌های انعطاف',
          sub: 'شرط‌های لازم و کافی، اکستریمم‌های مطلق', when: 'فبروری · مارچ', ustd: 14 },
        { file: 'lb2-6.html', lb: 'بخش آموزشی 2', k: '2.6', title: 'بررسی گراف‌ها',
          sub: 'تناظر، مجانب‌ها، مماس‌ها و خط‌های نورمال، مسئله‌ها در متن', when: 'مارچ · اپریل', ustd: 14 },
        { file: 'lb2-7.html', lb: 'بخش آموزشی 2', k: '2.7', title: 'شناسنامهٔ تابع‌ها و رگرسیون',
          sub: 'تابع‌ها از روی شرط‌ها، مدل‌های رگرسیون با وسایل کمکی', when: 'اپریل', ustd: 9 },
        { file: 'lb2-8.html', lb: 'بخش آموزشی 2', k: '2.8', title: 'مسئله‌های قیمت اعظمی و اصغری',
          sub: 'مدل‌سازی، اکستریمم‌های سرحدی، بررسی حالت‌ها', when: 'می', ustd: 12 },
        { file: 'lb6-1.html', lb: 'بخش آموزشی 6', k: '6.1', title: 'وکتورها در فضا',
          sub: 'وکتورهای موقعیت و وکتورهای وصل‌کننده، ترکیب خطی، مرکزهای ثقل', when: 'می · جون', ustd: 12 },
        { file: 'lb6-2.html', lb: 'بخش آموزشی 6', k: '6.2', title: 'ضرب سکالری و زاویه',
          sub: 'عمود بودن، زاویه، نشان دادن و ثبوت با وکتورها', when: 'جون · جولای', ustd: 8 }
    ]
};
