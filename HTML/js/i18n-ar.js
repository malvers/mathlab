// Arabic (العربية) (ar), since 02.01.2027: its own object built on a structuredClone of EN (like i18n-uk.js), so js/i18n.js
// loads i18n-en.js first for ar. The shared lab interface (ui, units) is in Arabic; the lab-specific namespaces keep the
// English texts of the clone until they are translated - better than a raw key or German for the reader.
// Modern Standard Arabic, the reader in the singular, terms of tools/buch-ar/mustalahat.md; "Doc Alvers Mathe-Labor" untranslated.
try {
    CyberI18n.translations.ar = structuredClone(CyberI18n.translations.en);
} catch (e) {
    CyberI18n.translations.ar = JSON.parse(JSON.stringify(CyberI18n.translations.en));
}
Object.assign(CyberI18n.translations.ar.ui, {
    next: "التالي",
    prev: "السابق",
    reset: "إعادة ضبط المختبر",
    step: "الخطوة",
    coach_title: "Doc Alvers Mathe-Labor",
    universe_title: "الكون · معرض المختبرات",
    logic_game: "لغز الأرقام",
    angle_lab: "مختبر الزوايا",
    pythagoras: "برهان فيثاغورس",
    angle_sum: "مختبر مجموع الزوايا",
    transformation: "التحويلات الهندسية",
    parabola: "مختبر القطع المكافئ",
    regression: "مختبر الإحصاء",
    euler: "مستقيم أويلر",
    imaginary_numbers: "الأعداد التخيّلية",
    summand: "حدّ الجمع",
    description: "شرح الخطوة",
    minuend: "المطروح منه",
    subtrahend: "المطروح",
    factor1: "العامل 1 (المضروب)",
    factor2: "العامل 2 (المضروب فيه)",
    dividend: "المقسوم",
    divisor: "المقسوم عليه",
    fine_mode: "خطوة بخطوة",
    show_grid: "إظهار الشبكة",
    show_axes: "إظهار المحاور",
    show_labels: "إظهار التسميات",
    show_telemetry: "الإحداثيات",
    reset_view: "إعادة ضبط العرض",
    toggle_menu: "إظهار القائمة أو إخفاؤها",
    mini_rail_lang_title: "لغة الواجهة — انقر للغة التالية",
    adopt_contact_btn_title: "تبنَّ مختبرًا!",
    contact_lab_modal_title: "تبنَّ مختبرًا!",
    contact_lab_modal_body: "نحتاج إلى أشخاص يشعرون بالمسؤولية تجاه مختبر ما ويتحقّقون بين حين وآخر من أن كل شيء ما زال يعمل. سنكون ممتنّين جدًا لمساعدتك!",
    contact_lab_email_cta: "أرسل بريدًا إلكترونيًا",
    contact_lab_close: "إغلاق"
});
Object.assign(CyberI18n.translations.ar.units, {
    ones: "الآحاد",
    tens: "العشرات",
    hundreds: "المئات",
    thousands: "الآلاف"
});
