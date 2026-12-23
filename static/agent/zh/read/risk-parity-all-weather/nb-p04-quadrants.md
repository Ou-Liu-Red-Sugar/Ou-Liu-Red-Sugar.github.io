# 增长 × 通胀四象限与全天候制衡

NB-P04 · 风险平价与全天候配置 · 修订于 2026-11-26

1996 年，Ray Dalio 与桥水基金（Bridgewater Associates）合伙人给他的家族信托设计了一套不依赖宏观预测的被动配置——**全天候**（All Weather）。桥水在 2012 年发布的官方白皮书里把这套思路归结为一张 2×2 地图：资产价格已经反映了市场对未来经济的一致预期，真正推动大类资产剧烈重定价的是**相对预期的意外**，而所有宏观意外大致落在**经济增长**（超预期／低于预期）与**通胀**（超预期／低于预期）四个象限里。[^bridgewater-aw]

全天候做法给这四个象限各分配 **25% 的风险预算**，而不是各分 25% 的资金：

全天候四象限：按“相对预期的意外”均摊 25% 风险预算

来源框架：Bridgewater Associates《The All Weather Story》（1996 / 2012）

全天候四个宏观象限及各 25% 风险预算对应资产：一、增长超预期（25% 风险）：受益资产为股票、大宗商品、企业信用债，经济扩张带动企业盈利与原料需求上升。二、增长低于预期（25% 风险）：受益资产为名义国债、通胀挂钩债 TIPS，衰退担忧促使央行降息、避险资金压低收益率推升债价。三、通胀超预期（25% 风险）：受益资产为通胀挂钩债 TIPS、大宗商品、实物黄金，物价上行直接推高商品价格并按 CPI 调高 TIPS 本金。四、通胀低于预期（25% 风险）：受益资产为股票、名义国债，通胀回落压低贴现率并扩张估值，同时提升固定名义票息的实际购买力。

**区分点在于相对市场预期的“意外”而非绝对高低；同一资产可同时覆盖两个相邻象限（如名义国债对应增长走弱与通胀降温）。**

这里需要把**美国通胀保护国债**（TIPS，常见载体为 iShares TIPS Bond ETF，TIP）的机制看清。按照美国财政部 TreasuryDirect 与 TIP 摘要招募说明书的规则，TIPS 的本金按非季调消费者物价指数（CPI-U）逐月上调，固定实际票息率乘在调整后本金上付息，到期按调整后本金与原始面值较高者兑付。[^tips-td]，[^tip-pros] 也就是说，TIPS 能保护投资者抵御**意外通胀**，但二级市场价格依然随**实际利率**（名义利率减去通胀预期）反向波动（2022 年美国通胀高企的同时，美联储把实际利率从负值大幅拉升至正值，导致长久期 TIPS 的久期跌价超过 CPI 本金上调，全年 TIP 含分红总回报仍为 −12.3%，仅比同期名义中长债 IEF 的 −15.2% 少跌约 2.9 个百分点；真正录得正收益的是直接挂钩能源与原材料的商品期货基金 DBC，全年涨 +19.3%）。[^rp-data]

[^bridgewater-aw]: Bridgewater Associates，[The All Weather Story](https://www.bridgewater.com/resources/all-weather-story.pdf)，2012，记录 1996 年全天候策略创立背景与增长／通胀四象限各 25% 风险预算映射。

[^tips-td]: U.S. Department of the Treasury（TreasuryDirect），[Treasury Inflation-Protected Securities（TIPS）](https://treasurydirect.gov/marketable-securities/tips/)，TIPS 本金按 CPI-U 调整、固定实际票息率与到期面值底线说明，2026-11-26 查阅。

[^tip-pros]: BlackRock iShares，[iShares TIPS Bond ETF（TIP）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1100663/000119312526081826/d191245d497k.htm)，SEC Form 497K（2026-02-27），年费率 0.18%，CPI 本金调整与实际利率久期风险说明。

[^rp-data]: [Yahoo Finance：风险平价跨资产长周期历史行情](https://finance.yahoo.com/quote/IEF/history/)，2026-11-26 读取 2010-12-20 至 2026-01-09 共 3,787 个交易日的 SPY、IEF、TLT、TIP、GLD、DBC、BIL 及 2019-12-13 起的 RPAR 调整后收盘价。完整复算数列见[风险平价日频数据](https://ou-liu-red-sugar.github.io/notebook/risk-parity/risk-parity-daily.csv)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/risk-parity-all-weather/#nb-p04-quadrants) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/risk-parity-all-weather.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/risk-parity-all-weather.md)

<!-- Generated from published notebook Markdown. -->
