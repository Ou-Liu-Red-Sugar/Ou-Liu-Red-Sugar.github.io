# 成交对手、交易成本与交收

NB-B02 · 报价、订单与实际成交 · 修订于 2026-11-28

订单经券商送出后，对手方未必是另一位同时按键的散户：除了进交易所撮合，也可能交给持续双边报价的**做市商**（例如 Citadel Securities）在场外承接，买卖价差用来覆盖做市商的库存波动与运营成本。[^makers]

一笔订单可能经过的路径

我们的订单先交给券商；券商可以把订单送进交易所，与其他投资者的挂单成交，也可能交给做市商在场外执行，由做市商承接这笔交易。

因此，一笔交易的真实成本由两部分组成：藏在成交价里的**隐含成本**（买卖价差 + 逐档滑点），以及按账户另收的**显性成本**（佣金、规费与特定市场税费）。在今天主流美股线上券商普遍实行零佣金或极低佣金后，高流动大盘股的常态买卖价差常仅 0.01%–0.05%，显性支出反倒主要来自非美市场的印花税（如港股、A 股卖出印花税）、期权按张收费及跨境换汇点差。回到前面市价买入 300 股的例子，拆开来看非常直观：

真实成交成本 = 隐含价差与滑点 + 显性佣金规费

市价买入 300 股例 · 报价中点 100.00 美元

报价中点基准

100.00 美元

99.98 / 100.02

  ＋

隐含成本（藏在成交价）

0.04 × 300 ＝ 12 美元

半价差 0.02 ＋ 滑点 0.02

  ＋

显性费用（账单列示）

佣金 ＋ 交易规费

美股多零佣 · 跨境看印花税换汇

**拆单或限价单可收紧隐含成本，代价是可能漏单；2015-08-24 低位卖出 IVV 承担的巨大偏离，即便几分钟后恢复也无法追回。**

订单成交后，证券与资金的正式交付还要经过**交收**。美国多数证券采用 T+1 交收周期（交易日后下一个营业日），卖款记账、交收可用与转出银行是三个不同的时间节点：[^settlement]

周五卖出 300 股，T+1 交收

周五成交卖出 300 股，卖款记入交易记录但尚未交收；周六、周日不是营业日；下一个营业日周一完成交收，证券交付给买方，卖款成为已交收资金；之后可以申请把已交收资金转入银行，可交易余额与可提款余额按券商规则分别计算。

T+1 管的是交收日，与美股当日买卖的回转交易互不冲突；至于能否立刻动用未交收卖款买别的股票或提现，取决于账户类型与券商规则（现金账户用已交收资金当日买卖，与用未交收卖款买入新股并在付款交收前卖出，受不同付款限制；可交易余额与可提款余额也分别核算。本节仅指美国通常证券交易，其他市场按当地规则执行）。[^settlement]，[^cash-account]

有了实际成交价、交易成本与资金交收起点，回报计算才算脚踏实地。下一篇[《复利、通胀与机会成本》](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/)接着看回报怎样跨年滚动，又要扣掉哪些购买力折损。

[^makers]: [Citadel Securities：Equities](https://www.citadelsecurities.com/what-we-do/equities/)，股票、ETF 与做市业务；[SEC：Market Centers — Buying and Selling Stock](https://www.sec.gov/answers/market.htm)，订单经券商送往交易所或做市商执行的说明。

[^settlement]: [SEC：New “T+1” Settlement Cycle – What Investors Need To Know](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/new-t1-settlement-cycle-what-investors-need-know-investor-bulletin)，2024-03-27，What is Settlement?。这里采用美国通常证券交易的交收周期，不推广到所有市场。

[^cash-account]: [Fidelity：About Your Account](https://www.fidelity.com/trading/faqs-about-account) 与 [Trading Restrictions](https://www.fidelity.com/trading/faqs-trading-restrictions)，现金账户已交收资金、可交易与可提款余额的不同用途。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/quotes-orders-execution/#nb-b02-settlement) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/quotes-orders-execution.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/quotes-orders-execution.md)

<!-- Generated from published notebook Markdown. -->
