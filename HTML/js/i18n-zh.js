// Chinese (中文, zh-CN) (zh), since 02.01.2027: its own object built on a structuredClone of EN (like i18n-uk.js), so js/i18n.js
// loads i18n-en.js first for zh. The shared lab interface (ui, units) is in Chinese; the lab-specific namespaces keep the
// English texts of the clone until they are translated - better than a raw key or German for the reader.
// Simplified Chinese as Mainland schools write it, the reader addressed with 你 (tools/buch-zh/README.md);
// full-width punctuation; "Doc Alvers Mathe-Labor" untranslated.
try {
    CyberI18n.translations.zh = structuredClone(CyberI18n.translations.en);
} catch (e) {
    CyberI18n.translations.zh = JSON.parse(JSON.stringify(CyberI18n.translations.en));
}
Object.assign(CyberI18n.translations.zh.ui, {
    next: "下一步",
    prev: "上一步",
    reset: "重置实验室",
    step: "步骤",
    coach_title: "Doc Alvers Mathe-Labor",
    universe_title: "宇宙 · 实验室画廊",
    logic_game: "数字谜题",
    angle_lab: "角度实验室",
    pythagoras: "勾股定理的证明",
    angle_sum: "内角和实验室",
    transformation: "图形变换",
    parabola: "抛物线实验室",
    regression: "统计实验室",
    euler: "欧拉线",
    imaginary_numbers: "虚数",
    summand: "加数",
    description: "步骤说明",
    minuend: "被减数",
    subtrahend: "减数",
    factor1: "因数 1（被乘数）",
    factor2: "因数 2（乘数）",
    dividend: "被除数",
    divisor: "除数",
    fine_mode: "逐步演示",
    show_grid: "显示网格",
    show_axes: "显示坐标轴",
    show_labels: "显示标注",
    show_telemetry: "坐标",
    reset_view: "重置视图",
    toggle_menu: "显示/隐藏菜单",
    mini_rail_lang_title: "界面语言——点击切换到下一种",
    adopt_contact_btn_title: "认领一个实验室！",
    contact_lab_modal_title: "认领一个实验室！",
    contact_lab_modal_body: "我们需要愿意为某个实验室负责的人，时不时检查一下它是否一切正常。非常感谢你的帮助！",
    contact_lab_email_cta: "发送邮件",
    contact_lab_close: "关闭"
});
Object.assign(CyberI18n.translations.zh.units, {
    ones: "个位",
    tens: "十位",
    hundreds: "百位",
    thousands: "千位"
});
