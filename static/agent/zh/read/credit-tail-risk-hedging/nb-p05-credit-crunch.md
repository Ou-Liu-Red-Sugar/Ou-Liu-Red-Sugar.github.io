# 信用利差与三类完全不同的危机

NB-P05 · 信用与尾部风险对冲 · 修订于 2026-11-27

前几篇讨论的多资产分散、股票多空、全球宏观与风险平价，主要对付常规周期里的涨跌波动。可金融市场每隔十年左右总会出现一次流动性骤然干涸、企业借不到新钱、各类风险资产一起跳水的极端冲击。**信用与尾部风险对冲**（Credit & Tail-Risk Hedging）专门盯住分布最左端的罕见崩盘：平时愿意付出一笔有限且可预期的保费或息差，换取危机爆发时不成比例的**凸性赔付**（Convexity）。

不过，这种“买保险”的做法带有一道尖锐的现实权衡：真正暴赚的窗口极少，和平年份却长达五到十年。把信用利差、**信用违约互换**（CDS）与深度虚值看跌期权放进 2008、2020 与 2022 三段真实行情里对照，就能看清它什么时候雪中送炭、什么时候只会默默失血。

企业债券的收益率由两部分拼成：同期限无违约美国国债收益率，加上补偿企业可能还不起钱的**信用利差**（Credit Spread）。衡量美国信用市场松紧最常用的尺子，是 ICE BofA 美国高收益债期权调整利差（ICE BofA US High Yield OAS，FRED 序列 BAMLH0A0HYM2 剥离了提前赎回条款的影响，以百分点计价）。[^fred-hyoas] 经济顺景时，违约稀少、融资宽裕，高收益债利差常压在 3% 至 4% 一带；一旦银行收紧放贷、企业续借受阻，信用利差会成倍飙升，同时把高收益债（如 iShares iBoxx USD High Yield Corporate Bond ETF，HYG）、甚至投资级企业债（如 iShares iBoxx USD Investment Grade Corporate Bond ETF，LQD）和高负债股票一起拖下水。

同样是股市下跌超过 18%，**2008 金融危机**、**2020 疫情闪崩**与 **2022 加息慢熊**在信用利差和恐慌指数（VIX）上呈现出完全不同的结构：

三类下跌窗口对照：信用冻结、极速闪崩与利率慢熊

2008 金融危机（2007-10-09 至 2009-03-09）：HY OAS 峰值 21.82%、VIX 峰值 80.86、SPY −55.2%、HYG −32.9%、TLT +25.1%。

2020 疫情闪崩（23 个交易日）：HY OAS 峰值 10.87%、VIX 峰值 82.69、SPY −33.7%、HYG −21.9%、LQD 最深 −19.6%。

2022 加息慢熊：无系统性信用冻结、VIX 峰值 36.45、SPY 全年 −18.2%（最深 −24.1%）、HYG −11.0%、TLT −31.2%。

**点击切换三类下跌窗口。利差极值参照 ICE BofA US High Yield OAS。[查看完整日频数据](https://ou-liu-red-sugar.github.io/notebook/credit-tail/credit-tail-daily.csv)。**

这三张卡片解释了为何信用与尾部保护的回报高度挑“跌法”。2008 年和 2020 年 3 月，市场同时遭遇信用利差飙升（2008 年从 2.41% 冲到 21.82%、2020 年 20 个交易日内从 4.18% 冲到 10.87%）和 VIX 冲破 80，连投资级企业债 LQD 都在 2020 年 3 月盘中一度跌近两成。[^credit-data]，[^fred-hyoas] 到了 2022 年，压垮估值的推手是无风险利率飙升，企业违约没有失控，VIX 全年最高收盘只到 36.45，信用久期更短的 HYG（−11.0%）反而比 TLT（−31.2%）跌得更浅。

[^fred-hyoas]: ICE Data Indices / FRED，[ICE BofA US High Yield Index Option-Adjusted Spread（BAMLH0A0HYM2）](https://fred.stlouisfed.org/series/BAMLH0A0HYM2)，美国高收益企业债相对国债曲线的期权调整利差口径；全样本历史低点为 2007-06-01 的 2.41%，峰值分别为 2008-12-15 的 21.82% 与 2020-03-23 的 10.87%。

[^credit-data]: [Yahoo Finance：SPY、HYG、LQD、TLT、BIL 与 VIX 历史行情](https://finance.yahoo.com/quote/HYG/history/)，2026-11-26 读取 2007-06-01 至 2026-01-09 共 4,683 个交易日的调整后收盘价与 VIX 收盘价。完整复算数列见[信用与尾部风险日频数据](https://ou-liu-red-sugar.github.io/notebook/credit-tail/credit-tail-daily.csv)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/credit-tail-risk-hedging/#nb-p05-credit-crunch) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/credit-tail-risk-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/credit-tail-risk-hedging.md)

<!-- Generated from published notebook Markdown. -->
