# 浮存金：先收钱的循环负债池

NB-N08 · 保险业：浮存金、综合成本率与准备金 · 修订于 2026-11-28

普通企业借钱扩张要付利息，到期还得还本；保险公司却能先从成千上万名投保人手里收进保费，把钱投入债券等生息资产（受监管风险资本金 RBC 约束，险企投资组合通常以固定收益为主，大幅配置股票的 Berkshire Hathaway 属于少数），等到日后出险再赔付。Berkshire Hathaway（BRK.A／BRK.B）在 2025 年末手里握着约 **1,760 亿美元**保险浮存金，当年不但一分钱利息没付，还从承保端净赚 94.6 亿美元税前利润，再叠加 125.1 亿美元税后保险投资收益。[^brk]

前序主线[《客户、产品与收费方式》](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/#nb-d01-finance-flow)和[《收入增长与市场预期》](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/#nb-d02-fin-revenue)已经立住了保险账本的底线：签单保费要随保障期分摊确认，收进来的钱同时挂着巨额未来赔付负债。作为独立行业深潜专题，本篇拆解保险业独有的四套核心机制：**浮存金成本、综合成本率拆解、长短尾准备金周期，以及为何保险估值要盯 `P/B` 与 `ROE`**。

保险业常说的**浮存金（Float）**，既属于负债而不属于股东自有资本，又因为老保单赔付的同时源源不断有新保单续费进账，在稳健经营的险企账上呈现出类似“循环永续资金池”的特征。按照 BRK 2025 年报的定义，浮存金主体由**未付赔款及理赔费用准备金**、**未赚保费**与寿险／年金给付负债构成，再减去应收保费、应收再保险赔款及递延保单获取成本（DAC）。[^brk] 需要划清子行业边界：下文围绕综合成本率、巨灾赔付率与准备金开发三角的分析，主要适用于**财产与意外险（P&C）及再保险公司**；寿险／年金公司重在利差管理、久期匹配与退保挤兑，健康险则盯紧医疗赔付率（MLR），不能混用同一套财险标尺。

保险双引擎闭环：先收保费沉淀浮存金，承保决定资金成本（BRK 2025）

承保盈利 94.6 亿 ÷ 平均浮存金 1,735 亿 ≈ 负 5.5% 资金成本

投保人预缴

先收保费、后赔付

浮存金负债池

1,760 亿美元

未付赔款＋未赚保费

承保利润（成本 −5.5%）

税前 94.6 亿美元

保险投资收益

税后 125.1 亿美元

**数据来自 BRK FY2025 Form 10-K（K-35、K-40）。平均浮存金取 2024 年末 1,710 亿与 2025 年末 1,760 亿均值 1,735 亿美元；一旦综合成本率突破 100%，浮存金成本即转正。**

看懂浮存金，千万不要把它误解成“白捡的无风险杠杆”。这笔钱到底便不便宜、安不安全，完全取决于**承保结果**与**留存稳定性**两条底线。浮存金成本由税前承保盈亏除以平均浮存金衡量；只有当综合成本率长期压在 100% 以下时，它才变成负成本资金（以 BRK 2025 为例，税前承保盈利 94.6 亿美元除以 2024—2025 年末浮存金均值 1,735 亿美元，对应约 −5.5% 的负成本；同期 Chubb 账上未付赔款准备金 880.2 亿加未赚保费 262.8 亿支撑起 1,687 亿美元投资资产，在 85.7% 综合成本率下实现承保与投资双轮盈利。反过来，如果一家公司为冲规模乱降价、把综合成本率做到 105%，浮存金成本便转为正值（实际资金成本还取决于已赚保费与浮存金之比），且随时可能因客户流失或集中理赔骤然缩水）。[^cb]

[^brk]: [Berkshire Hathaway Inc. FY2025 Form 10-K — Insurance Underwriting, Investment Income and Float](https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm)。年度截至 2025-12-31；K-35–K-40：2025 年末浮存金约 1,760 亿（2024 年末 1,710 亿）、税前承保盈利 94.6 亿（GEICO 68.2 亿／84.7% CR、BH Primary 7.9 亿／95.8% CR、BHRG 18.5 亿含追溯再保 −10.7 亿）、税后保险投资收益 125.1 亿及浮存金定义。

[^cb]: [Chubb Limited 2025 Annual Report — Financial Highlights, Combined Ratio and Balance Sheet](https://www.chubb.com/content/dam/annual-corporate-governance/2026/a-chubb-limited/chubb-limited-annual-report-2025.pdf)。2025 年度；p4、p44、p97：净签单 548.4 亿、净已赚 530.1 亿、P&C 综合成本率 85.7%（赔付 59.1%、获客 18.6%、行政 8.0%；巨灾 6.3%、PPD −2.5%、CAY ex-Cat 81.9%）、P&C 承保利润 65.0 亿、税前投资收益 64.7 亿、总投资 1,687 亿、未付赔款 880.2 亿、未赚保费 262.8 亿、股东权益 737.6 亿、BVPS 188.59（剔 AOCI 201.31）、ROE 15.0%、核心 ROTE 20.5%。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/industry-insurance-float/#nb-n08-float) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/industry-insurance-float.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/industry-insurance-float.md)

<!-- Generated from published notebook Markdown. -->
