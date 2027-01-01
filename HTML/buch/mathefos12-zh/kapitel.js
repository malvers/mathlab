/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Fachoberschule
 * 12" (buch/mathefos12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos12.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → FHR-Prüfung → Wahlbereich 3; 4 Ustd./week). Book zh-7 (01.01.2027). Terms as in tools/buch-zh/shuyu.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Fachoberschule 12',
    short: '数学 FOS 12',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Fachoberschule（职业方向的高级专科中学）12 年级互动数学教科书：在真正的三维空间中学习向量、空间直线与平面，从极限到最值问题的微分学，积分学，分式函数与指数函数，FHR 考试训练，以及借助 CAS 的选修领域；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '向量与数量积',
          sub: '空间中的箭头、模、向量的运算、夹角与垂直', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '空间中的直线',
          sub: '参数方程、点的检验、迹点、位置关系、夹角', when: '9月', ustd: 8 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '空间中的平面',
          sub: '参数式方程与坐标方程、向量积、直线与平面', when: '9月 · 10月', ustd: 8 },
        { file: 'lb1-4.html', lb: '学习领域 1', k: '1.4', title: '垂线、距离与面积',
          sub: '垂足、点到平面的距离、面积、综合应用', when: '10月 · 11月', ustd: 6 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '极限与变化率',
          sub: '数列、无穷远处的变化趋势、连续性、平均速度与瞬时速度', when: '11月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '导数',
          sub: '导数的定义、求导法则、链式法则、切线与法线', when: '11月 · 12月', ustd: 12 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '函数图象分析',
          sub: '零点、对称性、单调性、极值点与拐点、完整的分析步骤', when: '12月 · 1月', ustd: 8 },
        { file: 'lb2-4.html', lb: '学习领域 2', k: '2.4', title: '函数族、由条件求函数与最值问题',
          sub: '交点与切点、函数族、由条件确定函数、优化', when: '1月', ustd: 7 },
        { file: 'lb3.html', lb: '学习领域 3', k: '3', title: '积分学',
          sub: '原函数、定积分、微积分基本定理、图象之间的面积', when: '2月 · 3月', ustd: 10 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '分式函数',
          sub: '极点与可去间断点、渐近线、商的求导法则、完整的研究', when: '3月', ustd: 12 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '以 e 为底的指数函数',
          sub: '数 e、指数方程、用链式法则和积的求导法则求导、增长', when: '4月', ustd: 13 },
        { file: 'fhr.html', lb: '考试', k: 'P', title: '备战 FHR 考试',
          sub: '所有学习领域的检查清单和考试形式的练习', when: '5月', ustd: 0 },
        { file: 'wb3.html', lb: '选修领域 3', k: 'W', title: '借助 CAS 的微积分',
          sub: '含两个参数的函数族、分段函数、回归、展望：中心投影', when: '6月', ustd: 8 }
    ]
};
