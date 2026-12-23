# 交易载体与对应权益

NB-S01 · 股票、公司与股价 · 修订于 2026-11-26

有时，同一家公司的权益还会以不同证券形式挂在不同市场。除了在本国交易所直接交易普通股，存托银行也可以依托托管的境外股票，在另一个市场发行存托凭证；买下这些凭证，持有人就取得了与底层托管股份对应的权益。

在美国市场上，这类证券通常称为美国存托凭证（ADR）。以 SK hynix（韩国普通股：000660）为例，美国市场上的 SKHY 是对应其普通股的存托证券（ADR 指存托凭证，ADS 指凭证所代表的美国存托股份额，两种称呼常通用；本文按每份 SKHY 对应十分之一股韩国普通股换算）。虽然交易代码和市场不同，两者仍通过具体的股份对应关系联系在一起。[^adr]，[^skhy]

有了这层对应关系，我们就可以把两个市场的价格换算后再比较。Interactive Brokers（IBKR）在 2026 年 7 月 16 日记录过这样一个实例，下图先按每份 SKHY 对应的股数换算，再换成美元：[^skhy-price]

把韩国普通股价格换算到每份 SKHY

2026 年 7 月 16 日

**1,830,000 韩元** 韩国普通股前次收盘价，每股

每份 SKHY 对应十分之一股韩国普通股，每股价格乘以十分之一，得到 183,000 韩元。

**183,000 韩元** 每份 SKHY 对应的韩股价值

按 1 美元兑 1,480 韩元换算，183,000 韩元约合 123.65 美元。

**123.65 美元** 换算后的每份价格

同一天，SKHY 的盘中价格是 160.69 美元，比换算价格 123.65 美元高出 37.04 美元，约 30%。

**韩股取前次收盘价，SKHY 为美股盘中价，除交易时差外，ADR 创设额度受限、外资准入与跨境融券套利壁垒也会导致两地长期存在明显溢价；该价差不代表同一时点可直接兑现的套利收益。**

统一股数和币种以后，SKHY 当时的盘中价格比韩国普通股前一次收盘价高出约 30%。因此，即使已经认出了同一家公司，我们也还要看看通过什么证券、在哪个市场买入，会付出怎样的价格。

证券权益的记录方式也在变化。比如美国证券存管机构 DTC 在 2025 年 12 月 11 日公布了一项代币化试点方案，提出用区块链上的代币记录和转移证券权益（本方案记录的是参与者对 DTC 托管证券的权益；底层证券仍登记在其名义持有人 Cede & Co. 名下，适用的法律框架不因记录形式改变）。理解这项方案时，我们仍要看代币记录的是谁对哪些证券的权益。[^dtc]

同一家公司的股份还可能分成不同类别，附带不同的权利；公司发行新股和股东之间转手，资金的去向也不一样。下一篇[《股票的类型、发行与交易形式》](https://ou-liu-red-sugar.github.io/zh/notebook/stock-types-issuance-trading/)就从这些差别讲起。

[^adr]: [SEC：Investor Bulletin—American Depositary Receipts](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-88)，2012-08-17，What is an ADR?。

[^skhy]: [Citi：SK hynix 存托项目资料](https://depositaryreceipts.citi.com/adr/guides/estfee.aspx?cusip=78392B206&pageId=15&subpageID=114)，代码 SKHY、普通股 ISIN KR7000660001 及每份对应十分之一股的比例。

[^skhy-price]: [IBKR：A Quick Primer on ADRs and SKHY](https://www.interactivebrokers.com/campus/traders-insight/ibkr-market-insights/although-economic-conditions-did-not-change-much-between-the-first-and-second-quarters-investors-were-far-more-bullish-in-the-second-quarter/)，Steve Sosnick，2026-07-16。本文采用其中的历史盘中报价、汇率与韩股前次收盘价作比较。

[^dtc]: [DTCC：Paving the Way to Tokenized DTC-Custodied Assets](https://www.dtcc.com/press-releases/2025/paving-the-way-to-tokenized-dtc-custodied-assets)，2025-12-11；[SEC 不采取执法行动函及所附 DTC 申请](https://www.sec.gov/files/tm/no-action/dtc-nal-121125.pdf)，第 2–3 页及附件 PDF 第 14 页有关权益记录与法律框架的说明。本文采用该次公开方案。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/#nb-s01-instruments) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/stocks-company-price.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/stocks-company-price.md)

<!-- Generated from published notebook Markdown. -->
