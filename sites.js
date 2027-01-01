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
      {label: '交互练习', title: '围道积分的离散化', file: 'practice/contour.html'},
      {label: '复习',    title: '题型速查与易错点',       file: 'review.html'}
    ]
  },
  {
    id: 'physics',
    title: '大学物理 A(2)',
    sub: '图解自学讲义 · USST',
    url: 'https://allecshi.github.io/physics/',
    repo: 'https://github.com/AllecShi/physics',
    desc: '从电磁学、振动与波、波动光学讲到早期量子论、量子力学基础和激光。例题和作业配图分步讲解，课堂复习索引可按章查找题型、板书解法和答卷提醒。',
    chapters: [
      {label: '复习', title: '课堂复习索引', file: 'index.html#tips'},
      {label: '第 11 章', title: '稳恒电流的磁场', file: 'ch11.html'},
      {label: '第 12 章', title: '电磁感应',       file: 'ch12.html'},
      {label: '第 13 章', title: '机械振动',       file: 'ch13.html'},
      {label: '第 14 章', title: '机械波',         file: 'ch14.html'},
      {label: '第 16 章', title: '光的干涉',       file: 'ch16.html'},
      {label: '第 17 章', title: '光的衍射',       file: 'ch17.html'},
      {label: '第 18 章', title: '光的偏振',       file: 'ch18.html'},
      {label: '第 19 章', title: '早期量子论和量子力学基础', file: 'ch19.html'},
      {label: '第 20 章', title: '激光', file: 'ch20.html'}
    ]
  },
  {
    id: 'analog',
    alias: '模电',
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
    alias: '马原',
    sub: '期末复习讲义 · 2026–2027 第一学期',
    url: 'https://allecshi.github.io/marxism-notes/',
    repo: 'https://github.com/AllecShi/marxism-notes',
    desc: '12 道问答题可遮住答案背要点，4 道论述题附五段提纲和参考作答。143 道单选、40 道多选可按章练习，也可随机抽 20 题自测。错题会自动加入待复习。',
    chapters: [
      {label: '题库', title: '问答题、论述题与选择题自测', file: '#tabs'},
      {label: '速记', title: '期末速记（4 页 PDF）', file: 'review.pdf'}
    ]
  },
  {
    id: 'probability',
    alias: '概率统计 概统',
    title: '概率论与数理统计 B',
    sub: '练习卷导学讲义 · 第四版教材配套',
    url: 'https://allecshi.github.io/previews/probability/',
    repo: 'https://github.com/AllecShi/AllecShi.github.io/tree/main/previews/probability',
    desc: '从练习卷原题出发，逐步推导公式。可按 39 节课堂笔记查例题和自测，按题型对照五份计时练习卷，另有五套历年真题和公式查表页。',
    chapters: [
      {label: '期末提示', title: '期末怎么准备 · 老师的提示与五套练习卷', file: 'ch0.html#s0f'},
      {label: '回放笔记', title: '39 节课堂方法与讲义对照', file: 'replay.html'},
      {label: '按题型练', title: '五份练习卷题型对照表', file: 'index.html#pattern'},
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
  },
  {
    id: 'metalwork',
    alias: '金工 金工实习B 工程实习与训练 数控铣床 CNC',
    title: '金工实习 B',
    sub: '图解期末复习讲义 · USST',
    url: 'https://allecshi.github.io/previews/metalwork/',
    repo: 'https://github.com/AllecShi/AllecShi.github.io/tree/main/previews/metalwork',
    desc: '从飞机模型造型、车外圆、钳台攻丝到铣槽和数控刀路，用 16 张交互图串起五章作业。483 道题库练习选后显示解析，55 道争议题另列考场建议。附 60 分钟闭卷模拟。',
    chapters: [
      {label: '订正', title: '十处易错题与答题条件', file: 'index.html#red'},
      {label: '考场选法', title: '55 道争议题逐题建议与依据', file: 'advice.html'},
      {label: '第 3 章', title: '铸造', file: 'ch3.html'},
      {label: '第 6 章', title: '车削加工', file: 'ch6.html'},
      {label: '车刀图解', title: '前角、后角与楔角', file: 'ch6.html#rake'},
      {label: '切削图解', title: '背吃刀量、主偏角与切削宽度', file: 'ch6.html#depth'},
      {label: '第 7 章', title: '钳加工', file: 'ch7.html'},
      {label: '第 8 章', title: '铣削加工', file: 'ch8.html'},
      {label: '铣削图解', title: '轴向深度与铣削宽度', file: 'ch8.html#millcut'},
      {label: '第 10 章', title: '数控铣削加工（2）', file: 'ch10.html'},
      {label: '题库', title: '五章题库索引与解析', file: 'bank.html'},
      {label: '限时练习', title: '60 分钟闭卷模拟', file: 'exam.html'}
    ]
  }
];
if (typeof module !== 'undefined') module.exports = SITES;
