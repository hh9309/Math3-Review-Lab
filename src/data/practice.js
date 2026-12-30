// 数学三 · 核心知识与内容数据（二）：真题库 / 高频考点 / 跨章节综合 / 模拟卷 / 错题 / AI 问答 / 学习路径

// —— 历年考研真题数据库（按考点归档的教学样本，题干为同型改编） ——
export const PAST_EXAMS = [
  { id: 'Q2025-01', year: 2025, type: '解答题', subject: 'calculus', chapter: '函数、极限、连续', point: '极限计算', diff: 4, score: 10, summary: '利用泰勒展开求 0/0 型极限，含参数讨论', answer: '\\frac{1}{6}', analysis: '分子分母同阶展开：\\sin x - x + \\frac{x^3}{6} + o(x^3)，直接对比系数。' },
  { id: 'Q2025-02', year: 2025, type: '选择题', subject: 'prob', chapter: '数字特征', point: '协方差与相关系数', diff: 2, score: 5, summary: '判断不相关与独立的关系', answer: '独立 ⇒ 不相关', analysis: '独立一定不相关；不相关不一定独立（正态总体时等价）。' },
  { id: 'Q2025-03', year: 2025, type: '填空题', subject: 'linalg', chapter: '特征值与特征向量', point: '特征值性质', diff: 3, score: 5, summary: '已知特征值求逆矩阵的特征值', answer: '\\frac{1}{\\lambda_i}', analysis: 'A 可逆时 A^{-1} 特征值为 1/λ，特征向量不变。' },
  { id: 'Q2024-01', year: 2024, type: '解答题', subject: 'calculus', chapter: '一元函数积分学', point: '定积分应用', diff: 4, score: 12, summary: '求平面图形面积与旋转体体积', answer: 'V = \\frac{64}{15}\\pi', analysis: '先画图定交点，用截面法 V = \\pi\\int (f^2 - g^2)dx。' },
  { id: 'Q2024-02', year: 2024, type: '解答题', subject: 'linalg', chapter: '向量组与线性方程组', point: '含参方程组', diff: 5, score: 12, summary: '含两个参数的方程组分类讨论并求通解', answer: 'a=1 或 a=2 时无穷多解', analysis: '行列式为零的参数值是分界点，逐一讨论秩。' },
  { id: 'Q2024-03', year: 2024, type: '选择题', subject: 'prob', chapter: '随机变量及其分布', point: '常见分布', diff: 2, score: 5, summary: '泊松分布的可加性判断', answer: 'P(\\lambda_1) + P(\\lambda_2) \\sim P(\\lambda_1+\\lambda_2)', analysis: '独立泊松变量之和仍为泊松分布。' },
  { id: 'Q2023-01', year: 2023, type: '解答题', subject: 'calculus', chapter: '无穷级数', point: '幂级数和函数', diff: 4, score: 12, summary: '求幂级数和函数与收敛域', answer: 'S(x) = -\\ln(1-x)', analysis: '逐项求导化几何级数，再积分回来，注意端点敛散。' },
  { id: 'Q2023-02', year: 2023, type: '解答题', subject: 'prob', chapter: '参数估计', point: '最大似然估计', diff: 3, score: 10, summary: '指数分布参数的矩估计与最大似然', answer: '\\hat\\theta = \\bar X', analysis: '指数分布下矩估计与 MLE 恰好一致。' },
  { id: 'Q2023-03', year: 2023, type: '填空题', subject: 'linalg', chapter: '二次型', point: '正定判定', diff: 3, score: 5, summary: '由顺序主子式求参数范围使二次型正定', answer: 'a > 2', analysis: '三个顺序主子式全为正解不等式组。' },
  { id: 'Q2022-01', year: 2022, type: '解答题', subject: 'calculus', chapter: '一元函数微分学', point: '中值定理证明', diff: 5, score: 12, summary: '双中值定理证明题（拉格朗日+罗尔）', answer: '\\xi,\\eta \\in (a,b)', analysis: '构造 F(x) = e^{kx}f(x) 类辅助函数，两次使用罗尔定理。' },
  { id: 'Q2022-02', year: 2022, type: '选择题', subject: 'calculus', chapter: '多元函数微分学', point: '极值判定', diff: 3, score: 5, summary: '二元函数极值的充分条件（AC-B²）', answer: 'AC - B^2 > 0', analysis: 'A>0 极小，A<0 极大；AC-B²=0 时判别法失效。' },
  { id: 'Q2022-03', year: 2022, type: '解答题', subject: 'linalg', chapter: '特征值与特征向量', point: '相似对角化', diff: 4, score: 12, summary: '判断可对角化并求可逆矩阵 P', answer: 'P^{-1}AP = \\Lambda', analysis: 'n 阶矩阵有 n 个线性无关特征向量 ⇔ 可对角化。' },
  { id: 'Q2021-01', year: 2021, type: '解答题', subject: 'prob', chapter: '多维随机变量', point: '函数的分布', diff: 4, score: 12, summary: '求 Z = X + Y 的分布（独立正态）', answer: 'Z \\sim N(\\mu_1+\\mu_2, \\sigma_1^2+\\sigma_2^2)', analysis: '正态分布可加性，或用卷积公式验证。' },
  { id: 'Q2021-02', year: 2021, type: '填空题', subject: 'calculus', chapter: '一元函数积分学', point: '反常积分', diff: 3, score: 5, summary: '判断反常积分敛散性', answer: '\\text{收敛}', analysis: '与 1/x^p 比较，p>1 收敛。' },
  { id: 'Q2021-03', year: 2021, type: '选择题', subject: 'linalg', chapter: '矩阵', point: '初等变换', diff: 2, score: 5, summary: '初等矩阵左乘右乘的含义', answer: '左行右列', analysis: 'PA 相当于对 A 作行变换，AQ 作列变换。' },
  { id: 'Q2020-01', year: 2020, type: '解答题', subject: 'calculus', chapter: '常微分方程', point: '一阶线性方程', diff: 3, score: 12, summary: '求解一阶线性方程并应用初值', answer: 'y = e^{-x}(x + C)', analysis: '直接套通解公式，注意初值定常数。' },
  { id: 'Q2020-02', year: 2020, type: '解答题', subject: 'prob', chapter: '数字特征', point: '期望方差计算', diff: 3, score: 12, summary: '求二维随机变量函数的期望', answer: 'E(XY) = \\frac{1}{2}', analysis: '先用联合密度积分，独立时可分解。' },
  { id: 'Q2020-03', year: 2020, type: '填空题', subject: 'linalg', chapter: '行列式', point: '行列式计算', diff: 3, score: 5, summary: '范德蒙德型行列式', answer: '\\prod_{i<j}(x_j - x_i)', analysis: '识别范德蒙德结构直接套公式。' },
  { id: 'Q2019-01', year: 2019, type: '解答题', subject: 'calculus', chapter: '二重积分', point: '极坐标计算', diff: 3, score: 12, summary: '极坐标计算圆域上的二重积分', answer: '\\frac{\\pi}{2}(1 - e^{-1})', analysis: '圆域 + x²+y² 结构直接极坐标，别忘雅可比 r。' },
  { id: 'Q2019-02', year: 2019, type: '选择题', subject: 'prob', chapter: '随机事件与概率', point: '条件概率', diff: 2, score: 5, summary: '贝叶斯公式直接应用', answer: '\\frac{3}{7}', analysis: '画概率树，先验×似然后归一化。' },
  { id: 'Q2019-03', year: 2019, type: '解答题', subject: 'linalg', chapter: '二次型', point: '正交变换标准化', diff: 4, score: 12, summary: '正交变换化二次型为标准形', answer: 'f = 2y_1^2 + 5y_2^2 - y_3^2', analysis: '实对称矩阵特征值即标准形系数。' },
  { id: 'Q2018-01', year: 2018, type: '解答题', subject: 'calculus', chapter: '一元函数微分学', point: '导数经济应用', diff: 3, score: 12, summary: '边际成本与平均成本关系', answer: 'C\'(x_0) = \\bar C(x_0)', analysis: '平均成本最低点处边际成本等于平均成本。' },
  { id: 'Q2018-02', year: 2018, type: '填空题', subject: 'prob', chapter: '数理统计基本概念', point: '抽样分布', diff: 3, score: 5, summary: 'χ² 分布自由度判断', answer: 'n - 1', analysis: '(n-1)S²/σ² ~ χ²(n-1)，注意是 n-1 不是 n。' },
  { id: 'Q2018-03', year: 2018, type: '选择题', subject: 'calculus', chapter: '无穷级数', point: '条件收敛', diff: 3, score: 5, summary: '交错 p-级数收敛性', answer: '\\text{条件收敛}', analysis: 'p>0 时交错 p-级数收敛，加绝对值后 p≤1 发散。' },
  { id: 'Q2017-01', year: 2017, type: '解答题', subject: 'linalg', chapter: '向量组与线性方程组', point: '线性相关性', diff: 3, score: 12, summary: '向量组线性相关性的参数讨论', answer: 'a = -2 \\text{ 或 } a = 1', analysis: '向量组构成的矩阵秩小于向量个数时相关。' },
  { id: 'Q2017-02', year: 2017, type: '解答题', subject: 'prob', chapter: '多维随机变量', point: '边缘与条件分布', diff: 3, score: 12, summary: '求边缘密度与条件密度', answer: 'f_{X|Y}(x|y) = \\frac{f(x,y)}{f_Y(y)}', analysis: '联合密度对另一变量积分得边缘密度。' },
  { id: 'Q2016-01', year: 2016, type: '解答题', subject: 'calculus', chapter: '函数、极限、连续', point: '连续性讨论', diff: 3, score: 10, summary: '分段函数连续性与可导性讨论', answer: 'a = 1,\\ b = 0', analysis: '连续看左右极限相等，可导看左右导数相等。' },
  { id: 'Q2016-02', year: 2016, type: '填空题', subject: 'linalg', chapter: '矩阵', point: '伴随矩阵', diff: 3, score: 5, summary: '伴随矩阵的逆', answer: '(A^*)^{-1} = (A^{-1})^*', analysis: 'A^* = |A|A^{-1}，取逆即得。' },
]

