/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 5"
 * (buch/mathe5/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe5.html: LB 1 → LB 2 → LB 3 → LB 4 →
 * Wahlbereich 1; Lehrplan Oberschule 2019: 100 Ustd. + 8 Ustd. Wahlbereich). Book prs-1 (25.12.2026, the pilot of the Dari
 * editions): terms and notation as in tools/buch-prs/estelahat.md (block prs-1 mathe5-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 5',
    short: 'ریاضی OS 5',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف پنجم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، ایالت زاکسن: اعداد بزرگ، محاسبهٔ تحریری، خاصیت‌های عملیه‌ها و ترتیب عملیه‌ها، مربع اعداد، معادله‌ها و قابلیت تقسیم، کسرها، کسرهای اعشاری، فیصد و کمیت‌ها، مختصات و زاویه‌ها، مستطیل و مکعب، تناظر و انتقال، و ارقام بابلی‌ها، مصری‌ها و رومی‌ها – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'اعداد بزرگ',
          sub: 'محور اعداد، جدول قیمت مقامی، ملیون و ملیارد، تقریب، تخمین، مقایسه', when: 'اگست · سپتمبر', ustd: 7 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'محاسبه با اعداد طبیعی',
          sub: 'جمع، تفریق، ضرب و تقسیم تحریری، محاسبهٔ تخمینی، خاصیت‌های عملیه‌ها، ترتیب عملیه‌ها', when: 'سپتمبر · اکتوبر', ustd: 15 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'طاقت‌ها، معادله‌ها و قاسم‌ها',
          sub: 'طاقت‌های عدد 10، مربع اعداد، حل معادله با امتحان کردن، قاعده‌های قابلیت تقسیم، اعداد اولیه', when: 'اکتوبر · نومبر', ustd: 12 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'کسرها',
          sub: 'نشان دادن حصه‌ها، کسرها روی محور اعداد، حصه‌ای از یک کمیت، مقایسه و تخمین', when: 'دسمبر · جنوری', ustd: 11 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'کسرهای اعشاری و فیصد',
          sub: 'دهم، صدم، هزارم، تبدیل، مقایسه، تقریب، نوشتن به فیصد', when: 'جنوری', ustd: 9 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'محاسبه با کسرهای اعشاری و کمیت‌ها',
          sub: 'جمع و تفریق، ضرب و تقسیم بر عدد طبیعی، اوسط، پول، طول، کتله و وقت', when: 'جنوری · مارچ', ustd: 14 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'مختصات، خطوط مستقیم و زاویه‌ها',
          sub: 'سیستم مختصات، موازی و عمود، اندازه کردن، رسم و تخمین زاویه‌ها، انواع زاویه', when: 'مارچ · اپریل', ustd: 9 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'مستطیل و مکعب',
          sub: 'شکل فضایی و شکل باز شدهٔ مکعب، محیط و مساحت، مساحت تمام سطوح و حجم', when: 'اپریل · می', ustd: 11 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'تناظر و شکل‌های انطباق‌پذیر',
          sub: 'محورهای تناظر، انعکاس نسبت به خط، انتقال، شکل اصلی و تصویر، نقش‌های نواری', when: 'می · جون', ustd: 12 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'انسان‌ها چگونه شمردن و حساب کردن را آموختند',
          sub: 'چوب خط، بابلی‌ها، مصری‌ها و رومی‌ها، حساب کردن روی خط‌ها، یک ارائه', when: 'جون · جولای', ustd: 8 }
    ]
};
