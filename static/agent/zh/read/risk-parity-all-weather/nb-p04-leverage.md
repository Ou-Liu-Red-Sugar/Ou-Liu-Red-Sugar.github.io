# 为什么风险平价常借温和杠杆抬高债券权重

NB-P04 · 风险平价与全天候配置 · 修订于 2026-11-26

把股票、名义国债、TIPS 和大宗商品按历史波动倒数配进同一个无杠杆组合，马上会碰到一个现实难题。拿 2011 至 2020 年实测波动率（SPY 17.2%、DBC 16.0%、IEF 5.9%、TIP 5.4%）来算，四资产无杠杆风险平价的资金权重会自然落成：**12.2% SPY ＋ 13.2% DBC ＋ 35.7% IEF ＋ 38.9% TIP**。近四分之三的本金压在低波动债券上，整套组合的年化波动被压缩到仅 **4.6%**，十年年化回报只有 **+4.2%**（同期 60/40 波动 9.5%、年化 +10.5%）。[^rp-data]

如果一套组合波动极低、收益也跟着掉到接近定期存款，养老金和机构客户很难接受。AQR 基金的 Clifford Asness、Andrea Frazzini 与 Lasse Pedersen 在 2012 年《Financial Analysts Journal》发表的《Leverage Aversion and Risk Parity》里给出了理论解释：多数投资者因为制度限制或心理原因**厌恶杠杆**，为了追逐更高的目标收益，只能把大量本金挤进高波动股票，压低了股票的风险调整回报；相反，低波动债券虽然绝对收益不高，单位风险换来的超额回报（Sharpe 比率）往往更高。[^aqr-2012]

因此，机构风险平价往往采取两步走：先把四类资产按等风险配平，再对低波动的债券腿施加**温和杠杆**（常见在 1.5 至 2 倍总敞口区间），把整套组合的波动率抬回到接近 60/40 的水平。公开挂牌的 **RPAR Risk Parity ETF**（SEC Form 497K，2026 年 4 月 30 日）给出了很直观的现实样本：它的长期目标风险为 TIPS、全球股票、商品与黄金、美国国债各占 **25%**；落到资金端，则是 **35% 长期 TIPS ＋ 25% 全球股票 ＋ 25% 商品与黄金 ＋ 15% 超短美债作保证金抵押，再叠入 10 年期与超长期美债期货**，靠期货的保证金效率把美债名义敞口放大到超过 15%。[^rpar-pros]

从无杠杆等风险到温和杠杆的构造链条

权重示例取自 2011—2020 四资产实测波动倒数

三步构造链条：第一步、按波动倒数配平风险：SPY 12.2%、DBC 13.2%、IEF 35.7%、TIP 38.9%，近七成五资金落在债券上，组合年化波动压低至 4.6%、预期回报同步偏低。第二步、用国债期货施加温和杠杆：机构常通过 10 年期或超长期美债期货（如 RPAR 以 15% 短债作抵押叠加美债期货）将总敞口放至约 1.5 至 1.8 倍，使整体波动接近 60/40。第三步、净回报取决于融资差价：杠杆后净回报等于 L 倍组合回报减去 (L − 1) 倍融资利率，仅当组合收益率高于隐含融资利率时杠杆才放大正超额收益；一旦短期融资利率跃升超过债券收益，杠杆会转为负利差拖累。

**杠杆后的组合回报可写为 R_lev = L·R_RP − (L − 1)·r_fin；利率曲线倒挂或融资利差扩大时，正利差优势随之消失。**

[^rp-data]: [Yahoo Finance：风险平价跨资产长周期历史行情](https://finance.yahoo.com/quote/IEF/history/)，2026-11-26 读取 2010-12-20 至 2026-01-09 共 3,787 个交易日的 SPY、IEF、TLT、TIP、GLD、DBC、BIL 及 2019-12-13 起的 RPAR 调整后收盘价。完整复算数列见[风险平价日频数据](https://ou-liu-red-sugar.github.io/notebook/risk-parity/risk-parity-daily.csv)。

[^aqr-2012]: Clifford S. Asness, Andrea Frazzini & Lasse H. Pedersen，[Leverage Aversion and Risk Parity](https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/Leverage-Aversion-and-Risk-Parity.pdf)，Financial Analysts Journal 68(1)，2012，提出杠杆厌恶假说及 1926—2010 年杠杆风险平价的实证检验。

[^rpar-pros]: Tidal Investments LLC，[RPAR Risk Parity ETF（RPAR）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1742912/000199937126009444/rpar_497k-043026.htm)，SEC Form 497K（2026-04-30），四类资产各 25% 长期目标风险、35% 长期 TIPS / 25% 全球股票 / 25% 商品与黄金 / 15% 短债抵押叠加 10 年及超长期美债期货结构，年总费率 0.52%。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/risk-parity-all-weather/#nb-p04-leverage) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/risk-parity-all-weather.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/risk-parity-all-weather.md)

<!-- Generated from published notebook Markdown. -->