// —— 高频考点 ——
export const HOTSPOTS = [
  { id: 'H01', name: '极限计算（泰勒/等价代换）', subject: 'calculus', freq: 18, avgScore: 9, trend: 'up', forms: ['选择：极限值比较', '填空：未定式计算', '解答：含参极限讨论'], tip: '牢记常用泰勒展开与"分母几阶展到几阶"。' },
  { id: 'H02', name: '导数应用与中值定理', subject: 'calculus', freq: 15, avgScore: 10, trend: 'flat', forms: ['解答：证明存在 ξ', '解答：不等式证明', '选择：极值与拐点'], tip: '辅助函数构造要从结论反推，指数修正法最常用。' },
  { id: 'H03', name: '定积分及应用', subject: 'calculus', freq: 12, avgScore: 10, trend: 'up', forms: ['解答：面积与体积', '解答：经济应用', '填空：定积分估值'], tip: '画图永远是第一步；经济应用注意边际与总量关系。' },
  { id: 'H04', name: '随机变量与数字特征', subject: 'prob', freq: 12, avgScore: 9, trend: 'up', forms: ['解答：分布与期望', '选择：方差性质', '填空：常见分布参数'], tip: '常见分布的期望方差表必须秒答。' },
  { id: 'H05', name: '多元函数极值', subject: 'calculus', freq: 10, avgScore: 8, trend: 'flat', forms: ['解答：无条件极值', '解答：条件极值（拉格朗日）', '选择：AC-B²判别'], tip: '条件极值优先拉格朗日，勿忘与边界比较。' },
  { id: 'H06', name: '含参线性方程组', subject: 'linalg', freq: 9, avgScore: 8, trend: 'up', forms: ['解答：参数讨论求通解', '选择：解的情况判断'], tip: '行列式零点即参数分界；注意 r(A) 与 r(A|b) 比较。' },
  { id: 'H07', name: '特征值与对角化', subject: 'linalg', freq: 9, avgScore: 8, trend: 'flat', forms: ['解答：求 P 化对角阵', '解答：反求参数', '填空：特征值性质'], tip: '利用 |A|=∏λ、tr(A)=∑λ 做整体检验。' },
  { id: 'H08', name: '二重积分计算', subject: 'calculus', freq: 8, avgScore: 8, trend: 'flat', forms: ['解答：极坐标计算', '解答：交换积分次序', '选择：对称性化简'], tip: '先画域再动笔，对称性能省一半计算量。' },
  { id: 'H09', name: '二次型与正定', subject: 'linalg', freq: 8, avgScore: 7, trend: 'up', forms: ['解答：标准化', '填空：正定参数范围', '选择：合同判定'], tip: '三种正定判定方法至少熟练两种。' },
  { id: 'H10', name: '级数敛散性与和函数', subject: 'calculus', freq: 8, avgScore: 7, trend: 'flat', forms: ['解答：和函数', '选择：敛散判定', '填空：收敛域'], tip: '端点单独讨论是判卷给分点。' },
  { id: 'H11', name: '二维随机变量函数分布', subject: 'prob', freq: 7, avgScore: 7, trend: 'up', forms: ['解答：Z=X+Y 的分布', '解答：边缘与条件密度'], tip: '卷积公式与分布函数法双保险。' },
  { id: 'H12', name: '参数估计', subject: 'prob', freq: 6, avgScore: 8, trend: 'flat', forms: ['解答：矩估计与 MLE', '选择：无偏性判断'], tip: '均匀分布的 MLE 走边界，是经典陷阱。' },
]

