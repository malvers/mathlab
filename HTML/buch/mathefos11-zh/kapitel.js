/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Fachoberschule 11"
 * (buch/mathefos11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos11.html: LB 1 → LB 2 →
 * Wahlbereich 2, then the outlooks of Wahlbereich 1 and 3; 3 Ustd./week). Book zh-6 (01.01.2027). Terms as in
 * tools/buch-zh/shuyu.md. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Fachoberschule 11',
    short: '数学 FOS 11',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Fachoberschule（面向职业领域的专科高中）11 年级互动数学教科书：式子与公式，一次函数与二次函数，方程、不等式与方程组，多项式函数，概率、计数与 n 重伯努利试验，金融数学，以及复数与开关代数的展望；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '数、式子与公式',
          sub: '数集、公式变形、绝对值、乘法公式、百分数、幂', when: '8月 · 9月', ustd: 6 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '函数与一次函数',
          sub: '函数的概念、斜率与截距、直线方程、倾斜角', when: '9月', ustd: 9 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '一次方程与一次不等式',
          sub: '同解变形、解集、分式方程', when: '10月', ustd: 6 },
        { file: 'lb1-4.html', lb: '学习领域 1', k: '1.4', title: '直线与线性方程组',
          sub: '参数、位置关系、三种解法、应用', when: '11月', ustd: 9 },
        { file: 'lb1-5.html', lb: '学习领域 1', k: '1.5', title: '二次函数与一元二次方程',
          sub: '顶点式与一般式、求根公式、韦达定理', when: '12月', ustd: 6 },
        { file: 'lb1-6.html', lb: '学习领域 1', k: '1.6', title: '量身定做的抛物线',
          sub: '一次因式、由条件求函数表达式、含参数的分类讨论', when: '1月', ustd: 6 },
        { file: 'lb1-7.html', lb: '学习领域 1', k: '1.7', title: '多项式函数',
          sub: '分解为一次因式、换元、重数、图象的走势', when: '1月', ustd: 3 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '随机与概率',
          sub: '结果与事件、大数定律、古典概型、事件的运算', when: '2月 · 3月', ustd: 9 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '多步随机试验',
          sub: '独立性、树状图与路径法则、应用', when: '3月', ustd: 9 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '计数、袋子模型与 n 重伯努利试验',
          sub: '计数原理、排列、组合、伯努利公式', when: '4月', ustd: 12 },
        { file: 'wb2.html', lb: '选修领域 2', k: 'W', title: '金融数学',
          sub: '复利、储蓄计划、等额本金还款与等额本息还款', when: '5月', ustd: 6 },
        { file: 'exkurse.html', lb: '展望', k: 'E', title: '复数与开关代数',
          sub: '以阅读与拓展的形式介绍选修领域 1 和 3：复平面、真值表、电路', when: '6月', ustd: 0 }
    ]
};
