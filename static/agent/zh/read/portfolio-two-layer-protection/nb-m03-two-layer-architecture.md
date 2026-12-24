# 持仓安排与合约保护

NB-M03 · 组合共同暴露、共因上限与两层防线 · 修订于 2026-12-24

上篇的账户买了两只股票，一家公司经营机房，另一家给它送设备。如果推迟的是同一个客户的项目，两家公司都可能晚收钱。多买一只股票，反倒让更多的钱系在了同一笔订单上。

我们可以少投一些，也可以保留持仓，另外买一份有期限的保护。[《投资组合：分散、多资产与风险制衡》](https://ou-liu-redsugar.com/zh/notebook/portfolio-diversification-hedging/)讨论过持续买入看跌期权的成本。这里把两种办法放回同一个账户，看看各自能防住什么。[^aqr-puts]，[^aqr-fastslow]

先看近期要付款的日子。若要拿卖股款去付账，股价同时下跌会迫使我们卖出更多股份。留一笔现金能减少被迫卖股的需要，手中股票仍会随市场涨跌。

要减轻手中股票的跌价损失，还得看仓位有多大，或者合约能补回多少。减少持股不需要付期权费，上涨时也少赚一些。买入看跌期权可以保留股票，但要付权利金，而且合约会到期。

两层组合保护

同一笔损失会牵动哪些钱？

共同风险

- 哪几家公司的回款都靠同一个项目？
- 这几笔持仓合计多少钱？

第一层 · 持仓与现金

限制合计投入，另留近期要用的钱，核对企业何时还债。

第二层 · 合约保护

对照标的、行权价、到期日和权利金。

若用期货，还要算期间补款。

**现金能付账，合约能补偿约定范围内的损失。两笔钱可用的时间未必相同。**

如果设备已经交货，供应商也收齐了钱，剩下的项目风险可能主要落在机房运营商身上。我们给几笔持仓合计设上限之前，得先查清它们到底还有哪些共同的风险。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。

[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/#nb-m03-two-layer-architecture) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/portfolio-two-layer-protection.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/portfolio-two-layer-protection.md)

<!-- Generated from published notebook Markdown. -->