// —— 跨章节综合题 ——
export const CROSS = [
  {
    id: 'X01',
    title: '泰勒展开 × 幂级数：逼近思想的两次落地',
    chain: ['函数、极限、连续', '无穷级数', '一元函数微分学'],
    diff: 5,
    prompt: '设 f(x) = \\frac{e^x - 1}{x}（补充定义 f(0)=1）。(1) 求 f 在 x=0 处的三阶泰勒多项式；(2) 求级数 \\sum_{n=1}^{\\infty} \\frac{1}{n\\cdot n!} 的和。',
    hints: ['先把 e^x 展开到 x³ 再除以 x', '构造幂级数 S(x)=\\sum \\frac{x^n}{n\\cdot n!} 并求导', '求导后恰好出现指数级数'],
    solution: [
      'e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + o(x^3) \\Rightarrow f(x) = 1 + \\frac{x}{2} + \\frac{x^2}{6} + o(x^2)',
      '令 S(x) = \\sum_{n\\ge1}\\frac{x^n}{n\\cdot n!}，则 S\'(x) = \\sum_{n\\ge1}\\frac{x^{n-1}}{n!} = \\frac{e^x - 1}{x}',
      'S(1) = \\int_0^1 \\frac{e^t-1}{t}dt \\ \\text{或直接观察：} S(1) = e - 1 \\ \\text{（利用展开逐项积分）}',
    ],
    answer: 'S(1) = e - 1',
  },
  {
    id: 'X02',
    title: '二次型正定 × 多元极值：Hessian 矩阵的双重身份',
    chain: ['二次型', '多元函数微分学', '特征值与特征向量'],
    diff: 5,
    prompt: '设 f(x,y) = x^3 - 3x + y^3 - 3y。(1) 求全部驻点并判定极值类型；(2) 在驻点处写出 Hessian 矩阵，并用二次型正定性语言重新表述判别结论；(3) 说明 Hessian 特征值与极值的关系。',
    hints: ['令 f_x = f_y = 0 解驻点', 'H = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}', 'AC-B² 与 H 正定/负定等价'],
    solution: [
      'f_x = 3x^2 - 3 = 0,\\ f_y = 3y^2 - 3 = 0 \\Rightarrow (\\pm1, \\pm1) 共 4 个驻点',
      'f_{xx} = 6x,\\ f_{yy} = 6y,\\ f_{xy} = 0；H = \\mathrm{diag}(6x, 6y)',
      '(1,1): H = \\mathrm{diag}(6,6) 正定 ⇒ 极小；(-1,-1): 负定 ⇒ 极大；(1,-1), (-1,1): 不定 ⇒ 非极值',
    ],
    answer: '(1,1) 极小 -4，(-1,-1) 极大 4，混合点非极值',
  },
  {
    id: 'X03',
    title: '协方差矩阵 × 二次型：概率与线代的交叉口',
    chain: ['数字特征', '二次型', '多维随机变量'],
    diff: 4,
    prompt: '设二维随机变量 (X,Y) 的协方差矩阵为 \\Sigma = \\begin{pmatrix} 1 & \\rho \\\\ \\rho & 1 \\end{pmatrix}。(1) 说明 \\Sigma 为半正定矩阵并给出 \\rho 的范围；(2) 用二次型语言写出 \\Sigma 半正定的含义；(3) 当 \\rho=0.5 时求 \\Sigma 的特征值。',
    hints: ['协方差矩阵总半正定', '二次型 z^T\\Sigma z = D(z_1X + z_2Y) ≥ 0', '特征方程 |λE - Σ| = 0'],
    solution: [
      'z^T\\Sigma z = D(z_1X + z_2Y) \\ge 0 恒成立，故 \\Sigma 半正定',
      '\\begin{vmatrix} 1-\\lambda & \\rho \\\\ \\rho & 1-\\lambda \\end{vmatrix} = (1-\\lambda)^2 - \\rho^2 \\ge 0 \\text{ 有实根} \\Rightarrow |\\rho| \\le 1',
      '\\rho = 0.5 时 \\lambda = 1 \\pm 0.5，即 1.5 与 0.5',
    ],
    answer: '|\\rho| \\le 1；\\rho=0.5 时特征值 1.5, 0.5',
  },
  {
    id: 'X04',
    title: '似然方程 × 极值方法：估计问题的微积分外壳',
    chain: ['参数估计', '一元函数微分学', '函数、极限、连续'],
    diff: 4,
    prompt: '设 X_1,\\cdots,X_n 来自指数总体 E(\\lambda)，密度 f(x)=\\lambda e^{-\\lambda x}。(1) 用微积分方法求 \\lambda 的最大似然估计；(2) 验证似然函数在该点取得最大值（二阶条件）；(3) 讨论估计量的无偏性。',
    hints: ['ln L = n\\ln\\lambda - \\lambda\\sum x_i', '对 λ 求导令为 0', '求二阶导验证极大'],
    solution: [
      '\\ln L = n\\ln\\lambda - \\lambda\\sum_{i=1}^n x_i，\\ \\frac{d\\ln L}{d\\lambda} = \\frac{n}{\\lambda} - \\sum x_i = 0',
      '\\hat\\lambda = \\frac{n}{\\sum X_i} = \\frac{1}{\\bar X}；\\ \\frac{d^2\\ln L}{d\\lambda^2} = -\\frac{n}{\\lambda^2} < 0 \\Rightarrow 确为最大值',
      'E(1/\\bar X) \\ne 1/E(\\bar X)，故 \\hat\\lambda 不是无偏估计（大样本下渐近无偏）',
    ],
    answer: '\\hat\\lambda_{ML} = 1/\\bar X（非无偏，渐近无偏）',
  },
  {
    id: 'X05',
    title: '微分方程 × 边际分析：经济动态建模',
    chain: ['常微分方程', '一元函数微分学', '函数、极限、连续'],
    diff: 3,
    prompt: '已知某商品销售量 Q(t) 的增长速度与"剩余市场容量 (1000-Q)"成正比，初始 Q(0)=100。(1) 建立微分方程模型；(2) 解出 Q(t)；(3) 求 t → +∞ 时的极限并解释经济含义。',
    hints: ['dQ/dt = k(1000 - Q)', '可分离变量或视为一阶线性方程', '极限即市场饱和量'],
    solution: [
      '\\frac{dQ}{dt} = k(1000 - Q),\\ Q(0) = 100',
      '分离变量：\\frac{dQ}{1000-Q} = k\\,dt \\Rightarrow -\\ln(1000-Q) = kt + C \\Rightarrow Q = 1000 - 900e^{-kt}',
      '\\lim_{t\\to+\\infty} Q(t) = 1000：销量最终趋于市场饱和容量（逻辑斯谛增长的线性近似段）',
    ],
    answer: 'Q(t) = 1000 - 900e^{-kt}，极限 1000',
  },
]

