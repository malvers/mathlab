/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Fachoberschule 11"
 * (buch/mathefos11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos11.html: LB 1 → LB 2 →
 * Wahlbereich 2, then the outlooks of Wahlbereich 1 and 3; 3 Ustd./week). Book ar-17 (31.12.2026): terms and notation as in
 * tools/buch-ar/mustalahat.md (block ar-17 mathefos11-ar) and tools/buch-ar/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Fachoberschule 11',
    short: 'الرياضيات FOS 11',
    lang: 'ar',
    druck: false,
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الحادي عشر في Fachoberschule (نوع من المدارس المهنية في ألمانيا للصفين 11 و12 ينتهي بشهادة Fachhochschulreife)، ولاية ساكسونيا: المقادير الجبرية والصيغ، الدوال الخطية والتربيعية، المعادلات والمتباينات وأنظمة المعادلات، كثيرات الحدود، الاحتمالات، العدّ وسلاسل برنولي، الرياضيات المالية ونظرة إلى الأعداد المركّبة وجبر الدوائر الكهربائية – مع مختبرات ومحاكاة واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb1-1.html', lb: 'مجال التعلّم 1', k: '1.1', title: 'الأعداد والمقادير الجبرية والصيغ',
          sub: 'مجموعات الأعداد، تحويل الصيغ، القيمة المطلقة، المتطابقات الشهيرة، النسب المئوية، القوى', when: 'أغسطس · سبتمبر', ustd: 6 },
        { file: 'lb1-2.html', lb: 'مجال التعلّم 1', k: '1.2', title: 'الدوال والدوال الخطية',
          sub: 'مفهوم الدالة، الميل والمقطع الصادي، معادلات المستقيم، زاوية الميل', when: 'سبتمبر', ustd: 9 },
        { file: 'lb1-3.html', lb: 'مجال التعلّم 1', k: '1.3', title: 'المعادلات والمتباينات الخطية',
          sub: 'التحويلات المكافئة، مجموعات الحل، المعادلات الكسرية', when: 'أكتوبر', ustd: 6 },
        { file: 'lb1-4.html', lb: 'مجال التعلّم 1', k: '1.4', title: 'المستقيمات وأنظمة المعادلات الخطية',
          sub: 'المعلَمة، الأوضاع النسبية، ثلاث طرائق للحل، تطبيقات', when: 'نوفمبر', ustd: 9 },
        { file: 'lb1-5.html', lb: 'مجال التعلّم 1', k: '1.5', title: 'الدوال والمعادلات التربيعية',
          sub: 'صيغة الرأس والصيغة العامة، القانون العام، مبرهنة فييت', when: 'ديسمبر', ustd: 6 },
        { file: 'lb1-6.html', lb: 'مجال التعلّم 1', k: '1.6', title: 'قطوع مكافئة حسب الطلب',
          sub: 'العوامل الخطية، قواعد الدوال من شروط، المعلَمة مع دراسة الحالات', when: 'يناير', ustd: 6 },
        { file: 'lb1-7.html', lb: 'مجال التعلّم 1', k: '1.7', title: 'كثيرات الحدود',
          sub: 'التحليل إلى عوامل خطية، التعويض، التضاعف، شكل المنحنى', when: 'يناير', ustd: 3 },
        { file: 'lb2-1.html', lb: 'مجال التعلّم 2', k: '2.1', title: 'الصدفة والاحتمال',
          sub: 'النواتج والأحداث، قانون الأعداد الكبيرة، لابلاس، ربط الأحداث', when: 'فبراير · مارس', ustd: 9 },
        { file: 'lb2-2.html', lb: 'مجال التعلّم 2', k: '2.2', title: 'التجارب العشوائية متعددة المراحل',
          sub: 'الاستقلال، المخططات الشجرية وقواعد المسار، تطبيقات', when: 'مارس', ustd: 9 },
        { file: 'lb2-3.html', lb: 'مجال التعلّم 2', k: '2.3', title: 'العدّ ونموذج الصندوق وسلاسل برنولي',
          sub: 'مبدأ العدّ، التباديل، الترتيبات، التوافيق، صيغة برنولي', when: 'أبريل', ustd: 12 },
        { file: 'wb2.html', lb: 'المجال الاختياري 2', k: 'W', title: 'الرياضيات المالية',
          sub: 'الفائدة المركّبة، خطط الادّخار، السداد المتساوي لأصل الدين والسداد بقسط سنوي ثابت', when: 'مايو', ustd: 6 },
        { file: 'exkurse.html', lb: 'آفاق', k: 'E', title: 'الأعداد المركّبة وجبر الدوائر الكهربائية',
          sub: 'المجالان الاختياريان 1 و3 كرحلات معرفية: مستوى غاوس للأعداد، جداول الصواب، الدوائر الكهربائية', when: 'يونيو', ustd: 0 }
    ]
};
