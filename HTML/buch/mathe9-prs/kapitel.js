/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 9"
 * (buch/mathe9/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe9.html:
 * LB 1 → LB 2 → LB 3 → Wahlpflichtbereich 1 → LB 4; 4 Ustd./week, 100 + 8 Ustd.). Book prs-9 (25.12.2026): terms and
 * notation as in tools/buch-prs/estelahat.md (blocks prs-1, prs-2, prs-5 and prs-9 mathe9-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 9',
    short: 'ریاضی OS 9',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف نهم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، شاخهٔ Realschule، ایالت زاکسن: قضیهٔ فیثاغورث و عکس آن، ساین، کوساین و تانجانت، سؤال‌های عبارتی با مثلث‌های قایم‌الزاویه، هرم، مخروط و کره، اجسام مرکب، تابع‌ها و معادله‌های درجهٔ دوم با فورمول حل، نسبت طلایی و احصائیهٔ توصیفی با یک پروژهٔ خودی – با بخش‌های تعاملی برای امتحان کردن و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'قضیهٔ فیثاغورث',
          sub: 'وتر و ضلع‌های قایم، محاسبهٔ ضلع‌ها و ارتفاع‌ها، فاصله‌ها در سیستم مختصات، عکس قضیه و ریسمان گره‌دار', when: 'اگست · سپتمبر', ustd: 12 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'ساین، کوساین و تانجانت',
          sub: 'نسبت‌های ضلع‌ها در مثلث قایم‌الزاویه، محاسبهٔ ضلع‌ها و زاویه‌ها با ماشین حساب', when: 'سپتمبر', ustd: 8 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'مثلث‌های قایم‌الزاویه در زندگی روزمره',
          sub: 'میلان به فیصد و زاویهٔ میلان، زینه، بام و سیم کششی، تقسیم سؤال به سؤال‌های کوچک‌تر', when: 'سپتمبر · اکتوبر', ustd: 8 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'هرم',
          sub: 'شکل باز شده، شکل فضایی و نقشهٔ دونمایی، ارتفاع جسم، ارتفاع سطح جانبی و ضلع جانبی، مساحت تمام سطوح، حجم و کتله', when: 'نومبر', ustd: 12 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'مخروط و کره',
          sub: 'مولد مخروط، سطح جانبی به شکل قطاع دایره، مساحت تمام سطوح و حجم مخروط و کره، جذر مکعب', when: 'دسمبر', ustd: 12 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'اجسام مرکب',
          sub: 'تقسیم برج‌ها، سیلوها، پرزه‌ها و ظرف‌ها، حجم، مساحت تمام سطوح و مقدار مواد لازم', when: 'جنوری', ustd: 4 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'تابع‌های درجهٔ دوم',
          sub: 'پارابولای نورمال، y = a · x² + c، شکل رأس y = (x + d)² + e، شکل نورمال و تکمیل مربع', when: 'جنوری · فبروری · مارچ', ustd: 16 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'معادله‌های درجهٔ دوم',
          sub: 'حل با فکر کردن، فورمول حل و بررسی حالت‌ها، صفرهای تابع، نقطه‌های تقاطع و سؤال‌های عبارتی', when: 'مارچ', ustd: 12 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'نسبت طلایی',
          sub: 'نسبت تقسیم و عدد Φ، ترسیم، اعداد فیبوناچی، هنر، معماری و طبیعت', when: 'اپریل', ustd: 8 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'احصائیهٔ توصیفی',
          sub: 'معلومات در رسانه‌ها، اوسط، میانه و مود، ساحهٔ تغییرات، یک پروژهٔ احصائیوی خودی', when: 'می · جون', ustd: 16 }
    ]
};
