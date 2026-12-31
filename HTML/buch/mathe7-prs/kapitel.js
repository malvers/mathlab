/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 7"
 * (buch/mathe7/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe7.html:
 * LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 3; 4 Ustd./week, 100 + 8 Ustd.). Book prs-5 (25.12.2026): terms and notation as
 * in tools/buch-prs/estelahat.md (blocks prs-1, prs-2 and prs-5 mathe7-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 7',
    short: 'ریاضی OS 7',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف هفتم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، شاخهٔ Realschule، ایالت زاکسن: محاسبهٔ فیصد و ربح، تصادف و فریکونسی، اعداد ناطق، افاده‌ها و معادله‌ها، چهارضلعی‌ها، مضلع‌ها و منشورها با کتله و کثافت، کاشی‌کاری به شیوهٔ اِشر – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'محاسبهٔ فیصد',
          sub: 'فیصد به معنای صدم، مقدار اصلی، مقدار فیصدی و نرخ فیصدی، سه سؤال اساسی، گراف دایروی', when: 'اگست · سپتمبر', ustd: 16 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'فیصد در زندگی روزمره و ربح',
          sub: 'بالا رفتن و پایین آمدن قیمت، تخفیف و مالیات بر ارزش افزوده، ربح سالانه و روزانه، ربح مرکب با جدول محاسباتی', when: 'سپتمبر · اکتوبر', ustd: 12 },
        { file: 'lb2.html', lb: 'بخش آموزشی 2', k: '2', title: 'مبادی احتمالات و احصائیه',
          sub: 'تجربه‌های تصادفی، نتیجه‌ها و حادثه‌ها، فریکونسی و شبیه‌سازی، احتمال، خواندن انتقادی احصائیه', when: 'نومبر', ustd: 12 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'اعداد ناطق',
          sub: 'اعداد منفی، محور اعداد، عدد مقابل و قیمت مطلقه، ست‌های اعداد، مختصات در چهار ناحیه', when: 'نومبر · دسمبر', ustd: 8 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'محاسبه با اعداد ناطق',
          sub: 'جمع و تفریق، ضرب، تقسیم و به طاقت رساندن، خاصیت‌های عملیه‌ها و ترتیب عملیه‌ها', when: 'دسمبر · جنوری', ustd: 12 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'افاده‌ها و معادله‌ها',
          sub: 'قیمت افاده، ساختن و حل معادله‌ها، تبدیل فورمول‌ها، تناسب‌ها', when: 'جنوری', ustd: 8 },
        { file: 'lb4-1.html', lb: 'بخش آموزشی 4', k: '4.1', title: 'چهارضلعی‌ها و مضلع‌ها',
          sub: 'چهارضلعی‌ها در محیط ما، رسم چهارضلعی‌ها، مساحت و محیط، تقسیم و مقایسهٔ مضلع‌ها', when: 'فبروری · مارچ', ustd: 16 },
        { file: 'lb4-2.html', lb: 'بخش آموزشی 4', k: '4.2', title: 'منشورها',
          sub: 'شکل فضایی و شکل باز شده، مساحت تمام سطوح و حجم، کتله و کثافت، اجسام مرکب و بسته‌بندی‌ها', when: 'اپریل · می', ustd: 16 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'کاشی‌کاری',
          sub: 'کاشی‌کاری با مضلع‌های منتظم، زاویه‌ها در یک رأس، کاشی‌کاری به شیوهٔ ام. سی. اِشر', when: 'جون', ustd: 8 }
    ]
};
