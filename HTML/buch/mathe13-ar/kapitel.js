/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Berufliches Gymnasium 13"
 * (buch/mathe13/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 → LB 4 → Wahlpflicht 1 →
 * LB 6 → Abiturvorbereitung; Grundkurs, Abiturjahrgang). The chapter numbers stay those of the German book (W.1 … W.3 =
 * Wahlpflicht 1, «الاختياري الإلزامي 1»; A = Abitur). Book ar-21 (31.12.2026): terms and notation as in
 * tools/buch-ar/mustalahat.md (block ar-21 mathe13-ar) and tools/buch-ar/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Berufliches Gymnasium 13',
    short: 'الرياضيات BGY 13',
    lang: 'ar',
    druck: false,
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الثالث عشر في Berufliches Gymnasium (ثانوية مهنية في ألمانيا من الصف 11 إلى الصف 13 تنتهي بشهادة Abitur)، ولاية ساكسونيا: حساب التكامل، والإحصاء الاستدلالي مع اختبارات الدلالة، والهندسة التحليلية للمستقيمات والمستويات في الفضاء، وتطبيقات أخرى، وفصل للتدرّب على Abitur – مع مختبرات ومحاكاة واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb3-1.html', lb: 'مجال التعلّم 3', k: '3.1', title: 'الدوال الأصلية',
          sub: 'عكس الاشتقاق، التكامل غير المحدّد، قواعد التكامل', when: 'أغسطس · سبتمبر', ustd: 12 },
        { file: 'lb3-2.html', lb: 'مجال التعلّم 3', k: '3.2', title: 'التكامل المحدّد',
          sub: 'استعادة الكمية المتراكمة، الخصائص، المبرهنة الأساسية', when: 'سبتمبر', ustd: 8 },
        { file: 'lb3-3.html', lb: 'مجال التعلّم 3', k: '3.3', title: 'المساحات',
          sub: 'بين التمثيل البياني ومحور السينات، بين تمثيلين بيانيين', when: 'نهاية سبتمبر · أكتوبر', ustd: 8 },
        { file: 'lb3-4.html', lb: 'مجال التعلّم 3', k: '3.4', title: 'التكامل العددي والتطبيقات',
          sub: 'طريقة المستطيلات وطريقة أشباه المنحرف، مسائل متنوعة', when: 'أكتوبر · نوفمبر', ustd: 8 },
        { file: 'lb4-1.html', lb: 'مجال التعلّم 4', k: '4.1', title: 'المجتمع الإحصائي والعيّنة',
          sub: 'التقدير والاختبار، وسط العيّنة وتباين العيّنة', when: 'نوفمبر', ustd: 4 },
        { file: 'lb4-2.html', lb: 'مجال التعلّم 4', k: '4.2', title: 'اختبارات الدلالة',
          sub: 'الفرضيات، منطقة الرفض، الخطأ من النوع الأول والثاني', when: 'نوفمبر · ديسمبر', ustd: 8 },
        { file: 'wp1-1.html', lb: 'الاختياري الإلزامي 1', k: 'W.1', title: 'المستقيمات والمستويات',
          sub: 'المعادلات الوسيطية، المتّجه العمودي بالضرب المتّجهي', when: 'ديسمبر', ustd: 8 },
        { file: 'wp1-2.html', lb: 'الاختياري الإلزامي 1', k: 'W.2', title: 'الصيغة الإحداثية والأوضاع النسبية',
          sub: 'نقطة ومستقيم ومستوى: الوضع النسبي، نقاط التقاطع، نقاط الأثر', when: 'يناير', ustd: 8 },
        { file: 'wp1-3.html', lb: 'الاختياري الإلزامي 1', k: 'W.3', title: 'زوايا التقاطع والمنشورات والأهرام',
          sub: 'الزوايا بين المستقيمات والمستويات، المساحات الكلية والحجوم', when: 'يناير', ustd: 4 },
        { file: 'lb6.html', lb: 'مجال التعلّم 6', k: '6', title: 'تطبيقات أخرى',
          sub: 'عائلات الدوال، المعلَمات في أنظمة المعادلات، التكاليف والربح، المسافات', when: 'نهاية يناير · فبراير', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'جاهز لامتحان Abitur',
          sub: 'قوائم تحقّق ومسائل بصيغة Abitur من السنوات الثلاث كلها', when: 'فبراير · أبريل', ustd: 0 }
    ]
};