// —— 限时模拟考试题库 ——
export const MOCK_QUESTIONS = [
  { id: 'm1', type: '单选题', subject: 'calculus', chapter: '函数、极限、连续', point: '极限计算', score: 5, stem: '\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3} =', options: ['0', '\\frac{1}{2}', '1', '\\frac{1}{6}'], answer: 1, analysis: '\\tan x - \\sin x = \\frac{x^3}{2} + o(x^3)，故极限为 \\frac{1}{2}。' },
  { id: 'm2', type: '单选题', subject: 'calculus', chapter: '一元函数微分学', point: '导数几何意义', score: 5, stem: '曲线 y = x\\ln x 在点 (e, e) 处的切线斜率为', options: ['1', '2', 'e', '\\ln e + 1'], answer: 1, analysis: "y' = \\ln x + 1，代入 x=e 得斜率 2。" },
  { id: 'm3', type: '单选题', subject: 'calculus', chapter: '一元函数积分学', point: '定积分计算', score: 5, stem: '\\int_0^1 x e^x\\,dx =', options: ['e', '1', 'e-1', 'e+1'], answer: 1, analysis: '\\int_0^1 xe^x dx = [(x-1)e^x]_0^1 = 0 - (-1) = 1。' },
  { id: 'm4', type: '单选题', subject: 'linalg', chapter: '矩阵', point: '行列式性质', score: 5, stem: '设 A 为 3 阶方阵且 |A| = 2，则 |2A| =', options: ['4', '8', '16', '6'], answer: 2, analysis: '|kA| = k^n|A|，n=3 时 |2A| = 8×2 = 16。' },
  { id: 'm5', type: '单选题', subject: 'linalg', chapter: '向量组与线性方程组', point: '解的结构', score: 5, stem: '设 A 为 4×3 矩阵且 r(A)=2，则 Ax=0 的基础解系含（　）个解向量', options: ['1', '2', '3', '4'], answer: 0, analysis: '基础解系含 n - r(A) = 3 - 2 = 1 个向量。' },
  { id: 'm6', type: '单选题', subject: 'prob', chapter: '数字特征', point: '方差性质', score: 5, stem: '设随机变量 X 满足 E(X)=2，D(X)=4，则 E(X²) =', options: ['4', '6', '8', '12'], answer: 2, analysis: 'D(X) = E(X²) - [E(X)]²，故 E(X²) = 4 + 4 = 8。' },
  { id: 'm7', type: '单选题', subject: 'prob', chapter: '随机变量及其分布', point: '正态分布', score: 5, stem: '设 X \\sim N(0,1)，P(X > 1) ≈ 0.1587，则 P(|X| > 1) ≈', options: ['0.1587', '0.3174', '0.6826', '0.8413'], answer: 1, analysis: '由对称性 P(|X|>1) = 2P(X>1) ≈ 0.3174。' },
  { id: 'm8', type: '单选题', subject: 'calculus', chapter: '无穷级数', point: '级数求和', score: 5, stem: '\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)} =', options: ['0', '\\frac{1}{2}', '1', '2'], answer: 2, analysis: '裂项：\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}，telescoping 得 1。' },
  { id: 'm9', type: '填空题', subject: 'calculus', chapter: '函数、极限、连续', point: '重要极限', score: 5, stem: '\\lim_{x\\to 0}(1+2x)^{\\frac{1}{x}} = \\underline{\\quad\\quad}', options: ['e', 'e^2', '2e', 'e^{1/2}'], answer: 1, analysis: '(1+2x)^{1/x} = [(1+2x)^{1/(2x)}]^2 \\to e^2。' },
  { id: 'm10', type: '填空题', subject: 'linalg', chapter: '特征值与特征向量', point: '特征值性质', score: 5, stem: '设 3 阶矩阵 A 的特征值为 1, 2, 3，则 |A| = \\underline{\\quad\\quad}', options: ['3', '5', '6', '12'], answer: 2, analysis: '|A| = 1×2×3 = 6。' },
  { id: 'm11', type: '填空题', subject: 'prob', chapter: '随机事件与概率', point: '条件概率', score: 5, stem: 'P(A)=0.4，P(B)=0.5，A 与 B 独立，则 P(A\\cup B) = \\underline{\\quad\\quad}', options: ['0.7', '0.6', '0.9', '0.45'], answer: 0, analysis: 'P(A∪B) = 0.4 + 0.5 - 0.4×0.5 = 0.7。' },
  { id: 'm12', type: '填空题', subject: 'calculus', chapter: '一元函数微分学', point: '微分方程', score: 5, stem: '微分方程 y\' + 2y = 0 的通解为 \\underline{\\quad\\quad}', options: ['y = Ce^{-2x}', 'y = Ce^{2x}', 'y = Ce^{-x/2}', 'y = C - 2x'], answer: 0, analysis: '特征根 r = -2，通解 y = Ce^{-2x}。' },
]

