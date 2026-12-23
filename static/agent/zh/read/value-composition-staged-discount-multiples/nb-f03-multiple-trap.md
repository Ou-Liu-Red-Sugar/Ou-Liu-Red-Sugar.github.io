# 为什么历史与同业倍数不能直接当估值输入

NB-F03 · 价值构成、分阶段折现率与倍数反推 · 修订于 2026-11-29

日常股票讨论里最省事的估值办法，是算出明年每股收益，再乘上一个“过去十年平均 25 倍 P/E”或“同业平均 15 倍 EV/EBITDA”得出目标价。这套捷径把估值倍数当成了脱离宏观利率与资产寿命独立存在的常数：一旦无风险利率从零利率时代抬升三百多个基点，或者企业为了保住市场份额不得不加大重资产投入、缩短设备折旧年限，照搬旧倍数就会把原本亏钱的买卖算成便宜货。

承接[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)的税后经营利润清洗、[《资本配置、激励与每股结果》](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)的增量投入资本回报率（ROIIC）、[《竞争、定价权与替代》](https://ou-liu-red-sugar.github.io/zh/notebook/competition-pricing-power-substitution/)的竞争优势期，以及上一篇[《业务路径、关键驱动与余量》](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)锁定的 1–3 年经营路径，本篇回答怎样把每一条路径上的经营现金流折算成企业价值（EV）：拆清三层价值来源、搭起不依赖股价历史波动回归的分阶段折现率，最后把估值倍数放回它真正该待的位置——输出结果的反推体检表。

在展开复杂估值模型之前，先拿一家 **年赚 10 元的街角咖啡馆**手算一遍现金流折现（DCF），就能把高中等比数列和股票估值连起来。假设咖啡馆每年年底稳定净赚自由现金流 \(C = 10\) 元、永续经营且不增长，要求的年化回报率（折现率）为 \(r = 10\%\)。把未来每一年的 10 元折算回今天相加，恰好是一个公比为 \(\frac{1}{1+r}\) 的无穷等比数列求和：

\[
V_0 = \frac{C}{1+r} + \frac{C}{(1+r)^2} + \frac{C}{(1+r)^3} + \cdots = \frac{C/(1+r)}{1 - 1/(1+r)} = \frac{C}{r} = \frac{10}{0.10} = 100 \text{ 元}.
\]

如果咖啡馆每年还能稳定提价增长 \(g = 2\%\)（次年现金流 \(C_1 = 10\) 元，且满足 \(g < r\)），数列公比变为 \(\frac{1+g}{1+r}\)，同样两行化简即得 **Gordon 永续增长公式** \(V_0 = \frac{C_1}{r - g} = \frac{10}{0.10 - 0.02} = 125\) 元（对应 12.5 倍现金流倍数）。换句话说，**估值倍数不过是贴现率 \(r\)、增长率 \(g\) 与再投资效率压缩后的简写**——只要这几个底层变量稍微变动，合理倍数就会剧烈改写。

回到上市公司财报口径，任何市盈率或企业价值倍数，背后同样是这三个变量压缩后的简写。设企业下一期税后净营业利润为 \(\text{NOPAT}_1\)、长期稳态增长率为 \(g\)、增量投入资本回报率为 \(\text{ROIIC}\)（为实现增长 \(g\) 所需的净再投资率为 \(b = g / \text{ROIIC}\)）、资本成本为 \(r\)，自由现金流永续折现恒等式直接给出合理倍数中枢：[^mauboussin-roic]

\[
\frac{\text{EV}}{\text{NOPAT}_1} = \frac{1 - g / \text{ROIIC}}{r - g}
\]

这道分式直接挑明了跨周期照搬历史均值倍数的两处盲区：其一，分母 \(r - g\) 对无风险利率底盘高度敏感——即便企业的商业护城河、增量回报率与永续增速分毫未损，单是国债收益率中枢上移百余个基点，合理倍数就会大幅收缩；其二，倘若行业扩产内卷令下一代项目的 \(\text{ROIIC}\) 跌回资本成本 \(r\)，分式分子与分母直接约分退化为 \(1 / r\)，此后再高的营收增速也不再增厚每股价值。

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

至于跨公司横比常用的 EV/EBITDA 倍数，更容易在重资产更新周期里制造“表面便宜”的假象（EBITDA 把折旧与摊销整块加回，默认机器厂房永远无需花钱更换：拿 5 年折旧的 AI 服务器集群［如 Amazon（AMZN）将部分服务器与网络设备折旧期由 6 年缩至 5 年］去跟轻资产浓缩液网络［如 Coca-Cola（KO）］或企业软件［如 Microsoft（MSFT）］比同一档 EV/EBITDA，相当于把每年必须吞噬大笔维持性资本开支的设备损耗白送成了股东自由现金流）。[^amzn-fy25]，[^ko-fy25]，[^msft-fy26]

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Investment Management，关于 NOPAT、ROIIC 与稳态估值倍数恒等式的推导。

[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 部分服务器与网络设备折旧年限缩短至 5 年。

[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000002134426000016/ko-20251231.htm)，浓缩液轻资产模式与资本开支强度对照。

[^msft-fy26]: Microsoft Corporation，[FY2026 业绩与财务报表（Form 8-K EX-99.1）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，截至 2026-06-30。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-multiple-trap) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/value-composition-staged-discount-multiples.md)

<!-- Generated from published notebook Markdown. -->
