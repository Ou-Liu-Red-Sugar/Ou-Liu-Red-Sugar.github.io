# 分阶段折现率

NB-F03 · 价值构成、分阶段折现率与倍数反推 · 修订于 2026-12-24

若前后两年的折现率不同，第二年末收到的款项要经过两次折现。只用第二年的利率折两次，连第一年的资金成本也一起换掉了。

第二年收回的 100 元，今天值多少？

**第 2 年末** 收回现金 **100 元**

**第 1 年末** 100 ÷ 1.08 **92.59 元**

**今天** 100 ÷ 1.08² **85.73 元**

**第 2 年末** 收回现金 **100 元**

**第 1 年末** 100 ÷ 1.10 **90.91 元**

**今天** 100 ÷ 1.10 ÷ 1.08 **84.18 元**

**先按第二年的折现率折回第一年末，再按第一年的折现率折回今天。两年的利率都是算例假设。**

折现率该怎么选，得先看这笔钱归谁。在调整现值法（APV）里，我们先假定公司没有负债，用无杠杆资本成本 \(k_u\) 折现经营现金流。利息抵税的好处和财务困境的代价另算。[^apv]

下面的练习把 \(k_u\) 写成无风险利率 \(r_f\) 加上一笔风险补偿，即 \(k_u = r_f + \lambda_u \cdot \mathrm{ERP}\)。其中 ERP 代表股权风险溢价，\(\lambda_u\) 用来调节经营资产对市场风险的敏感程度。我们把 ERP 设为 3.92%，可以单独改变 \(\lambda_u\)，看看远期现金流的现值会变多少。这两个参数都是练习的输入。优势期内使用滑块选定的无风险利率，进入稳定期后，练习把这一利率的上限设为 4.5%。

回到前一篇机房的例子。若只因交付推迟就少算了两个月的服务费，接下来又提高折现率来反映同一笔损失，估值便会重复扣减。我们得先看合同到期日有没有变，再讨论回款时间和风险各自影响多少。

互动推演：折现率、增量 ROIIC 与三层价值

拖动参数观察 EV/NOPAT 与终值现值占比

近端无风险 r_f4.5%

经营风险 λ_u0.85

增量 ROIIC30%

优势期增速 g14%

竞争优势持续年限 T_c8 年

资本成本 k_u **7.83%**

再投资率 b **47%**

EV/NOPAT **25.7×**

*存量底座 44%*
      *优势再投 43%*
      *13%*

存量底座 优势再投 稳态超额

基期 10 元 EV **292.7 元**

终值现值占 EV **81%**

稳态 g / ROIIC **2.5% / 12%**

增量 ROIIC 跑赢 k_u +22.2 pp：优势再投贡献 43% EV（稳态超额 13%），隐含 25.7×；终值现值占 EV 81%，对利率与 λ_u 敏感。

**基期 NOPAT = 10 元、ERP 3.92%，按存量底座、优势期再投资与稳态超额（ROIIC 12%）拆三层；切至“早期高成长”可见 b > 100%、当期 FCF 为负仍创造正价值。**

[^apv]: Aswath Damodaran，[The Adjusted Present Value Approach](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/apv.htm)，见 Value of Unlevered Firm 及后续两节。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-staged-discount) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/value-composition-staged-discount-multiples.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/value-composition-staged-discount-multiples.md)

<!-- Generated from published notebook Markdown. -->
