# 股价对应的增长要求

NB-D02 · 收入增长与市场预期 · 修订于 2026-11-28

事件合约只锁住一个季度；买股票时，更实用的做法是把眼前的股价倒推回收入要求，看看市场究竟在押注一份怎样的经营成绩单。设股价为 \(P\)、目标年度净利率为 \(m\)、股数为 \(N\)、市场愿意给出的前瞻市盈率为 \(M\)，由 \(\mathrm{EPS}=mR/N\) 可直接反推出所需每股收益与所需收入：

\[
\mathrm{EPS}_{\mathrm{要求}}=\frac{P}{M},\qquad
R_{\mathrm{要求}}=\frac{PN}{Mm}.
\]

这里换回 KO 全年数据演示。按公司调整后的可比口径，2025 全年净营收 480.62 亿美元、归属股东净利润 129.58 亿美元（净利率约 27.0%）、稀释加权平均股数 43.13 亿股。[^ko-base]借用 DBS 研报采用的 26 倍前瞻 PE 并将其明确限定在 2026 全年可比盈利上，就能沿四步反推出所需的收入底线：[^dbs]

从 KO 的股价反推 2026 年的收入要求

可比口径，美元

**78.76** 股价，2026 年 4 月 30 日收盘

股价 78.76 美元除以借用自 DBS 报告的 26 倍前瞻 PE，得到 2026 年所需的每股收益约 3.03 美元。

**3.03** 2026 年所需每股收益

每股收益乘以 43.13 亿股稀释加权平均股数，假设股数保持 2025 年水平，所需归属股东净利润约 130.7 亿美元。

**130.7 亿** 所需净利润

所需净利润除以约 27.0% 的净利率，假设保持 2025 年的比率，所需可比净营收约 484.6 亿美元。

**484.6 亿** 所需净营收

2025 年同口径净营收为 480.62 亿美元，所需净营收约 484.6 亿美元，需要增长约 0.8%。

**净利率按 2025 年可比口径计算：129.58 ÷ 480.62 ≈ 27.0%。股价为实际收盘价，PE、股数与净利率均为本篇设定的条件。**

只需改变 PE、净利率或股数中的任意一项条件，反推出来的收入增长要求就会大幅移动（DBS 报告未在该处完整界定其 forward PE 的盈利期间，本篇限定为 2026 全年可比口径，不用于复刻报告目标价；计算采用 129.58 ÷ 480.62 的精确净利率，股数维持 2025 年稀释加权平均股数）。在下方推演器里拖动滑块就能切身体会：单凭一个 78.76 美元的股价，解不出增长率、利润率与估值倍数三个未知数。

固定净利率与股数、只把 PE 从 26 倍压到 22 倍，KO 需要增长约 19.2% 才能托住当前股价；若市场给到 30 倍，哪怕收入回落约 12.6% 也能站稳。需特别注意两点现实边界：其一，这里展示的是纯代数敏感度，真实市场里市盈率与增速高度正向联动，收入下滑逾一成时估值通常会同步压缩而非逆势涨到 30 倍；其二，这套单年 `EPS × PE` 反推只适用于盈利稳定的成熟企业，对前置研发或尚未规模化盈利的成长股，须改用多期稳态利润率与现金流折现反推（见卷五[《价值构成、分阶段折现率与倍数反推》](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/)）。反推的价值是把不同估值假设对应的经营成绩单摊到桌面上，不用去猜唯一市场共识，交给前面拆过的销量、净价、渠道与留存证据逐条检验。

[^ko-base]: [The Coca-Cola Company — Fourth Quarter and Full Year 2025 Earnings Release](https://www.coca-colacompany.com/content/dam/corporate/us/en/media-center/Coca-Cola%20Q4%202025%20Earnings%20Release_Full%20Release_2.10.26.pdf)。2025 全年可比净营收 480.62 亿、归属股东可比净利 129.58 亿、稀释加权平均股数 43.13 亿股。

[^dbs]: [DBS US Equity Research — Coca-Cola: The world remains thirsty for Coke](https://www.dbs.com/content/article/pdf/US_clover/CocaCola.pdf)。2026-05-04 研报；2026-04-30 收盘价 78.76 美元与 26 倍前瞻 PE 参照。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/#nb-d02-price-in) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/revenue-growth-expectations.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/revenue-growth-expectations.md)

<!-- Generated from published notebook Markdown. -->
