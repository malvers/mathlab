/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 6"
 * (buch/mathe6/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe6.html: LB 1 → LB 2 → LB 3 → LB 4 →
 * LB 5 → Wahlbereich 2; 5 Ustd./week, 125 + 10 Ustd.). Book prs-3 (25.12.2026, round 2 of the Dari editions): terms and
 * notation as in tools/buch-prs/estelahat.md (block prs-3 mathe6-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 6',
    short: 'ریاضی OS 6',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف ششم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، ایالت زاکسن: نشان دادن، تبدیل و مقایسهٔ اعداد کسری، محاسبه با کسرها و اعداد اعشاری، رابطه‌ها و قاعدهٔ سه‌گانه، زاویه‌ها و مثلث‌ها، مساحت و محیط، اجسام و شکل باز شدهٔ آن‌ها، ریاضی در زندگی روزمره و بازی‌های ریاضی – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'نشان دادن اعداد کسری',
          sub: 'ست‌ها، محور اعداد، توسیع و اختصار، کسر و عدد اعشاری، مقایسه', when: 'اگست · سپتمبر', ustd: 20 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'محاسبه با اعداد کسری',
          sub: 'جمع و تفریق، ضرب و تقسیم، حساب ذهنی و تخمین', when: 'سپتمبر · اکتوبر', ustd: 10 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'خاصیت‌های عملیه‌ها، اوسط و سؤال‌های عبارتی',
          sub: 'ترتیب عملیه‌ها و آسان کردن محاسبه، اوسط حسابی، حل معادله‌ها با فکر کردن', when: 'اکتوبر', ustd: 5 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'نشان دادن رابطه‌ها',
          sub: 'یک‌قیمته، یک به یک، چندقیمته، به کلمه‌ها، جدول، تیرها، گراف و معادله', when: 'نومبر', ustd: 10 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'تناسب و قاعدهٔ سه‌گانه',
          sub: 'تناسب مستقیم و معکوس، خارج قسمت و حاصل ضرب، قاعدهٔ سه‌گانه، سؤال‌های عبارتی', when: 'نومبر · دسمبر', ustd: 15 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'زاویه‌ها و مثلث‌ها',
          sub: 'زاویه‌ها در خطوط مستقیم، مجموع زاویه‌های داخلی، انواع مثلث، قضیه‌های انطباق و نامساوات مثلث', when: 'جنوری', ustd: 15 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'مساحت و محیط',
          sub: 'مثلث، متوازی الاضلاع، شبه معین و ذوزنقه، شکل‌های مرکب، حل مسئله', when: 'جنوری · فبروری', ustd: 15 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'اجسام هندسی',
          sub: 'توصیف اجسام، نماها، شکل فضایی و شکل باز شده، اجسام مرکب، منشورهای قایم', when: 'مارچ · اپریل', ustd: 20 },
        { file: 'lb5.html', lb: 'بخش آموزشی 5', k: '5', title: 'ریاضی در زندگی روزمره',
          sub: 'راه‌های حل مسئله، تجربه‌های تصادفی و فریکونسی، «اگر – پس» و «هر قدر – به همان اندازه»', when: 'اپریل · می', ustd: 15 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'بازی‌های ریاضی',
          sub: 'تنگرام و مکعب سوما، برج هانوی، بازی‌های نیم، بازی‌های تاس، یک بازی از خودتان', when: 'جون', ustd: 10 }
    ]
};
