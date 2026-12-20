/* js/buch-zh/stochastik.js — Chinese for the widgets of js/buch-stochastik.js.
 * Loaded by the Chinese editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * The letters of the trees stay as the German widgets draw them: R/B for red and blue balls (as in English), K/K̄ for
 * sick/healthy, the chapter text names them once (红球记作 R …). The complement keeps its bar \overline{A}, as in China.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('stochastik', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        'Baumdiagramm': '树状图',
        'gerade · Vielfaches von 3': '偶数 · 3 的倍数',
        'Primzahl · größer als 6': '质数 · 大于 6',
        'unvereinbar': '互斥',
        // book zh-1 mathe11-zh:
        // baum-hero, baum, schnelltest, vierfeld-trainer, simulation, ziegen
        'Baumdiagramm: zwei Kugeln ohne Zurücklegen': '树状图：不放回地取两个球',
        'Rot': '红球', 'eine rote Kugel weniger': '少一个红球', 'eine rote Kugel mehr': '多一个红球',
        'eine blaue Kugel weniger': '少一个蓝球', 'eine blaue Kugel mehr': '多一个蓝球',
        'Anzahl der Züge': '抽取次数', '2 Züge': '抽 2 次', '3 Züge': '抽 3 次', 'Ziehen': '抽取',
        'ohne Zurücklegen': '不放回', 'mit Zurücklegen': '有放回', 'Urne:': '袋子：',
        'Ereignis wählen:': '选择事件：', 'Ereignis': '事件', 'Baumdiagramm der Urne': '袋中取球的树状图', 'unmöglich': '不可能',
        'beide Rot': '两个都是红球', 'alle Rot': '全是红球', 'genau einmal Rot': '恰好一次红球', 'mindestens einmal Rot': '至少一次红球',
        'keinmal Rot': '一次红球也没有', 'beide gleich': '两个颜色相同', 'alle gleich': '颜色全都相同', 'leeren': '清空',
        'Anteil der Erkrankten': '患病率', 'Test erkennt Kranke (Sensitivität)': '检测识别出患者的概率（灵敏度）',
        'Test erkennt Gesunde (Spezifität)': '检测识别出健康者的概率（特异度）', 'Darstellung': '显示方式',
        'Anzahlen (von 10 000)': '人数（每 10 000 人）', 'Wahrscheinlichkeiten': '概率', 'Anzahlen': '人数',
        'positiv $T^+$': '阳性 $T^+$', 'negativ $T^-$': '阴性 $T^-$', 'krank $K$': '患病 $K$', 'gesund $\\overline{K}$': '健康 $\\overline{K}$',
        'krank': '患病', 'gesund': '健康', 'Baumdiagramm: krank oder gesund, dann Testergebnis': '树状图：先看是否患病，再看检测结果',
        'Neue Tafel': '新表格', 'A und B': 'A 且 B', 'A und nicht B': 'A 且非 B', 'nicht A und B': '非 A 且 B', 'nicht A und nicht B': '非 A 且非 B',
        'A gesamt': 'A 合计', 'nicht A gesamt': '非 A 合计', 'B gesamt': 'B 合计', 'nicht B gesamt': '非 B 合计', 'gesamt': '合计',
        'Münze': '硬币', 'Würfel': '骰子', 'Zwei Würfel': '两颗骰子', 'Urne': '袋子', 'Wappen': '正面', 'Sechs': '6 点', 'Augensumme 7': '点数之和为 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': '两个都是红球（3 红 2 蓝，不放回）',
        'mindestens eine Sechs in vier Würfen': '掷 4 次至少出现一次 6 点', 'Zufallsversuch': '随机试验', 'Durchführen:': '进行：',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': '频率随试验次数的变化',
        'VERSUCHE n': '试验次数 n', 'TREFFER': '事件发生次数', 'REL. HÄUFIGKEIT': '频率', 'WAHRSCHEINLICHKEIT': '概率',
        'Noch kein Versuch – starte mit +1 oder +10.': '还没有进行试验——点 +1 或 +10 开始。',
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            '一扇门后面是一辆汽车，另外两扇门后面各有一只山羊。选一扇门吧。',
        'Neues Spiel': '新游戏', '1000 Spiele vom Rechner spielen lassen': '让计算机玩 1000 局',
        'Strategie': '策略', 'Spiele': '局数', 'Autos': '赢得汽车', 'Gewinnquote': '获胜率',
        'du: bleiben': '你：不换', 'du: wechseln': '你：换门', 'Rechner: bleiben': '计算机：不换', 'Rechner: wechseln': '计算机：换门',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // venn: what the operation says, inside the sentence "$A \cup B$ (…) $= …$"
        ['$A$ oder $B$ (oder beide)', '$A$ 或 $B$（或两者都发生）'],
        ['$A$ und $B$', '$A$ 且 $B$'],
        ['nicht $A$', '非 $A$'],
        ['weder $A$ noch $B$', '既非 $A$ 也非 $B$'],
        ['nicht $A$ und nicht $B$', '非 $A$ 且非 $B$'],
        ['nicht beide', '不同时发生'],
        ['nicht $A$ oder nicht $B$', '非 $A$ 或非 $B$'],
        // book zh-1 mathe11-zh:
        // baum, schnelltest, vierfeld-trainer, simulation, ziegen
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', '点击路径的末端（树的右侧），或者在上方选择一个事件。'],
        ['Das Buch rechnet dir die Pfadregeln vor.', '书会用路径法则为你演算。'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>路径乘法法则</b>（沿着路径相乘）：'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>路径加法法则</b>（把各条路径相加）：'],
        ['Anteil der Kranken unter den positiv Getesteten: ', '检测呈阳性的人中真正患病的比例：'],
        [' alles richtig', ' 全部正确'], ['Ereignis: <b>', '事件：<b>'], ['Zuletzt: ', '最近几次：'],
        ['TÜR', '门'], ['Tür', '门'], ['Gewonnen – das Auto! ', '赢了——是汽车！'], ['Leider eine Ziege. ', '可惜，是山羊。'],
        ['Du hast gewechselt.', '你换了门。'], ['Du bist geblieben.', '你没有换门。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // zh0: conditional probability the Chinese way: P_B(A) → P(A | B) (after the point rule of js/buch-zh.js, so the bar stays)
        [/P_\{([^{}]+)\}\(([^()]+)\)/g, 'P($2 \\mid $1)'], [/P_([A-Z])\(([^()]+)\)/g, 'P($2 \\mid $1)'],
        // book zh-1 mathe11-zh:
        // simulator: coin W/Z (Wappen/Zahl) → 正/反 (正面/反面)
        [/(margin-right:10px">)W</g, '$1正<'], [/(margin-right:10px">)Z</g, '$1反<'],
        // four-field trainer: "3 von 5 richtig" → "5 题中答对 3 题"
        [/(\d+) von (\d+) richtig/g, '$2 题中答对 $1 题'],
        // rapid test: "Positiv getestet werden <b>680</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[\s\u00a0\u202f.]?000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            (m, n, k) => '每 10 000 人中有 <b>' + n + '</b> 人检测呈阳性——但其中只有 <b>' + k + '</b> 人真正患病。'],
        // goats
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            (m, d) => '主持人知道汽车在哪扇门后，他打开了 ' + d + ' 号门：是一只山羊。你坚持原来的选择，还是换门？'],
        [/Bei Tür (\d) bleiben/g, (m, d) => '坚持选 ' + d + ' 号门'], [/Zu Tür (\d) wechseln/g, (m, d) => '换到 ' + d + ' 号门'],
        [/(TÜR|Tür) (\d)(?!\d)/g, (m, w, d) => d + ' 号门'],
    ]
});
