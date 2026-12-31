/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Gymnasium 12"
 * (Grundkurs, buch/mathegy12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12.html: LB 5 →
 * Wahlbereich 5 → LB 6 → LB 7 → LB 8 → Abitur; 4 Ustd./week). The numbers follow the Lehrplan (5.x = Lernbereich 5 …),
 * the elective is «اختياري», the Abitur training A. Book ar-14 (31.12.2026): terms and notation as in
 * tools/buch-ar/mustalahat.md (block ar-14 mathegy12-ar) and tools/buch-ar/notation.md. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Gymnasium 12',
    short: 'الرياضيات GY 12',
    lang: 'ar',
    druck: false,
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الثاني عشر في Gymnasium (نوع من المدارس في ألمانيا من الصف 5 إلى الصف 12 ينتهي بشهادة Abitur)، المقرّر الأساسي (Grundkurs)، ولاية ساكسونيا: حساب التكامل من إيجاد الدوال الأصلية إلى المساحات بين تمثيلين بيانيين، التكامل العددي، التقدير واختبارات الدلالة، المسافات والزوايا في الفضاء بتمثيل ثلاثي الأبعاد حقيقي، المسافات القصوى، الانعكاسات، عائلات الدوال وعائلات المستقيمات، والتدرّب على Abitur – مع مختبرات ومحاكاة واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb5-1.html', lb: 'مجال التعلّم 5', k: '5.1', title: 'الدوال الأصلية والتكامل',
          sub: 'عكس الاشتقاق، التكاملات الأساسية، قواعد التكامل، التركيب مع دالة خطية، CAS', when: 'أغسطس · سبتمبر', ustd: 12 },
        { file: 'lb5-2.html', lb: 'مجال التعلّم 5', k: '5.2', title: 'التكامل المحدّد',
          sub: 'الكمية المتراكمة من معدلات التغيّر، المجاميع العليا والسفلى، الخصائص، المبرهنة الأساسية، دالة التكامل', when: 'سبتمبر', ustd: 8 },
        { file: 'lb5-3.html', lb: 'مجال التعلّم 5', k: '5.3', title: 'المساحات',
          sub: 'المساحة بين التمثيل البياني ومحور السينات، بين تمثيلين بيانيين، حدود مجهولة، مسائل تطبيقية', when: 'سبتمبر · أكتوبر', ustd: 8 },
        { file: 'wb5.html', lb: 'المجال الاختياري 5', k: 'اختياري', title: 'التكامل العددي',
          sub: 'تاريخ حساب التكامل، طريقة المستطيلات وطريقة أشباه المنحرف، الدقة', when: 'أكتوبر · نوفمبر', ustd: 8 },
        { file: 'lb6.html', lb: 'مجال التعلّم 6', k: '6', title: 'الإحصاء الاستدلالي',
          sub: 'العيّنات، تقدير النسب، الوسط والتباين، اختبارات الدلالة أحادية الطرف وثنائية الطرف', when: 'نوفمبر', ustd: 12 },
        { file: 'lb7-1.html', lb: 'مجال التعلّم 7', k: '7.1', title: 'الضرب القياسي والضرب المتّجهي والصيغة العمودية',
          sub: 'الزاوية والإسقاط، المتّجه العمودي والمساحة، الصيغة العمودية والصيغة الإحداثية', when: 'ديسمبر', ustd: 8 },
        { file: 'lb7-2.html', lb: 'مجال التعلّم 7', k: '7.2', title: 'زوايا التقاطع',
          sub: 'مستقيم ومستقيم، مستقيم ومستوى، مستوى ومستوى، الميل في المجسّمات', when: 'يناير', ustd: 8 },
        { file: 'lb7-3.html', lb: 'مجال التعلّم 7', k: '7.3', title: 'المسافات',
          sub: 'نقطة ونقطة، موقع العمود، بُعد نقطة عن مستوى، صيغة هسه العمودية، تطبيقات', when: 'يناير', ustd: 8 },
        { file: 'lb8-1.html', lb: 'مجال التعلّم 8', k: '8.1', title: 'المسافات القصوى والانعكاسات',
          sub: 'دالة المسافة، نقطة ومستقيم، نقطة ومنحنى، الانعكاس في نقطة وفي مستوى، أقصر الطرق', when: 'فبراير', ustd: 8 },
        { file: 'lb8-2.html', lb: 'مجال التعلّم 8', k: '8.2', title: 'المساحات والعائلات',
          sub: 'المساحة بثلاث طرق، عائلات الدوال ومنحنيات المحل الهندسي، عائلات المستقيمات، مسائل مترابطة', when: 'مارس', ustd: 12 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'جاهز لامتحان Abitur',
          sub: 'قوائم تحقّق، أخطاء شائعة ومسائل بصيغة Abitur من الصفين 11 و12', when: 'أبريل', ustd: 0 }
    ]
};