// —— 错题种子数据（模拟历史记录） ——
export const WRONG_SEEDS = [
  { id: 'w1', qid: 'm1', stem: '\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3}', myAnswer: '1', rightAnswer: '\\frac{1}{2}', cause: '概念混淆', subject: 'calculus', chapter: '函数、极限、连续', date: '2026-11-18', note: '把 tan x - sin x 误展为 x³，系数算错' },
  { id: 'w2', qid: 'm4', stem: '|2A|（3 阶，|A|=2）', myAnswer: '8', rightAnswer: '16', cause: '计算失误', subject: 'linalg', chapter: '矩阵', date: '2026-11-20', note: '|kA| = k^n|A|，漏乘了一个 2' },
  { id: 'w3', qid: 'm6', stem: 'E(X²) = D(X) + [E(X)]²', myAnswer: '4', rightAnswer: '8', cause: '公式遗忘', subject: 'prob', chapter: '数字特征', date: '2026-11-22', note: '方差公式正着用会，反着用卡住' },
  { id: 'w4', qid: 'm5', stem: '基础解系含 n - r(A) 个向量', myAnswer: '2', rightAnswer: '1', cause: '审题不清', subject: 'linalg', chapter: '向量组与线性方程组', date: '2026-11-25', note: '把 4×3 的行数 4 当成了未知量个数' },
  { id: 'w5', qid: 'm8', stem: '\\sum 1/(n(n+1))', myAnswer: '\\frac{1}{2}', rightAnswer: '1', cause: '方法缺失', subject: 'calculus', chapter: '无穷级数', date: '2026-12-01', note: '没想到裂项相消，硬算前几项猜答案' },
]

