# 深度虚值期权：常态保费损耗与崩盘抄底现金

NB-P05 · 信用与尾部风险对冲 · 修订于 2026-11-27

如果保护对象聚焦在股市整体崩盘而非特定企业违约，另一条机构路线是**尾部风险期权对冲**（Tail-Risk Hedging）：长期把极小一笔年度预算（常见在组合的 1% 至 3.5%）持续滚动买入深度虚值股指看跌期权（例如行权价远低于市价 20% 至 30% 的 S&P 500 Put）。

这套策略在机构界长期存在分歧：支持方看重崩盘时的复利效应，反对方则把账算在常态保费损耗与慢熊路径上：

- **支持方（干火药与几何复利）**：Universa Investments 首席投资官 Mark Spitznagel（顾问为 Nassim Nicholas Taleb）主张把尾部期权放进整套组合评估长期复利，而非单独核算单腿盈亏。只要用大约 3% 的预算锁住极端崩盘，其余 97% 资金就能放心留在高长期回报的股票里，不必像 60/40 或 80/20 那样在十年牛市里常年把大量资金闲置在低收益债券上；真遇 2008 或 2020 年 3 月那种闪崩，深度虚值 Put 因价格暴跌叠加隐含波动率飙升涨出十几倍，正好在市场最恐慌时送来一笔现成的**抄底现金**（dry powder）。[^universa-2020]
- **反对方（波动率溢价与慢熊失血）**：AQR Capital Management 的 Roni Israelov（2018）与后续研究团队（2020—2022）用长周期数据指出了相反的现实约束：首先，股指看跌期权长期定价高于真实发生波动，买方持续支付**波动率风险溢价**，在 2011—2019 年那样的九年慢牛（SPY 涨 +206.6%）里，每年保费归零极难坚持；其次，期权存在**路径依赖**，遇到 2022 年那种耗时十个月、VIX 最高只有 36.45 的慢熊，深度虚值 Put 到期前往往涨不起来，保护效果既不如直接多留现金，也不如跨资产趋势策略。[^aqr-puts]，[^aqr-fastslow]，[^credit-data]

在下面的推演器里切换四种典型行情（极速闪崩、深度股灾、慢熊阴跌、常态慢牛），并调节股市跌幅与年度尾部预算，直观比较三种防御结构的净值落差：

尾部期权预算 vs 20% 短债缓冲（100,000 美元组合示意）

教学情景设定 · 对比不同下跌速度下的防御效果与低位再平衡弹性

股市年度变动 −35%

年度尾部 Put 预算 3%

假设 100,000 美元组合比较三种结构在四个教学情景下的表现（短债假设年息 3%）：一、极速闪崩（股市 −35%，3% Put 涨 12 倍）：100% 股票剩 65,000 美元（−35.0%），80/20 股债剩 72,600 美元（−27.4%），97% 股加 3% Put 剩 99,050 美元（−1.0%，其中期权变现 36,000 美元）。二、深度股灾（股市 −50%，3% Put 涨 18 倍）：100% 股票剩 50,000 美元，80/20 剩 60,600 美元，97/3 尾部对冲升至 102,500 美元（+2.5%）。三、慢熊阴跌（股市 −20%，3% Put 仅 1.5 倍）：100% 股票剩 80,000 美元，80/20 剩 84,600 美元（−15.4%），97/3 剩 82,100 美元（−17.9%，弱于短债缓冲）。四、常态慢牛（股市 +12%，Put 归零）：100% 股票 112,000 美元（+12.0%），80/20 为 110,200 美元（+10.2%），97/3 为 108,640 美元（+8.6%）。

**2020-03 极速闪崩示意：股市急跌 −35%、VIX 爆炸，深度虚值 Put 价值假设跳升 12 倍。**  单年理想化快照：若精准在低位兑现期权并满仓抄底，后续反弹 +40% 后净值可达 138,670 美元（纯股票为 91,000 美元）；此数未扣除崩盘前多年保费累计损耗及低位执行时点偏差。

**图示为单次危机年份的静态教学截面，未计入崩盘前 5–9 年连续展期的累计保费磨损，也未计入低位变现过早或踏空的择时风险；短债 3% 仅作正利率环境示意（2011–2015 与 2020–2021 年美债短端实际接近 0%）。**

切到“慢熊阴跌（−20%）”和“常态慢牛（+12%）”，可以看到深度虚值 Put 并非在所有下跌里都占便宜。当市场温和回撤或常年慢牛时，**不花保费、还能赚正利息的短债缓冲**（80/20）反而比持续扣血的期权对冲更省心；只有遇到极速、深度的恐慌崩盘，高凸性期权才会拉开压倒性差距——前提还是投资者在连续亏掉几年保费后没有中途放弃，且真在崩盘谷底敢把期权变现的现金买回股票。

[^universa-2020]: Mark Spitznagel（Universa Investments），[2020 年 8 月公开访谈记录](https://www.cnbc.com/2020/08/17/universas-mark-spitznagel-on-the-hedge-funds-4000percent-return.html)，关于极小预算配置尾部看跌期权、在崩盘时提供抄底现金并提升组合长期复利的公开说明，2026-11-26 查阅。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，The Journal of Alternative Investments，2018，实证检验保护性 Put 的波动率风险溢价与路径依赖局限。

[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020，对比直接买入深度虚值 Put 在极速闪崩与持续慢熊中的表现差异及长期保费损耗。

[^credit-data]: [Yahoo Finance：SPY、HYG、LQD、TLT、BIL 与 VIX 历史行情](https://finance.yahoo.com/quote/HYG/history/)，2026-11-26 读取 2007-06-01 至 2026-01-09 共 4,683 个交易日的调整后收盘价与 VIX 收盘价。完整复算数列见[信用与尾部风险日频数据](https://ou-liu-red-sugar.github.io/notebook/credit-tail/credit-tail-daily.csv)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/credit-tail-risk-hedging/#nb-p05-tail-puts) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/credit-tail-risk-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/credit-tail-risk-hedging.md)

<!-- Generated from published notebook Markdown. -->
