# 复利世界与回报的累积

NB-A04 · 复利、通胀与机会成本 · 修订于 2026-11-28

假如[《指数、基金与 ETF》](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-concentration)里那 10,000 美元在 2015 年底就买入 Vanguard S&P 500 ETF（VOO）并把每次分红继续投入，十年后账户名义金额走到约 39,747 美元；可同期美国物价也涨了约 37%，折回 2015 年底的购买力，实际相当于 29,011 美元。[^voo-data]，[^cpi]

VOO 这笔投资的名义金额与购买力

2015 年 12 月 → 2025 年 12 月

**10,000 美元** 2015 年底投入

按含分红再投资口径，十年增长到约 3.975 倍，期末约 39,747 美元。

**39,747 美元** 2025 年底的名义金额

同期 CPI-U 从 236.525 上升到 324.054，物价因子约 1.370；39,747 美元除以 1.370，按起点物价约为 29,011 美元。

**29,011 美元** 按 2015 年底物价衡量

**物价因子为 324.054 ÷ 236.525。名义金额增加约 297%，购买力增加约 190%。**

从 10,000 滚到 39,747、再折回 29,011，运转的是同一条规律：每一期的结果都会变成下一期的新基数。账户收益、企业经营与物价上涨，都在按这套复利机制推进。

把每期留下的结果继续滚入下一期基数，就是复利——上涨如此，先跌再涨同样如此。分红取走还是再投，也会改写下一期参与复利的本金（现金安排可对照[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-returns)）（以下跨期计算把现金分配计入再投资结果，期间无额外存取。一般形式为 \(V_n=V_0\prod_{t=1}^{n}(1+R_t)\)，其中 \(R_t\) 为第 \(t\) 期普通收益率；外部追加本金另行记录）。

每一期都在上一期的结果上计算

用增长因子 \(1+R\) 连乘

两次上涨 10%：100 乘以 1.1 得到 110，增加 10；110 再乘以 1.1 得到 121，增加 11。第二次增加得更多，因为基数已经变成 110。

先跌 20% 再涨 20%：100 乘以 0.8 得到 80，减少 20；80 再乘以 1.2 得到 96，只增加 16，没有回到 100。

复利也发生在企业内部：公司把盈利投回高回报业务，盈利与现金底盘随时间越滚越厚。Warren Buffett 在 1989 年股东信里写过，宁可以合理价格买好公司，因为时间站在好公司一边。[^buffett-1989] Berkshire Hathaway（BRK.A / BRK.B）长期持有 Coca-Cola（KO），年度现金股息由 1994 年的 7,500 万美元增至 2022 年的 7.04 亿美元，增至当初约 9.4 倍。[^buffett-2022]

如果把计息间隔不断切短、让每一点利息立刻并入本金，就过渡到连续复利。设恒定连续复利率为 \(r\)，经过 \(t\) 年后的金额为 \(V(t)=V(0)\exp(rt)\)。把这一步倒过来走，按同一利率将未来收款折算回今天，叫作**贴现** ，折回今天的金额即**现值** ：\(V(0)=V(t)\exp(-rt)\)。  复利与贴现互为逆运算，让不同日期的现金流能统一换到同一时点比较（每年计息 \(m\) 次时，名义年利率 \(r\) 的累积因子为 \((1+r/m)^{mt}\)，\(m\to\infty\) 即得 \(e^{rt}\)。已知年有效收益率 \(i\) 时，对应连续复利率 \(r=\ln(1+i)\)；利率随时间变化则写为 \(\exp(\int_0^t r(s)\,ds)\)）。[^compound]

复利与贴现是同一条时间轴的两个方向

示例：连续复利率 \(r = 5\%\)，时长 \(t = 1\) 年

今天（现值 t = 0）

95.12 美元

V(0)

    复利滚存 × exp(+rt) = 1.0513

一年后（终值 t = 1）

100.00 美元

V(1)

  ↩ 贴现折回（t = 1 → t = 0）：× exp(−rt) = 0.9512

真实投资每期涨跌各异，各期增长因子原本要连乘；取自然对数得到对数收益 \(g_t=\ln(1+R_t)\)，就能把连乘化成相加，再用指数还原：

\[
g_t=\ln(1+R_t),\qquad
R_{\text{累计}}=\exp\!\left(\sum_t g_t\right)-1.
\]

取对数，把连乘换成相加

两期各上涨 10%：增长因子 1.1 乘以 1.1 等于 1.21。分别取自然对数，每期对数收益约为 0.0953，两期相加约为 0.1906；对 0.1906 取指数还原，又得到 1.21，即累计上涨 21%。

**累计普通收益率为 1.21 − 1 = 21%。**

无论把每日数据接成月，还是把各月接成年，走的都是这套“对数相加、指数还原”的步骤；当涨跌幅很小、时间很短时（例如两次 1% 累计 2.01%），才有 \(\exp(x)\approx 1+x\) 与 \(\ln(1+R)\approx R\) 的线性近似（两期 10% 的每期对数收益为 \(\ln(1.1)\approx 0.09531\)，相加还原得 \(\exp(2\ln 1.1)-1=21\%\)；对数收益为零对应不变，负值对应减少）。 切换下图时长，就能直观看见线性近似在短期几乎重合、长期却被复利迅速甩开：

