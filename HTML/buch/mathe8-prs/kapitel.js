/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 8"
 * (buch/mathe8/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe8.html:
 * LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → LB 6 → Wahlpflichtbereich 1; 4 Ustd./week, 100 + 8 Ustd.). Book prs-7 (25.12.2026):
 * terms and notation as in tools/buch-prs/estelahat.md (blocks prs-1 … prs-5 and prs-7 mathe8-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 8',
    short: 'ریاضی OS 8',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف هشتم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، شاخهٔ Realschule، ایالت زاکسن: افاده‌ها و تبدیل افاده‌ها، معادله‌های خطی و فورمول‌ها، تابع‌ها، تابع‌های خطی و سیستم معادله‌های خطی با مقایسهٔ تعرفه‌ها، دایره و قضیهٔ تالس، استوانهٔ دایروی، تشابه و تجانس، تجربه‌های تصادفی با دیاگرام درختی، ریاضی در زندگی روزمره با کرایهٔ خانه، برق و مصارف ساختمان و بایسکل – با بخش‌های تعاملی برای امتحان کردن و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'افاده‌ها و تبدیل افاده‌ها',
          sub: 'قیمت افاده‌ها و فورمول‌ها، یکجا کردن حدهای مشابه، رفع قوس، ضرب در قوس و بیرون کشیدن جزء ضربی مشترک', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'معادله‌های خطی و فورمول‌ها',
          sub: 'تبدیل‌های معادل، هیچ حل یا بی‌نهایت حل، تبدیل فورمول‌ها، سؤال‌های عبارتی', when: 'سپتمبر', ustd: 8 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'تابع‌ها',
          sub: 'رابطهٔ یک‌قیمته، متحول مستقل و قیمت تابع، ساحهٔ تعریف و ساحهٔ قیمت‌ها، تابع‌های متناسب', when: 'اکتوبر', ustd: 8 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'تابع‌های خطی',
          sub: 'y = m · x + n، میل و عرض از مبدأ، صفرهای تابع، معادله از روی نقطه‌ها', when: 'نومبر', ustd: 8 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'سیستم معادله‌های خطی',
          sub: 'حل ترسیمی و حسابی، قابلیت حل، مقایسهٔ تعرفه‌ها و قیمت‌ها', when: 'نومبر · دسمبر', ustd: 10 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'دایره',
          sub: 'دایره و خط مستقیم، قضیهٔ تالس، محیط و مساحت، عدد π، حلقهٔ دایروی', when: 'دسمبر · جنوری', ustd: 12 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'استوانهٔ دایروی',
          sub: 'شکل باز شده، نماها و شکل فضایی، مساحت تمام سطوح، حجم و کتلهٔ استوانه‌های پُر و میان‌خالی', when: 'جنوری', ustd: 6 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'تشابه',
          sub: 'تجانس و مقیاس، قضیهٔ اصلی تشابه، طول‌ها، مساحت‌ها و حجم‌ها، انطباق', when: 'مارچ', ustd: 14 },
        { file: 'lb5.html', lb: 'بخش آموزشی 5', k: '5', title: 'حادثه‌های تصادفی',
          sub: 'شبیه‌سازی، دیاگرام درختی و قاعده‌های مسیر، با پس گذاشتن و بدون پس گذاشتن، شمارش ترکیبی', when: 'اپریل', ustd: 14 },
        { file: 'lb6.html', lb: 'بخش آموزشی 6', k: '6', title: 'ریاضی در زندگی روزمره',
          sub: 'کرایهٔ خانه و مصارف جانبی، بل برق و آب، مصارف ساختمان، مقایسهٔ پیشنهادها و ربح', when: 'می · جون', ustd: 12 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'بایسکل',
          sub: 'انچ و اندازهٔ تایر، محیط چرخ، نسبت انتقال، دور پایدل و سرعت', when: 'جون', ustd: 8 }
    ]
};
