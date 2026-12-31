/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Berufliches
 * Gymnasium 12 · Leistungskurs" (buch/mathe12lk/), in the order of the school year (Lehrplan Berufliches Gymnasium
 * Mathematik, Sachsen, 2026, Leistungskurs: LB 1 → LB 2 → LB 6 in Jahrgangsstufe 12). Book ar-22 (31.12.2026): terms and
 * notation as in tools/buch-ar/mustalahat.md (block ar-22 mathe12lk-ar) and tools/buch-ar/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter.
 * No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Berufliches Gymnasium 12 · المقرّر المتقدّم',
    short: 'الرياضيات BGY 12 المقرّر المتقدّم',
    lang: 'ar',
    druck: false,
    description: 'كتاب رياضيات تفاعلي للصف الثاني عشر في Berufliches Gymnasium، المقرّر المتقدّم (ساكسونيا): المتغيّرات العشوائية المتقطّعة مع دالة التوزيع وتوزيع ذي الحدين، وحساب التفاضل من النهايات والاتصال مرورًا بقاعدة الضرب وقاعدة السلسلة إلى الانحدار ومسائل القيم القصوى، والهندسة المتّجهية في الفضاء، مع براهين ومختبرات ورسوم ثلاثية الأبعاد واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb1-1.html', lb: 'مجال التعلّم 1', k: '1.1', title: 'الاحتمال الشرطي',
          sub: 'المخططات الشجرية، الجداول الرباعية، مبرهنة بايز، الاستقلال الاحتمالي', when: 'أغسطس · سبتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'مجال التعلّم 1', k: '1.2', title: 'المتغيّرات العشوائية',
          sub: 'دالة الاحتمال ودالة التوزيع، القيمة المتوقعة، التباين', when: 'سبتمبر · أكتوبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'مجال التعلّم 1', k: '1.3', title: 'توزيع ذي الحدين',
          sub: 'سلاسل برنولي، رمز المجموع، إيجاد n وp، المقاييس المميّزة', when: 'أكتوبر · نوفمبر', ustd: 20 },
        { file: 'lb2-1.html', lb: 'مجال التعلّم 2', k: '2.1', title: 'النهايات والاتصال',
          sub: 'السلوك عند اللانهاية، النهاية عند نقطة، نقاط عدم الاتصال', when: 'نوفمبر · ديسمبر', ustd: 10 },
        { file: 'lb2-2.html', lb: 'مجال التعلّم 2', k: '2.2', title: 'المشتقة',
          sub: 'معدلات التغيّر، معدل التغيّر اللحظي، التقريب الخطي', when: 'ديسمبر · يناير', ustd: 12 },
        { file: 'lb2-3.html', lb: 'مجال التعلّم 2', k: '2.3', title: 'قواعد الاشتقاق',
          sub: 'قاعدة القوة وقاعدة العامل الثابت وقاعدة المجموع، eˣ وln x وsin x وcos x', when: 'يناير', ustd: 12 },
        { file: 'lb2-4.html', lb: 'مجال التعلّم 2', k: '2.4', title: 'قاعدة الضرب وقاعدة السلسلة',
          sub: 'اشتقاق حواصل الضرب والدوال المركّبة، الجذور والدوال الأسّية', when: 'فبراير', ustd: 12 },
        { file: 'lb2-5.html', lb: 'مجال التعلّم 2', k: '2.5', title: 'الاطّراد والقيم القصوى ونقاط الانعطاف',
          sub: 'الشروط اللازمة والكافية، القيم القصوى المطلقة', when: 'فبراير · مارس', ustd: 14 },
        { file: 'lb2-6.html', lb: 'مجال التعلّم 2', k: '2.6', title: 'دراسة التمثيلات البيانية',
          sub: 'التماثل، الخطوط المقاربة، المماسات والأعمدة، المسائل في سياق تطبيقي', when: 'مارس · أبريل', ustd: 14 },
        { file: 'lb2-7.html', lb: 'مجال التعلّم 2', k: '2.7', title: 'تحديد الدالة من شروطها والانحدار',
          sub: 'دوال من شروط معطاة، نماذج الانحدار بالأدوات المساعدة', when: 'أبريل', ustd: 9 },
        { file: 'lb2-8.html', lb: 'مجال التعلّم 2', k: '2.8', title: 'مسائل القيم القصوى',
          sub: 'النمذجة، القيم القصوى عند الأطراف، دراسة الحالات', when: 'مايو', ustd: 12 },
        { file: 'lb6-1.html', lb: 'مجال التعلّم 6', k: '6.1', title: 'المتّجهات في الفضاء',
          sub: 'متّجهات الموضع ومتّجهات الوصل، التركيب الخطي، مراكز الثقل', when: 'مايو · يونيو', ustd: 12 },
        { file: 'lb6-2.html', lb: 'مجال التعلّم 6', k: '6.2', title: 'الضرب القياسي والزوايا',
          sub: 'التعامد، الزوايا، الإثباتات والبراهين بالمتّجهات', when: 'يونيو · يوليو', ustd: 8 }
    ]
};
