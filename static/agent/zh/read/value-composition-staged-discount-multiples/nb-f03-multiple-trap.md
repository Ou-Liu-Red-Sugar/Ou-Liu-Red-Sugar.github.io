# 现金流折现与估值倍数

NB-F03 · 价值构成、分阶段折现率与倍数反推 · 修订于 2026-12-24

[机房的合同](https://ou-liu-redsugar.com/zh/notebook/business-paths-drivers-remainder/)允许顺延时，公司晚两个月交付，仍能收齐八笔服务费。假设每笔款项也晚到两个月，月折现率 \(i\) 固定为正，八笔收入的现值就都要再除以 \((1+i)^2\)。公司收到的钱一样多，折回今天却少了一截。

把机房换成一家能经营几十年的企业，除了收款时间，还得考虑它要留下多少钱来更新设备、扩大经营。常见的估值倍数，恰好能帮我们看清这些假设有多大影响。

假设一家街角咖啡馆付过房租、工资和税款，也留够了更换设备的钱，此后每年年底都能拿出 \(C = 10\) 元自由现金流。我们先假设它能一直这样开下去。按 \(r = 10\%\) 的年折现率算，这笔生意的现金流折现值（DCF）就是一个等比级数的和。

\[
V_0 = \frac{C}{1+r} + \frac{C}{(1+r)^2} + \frac{C}{(1+r)^3} + \cdots = \frac{C/(1+r)}{1 - 1/(1+r)} = \frac{C}{r} = \frac{10}{0.10} = 100 \text{ 元}.
\]

如果第一年末仍能拿出 10 元，此后的自由现金流每年增长 \(g = 2\%\)，等比级数的公比就变成 \((1+g)/(1+r)\)。只要 \(g < r\)，求和就得到 **Gordon 永续增长公式** \(V_0 = C_1/(r-g)\)。代入数字得 125 元，相当于首年现金流的 12.5 倍。

增长也有代价。假如咖啡馆要添置设备才能多卖咖啡，我们得从税后经营利润（NOPAT）里扣掉这笔净投资。沿用[增量投入资本回报率（ROIIC）](https://ou-liu-redsugar.com/zh/notebook/capital-allocation-incentives-per-share/)的定义，若增长全靠再投资，回报率保持稳定，要让利润每年增长 \(g\)，就得拿出当年利润的 \(b=g/\text{ROIIC}\) 用于再投资。把第一年的自由现金流换成 \(\text{NOPAT}_1(1-b)\)，便能算出企业价值（EV）相当于首年税后经营利润的多少倍。[^mauboussin-roic]

\[
\frac{\text{EV}}{\text{NOPAT}_1} = \frac{1 - g / \text{ROIIC}}{r - g}
\]

假如新增投资的回报率刚好等于资本成本 \(r\)，上式就化简为 \(1/r\)。这时多开一家店虽然能增加利润，新增现金流的现值却刚好只够收回开店的投入。再看下图，哪怕经营情况完全相同，换一个折现率，算出来的倍数也会变。

历史与同业倍数失真的三重机制：利率底盘切换与再投资回报衰减

基于恒等式 EV / NOPAT₁ = (1 − g / ROIIC) / (r − g)，固定 g = 3.0% 对照三种状态

状态一：低利率历史锚

r = 6.50% · g = 3.0% · ROIIC = 20.0%（再投资 15%）

24.3× NOPAT

常被误当成“永久合理中枢”

状态二：利率底盘上移

r = 8.09% · g = 3.0% · ROIIC 仍为 20.0%（经营未坏）

16.7× NOPAT

仅因折现率上升即压缩 −31%

状态三：增量回报退化

r = 8.09% · g = 3.0% · ROIIC 跌回 8.09%（重资本化）

12.4× NOPAT

再高增速也不再增厚每股价值

**照搬历史平均倍数或同业倍数给第三年利润封口，等于跳过利率体制与增量资本回报率两道核心检验。**

另一个常用倍数 EV/EBITDA 把折旧和摊销加回了利润。用它比较两家企业时，我们还得另外查一查各自要花多少钱更换设备。例如 Amazon（AMZN）把部分服务器和网络设备的预计使用年限从六年缩短至五年。要估计更换设备的现金支出，还需核查实际退役时间与采购价格。前面讨论折旧的例子就把这两件事分开了。[^amzn-fy25]

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Investment Management，关于 NOPAT、ROIIC 与稳态估值倍数恒等式的推导。

[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 部分服务器与网络设备折旧年限缩短至 5 年。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-multiple-trap) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/value-composition-staged-discount-multiples.md)

<!-- Generated from published notebook Markdown. -->
