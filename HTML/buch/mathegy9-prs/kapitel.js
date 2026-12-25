/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Gymnasium 9"
 * (buch/mathegy9/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy9.html: LB 1 → LB 2 → LB 3 →
 * LB 4 → LB 5 → Wahlbereich; 4 Ustd./week, 104 + 8 Ustd.). Book prs-10 (25./26.12.2026): terms and notation as in
 * tools/buch-prs/estelahat.md (block prs-10 mathegy9-prs) and tools/buch-prs/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Gymnasium 9',
    short: 'ریاضی GY 9',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف نهم Gymnasium (نوعی مکتب در آلمان از صنف 5 تا 12 که با شهادت‌نامهٔ Abitur ختم می‌شود)، زاکسن: طاقت‌ها و جذرها، تابع‌های طاقتی، تابع‌ها و معادله‌های درجهٔ دوم، سؤال‌های قیمت اکستریمم، دایره، استوانه و کره، گروه قضیه‌های فیثاغورث، مثلثات در مثلث قایم‌الزاویه، هرم و مخروط، تحلیل معلومات و نسبت طلایی – با لابراتوارها، شبیه‌سازی‌ها و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'طاقت‌ها و جذرها',
          sub: 'به طاقت رساندن و جذر گرفتن، قاعده‌های طاقت با طاقت‌نماهای ناطق، معادله‌های جذری', when: 'اگست · سپتمبر', ustd: 12 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'تابع‌های طاقتی',
          sub: 'طاقت‌نماهای تام و ناطق، تناظر، صفرها و قطب‌ها، مجانب‌ها', when: 'سپتمبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'پارامترها و تابع‌های درجهٔ دوم',
          sub: 'کشیدن، انتقال، انعکاس، شکل نورمال و شکل رأس، تکمیل مربع', when: 'اکتوبر', ustd: 8 },
        { file: 'lb1-4.html', lb: 'بخش آموزشی 1', k: '1.4', title: 'معادله‌های درجهٔ دوم و قیمت‌های اکستریمم',
          sub: 'فورمول حل، دیسکریمینانت، قضیهٔ ویت، سؤال‌های قیمت اکستریمم به کمک رأس', when: 'نومبر', ustd: 16 },
        { file: 'lb2.html', lb: 'بخش آموزشی 2', k: '2', title: 'دایره، استوانه و کره',
          sub: 'قوس دایره و قطاع دایره، مساحت سطح، حجم و کتله، ارشمیدس', when: 'دسمبر', ustd: 8 },
        { file: 'lb3-1.html', lb: 'بخش آموزشی 3', k: '3.1', title: 'گروه قضیه‌های فیثاغورث',
          sub: 'قضیه و ثبوت، قطعه خط‌ها در مستوی و فضا، قضیهٔ ارتفاع و قضیهٔ ضلع قایم، عکس قضیه', when: 'جنوری · فبروری', ustd: 16 },
        { file: 'lb3-2.html', lb: 'بخش آموزشی 3', k: '3.2', title: 'مثلثات در مثلث قایم‌الزاویه',
          sub: 'ساین، کوساین و تانجانت، ضلع‌ها و زاویه‌ها، مساحت‌ها، کثیرالاضلاع‌های منتظم و π', when: 'فبروری · مارچ', ustd: 12 },
        { file: 'lb3-3.html', lb: 'بخش آموزشی 3', k: '3.3', title: 'هرم و مخروط دایروی',
          sub: 'مساحت تمام سطوح و حجم، پروژهٔ نقشه‌برداری زمین', when: 'مارچ', ustd: 4 },
        { file: 'lb4.html', lb: 'بخش آموزشی 4', k: '4', title: 'تحلیل معلومات',
          sub: 'مُد، میانه، اوسط، پراکندگی، هستوگرام‌ها، فریب‌های احصائیوی', when: 'اپریل', ustd: 12 },
        { file: 'lb5.html', lb: 'بخش آموزشی 5', k: '5', title: 'ریاضی و تکنالوژی محاسبهٔ امروزی',
          sub: 'حل یک سؤال عبارتی با جدول محاسباتی و CAS', when: 'می', ustd: 4 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'نسبت طلایی',
          sub: 'استخراج، ترسیم، ستارهٔ پنج‌پر، هنر و معماری', when: 'می · جون', ustd: 8 }
    ]
};