// —— AI 数学辅导问答库 ——
export const AI_QA = [
  { id: 'a1', keys: ['极限', '泰勒', '0/0', '无穷小'], title: '0/0 型极限怎么快速计算？', body: '推荐"三步走"：\n① 先试**等价无穷小替换**（仅乘除因子）；\n② 不行则**泰勒展开**——分母几阶就展到几阶；\n③ 再考虑洛必达（求导方便时）。', tex: ['\\lim_{x\\to0}\\frac{\\sin x - x\\cos x}{x^3} = \\frac{1}{3}'], tip: '1^∞ 型先化为 e^{\\lim g(x)\\ln f(x)} 再处理。' },
  { id: 'a2', keys: ['中值定理', '罗尔', '拉格朗日', '证明'], title: '中值定理证明题没有思路怎么办？', body: '按模板走：\n① 看结论里出现 f\'(ξ) → 想拉格朗日；出现 f\'\'(ξ) → 想两次罗尔；\n② 结论形如 f\'(ξ)+f(ξ)=0 → 构造 F(x)=e^x f(x)；\n③ 结论含商的形式 → 构造商型辅助函数；\n④ 验证条件后套定理。', tex: ['f\'(\\xi) + f(\\xi) = 0 \\iff F(x)=e^x f(x) \\ \\text{在} F\'(\\xi)=0'], tip: '辅助函数 = 把结论中的 ξ 换成 x 后"积分因子法"还原。' },
  { id: 'a3', keys: ['二重积分', '极坐标', '积分次序'], title: '二重积分何时用极坐标？如何定限？', body: '触发条件：积分域是圆/扇形/环形，或被积函数含 x²+y²。\n定限套路：\n① 画域（必做）；\n② 从极点引射线穿域，内限 r₁(θ) 到外限 r₂(θ)；\n③ θ 的范围看域的张角。\n别忘雅可比 r！', tex: ['\\iint_D f(x,y)dxdy = \\int_{\\alpha}^{\\beta}\\!\\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,drd\\theta'], tip: '圆域 x²+y²≤R²：r 从 0 到 R，θ 从 0 到 2π。' },
  { id: 'a4', keys: ['含参', '方程组', '通解', '秩'], title: '含参数线性方程组讨论的标准流程？', body: '① 增广矩阵初等行变换化阶梯形；\n② 找"参数使某行全零"的分界值；\n③ 分类：r(A)<r(A|b) 无解；r(A)=r(A|b)=n 唯一解；r(A)=r(A|b)<n 无穷多解；\n④ 无穷多解：特解 + 齐次基础解系（自由变量取 (1,0,…),(0,1,…)）。', tex: ['Ax = b: \\ \\eta^* + k_1\\xi_1 + \\cdots + k_{n-r}\\xi_{n-r}'], tip: '行列式法只适用于方阵且只找唯一解的边界，讨论题还是用秩。' },
  { id: 'a5', keys: ['特征值', '对角化', '实对称'], title: '实对称矩阵对角化的完整步骤？', body: '① 解 |λE-A|=0 得特征值；\n② 解 (λE-A)x=0 得特征向量；\n③ 重根内做施密特正交化，再单位化；\n④ 拼 P，得 P⁻¹AP=PᵀAP=Λ。\n注意 P 的列顺序要与 Λ 对角元一致！', tex: ['P^{-1}AP = P^T A P = \\Lambda'], tip: '实对称矩阵不同特征值的特征向量天然正交。' },
  { id: 'a6', keys: ['二次型', '正定', '标准形'], title: '二次型正定的三种判定怎么选？', body: '选择题 → **顺序主子式全大于 0**（算行列式快）；\n解答题要写理由 → **特征值全大于 0**（与对角化结合）；\n已做标准化 → **正惯性指数 p=n**。\n三者等价，任选其一写全即可。', tex: ['f \\text{ 正定} \\iff \\Delta_k > 0\\ (k=1,\\cdots,n)'], tip: '正定 ⇒ 对角元全为正，这是快速排除选项的必要条件。' },
  { id: 'a7', keys: ['概率', '贝叶斯', '全概率'], title: '全概率与贝叶斯公式如何区分使用？', body: '全概率：**由因导果**——已知各原因 Bᵢ 下 A 的概率，求 A 的总概率。\n贝叶斯：**执果索因**——已知结果 A 发生，反推是哪个原因 Bᵢ 导致的。\n套路：先画概率树，先验写在第一层，似然写在枝上，归一化得后验。', tex: ['P(B_k|A) = \\frac{P(B_k)P(A|B_k)}{\\sum_i P(B_i)P(A|B_i)}'], tip: '后验 = 先验 × 似然 ÷ 证据（归一化常数）。' },
  { id: 'a8', keys: ['期望', '方差', '数字特征'], title: '期望方差的常用性质与陷阱？', body: '线性性：E(aX+bY)=aE(X)+bE(Y) 恒成立；\n方差：D(aX+b)=a²D(X)；\n独立时：E(XY)=E(X)E(Y)，D(X+Y)=D(X)+D(Y)；\n注意：**不相关 ≠ 独立**（正态时等价）。', tex: ['D(X) = E(X^2) - [E(X)]^2'], tip: '求 E(X²) 优先想方差公式的变形。' },
  { id: 'a9', keys: ['最大似然', '矩估计', '估计'], title: '最大似然估计总是求导解方程吗？', body: '不是！标准流程：\n① 写 L(θ)=∏f(xᵢ;θ)；\n② 取对数；\n③ 若可导且似然方程有解，解之并验证最大；\n④ **若 L 关于 θ 单调（如均匀分布），则取边界最值**——这是最高频陷阱。', tex: ['X\\sim U(0,\\theta) \\Rightarrow \\hat\\theta = \\max X_i'], tip: '示性函数（取值域限制）出现时优先分析单调性。' },
  { id: 'a10', keys: ['级数', '收敛', '和函数', '幂级数'], title: '幂级数求和函数的固定套路？', body: '① 先求收敛半径与收敛域（端点单独验证）；\n② 对 S(x) 逐项求导或逐项积分，化为几何级数；\n③ 再积回去/求导回来，注意初始值 S(0) 定常数；\n④ 端点值用数项级数判敛法补全。', tex: ['\\sum_{n=1}^{\\infty}\\frac{x^n}{n} = -\\ln(1-x),\\ x\\in[-1,1)'], tip: '系数含 1/n → 求导；含 n → 积分。' },
  { id: 'a11', keys: ['微分方程', '一阶线性', '通解'], title: '一阶线性微分方程必须背公式吗？', body: '必须背，但理解结构更好记：\n① 齐次通解 = e^{-∫Pdx}；\n② 常数变易法把 C 换成 u(x)；\n③ 最终 y = e^{-∫Pdx}(∫Qe^{∫Pdx}dx + C)。\n考试时注意积分常数选取的简化。', tex: ['y = e^{-\\int P dx}\\left(\\int Q e^{\\int P dx}dx + C\\right)'], tip: '带初值问题直接从通解代入定 C，比不定积分凑形式稳。' },
  { id: 'a12', keys: ['抽样', 'χ2', 't分布', '统计量'], title: '三大抽样分布怎么记忆？', body: 'χ²：独立标准正态平方和，自由度 = 个数；\nt：标准正态 ÷ √(χ²/n)；\nF：两个卡方各除自由度之比。\n单正态总体下：\nσ² 已知用 Z，未知用 t；方差检验用 χ²。', tex: ['\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2(n-1)'], tip: '自由度永远写清楚，这是判卷采分点。' },
]

