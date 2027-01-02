/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 10"
 * (buch/mathe10/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe10.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → Wahlpflichtbereich 3; 4 Ustd./week, 80 + 8 Ustd.). Book zh-19 (02.01.2027). Terms as in tools/buch-zh/shuyu.md,
 * for grade 10 the words of the Chinese junior-high textbooks (人教版 初中) and, for the law of sines / cosines and the sine
 * function, of 人教版 高中; Oberschule = 中间学校 and Realschulbildungsgang = 实科方向 as mathe7-zh / mathe8-zh.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 10',
    short: '数学 OS 10',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（中间学校）10 年级实科方向互动数学教科书：用正弦定理和余弦定理研究三角形与多边形，幂函数、指数函数和正弦函数，随机变量与期望，工资、储蓄与贷款，包括棱台和圆台在内的立体图形，为毕业考试解决问题以及测量；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '三角形、四边形与三角学',
          sub: '四边形之家，内角和，图形中的正弦、余弦和正切', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '正弦定理与余弦定理',
          sub: '任意三角形中的边和角，求距离', when: '9月', ustd: 8 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '三角形与多边形的面积',
          sub: '用正弦求面积，正多边形，计算地块面积', when: '9月 · 10月', ustd: 4 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '幂函数',
          sub: '抛物线和双曲线，对称性，渐近线，反比例', when: '11月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '指数函数',
          sub: '增长与衰减，增长因子，复利，半衰期', when: '11月', ustd: 4 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '正弦函数',
          sub: '弧度制，单位圆，振幅和周期，函数概览', when: '11月 · 12月', ustd: 8 },
        { file: 'lb3.html', lb: '学习领域 3', k: '3', title: '随机变量与期望',
          sub: '概率分布，期望，公平游戏，模拟与风险', when: '12月 · 1月', ustd: 12 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '日常生活中的钱',
          sub: '工资与扣款，家庭预算，储蓄，贷款与债务陷阱', when: '1月', ustd: 8 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '几何体与台体',
          sub: '棱柱、圆柱、棱锥、圆锥和球，棱台和圆台，质量与费用', when: '2月 · 3月', ustd: 8 },
        { file: 'lb4-3.html', lb: '学习领域 4', k: '4.3', title: '解决问题',
          sub: '日常生活中的概率与函数，不用工具的基础知识，为考试做好准备', when: '3月', ustd: 12 },
        { file: 'wb.html', lb: '限定选修领域 3', k: 'W', title: '测量问题',
          sub: '林务员三角板，影子法，平行线分线段成比例定理，三角测量，在学校里测量', when: '5月', ustd: 8 }
    ]
};