[![固定连续复利率5%，比较初始1万美元在十年内的指数累积与线性近似。指数结果约16487美元，线性结果15000美元。](https://ou-liu-red-sugar.github.io/notebook/compounding/compound-ten.svg?v=20261126)](https://ou-liu-red-sugar.github.io/notebook/compounding/compound-ten.svg?v=20261126)

**十年后，指数累积约 16,487 美元，线性近似为 15,000 美元，相差约 1,487 美元。  点击图可查看大图。**

为了比较不同持有期限的快慢，可以把整段对数收益按年平均再还原，得到复合年化收益率 \(R_{\text{年化}}=(V_T/V_0)^{1/T}-1=\exp(\ln(V_T/V_0)/T)-1\)：同样累涨 20%，一年完成年化 20%，五年完成仅年化约 3.7%（上图固定连续复利率 5%，对比 \(10000e^{0.05t}\) 与 \(10000(1+0.05t)\)；两期普通收益直接相加省略了交叉项 \(R_1R_2\)，一阶近似仅在变化量足够小时成立）。[^compound]

回到开头那笔 VOO 投资：十年含分红再投资增至约 3.975 倍，复合年化约 14.8%（若只算股价变化，期末约 33,549 美元，差额体现分红再投资的复利作用）。[^voo]，[^voo-data]，[^voo-adjustment] 切换下方视图，同时对照“实际波动 vs 平滑年化”与“名义金额 vs 实际购买力”：

[![VOO 从 2015 年底至 2025 年底的月末含分红再投资回报估计，与同起点同终点的等效年化路径比较；初始1万美元，期末约39747美元。](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-nominal.svg?v=20261126)](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-nominal.svg?v=20261126)

**按含分红再投资口径估算的月末路径与等效年化路径，十年后都到达约 39,747 美元。  大图：[实际路径与年化](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-nominal.svg?v=20261126) · [金额与购买力](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-real.svg?v=20261126)；[查看数据](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-growth-purchasing-power.csv)。**

年化 14.8% 只是拉平后的结果，途中 VOO 在 2022 年单年就跌去约 18.2%；期间要动用资金时，面对的是当下的真实曲线而非平滑年化线（采用 Yahoo Finance 调整后收盘价近似税前分红再投资总回报，每月取最后交易日，2015-12-31 至 2025-12-31 按十个完整年度年化；允许分数份额，基金费用已反映在价格中。按 40 次分红逐次以除息日收盘价再投期末约 39,721 美元；分红留作不计息现金合计约 36,525 美元）。[^voo-data]，[^voo-adjustment]

[^voo-data]: [Yahoo Finance：VOO 历史行情](https://finance.yahoo.com/quote/VOO/history/)，读取于 2026-09-26。2015-12-31 至 2025-12-31，调整后收盘价由 156.8276978 至 623.3413696，累计增长约 297.47%；2023-06-15 至 2024-06-13 的对应值为 389.5532837、484.7463074，增长约 24.44%。[每日输入](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-daily.csv)与[月末资金路径及购买力计算](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-growth-purchasing-power.csv)供复算。

[^cpi]: BLS，[Purchasing power and constant dollars](https://www.bls.gov/cpi/factsheets/purchasing-power-constant-dollars.htm)及[CUUR0000SA0 数据](https://data.bls.gov/timeseries/CUUR0000SA0)，美国城市消费者、全项目、未季调 CPI。2015 年 12 月为 236.525，2025 年 12 月为 324.054。截至 2026-09-26 复核，本图所用未季调全项目 CPI-U 的 2025 年 10 月官方值仍缺失。BLS 为季调计算采用了 9 月与 11 月指数的几何平均估补，并补发部分非调查分项；这与发布本系列 10 月正式值有别，见[缺失数据与后续处理说明](https://www.bls.gov/cpi/additional-resources/2025-federal-government-shutdown-impact-cpi-faq.htm)第 2、3、12 项。图中虚线连接相邻已知月份，数据表中该月仍留空；[计算输入](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-growth-purchasing-power.csv)。

[^buffett-1989]: Warren Buffett，[Berkshire Hathaway 1989 年股东信](https://www.berkshirehathaway.com/letters/1989.html)，Mistakes of the First Twenty-five Years：优秀企业、合理价格与时间的关系。

[^buffett-2022]: Warren Buffett，[2022 年股东信](https://www.berkshirehathaway.com/letters/2022ltr.pdf)，The Secret Sauce：KO 长期持股与年度现金股息。文中金额为 Berkshire 收到的年度分红，分别对应 1994 年与 2022 年。

[^compound]: Jonathan Goodman，NYU Courant，[Compound interest](https://math.nyu.edu/~goodman/teaching/MathFin2019/handouts/CompoundInterest.pdf)：离散与连续复利、指数及对数的一阶近似。

[^voo]: Vanguard，[VOO 官方资料](https://fund-docs.vanguard.com/F0968.pdf)，基金跟踪对象及分配再投资、税前与扣除基金费用后的业绩口径。本文历史曲线采用下一条列明的市场数据。

[^voo-adjustment]: [Yahoo：What is the adjusted close?](https://help.yahoo.com/kb/SLN28256.html)，调整后收盘价包含分红与拆股调整。本文原始数据中有 40 次分红事件，以除息日前一交易日价格计算分红调整因子；这与逐笔按实际成交价再投资的规则不同。起止普通收盘价分别为 186.9299927、627.1300049 美元，仅价格变化对应的期末金额为 33,548.92 美元；[分红事件与复算输入](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-dividends.csv)列出两种再投资口径及现金分红。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-compounding) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/compounding-inflation-opportunity-cost.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/compounding-inflation-opportunity-cost.md)

<!-- Generated from published notebook Markdown. -->