// —— 学习路径数据 ——
export const PATH_PHASES = [
  { id: 'ph1', name: '基础梳理期', weeks: '第 1-6 周', color: '#5b7fa6', goal: '三大知识体系全覆盖，公式定理成体系', tasks: ['微积分：极限→导数→积分主线过一遍', '线代：行列式→矩阵→方程组逻辑链', '概率：事件→分布→数字特征', '每日 20 道基础选择题保持手感'], kpi: '章节覆盖率 ≥ 95%，公式默写正确率 ≥ 90%' },
  { id: 'ph2', name: '专题强化期', weeks: '第 7-12 周', color: '#c1705f', goal: '高频考点逐一击破，形成解题模板', tasks: ['按高频考点表逐个专项训练', '中值定理、含参方程组、二次型三大难点集中突破', '建立错题本并按错因分类', '每周 1 套真题分类训练'], kpi: '高频考点正确率 ≥ 80%，错题复发率 < 15%' },
  { id: 'ph3', name: '真题演练期', weeks: '第 13-18 周', color: '#c08a3e', goal: '近十年真题成套训练，把握命题节奏', tasks: ['近十年真题限时成套训练', '对照评分标准自评采分点', '整理"同型题"识别模式', '跨章节综合题每周 3 道'], kpi: '真题套卷得分稳定在目标分 ±10' },
  { id: 'ph4', name: '冲刺模考期', weeks: '第 19-24 周', color: '#6a9b7e', goal: '全真模拟 + 回归基础 + 状态调优', tasks: ['每周 2 次全真限时模考', '回归公式定理与错题本', '训练答题顺序与时间分配', '调整作息与应试心态'], kpi: '模考稳定 ≥ 目标分，3 小时内完成全卷' },
]
