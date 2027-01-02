/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 8"
 * (buch/mathegy8/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy8.html: LB 1 → LB 2 → LB 3 → LB 4 →
 * LB 5 → Wahlbereich 3; 4 Ustd./week, 104 + 8 Ustd.). Book zh-12 (02.01.2027). Terms as in tools/buch-zh/shuyu.md, for grade 8
 * the words of the Chinese junior-high textbooks (人教版 初中). Single source for the table of contents (index.html) and the
 * previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 8',
    short: '数学 GY 8',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（文理中学）8 年级互动数学教科书：字母与代数式、运算树、乘法公式、方程与不等式、随机试验、概率与树状图、函数与一次函数、二元一次方程组、位似与相似、解题策略、用随机数模拟；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '字母与代数式',
          sub: '名称、取值与含义，运算树，合并同类项，去括号，提取公因式', when: '8月 · 9月', ustd: 12 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '乘法公式与方程',
          sub: '三个乘法公式、一元一次方程、CAS、不等式', when: '9月', ustd: 12 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '随机试验与概率',
          sub: '结果与事件、韦恩图、频率、等可能试验', when: '11月', ustd: 16 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '多步随机试验与计数',
          sub: '袋子模型、树状图、路径法则、乘法原理、模拟', when: '12月', ustd: 8 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '函数及其性质',
          sub: '唯一确定的对应、表示方法、定义域与值域、单调性、最值、对称性', when: '1月', ustd: 8 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '一次函数',
          sub: '斜率与差商、零点、直线的方程、线性回归', when: '1月 · 2月', ustd: 12 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '二元一次方程组',
          sub: '用图象法和代数方法求解、解的情况、建模', when: '3月', ustd: 12 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '位似',
          sub: '位似中心与位似比、作图、保角性、线段之比', when: '4月', ustd: 8 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '相似',
          sub: '相似三角形的判定、辅助图形、测量高度、长度、面积与体积', when: '4月 · 5月', ustd: 12 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '解题策略',
          sub: '顺推与逆推、解题计划、展示解题过程', when: '5月', ustd: 4 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '用随机数模拟',
          sub: '随机数、蒙特卡洛方法、三门问题、集卡问题', when: '5月 · 6月', ustd: 8 }
    ]
};
