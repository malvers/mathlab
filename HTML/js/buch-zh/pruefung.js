/* js/buch-zh/pruefung.js — Chinese for the widgets of js/buch-pruefung.js.
 * Loaded by the Chinese editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('pruefung', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // beverteilung: the labels of data-teile in the overview and rehearsal chapters (kept German in the pages); an exam
        // task is a "题", a part of the exam a "部分"
        'Teil A': 'A 部分', 'Analysis': '分析', 'Geometrie oder Algebra': '几何或代数', 'Stochastik': '概率统计',
        'Aufgabe 1': '第 1 题', 'Aufgabe 2': '第 2 题', 'Aufgabe 3': '第 3 题',
        // pruefungsuhr: "Zurück" sets the clock back here
        'Pause': '暂停', 'Zurück': '重置',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs pruefung/*)
    ],
    rule: [
        // tr0: pruefungsuhr, the start button, in its markup and when the clock stops (go.textContent = 'Start')
        [/(^|>)Start(?=<|$)/g, '$1开始'],
    ]
});
