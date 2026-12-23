# 场内买卖与场外申赎

NB-V01 · 指数、基金与 ETF · 修订于 2026-11-28

净值说明每份基金值多少资产，而实际买进卖出付多少钱，取决于基金走的是哪条交易通道：场外共同基金直接向基金申赎，ETF 则在交易所挂牌撮合。[^fund-structure]

两种交易通道：场外共同基金 vs 场内 ETF

投资者

提交场外申请

  申购／赎回

基金／销售机构

汇总当日份额变动

  日终确认

收盘后按日终 NAV 成交

无场内溢折价 · 下单时未知价

投资者

输入市价／限价单

  券商下单

交易所对手方

二级市场实时撮合

  盘中成交

盘中实时市价即时成交

可能偏离 NAV · AP 压缩价差

**点击切换两种交易通道。并非所有场内交易基金都是 ETF；共同基金与 ETF 对应不同的对手方与定价时点。**

ETF 的市价由买卖盘撮合决定，一旦高出每份资产价值，同样的资金买到的底层资产就会变少：

同样 10,000 美元，按净值与按市价成交

每份资产价值均设为 10 美元

按净值成交：10,000 美元按每份净值 10 美元买入 1,000 份，这些份额对应的资产价值为 10,000 美元。

按市价成交：10,000 美元按市价 10.10 美元买入约 990 份，这些份额对应的资产价值约 9,901 美元，约 99 美元付给了 1% 的溢价。

**不计佣金、销售费用和买卖价差；溢价例中的资产价值为同一时点的估算。**

即便底层股票纹丝不动，只要 1% 的溢价随后收窄，多付的约 99 美元就会变成真实亏损。之所以主流 ETF 的溢折价通常不大，依靠的是授权参与商（AP）的申赎套利机制——切换下方按钮，看 AP 在溢价和折价时分别怎样行动：[^etf]

AP 怎样把份额与资产连起来

**场内投资者** 在交易所买卖份额

ETF 市价高于相应资产价值时，AP 在场内把新份额卖给投资者，收取成交款。

**AP** 授权参与商

AP 向基金交付规定的证券篮子，换取新的 ETF 份额。

**基金** 创设或赎回份额

**市价高于资产价值** ：AP 换取新份额再卖出，场内份额供给增加，市价向资产价值回落。

**场内投资者** 在交易所买卖份额

ETF 市价低于相应资产价值时，AP 在场内向投资者买入份额，支付成交款。

**AP** 授权参与商

AP 把买入的份额交回基金赎回，取得相应的证券篮子。

**基金** 创设或赎回份额

**市价低于资产价值** ：AP 场内买入再赎回，增加买入需求，赎回后份额减少，市价向资产价值回升。

**差价足以覆盖成本时，AP 才有动力这样交易。**

两条路径打通了份额与底层资产的互换，把市价拉回净值附近（图中采用实物申赎的简化路径，实际篮子也可能包含现金，部分产品使用现金申赎。正式 NAV 通常在日终计算，盘中例子用的是同期资产价值估算；海外市场休市、交易成本和对冲条件会影响套利空间，因此价差仍可能存在；像 VOO、SPY 这类高流动性本土宽基 ETF 常态折溢价通常仅在 0.01%–0.05% 以内，1% 以上明显偏离多出现在跨时区海外基金、冷门债券／主题产品或极端波动时段）。

[^fund-structure]: SEC Investor.gov，[Characteristics of Mutual Funds and Exchange-Traded Funds](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/characteristics-mutual-funds-exchange-traded-funds)，2025-04-29，份额买卖及定价；申请后定价的机制另见 SEC [共同基金定价规则背景说明](https://www.sec.gov/rules-regulations/2003/12/amendments-rules-governing-pricing-mutual-fund-shares)，只采用其对 forward pricing 的背景解释。

[^etf]: SEC Investor.gov，[Updated Investor Bulletin: Exchange-Traded Funds](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24)，2023-02-23，AP、大额申赎、证券篮子或现金与份额的交换。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-trading) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indices-funds-etfs.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indices-funds-etfs.md)

<!-- Generated from published notebook Markdown. -->
