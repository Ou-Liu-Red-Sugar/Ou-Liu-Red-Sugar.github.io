# 卖空机制、利息回扣与净回报拆解

NB-P02 · 股票多空与市场中性 · 修订于 2026-11-26

纸面算出的多空价差，离账户最终能落袋的净回报，还隔着一整套融券与资金结算账本。

按照 SEC Investor.gov 与 Interactive Brokers（IBKR）的规则说明，卖空股票必须通过保证金账户向券商借入股份再卖出（券源来自券商库存、其他融资客户或机构出借方）。[^sec-short]，[^ibkr-int] 这里有一个常见误解：以为“自有 100,000 美元买完多头，再空出 100,000 美元股票拿到现金，就能顺手拿这笔现金再去加买股票”。实际上，**卖空成交所得的现金必须留给股票出借方作抵押品**，以担保将来归还股票，不能直接拿来顶替新买单的保证金要求。[^ibkr-int]

与此同时，这笔留作抵押的卖空现金与账户里的自有现金并不会白白闲着。出借方把现金抵押拿去赚取短期无风险利率后，机构主经纪商及部分券商（例如 IBKR）会把其中一部分作为**卖空所得利息**（Short Sales Proceeds Interest，俗称 Short Rebate）返还给卖空方，再扣除年化**借券费**（Borrow Fee），轧差记入净融券利息（不少面向散户的券商不向个人返还这笔利息回扣）。[^ibkr-fee] 在利率较高的环境里，自有现金与空头抵押回扣能给市场中性策略贡献一笔可观的基础收益。

借券费的差别则很悬殊。流动性充沛、出借库存庞大的“普通抵押股”（General Collateral，如 Apple，AAPL）借券费率往往很低；而市场上争相做空、可借股数紧缺的“难借股”（Hard-to-Borrow），借券费会直接吞掉全部选股利润（IBKR 融券台 2025 年 6 月 18 日文章记录：当时 Beyond Meat（BYND）可借利用率接近 100%，客户需支付年化 54% 的借券费；2024 年 11 月在股价变动不大的情况下，BYND 借券费率更曾在三天内从 34% 跃升至 195%。借券费按日历日计收、每日浮动，开仓时 1% 的费率在挤仓期间随时可能涨到 100%，空头持有期间必须按新费率继续支付）。此外，空头持有期间若标的派发股息，借股方还必须向出借人补付等额的**分红补偿**（Dividend-in-Lieu）。[^ibkr-borrow]，[^sec-short]

把所有收支合在一起，一套市场中性组合的完整净回报可以写成：

\[
\text{净回报}=\text{多空选股价差}+\text{现金与空头抵押利息回扣}-\text{融资借入利息}-\text{借券费}-\text{净分红支出}-\text{交易与冲击成本}.
\]

下面用一笔 100,000 美元自有权益、做 100/100 市场中性（多头 100,000 美元涨 8%、空头 100,000 美元涨 2%，选股毛价差都是 +6.0%）的简化年度算例，对比空头落在“易借股”与“难借股”上的最终结果：

同样的 +6.0% 选股价差，借券费怎样改写最终净回报（示意）

100,000 美元权益 · 100/100 市场中性 · 假设利息回扣 4.0%

100,000 美元权益执行 100/100 市场中性策略的年度回报拆解示意（多头 +8%、空头 +2%，毛选股价差均为 +6.0%，空头抵押与现金利息回扣 +4.0%，净分红与交易成本合计 −1.0%）：情景一、空头为普通易借股（借券费率 0.5%）：+6.0% + 4.0% − 0.5% − 1.0% = 净回报 +8.5%（+8,500 美元）。情景二、空头为热门难借股（借券费率 12.0%）：+6.0% + 4.0% − 12.0% − 1.0% = 净回报 −3.0%（−3,000 美元）。

**数字为高利率环境下的 100/100 教学设定（+4.0% 回扣仅在正利率且券商返息时成立，零利率期或多数零售账户接近 0%；−1.0% 代表空头股息高于多头时的净股息差叠加调仓冲击；若总敞口扩至 150/150 等加杠杆档位，多头超出 100% 部分还须扣除明显高于回扣率的融资借入利息）。**

明明两笔策略都看对了 6 个百分点的相对强弱，只因空头标的换成了筹码紧张的难借股，账户就从盈利 +8.5% 直接跌成亏损 −3.0%。市场里人尽皆知的差公司，看空共识往往早已体现在高昂的借券费里。

[^sec-short]: SEC Investor.gov，[Investor Bulletin: An Introduction to Short Sales](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-51)，2026-09-09 更新，借股卖出、分红补偿、保证金要求与无限亏损不对称性。

[^ibkr-int]: Interactive Brokers FAQ，[What is the difference between USD Debit Interest and USD Net Short Stock Interest?](https://www.interactivebrokers.com/support/faq/content/difference-between-usd-debit-interest-41559475)，卖空所得现金必须充当出借方抵押品、不可直接顶替新买单保证金，以及净融券利息的轧差列示。

[^ibkr-fee]: Interactive Brokers FAQ，[What is the Fee Rate?](https://www.interactivebrokers.com/support/faq/content/fee-rate-28221944)，借券费率与 Short Sales Proceeds Interest 回扣机制及零售券商差异。

[^ibkr-borrow]: Interactive Brokers Securities Lending Desk，[The Risks of Shorting Series, Part II: Borrow Fees](https://www.interactivebrokers.com/campus/traders-insight/securities/short-selling/the-risks-of-shorting-series-part-ii-borrow-fees/)，2025-06-18，普通抵押股（AAPL）与难借股（BYND 54% 及 2024 年 11 月三日内 34%→195%）的浮动费率实证。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/long-short-market-neutral/#nb-p02-economics) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/long-short-market-neutral.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/long-short-market-neutral.md)

<!-- Generated from published notebook Markdown. -->
