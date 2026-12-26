/* kapitel.js — the chapters of the Dari edition (Afghan Persian, right to left) of "Mathematik · Oberschule 10"
 * (buch/mathe10/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe10.html:
 * LB 1 → LB 2 → LB 3 → LB 4 → Wahlpflichtbereich 3; 4 Ustd./week, 80 + 8 Ustd.). Book prs-11 (25.12.2026): terms and
 * notation as in tools/buch-prs/estelahat.md (blocks prs-1, prs-5, prs-9 and prs-11 mathe10-prs) and tools/buch-prs/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition yet (druck: false).
 */
window.BUCH = {
    title: 'ریاضی · Oberschule 10',
    short: 'ریاضی OS 10',
    lang: 'prs',
    druck: false,
    description: 'کتاب درسی تعاملی ریاضی برای صنف دهم Oberschule (نوعی مکتب در آلمان از صنف 5 تا 10)، شاخهٔ Realschule، ایالت زاکسن: مثلث‌ها و مضلع‌ها با قضیهٔ ساین و قضیهٔ کوساین، تابع‌های طاقتی، نمایی و تابع ساین، متحول‌های تصادفی و قیمت متوقعه، معاش، پس‌انداز و قرضه، اجسام با هرم ناقص و مخروط ناقص، حل مسئله برای امتحان آخر سال و مساحی زمین – با بخش‌های تعاملی برای امتحان کردن و آزمون‌های خود با جواب فوری.',
    chapters: [
        { file: 'lb1-1.html', lb: 'بخش آموزشی 1', k: '1.1', title: 'مثلث‌ها، چهارضلعی‌ها و مثلثات',
          sub: 'خانهٔ چهارضلعی‌ها، مجموع زاویه‌ها، ساین، کوساین و تانجانت در اشکال', when: 'اگست · سپتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'بخش آموزشی 1', k: '1.2', title: 'قضیهٔ ساین و قضیهٔ کوساین',
          sub: 'ضلع‌ها و زاویه‌ها در هر نوع مثلث، تعیین فاصله‌ها', when: 'سپتمبر', ustd: 8 },
        { file: 'lb1-3.html', lb: 'بخش آموزشی 1', k: '1.3', title: 'مساحت مثلث‌ها و مضلع‌ها',
          sub: 'مساحت با ساین، مضلع‌های منتظم، محاسبهٔ قطعه‌های زمین', when: 'سپتمبر · اکتوبر', ustd: 4 },
        { file: 'lb2-1.html', lb: 'بخش آموزشی 2', k: '2.1', title: 'تابع‌های طاقتی',
          sub: 'پارابول‌ها و هایپربول‌ها، تناظر، مجانب‌ها، تناسب معکوس', when: 'نومبر', ustd: 8 },
        { file: 'lb2-2.html', lb: 'بخش آموزشی 2', k: '2.2', title: 'تابع‌های نمایی',
          sub: 'رشد و زوال، ضریب رشد، ربح مرکب، نیمه‌عمر', when: 'نومبر', ustd: 4 },
        { file: 'lb2-3.html', lb: 'بخش آموزشی 2', k: '2.3', title: 'تابع ساین',
          sub: 'رادیان، دایرهٔ واحد، امپلیتود و دوره، نگاهی به همهٔ تابع‌ها', when: 'نومبر · دسمبر', ustd: 8 },
        { file: 'lb3.html', lb: 'بخش آموزشی 3', k: '3', title: 'متحول‌های تصادفی و قیمت متوقعه',
          sub: 'توزیع احتمال، قیمت متوقعه، بازی‌های عادلانه، شبیه‌سازی و خطر', when: 'دسمبر · جنوری', ustd: 12 },
        { file: 'lb4-1.html', lb: 'بخش آموزشی 4', k: '4.1', title: 'پول در زندگی روزمره',
          sub: 'معاش و کسرها، بودجهٔ خانه، پس‌انداز، قرضه و دام قرض', when: 'جنوری', ustd: 8 },
        { file: 'lb4-2.html', lb: 'بخش آموزشی 4', k: '4.2', title: 'اجسام و اجسام ناقص',
          sub: 'منشور، استوانه، هرم، مخروط و کره، هرم ناقص و مخروط ناقص، کتله و قیمت', when: 'فبروری · مارچ', ustd: 8 },
        { file: 'lb4-3.html', lb: 'بخش آموزشی 4', k: '4.3', title: 'حل مسئله',
          sub: 'احتمال و تابع‌ها در زندگی روزمره، دانش پایه بدون وسیلهٔ کمکی، آماده برای امتحان', when: 'مارچ', ustd: 12 },
        { file: 'wb.html', lb: 'بخش انتخابی', k: 'انتخابی', title: 'مسئله‌های مساحی',
          sub: 'مثلث جنگلبان، روش سایه، قضیه‌های نیم‌خط‌ها، مثلث‌بندی، مساحی در مکتب', when: 'می', ustd: 8 }
    ]
};
