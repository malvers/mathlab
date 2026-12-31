/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Berufliches
 * Gymnasium 11" (buch/mathe11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe11.html: LB 2 → LB 3 →
 * LB 4 → LB 1 → Wahlbereich 3). Book ar-16 (31.12.2026): terms and notation as in tools/buch-ar/mustalahat.md (block ar-16
 * mathe11-ar) and tools/buch-ar/notation.md. Single source for the table of contents (index.html) and the previous/next
 * cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Berufliches Gymnasium 11',
    short: 'الرياضيات BGY 11',
    lang: 'ar',
    druck: false,
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الحادي عشر في Berufliches Gymnasium (ثانوية مهنية في ألمانيا من الصف 11 إلى الصف 13 تنتهي بشهادة Abitur)، ولاية ساكسونيا: المعادلات، الدوال، أنظمة المعادلات، الاحتمالات والطرائق العددية – مع مختبرات ومحاكاة واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb2.html', lb: 'مجال التعلّم 2', k: '2', title: 'المعادلات والقوانين والأشكال',
          sub: 'حل المسائل بأدوات مساعدة ودونها', when: 'سبتمبر', ustd: 20 },
        { file: 'lb3-1.html', lb: 'مجال التعلّم 3', k: '3.1', title: 'الدوال وخصائصها',
          sub: 'المجال، الأصفار، الاطّراد، التماثل', when: 'أواخر سبتمبر', ustd: 5 },
        { file: 'lb3-2.html', lb: 'مجال التعلّم 3', k: '3.2', title: 'النمو والاضمحلال',
          sub: 'الدوال الخطية والدوال الأسّية', when: 'أكتوبر · نوفمبر', ustd: 10 },
        { file: 'lb3-3.html', lb: 'مجال التعلّم 3', k: '3.3', title: 'الدوال والمعادلات التربيعية',
          sub: 'الحركة المتسارعة بانتظام', when: 'نوفمبر', ustd: 15 },
        { file: 'lb3-4.html', lb: 'مجال التعلّم 3', k: '3.4', title: 'الظواهر الدورية',
          sub: 'دوال الجيب', when: 'ديسمبر', ustd: 10 },
        { file: 'lb3-5.html', lb: 'مجال التعلّم 3', k: '3.5', title: 'الانحدار',
          sub: 'تحليل سلاسل القياس بالأدوات الرقمية', when: 'ديسمبر', ustd: 5 },
        { file: 'lb3-6.html', lb: 'مجال التعلّم 3', k: '3.6', title: 'الدوال العكسية واللوغاريتم',
          sub: 'دالة الجذر، اللوغاريتم، المعادلات الأسّية', when: 'يناير', ustd: 15 },
        { file: 'lb3-7.html', lb: 'مجال التعلّم 3', k: '3.7', title: 'التمثيلات البيانية والمعلَمات',
          sub: 'الدوال الأساسية دون أدوات مساعدة، التمديد والانسحاب', when: 'فبراير · مارس', ustd: 15 },
        { file: 'lb4.html', lb: 'مجال التعلّم 4', k: '4', title: 'أنظمة المعادلات الخطية والمصفوفات',
          sub: 'طريقة غاوس، مجموعات الحل، العمليات على المصفوفات', when: 'مارس · أبريل', ustd: 20 },
        { file: 'lb1.html', lb: 'مجال التعلّم 1', k: '1', title: 'احتمالات التجارب العشوائية متعددة المراحل',
          sub: 'المخططات الشجرية، الجداول الرباعية، المحاكاة', when: 'أبريل', ustd: 15 },
        { file: 'wb3.html', lb: 'المجال الاختياري 3', k: 'اختياري', title: 'الطرائق العددية والمحاكاة',
          sub: 'طريقة التنصيف، المساحات التقريبية، طريقة مونت كارلو', when: 'مايو · يونيو', ustd: 10 }
    ]
};
