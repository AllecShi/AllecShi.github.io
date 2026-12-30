/* 讲义登记表：新增一份讲义时，在这里加一项，然后运行 `node build.mjs` 重新生成 README.md。
   url 写站点根地址（以 / 结尾）；chapters 里的 file 是相对站点根的页面文件名。 */
var SITES = [
  {
    id: 'cet6',
    title: '大学英语六级 · 全题型',
    sub: '自学讲义 · 从四级水平到 600+',
    url: 'https://allecshi.github.io/cet6/',
    repo: 'https://github.com/AllecShi/cet6',
    desc: '写作、翻译、听力、阅读四部分：80 个提分句式与 15 个话题搭配，52 道作文题提纲与双版本范文，52 篇翻译参考译文；听力信号词与干扰项、精听训练，阅读三种题型解法、长难句与真题同义替换；52 套真题逐套词汇笔记。',
    chapters: [
      {label: '第 1 章', title: '分数构成与提分路线', file: 'ch1.html'},
      {label: '第 2 章', title: '句子基本功',         file: 'ch2.html'},
      {label: '第 3 章', title: '写作：题型与结构',   file: 'ch3.html'},
      {label: '第 4 章', title: '写作：常用词句与搭配', file: 'ch4.html'},
      {label: '第 5 章', title: '写作：历年真题精讲', file: 'ch5.html'},
      {label: '第 6 章', title: '翻译：七个核心技巧', file: 'ch6.html'},
      {label: '第 7 章', title: '翻译：主题词汇与句型', file: 'ch7.html'},
      {label: '第 8 章', title: '翻译：历年真题精讲', file: 'ch8.html'},
      {label: '第 9 章', title: '听力：题型与解题技巧', file: 'ch9.html'},
      {label: '第 10 章', title: '听力：精听训练与高频词', file: 'ch10.html'},
      {label: '第 11 章', title: '阅读：三种题型的解法', file: 'ch11.html'},
      {label: '第 12 章', title: '阅读：长难句与同义替换', file: 'ch12.html'},
      {label: '第 13 章', title: '易错点与考前清单', file: 'ch13.html'},
      {label: '第 14 章', title: '逐套真题词汇笔记', file: 'ch14.html'}
    ]
  },
  {
    id: 'complex',
    title: '复变函数与积分变换',
    sub: '图解自学讲义 · HUST 课件',
    url: 'https://allecshi.github.io/complex/',
    repo: 'https://github.com/AllecShi/complex',
    desc: '按考前题型组织的九章讲义：复平面配图、闭路积分流程、洛朗展开分圆环、共形映射前后对照，例题分步解答；附题型速查与易错点。',
    chapters: [
      {label: '第 1 章', title: '复数与复变函数',         file: 'ch1.html'},
      {label: '第 2 章', title: '解析函数',               file: 'ch2.html'},
      {label: '第 3 章', title: '复变函数的积分',         file: 'ch3.html'},
      {label: '第 4 章', title: '解析函数的级数表示',     file: 'ch4.html'},
      {label: '第 5 章', title: '留数及其应用',           file: 'ch5.html'},
      {label: '第 6 章', title: '共形映射',               file: 'ch6.html'},
      {label: '第 7 章', title: '解析函数在平面场的应用', file: 'ch7.html'},
      {label: '第 8 章', title: '傅里叶变换',             file: 'ch8.html'},
      {label: '第 9 章', title: '拉普拉斯变换',           file: 'ch9.html'},
      {label: '复习',    title: '题型速查与易错点',       file: 'review.html'}
    ]
  },
  {
    id: 'physics',
    title: '大学物理 A(2)',
    sub: '图解自学讲义 · USST',
    url: 'https://allecshi.github.io/physics/',
    repo: 'https://github.com/AllecShi/physics',
    desc: '电磁学、振动与波、波动光学（干涉、衍射、偏振）。图上标出具体数值，课件例题和全部作业题配图并分步解答。',
    chapters: [
      {label: '第 11 章', title: '稳恒电流的磁场', file: 'ch11.html'},
      {label: '第 12 章', title: '电磁感应',       file: 'ch12.html'},
      {label: '第 13 章', title: '机械振动',       file: 'ch13.html'},
      {label: '第 14 章', title: '机械波',         file: 'ch14.html'},
      {label: '第 16 章', title: '光的干涉',       file: 'ch16.html'},
      {label: '第 17 章', title: '光的衍射',       file: 'ch17.html'},
      {label: '第 18 章', title: '光的偏振',       file: 'ch18.html'}
    ]
  },
  {
    id: 'analog',
    title: '模拟电子技术基础',
    sub: '图解自学讲义 · USST',
    url: 'https://allecshi.github.io/previews/analog/',
    repo: 'https://github.com/AllecShi/AllecShi.github.io/tree/main/previews/analog',
    desc: '从第 0 章的读图、期末提示和闭卷练习开始，串起十章电路图、推导和作业例题。王、陈两班 81 节笔记可按班级、日期和题号查找，含 12 月 29 日八道题的复习提示。',
    chapters: [
      {label: '第 0 章', title: '读图、列式与期末练习', file: 'ch0.html'},
      {label: '期末提示', title: '八题分布与课堂提示', file: 'ch0.html#exam'},
      {label: '限时练习', title: '八道大题与逐步图解', file: 'ch0.html#drill'},
      {label: '回放笔记', title: '两班 81 节课堂对照', file: 'replay.html'},
      {label: '考前串讲', title: '陈班第 41 节 · 八题回顾', file: 'replay.html#c41'},
      {label: '第 1 章', title: '半导体二极管及其基本应用电路', file: 'ch1.html'},
      {label: '第 2 章', title: '双极结型晶体管及其放大电路',   file: 'ch2.html'},
      {label: '第 3 章', title: '场效应晶体管及其放大电路',     file: 'ch3.html'},
      {label: '第 4 章', title: '放大电路的频率响应',           file: 'ch4.html'},
      {label: '第 5 章', title: '差分式放大电路',               file: 'ch5.html'},
      {label: '第 6 章', title: '集成运算放大器',               file: 'ch6.html'},
      {label: '第 7 章', title: '反馈放大电路',                 file: 'ch7.html'},
      {label: '第 8 章', title: '功率放大电路',                 file: 'ch8.html'},
      {label: '第 9 章', title: '信号处理与信号产生电路',       file: 'ch9.html'},
      {label: '第 10 章', title: '小功率直流稳压电源',          file: 'ch10.html'}
    ]
  },
  {
    id: 'marxism-notes',
    title: '马克思主义基本原理',
    sub: '第三章 · 人类社会及其发展规律',
    url: 'https://allecshi.github.io/marxism-notes/',
    repo: 'https://github.com/AllecShi/marxism-notes',
    desc: '按课件逐页整理的第三章自学讲义，每段标注对应的 PPT 页码，可直接查看原页。',
    chapters: [
      {label: '导读', title: '本章导读',                 file: 'index.html'},
      {label: '1-1',  title: '社会存在与社会意识',       file: '1-1.html'},
      {label: '1-2',  title: '社会基本矛盾及其运动规律', file: '1-2.html'},
      {label: '1-3',  title: '人类普遍交往与世界历史',   file: '1-3.html'},
      {label: '1-4',  title: '社会进步与社会形态更替',   file: '1-4.html'},
      {label: '1-5',  title: '文明及其多样性',           file: '1-5.html'},
      {label: '2-1',  title: '社会基本矛盾是根本动力',   file: '2-1.html'},
      {label: '2-2',  title: '阶级斗争、社会革命与改革', file: '2-2.html'},
      {label: '2-3',  title: '科学技术与文化的作用',     file: '2-3.html'},
      {label: '3-1',  title: '人民群众、个人与政党领袖', file: '3-1.html'},
      {label: '综合', title: '综合练习与本章小结',       file: 'review.html'}
    ]
  },
  {
    id: 'probability',
    title: '概率论与数理统计 B',
    sub: '练习卷导学讲义 · 第四版教材配套',
    url: 'https://allecshi.github.io/previews/probability/',
    repo: 'https://github.com/AllecShi/AllecShi.github.io/tree/main/previews/probability',
    desc: '围绕五份练习卷，从记号与预备知识讲到参数估计与假设检验。每节从原题出发，配有按题目数据绘制的图、五份可计时作答的练习卷、五套历年真题和公式查表页。',
    chapters: [
      {label: '第 0 章', title: '记号与预备知识', file: 'ch0.html'},
      {label: '第 1 章', title: '随机事件与概率', file: 'ch1.html'},
      {label: '第 2 章', title: '随机变量及其分布', file: 'ch2.html'},
      {label: '第 3 章', title: '多维随机变量', file: 'ch3.html'},
      {label: '第 4 章', title: '数字特征', file: 'ch4.html'},
      {label: '第 5 章', title: '大数定律与中心极限定理', file: 'ch5.html'},
      {label: '第 6 章', title: '数理统计的基本概念', file: 'ch6.html'},
      {label: '第 7 章', title: '参数估计', file: 'ch7.html'},
      {label: '第 8 章', title: '假设检验', file: 'ch8.html'},
      {label: '练习 1', title: '练习卷 01', file: 'lx1.html'},
      {label: '练习 2', title: '练习卷 02', file: 'lx2.html'},
      {label: '练习 3', title: '练习卷 03', file: 'lx3.html'},
      {label: '练习 4', title: '练习卷 04', file: 'lx4.html'},
      {label: '练习 5', title: '练习卷 05', file: 'lx5.html'},
      {label: '真题', title: '真题逐题索引', file: 'map.html'},
      {label: '速查', title: '公式与查表', file: 'table.html'},
      {label: '试卷 1', title: '2020–21 第一学期 B 卷', file: 'exam1.html'},
      {label: '试卷 2', title: '2023–24 第一学期 A 卷', file: 'exam2.html'},
      {label: '试卷 3', title: '2024–25 第二学期 A 卷', file: 'exam3.html'},
      {label: '试卷 4', title: '2024–25 第二学期 B 卷', file: 'exam4.html'},
      {label: '试卷 5', title: '2025–26 第一学期 B 卷', file: 'exam5.html'}
    ]
  }
];
if (typeof module !== 'undefined') module.exports = SITES;
