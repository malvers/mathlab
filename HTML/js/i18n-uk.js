// Українська (uk), since 21.12.2026: its own object built on a structuredClone of EN (like i18n-nl.js), so js/i18n.js
// loads i18n-en.js first for uk. The shared lab interface (ui, units) is Ukrainian; the lab-specific namespaces keep the
// English texts of the clone until they are translated - better than a raw key or German for a Ukrainian reader.
try {
    CyberI18n.translations.uk = structuredClone(CyberI18n.translations.en);
} catch (e) {
    CyberI18n.translations.uk = JSON.parse(JSON.stringify(CyberI18n.translations.en));
}
Object.assign(CyberI18n.translations.uk.ui, {
    next: "ДАЛІ",
    prev: "НАЗАД",
    reset: "СКИНУТИ ЛАБОРАТОРІЮ",
    step: "КРОК",
    coach_title: "Doc Alvers Mathe-Labor",
    universe_title: "Всесвіт · галерея лабораторій",
    logic_game: "Числова головоломка",
    angle_lab: "Лабораторія кутів",
    pythagoras: "Доведення теореми Піфагора",
    angle_sum: "Лабораторія суми кутів",
    transformation: "Перетворення",
    parabola: "Лабораторія парабол",
    regression: "Лабораторія статистики",
    euler: "Пряма Ейлера",
    imaginary_numbers: "Уявні числа",
    summand: "Доданок",
    description: "ОПИС КРОКУ",
    minuend: "Зменшуване",
    subtrahend: "Від’ємник",
    factor1: "Множник 1 (множене)",
    factor2: "Множник 2 (множник)",
    dividend: "Ділене",
    divisor: "Дільник",
    fine_mode: "Крок за кроком",
    show_grid: "Показати сітку",
    show_axes: "Показати осі",
    show_labels: "Показати підписи",
    show_telemetry: "Координати",
    reset_view: "Скинути вигляд",
    toggle_menu: "Показати/сховати меню",
    mini_rail_lang_title: "Мова інтерфейсу — клацни для наступної",
    adopt_contact_btn_title: "Візьми лабораторію під опіку!",
    contact_lab_modal_title: "Візьми лабораторію під опіку!",
    contact_lab_modal_body: "Нам потрібні люди, які відчувають відповідальність за лабораторію і час від часу перевіряють, чи все ще працює. Ми будемо дуже вдячні за твою допомогу!",
    contact_lab_email_cta: "Написати листа",
    contact_lab_close: "ЗАКРИТИ"
});
Object.assign(CyberI18n.translations.uk.units, {
    ones: "одиниці",
    tens: "десятки",
    hundreds: "сотні",
    thousands: "тисячі"
});
