/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Berufliches
 * Gymnasium 11" (buch/mathe11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe11.html: LB 2 → LB 3
 * → LB 4 → LB 1 → Wahlbereich 3). Package ZH0 (20.12.2026): a pilot, not public yet; the book: zh-1 (start page, this
 * file, the chapters). Terms as in tools/buch-zh/shuyu.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Berufliches Gymnasium 11',
    short: '数学 11',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Berufliches Gymnasium（职业类文理高中）11 年级互动数学教科书：方程、函数、线性方程组、概率与数值方法；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb2.html', lb: '学习领域 2', k: '2', title: '方程、公式与图形',
          sub: '借助计算器和不借助计算器解决问题', when: '9月', ustd: 20 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '函数及其性质',
          sub: '定义域、零点、单调性、对称性', when: '9月底', ustd: 5 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '增长与衰减',
          sub: '一次函数与指数函数', when: '10月 · 11月', ustd: 10 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '二次函数与一元二次方程',
          sub: '匀加速直线运动', when: '11月', ustd: 15 },
        { file: 'lb3-4.html', lb: '学习领域 3', k: '3.4', title: '周期现象',
          sub: '正弦函数', when: '12月', ustd: 10 },
        { file: 'lb3-5.html', lb: '学习领域 3', k: '3.5', title: '回归',
          sub: '用数字工具分析测量数据', when: '12月', ustd: 5 },
        { file: 'lb3-6.html', lb: '学习领域 3', k: '3.6', title: '反函数与对数',
          sub: '平方根函数、对数、指数方程', when: '1月', ustd: 15 },
        { file: 'lb3-7.html', lb: '学习领域 3', k: '3.7', title: '图象与参数',
          sub: '不用计算器画基本函数的图象，伸缩与平移', when: '2月 · 3月', ustd: 15 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '线性方程组与矩阵',
          sub: '高斯消元法、解集、矩阵运算', when: '3月 · 4月', ustd: 20 },
        { file: 'lb1.html', lb: '学习领域 1', k: '1', title: '多步随机试验的概率',
          sub: '树状图、四格表、模拟', when: '4月', ustd: 15 },
        { file: 'wb3.html', lb: '选修领域 3', k: 'W', title: '数值方法与模拟',
          sub: '二分法、面积的近似计算、蒙特卡洛方法', when: '5月 · 6月', ustd: 10 }
    ]
};
