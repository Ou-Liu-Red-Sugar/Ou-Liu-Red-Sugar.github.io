# 半导体与硬件：生产、交付与使用

NB-D01 · 客户、产品与收费方式 · 修订于 2026-11-28

### 四层产业链的分工与交付单位 {#nb-d01-semiconductor-production}

AI 算力热潮里，大家常把云厂、芯片设计商、晶圆代工厂和光刻机厂商笼统归为“算力板块”，但它们卖的东西、面对的买方和资本密度完全不在同一层。NVIDIA（NVDA）交付的对象既可能是单颗 GPU，也可能是包含 8 颗芯片、CPU、高速互联与网络模块的整台系统或整柜方案，且大量产品先卖给整机代工（ODM）与系统集成商，再装进云厂机房。[^nvda]

再往上游走，TSMC（TSM／2330）按客户图纸提供纯晶圆代工与 CoWoS 先进封装，自己承担数百亿美元的建厂与折旧；ASML Holding（ASML）则向晶圆厂交付光刻系统并赚取装机后的长期升级与维保费。每一层的统计单位与验收节点都不同（TSM 为美股存托凭证代码，2330 为台湾上市普通股代码；TSMC 公开出货以 12 英寸等效晶圆汇总，不代表所有客户都按单一晶圆价结算。ASML 成熟设备满足工厂验收条件后可在交付时确认收入，新产品则常需完成现场安装与现场验收）。[^tsmc]，[^tsm-20f]，[^asml]，[^asml-20f]

半导体与硬件：算力资本开支的四层产业链分工（2025/2026）

同一笔算力需求沿四层传导，严禁跨层重复加总

终端云厂

1,318 亿

AMZN 年 CapEx · 自研＋外购并行

设计 · NVDA

2,159 亿

数据中心 89.7% · 前 2 客户占 36%

代工 · TSM

3.81 万亿台币

HPC 58% · ≤7nm 74% · CapEx 409 亿美元

设备 · ASML

327 亿欧

新系统 74.9% · 装机服务 25.1%

**数据来自 AMZN 2025 10-K、NVDA FY2026 10-K、TSM 2025 20-F 与 ASML 2025 20-F。四家公司仅作产业链层级对照，不代表单一独占合同。**

### 从终端使用追到新增采购 {#nb-d01-semiconductor-demand}

沿着这张产业链往上核对需求时，有两个极易忽略的缓冲垫。第一，**旧代硬件会继续服役**。CoreWeave（CRWV）管理层在 2026 年 8 月业绩会上透露，公司新签了一份延续到 2029 年的 A100 算力合同。[^coreweave]下游算力需求抬升时，客户可以先压榨存量集群利用率，未必立刻全部转为新代芯片采购。

第二，**同一家云厂的预算会在外购与自研间动态切分**。AMZN 在 2026 年 4 月业绩稿里既披露了自研 Trainium 芯片的规模投用，也同步公布了 2026 年起增配更多 NVDA GPU 的计划。[^aws-gpu]Agent 读到上游券商上调产能预测时（如 KGI 在 2025 年 10 月报告中基于当时客户规划上调 2026 年 CoWoS 需求并预判 2027 年紧缺）[^kgi]，要把研报里的条件假设拆成三道核验清单：终端云厂预算切给目标公司的份额有没有变、先进封装产能有没有如期开出，以及交出去的机柜有没有顺利通电上架。

[^nvda]: [NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customer Concentration](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)。财年截至 2026-01-25；总营收 2,159 亿、数据中心 1,937 亿（89.7%）、毛利率 71.1%、前两大直接客户占总营收 22% 与 14% 及间接客户结构。

[^tsmc]: [TSMC 2025 Annual Report Website — About TSMC and Shareholder Letter](https://investor.tsmc.com/static/annualReports/2025/english/index.html)。2025 年度报告；纯晶圆代工模式与先进封装服务。

[^tsm-20f]: [TSMC FY2025 Form 20-F — Net Revenue by Platform, Technology and Capital Expenditures](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm)。年度截至 2025-12-31；总净营收 3.81 万亿新台币、HPC 占 58%、≤7nm 占晶圆收入 74%（3nm 24%、5nm 36%、7nm 14%）、2025 CapEx 409 亿美元及 2026 指引 520–560 亿美元。

[^asml]: [ASML — About the company](https://www.asml.com/en/company)。动态公司页面，读取于 2026-09-27；光刻系统、软件与服务概述。

[^asml-20f]: [ASML Holding N.V. FY2025 Form 20-F — Consolidated Statements of Operations and Revenue Policy](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm)。年度截至 2025-12-31；总净销售 326.7 亿欧元（新系统 244.7 亿占 74.9%，装机服务及现场选件 81.9 亿占 25.1%）及系统验收确认政策。

[^coreweave]: [CoreWeave Q2 2026 Earnings Call — Corrected Transcript](https://s205.q4cdn.com/133937190/files/doc_financials/2026/q2/CRWV-US-CORRECTED-TRANSCRIPT-CoreWeave-Q2-2026-Earnings-Call-11August2026.pdf)。2026-08-11；新签延续至 2029 年的 A100 算力合同。

[^aws-gpu]: [Amazon Q1 2026 Earnings Release — AI chip deployment highlights](https://s2.q4cdn.com/299287126/files/doc_earnings/2026/q1/earnings-result/AMZN-Q1-2026-Earnings-Release.pdf)。2026-04-29；AWS 自研 Trainium 与增配 NVIDIA GPU 部署并行。

[^kgi]: [KGI TSMC Company Update — 3Q25 preview: AI outlook has turned more promising](https://www.kgi.com.hk/en/-/media/files/kgishk/research-reports/tw-reports/tsmc_2330-tt_01102025e.pdf)。2025-10-01；上调 2026 年 CoWoS 需求与产能预测及 2027 年条件展望。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/#nb-d01-semiconductor-story) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/customers-products-pricing.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/customers-products-pricing.md)

<!-- Generated from published notebook Markdown. -->
