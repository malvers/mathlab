/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Fachoberschule 11"
 * (buch/mathefos11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos11.html: LB 1 → LB 2 →
 * Wahlbereich 2, then the outlooks of Wahlbereich 1 and 3; 3 Ustd./week). Book prs-17 (26.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-17 mathefos11-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Fachoberschule 11',
    short: 'ریاضی FOS 11',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف یازدهم Fachoberschule (نوعی مکتب مسلکی در آلمان برای صنف‌های 11 و 12 که با شهادت‌نامهٔ Fachhochschulreife ختم می‌شود)، زاکسن: افاده‌ها و فورمول‌ها، تابع‌های خطی و درجهٔ دوم، معادله‌ها، نامساوات‌ها و سیستم‌های معادلات، تابع‌های کثیرالحدود، احتمال‌ها، شمارش و زنجیره‌های برنولی، ریاضی مالی و نگاهی به اعداد مختلط و الجبر سویچ‌ها – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'عددها، افاده‌ها و فورمول‌ها',
          sub: 'ساحه‌های اعداد، تبدیل فورمول‌ها، قیمت مطلقه، فورمول‌های دوحده‌ای، فیصدی، طاقت‌ها', when: 'اگست · سپتمبر', ustd: 6 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'تابع‌ها و تابع‌های خطی',
          sub: 'مفهوم تابع، میل و عرض از مبدأ، معادله‌های خط مستقیم، زاویهٔ میلان', when: 'سپتمبر', ustd: 9 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'معادله‌ها و نامساوات‌های خطی',
          sub: 'تبدیل‌های معادل، ست‌های حل، معادله‌های کسری', when: 'اکتوبر', ustd: 6 },
        { file: 'lb1-4.html', lb: 'بخش آموزشی 1', k: '1.4', title: 'خط‌های مستقیم و سیستم‌های معادلات خطی',
          sub: 'پارامترها، وضعیت خط‌ها نسبت به هم، سه روش حل، کاربردها', when: 'نومبر', ustd: 9 },
        { file: 'lb1-5.html', lb: 'بخش آموزشی 1', k: '1.5', title: 'تابع‌ها و معادله‌های درجهٔ دوم',
          sub: 'شکل رأس و شکل نورمال، فورمول حل، قضیهٔ ویت', when: 'دسمبر', ustd: 6 },
        { file: 'lb1-6.html', lb: 'بخش آموزشی 1', k: '1.6', title: 'پارابول‌های سفارشی',
          sub: 'اجزای ضربی خطی، معادلهٔ تابع از روی شرط‌ها، پارامترها با بررسی حالت‌ها', when: 'جنوری', ustd: 6 },
        { file: 'lb1-7.html', lb: 'بخش آموزشی 1', k: '1.7', title: 'تابع‌های کثیرالحدود',
          sub: 'تجزیه به اجزای ضربی خطی، تعویض، مرتبهٔ تکرار، شکل منحنی', when: 'جنوری', ustd: 3 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'تصادف و احتمال',
          sub: 'نتیجه‌ها و حادثه‌ها، قانون اعداد بزرگ، لاپلاس، ترکیب حادثه‌ها', when: 'فبروری · مارچ', ustd: 9 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'تجربه‌های تصادفی چندمرحله‌ای',
          sub: 'استقلال، دیاگرام‌های درختی و قاعده‌های مسیر، کاربردها', when: 'مارچ', ustd: 9 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'شمارش، مدل ظرف و زنجیره‌های برنولی',
          sub: 'اصل شمارش، پرموتیشن، ترتیب، ترکیب، فورمول برنولی', when: 'اپریل', ustd: 12 },
        { file: 'wb2.html', lb: 'بخش انتخابی 2', k: 'انتخابی', title: 'ریاضی مالی',
          sub: 'ربح مرکب، پلان‌های پس‌انداز، بازپرداخت مساوی اصل قرض و بازپرداخت با قسط ثابت', when: 'می', ustd: 6 },
        { file: 'exkurse.html', lb: 'نگاه به آینده', k: 'آینده', title: 'اعداد مختلط و الجبر سویچ‌ها',
          sub: 'بخش‌های انتخابی 1 و 3 به شکل نگاهی فراتر از درس: مستوی اعداد گاوس، جدول‌های صدق، مدارهای برقی', when: 'جون', ustd: 0 }
    ]
};
