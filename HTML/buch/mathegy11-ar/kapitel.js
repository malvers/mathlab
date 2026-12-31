/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Gymnasium 11"
 * (Grundkurs, buch/mathegy11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy11.html: LB 1 with
 * LB 2 before the conditions part, Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4; 4 Ustd./week). The numbers follow
 * the Lehrplan, so chapter 2 comes between 1.4 and 1.5. Book ar-13 (31.12.2026): terms and notation as in
 * tools/buch-ar/mustalahat.md (block ar-13 mathegy11-ar) and tools/buch-ar/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Gymnasium 11',
    short: 'الرياضيات GY 11',
    lang: 'ar',
    druck: false,
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الحادي عشر في Gymnasium (نوع من المدارس في ألمانيا من الصف 5 إلى الصف 12 ينتهي بشهادة Abitur)، المقرّر الأساسي، ولاية ساكسونيا: النهايات، المشتقة وقواعد الاشتقاق، دراسة الدوال، إيجاد الدوال من شروط، مسائل القيم القصوى والانحدار، المصفوفات وطريقة غاوس–جوردان، الطرائق العددية، المتّجهات والمستقيمات والمستويات في الفضاء، التجارب العشوائية متعددة المراحل وتوزيع ذي الحدين – مع مختبرات ومحاكاة واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb1-1.html', lb: 'مجال التعلّم 1', k: '1.1', title: 'النهايات والاتصال',
          sub: 'السلوك عند اللانهاية، النهاية عند نقطة، مبرهنات النهايات، الاتصال', when: 'أغسطس · سبتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'مجال التعلّم 1', k: '1.2', title: 'معدلات التغيّر والمشتقة',
          sub: 'القاطع والمماس، معدل التغيّر المتوسط ومعدل التغيّر اللحظي، الدالة المشتقة', when: 'سبتمبر', ustd: 8 },
        { file: 'lb1-3.html', lb: 'مجال التعلّم 1', k: '1.3', title: 'قواعد الاشتقاق',
          sub: 'قاعدة القوة وقاعدة العامل الثابت وقاعدة المجموع، eˣ وln x وsin x، قاعدة الضرب وقاعدة السلسلة', when: 'سبتمبر · أكتوبر', ustd: 12 },
        { file: 'lb1-4.html', lb: 'مجال التعلّم 1', k: '1.4', title: 'دراسة الدوال',
          sub: 'الاطّراد، القيم القصوى، نقاط الانعطاف، التماثل، الأقطاب والخطوط المقاربة', when: 'أكتوبر · نوفمبر', ustd: 12 },
        { file: 'lb2.html', lb: 'مجال التعلّم 2', k: '2', title: 'المصفوفات',
          sub: 'كتابة المصفوفات، الضرب، طريقة غاوس–جوردان، الدورانات', when: 'نوفمبر · ديسمبر', ustd: 6 },
        { file: 'lb1-5.html', lb: 'مجال التعلّم 1', k: '1.5', title: 'دوال حسب الطلب',
          sub: 'إيجاد الدوال من شروط، مسائل القيم القصوى، الانحدار', when: 'ديسمبر · يناير', ustd: 12 },
        { file: 'wb2.html', lb: 'المجال الاختياري 2', k: 'اختياري', title: 'الطرائق العددية',
          sub: 'حل المعادلات بيانيًا، طريقة التنصيف، طريقة نيوتن', when: 'يناير · فبراير', ustd: 8 },
        { file: 'lb3-1.html', lb: 'مجال التعلّم 3', k: '3.1', title: 'المتّجهات في الفضاء',
          sub: 'نظام الإحداثيات في الفضاء، العمليات على المتّجهات، الارتباط الخطي', when: 'فبراير · مارس', ustd: 12 },
        { file: 'lb3-2.html', lb: 'مجال التعلّم 3', k: '3.2', title: 'المستقيمات في الفضاء',
          sub: 'الصيغة الوسيطية، اختبار انتماء نقطة، نقاط الأثر، الأوضاع النسبية لمستقيمين', when: 'مارس', ustd: 8 },
        { file: 'lb3-3.html', lb: 'مجال التعلّم 3', k: '3.3', title: 'المستويات',
          sub: 'الصيغة الوسيطية، الصيغة غير الوسيطية، الوضع النسبي لمستقيم ومستوى', when: 'أبريل', ustd: 12 },
        { file: 'lb4-1.html', lb: 'مجال التعلّم 4', k: '4.1', title: 'التجارب العشوائية متعددة المراحل',
          sub: 'نموذج الصندوق، قواعد المسار، الجدول الرباعي، الاستقلال الاحتمالي، المحاكاة', when: 'أبريل · مايو', ustd: 6 },
        { file: 'lb4-2.html', lb: 'مجال التعلّم 4', k: '4.2', title: 'توزيع ذي الحدين',
          sub: 'سلاسل برنولي، معامل ذي الحدين، الاحتمالات التراكمية، القيمة المتوقعة والتشتت', when: 'مايو · يونيو', ustd: 12 }
    ]
};
