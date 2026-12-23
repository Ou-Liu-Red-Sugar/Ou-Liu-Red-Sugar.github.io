# 报价、盘口与流动性

NB-B02 · 报价、订单与实际成交 · 修订于 2026-11-28

[《指数、基金与 ETF》](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-trading)里默认那 10,000 美元按一个价格买到了 VOO；真到下单那一刻，实际成交价取决于市场上此刻有谁愿意接手、愿意出什么价。2015 年 8 月 24 日美股开盘后几分钟里，同样跟踪 S&P 500 的 iShares Core S&P 500 ETF（IVV）成交价一度跌穿前日收盘 20% 以上，而按成分股实时价估算的 SPDR S&P 500 ETF Trust（SPY）净值最多只跌约 8%，9:43 左右 IVV 便恢复到与其他 S&P 500 产品一致的价位。[^aug24]

同一组股票，开盘几分钟里的最低点

2015 年 8 月 24 日 · 相对前一交易日收盘

2015 年 8 月 24 日开盘后几分钟，相对 8 月 21 日收盘：按成分股实时成交价计算的 SPY 净值最多下跌约 8%；SPY 在 9:30 开盘时低 5.2%，9:35 最低低 7.8%；IVV 最低时低 20% 以上，9:43 左右回到与其他 S&P 500 产品一致的价格。

**三者都对应 S&P 500 的成分股。IVV 的数值按研究说明的“超过 20%”以 20% 绘出；SPY 净值按成分股的实时成交价计算。**

成分股没有跌掉五分之一，卖出 IVV 的人却可能按这个低价成交。SEC 工作人员的研究说明记录了当时并存的两个条件：开盘后大量对前日价格不敏感的卖单涌入，与此同时，ETP 最优报价附近的可见挂单比平时少了九成以上（挂单数量按最优报价及其 19 美分以内的报价深度，与 7 月 27 日至 8 月 21 日对照期比较；ETP 指 ETF 等交易所交易产品。研究说明仅提供数据，不对当天波动原因下结论）。[^aug24] 卖盘汹涌而买方报价稀薄时，成交价就可能顺着挂单一路往下滑。

打开行情软件，屏幕上除了走势线，还有三个核心字段：Last 是最近一笔已完成的成交价；Bid 是当前买方报出的最高买价，Ask 是卖方报出的最低卖价。想立刻成交，买入得看 Ask，卖出得看 Bid。[^quotes]

Last、Bid 与 Ask 的位置（示意）

价格：美元／股

假设股票的最新成交价 Last 为 100.00；最优买价 Bid 为 99.98，买方在这一档愿意买入 100 股；最优卖价 Ask 为 100.02，卖方在这一档愿意卖出 100 股。买卖价差为 0.04。

**立即卖出** ：先看 Bid，买方最多出到 99.98 **立即买入** ：先看 Ask，卖方最少要 100.02

Last 只记录过去，定不了下一笔买卖的价格；8 月 24 日开盘前 IVV 的昨收价，同样说明不了几分钟后卖出能拿到多少。把最优档往外展开，还能看到各价位挂着的数量，合起来叫**订单簿**（盘口）。能否很快按接近眼前报价完成一定数量的买卖，衡量的是**流动性**；实际成交价偏离下单参照价的那截差距叫**滑点**——盘口越薄、下单越大，就越可能一路吃到更远档位。

读盘口时要把价格、数量和时点一起看：成交量记录的是已经成交的股数，市场深度反映的是此刻各档可见挂单；即使某价位正挂着大额买单，下一秒也可能成交、修改或撤回，不能据此断定价格一定守得住（可见盘口覆盖范围取决于行情源；单一场所深度不等于全市场总量，隐藏或储备单也未必显示，行情延迟时页面档位可能已变化）。[^quotes]

[^aug24]: SEC Division of Trading and Markets 分析与研究办公室工作人员，[Research Note: Equity Market Volatility on August 24, 2015](https://www.sec.gov/marketstructure/research/equity_market_volatility.pdf)，2015 年 12 月，PDF 第 1、3–5 页摘要（SPY 开盘与最低价、SPY 净值、开盘成交量与报价深度、市价单在 NYSE Arca 重新开盘竞价中的占比）与第 16 页（IVV 最低价及 9:43 前后恢复）。研究说明只提供数据，不对当天波动的原因作出结论。

[^quotes]: [Nasdaq：Why Real-Time Data Matters When Trading Stocks](https://www.nasdaq.com/articles/why-real-time-data-matters-when-trading-stocks)，2024-03-25，Last、Bid、Ask、Size 和 Trading Volume。正文数值盘口为独立构造的简化模型。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/quotes-orders-execution/#nb-b02-quotes) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/quotes-orders-execution.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/quotes-orders-execution.md)

<!-- Generated from published notebook Markdown. -->
