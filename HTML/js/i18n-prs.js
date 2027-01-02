// Dari (دری, fa-AF) (prs), since 02.01.2027: its own object built on a structuredClone of EN (like i18n-uk.js), so js/i18n.js
// loads i18n-en.js first for prs. The shared lab interface (ui, units) is in Dari; the lab-specific namespaces keep the
// English texts of the clone until they are translated - better than a raw key or German for the reader.
// Dari as written in Afghanistan (terms of tools/buch-prs/estelahat.md), the reader addressed with شما as in the Dari books;
// Persian ی and ک; "Doc Alvers Mathe-Labor" untranslated.
try {
    CyberI18n.translations.prs = structuredClone(CyberI18n.translations.en);
} catch (e) {
    CyberI18n.translations.prs = JSON.parse(JSON.stringify(CyberI18n.translations.en));
}
Object.assign(CyberI18n.translations.prs.ui, {
    next: "بعدی",
    prev: "قبلی",
    reset: "از نو تنظیم کردن لابراتوار",
    step: "قدم",
    coach_title: "Doc Alvers Mathe-Labor",
    universe_title: "کاینات · گالری لابراتوارها",
    logic_game: "معمای اعداد",
    angle_lab: "لابراتوار زاویه‌ها",
    pythagoras: "ثبوت فیثاغورث",
    angle_sum: "لابراتوار مجموع زاویه‌ها",
    transformation: "تبدیل‌ها",
    parabola: "لابراتوار پارابول",
    regression: "لابراتوار احصائیه",
    euler: "خط اویلر",
    imaginary_numbers: "اعداد موهومی",
    summand: "جزء جمع",
    description: "شرح قدم",
    minuend: "مفروق منه",
    subtrahend: "مفروق",
    factor1: "جزء ضربی 1 (مضروب)",
    factor2: "جزء ضربی 2 (مضروب فیه)",
    dividend: "مقسوم",
    divisor: "مقسوم علیه",
    fine_mode: "قدم به قدم",
    show_grid: "نمایش شبکه",
    show_axes: "نمایش محورها",
    show_labels: "نمایش نام‌ها",
    show_telemetry: "مختصات",
    reset_view: "از نو تنظیم کردن نما",
    toggle_menu: "نمایش یا پنهان کردن مینو",
    mini_rail_lang_title: "زبان صفحه — برای زبان بعدی کلیک کنید",
    adopt_contact_btn_title: "سرپرستی یک لابراتوار را بپذیرید!",
    contact_lab_modal_title: "سرپرستی یک لابراتوار را بپذیرید!",
    contact_lab_modal_body: "ما به کسانی نیاز داریم که خود را در برابر یک لابراتوار مسئول بدانند و گاه‌گاهی بررسی کنند که همه چیز هنوز درست کار می‌کند. از کمک شما بسیار سپاس‌گزار خواهیم بود!",
    contact_lab_email_cta: "ایمیل بفرستید",
    contact_lab_close: "بستن"
});
Object.assign(CyberI18n.translations.prs.units, {
    ones: "یکها",
    tens: "دهها",
    hundreds: "صدها",
    thousands: "هزارها"
});
