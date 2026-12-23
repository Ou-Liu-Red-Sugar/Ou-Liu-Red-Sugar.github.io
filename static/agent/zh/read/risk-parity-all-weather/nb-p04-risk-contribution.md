# 资金权重与风险贡献的落差

NB-P04 · 风险平价与全天候配置 · 修订于 2026-11-26

[《全球宏观与跨资产配置》](https://ou-liu-red-sugar.github.io/zh/notebook/global-macro-cross-asset/)讲的是主动判断利率、通胀和汇率周期，再挑干净的工具顺势下注。如果一家家族信托或长期资金明确**放弃预测下一阶段是衰退还是通胀**，只想靠资产本身的结构相互抵销，走出来的就是另一条机构路线：**风险平价**（Risk Parity）与**全天候配置**（All Weather）。

这套方法从一条直觉起步：把 60% 资金放进股票、40% 放进国债，账面上像是稳妥的平衡组合，可因为股票的年化波动率常常是中长期国债的三倍左右，组合里超过九成的波动和亏损依然由股市决定。风险平价改按**风险贡献**分配资产权重，再通过温和杠杆把低波动组合的收益空间拉回合理水平——它把“要不要赌方向”换成了“能不能扛住相关性翻转和融资成本抬升”。

2005 年 9 月，PanAgora 资产管理公司的 Edward Qian 在白皮书《Risk Parity Portfolios》里正式提出“风险平价”这一名称。他用 1983 至 2004 年美股 Russell 1000（年化波动 15.1%）与美债 Lehman Aggregate（年化波动 4.6%、相关性 +0.20）算了一笔账：在一套标准的 60/40 组合里，股票虽然只占 60% 本金，却贡献了 **93%** 的组合方差风险，债券只贡献 **7%**；统计所有月度跌幅超过 2% 的亏损月份，其中 **95.6%** 的损失来自股票。[^qian-2005]

背后的算术来自 Euler 波动分解：组合总波动率 \(\sigma_p\) 可以精确拆成每一项资产的**风险贡献**之和：

\[
RC_i = w_i \frac{\partial \sigma_p}{\partial w_i} = \frac{w_i (\Sigma \mathbf{w})_i}{\sigma_p},\qquad \sum_i \frac{RC_i}{\sigma_p} = 100\%.
\]

股票的波动率接近中长期国债的三倍，进到方差里要平方放大近九倍。用 2011 至 2020 年真实行情检验 SPDR S&P 500 ETF Trust（SPY，年化波动 17.2%）与 iShares 7–10 Year Treasury Bond ETF（IEF，年化波动 5.9%）的 60/40 组合，在两者的负相关性（−0.45）作用下，SPY 的净风险贡献甚至达到 **106.0%**，IEF 为 **−6.0%**（对冲掉了小部分波动）。拖动下面两个滑块，或切换三种真实预设，直接看资金权重与风险贡献的落差：

60/40 资金权重 vs 真实风险贡献（Euler 波动分解）

采用 2011—2020 实测年化波动：SPY 17.2% · IEF 5.9%

股票 / 债券资金权重 60% / 40%

股债相关性 ρ +0.20

比较 SPY（年化波动 17.2%）与 IEF（年化波动 5.9%）在不同资金权重和相关性下的风险贡献：默认 60/40 配比在相关性 +0.20 时，股票占 60% 资金却贡献 91.4% 风险、债券仅占 8.6%，组合总波动 11.0%；在 2011 至 2020 年负相关 −0.45 下，股票贡献 106.0% 风险、债券贡献 −6.0%，组合总波动 9.5%。切换至波动倒数配比 25.5% 股票与 74.5% 债券后，若债券波动率停在 5.9%，相关性翻正至 +0.19 时两腿风险占比仍为 50/50 而总波动升至 6.8%；但 2022 年 IEF 实际波动率跳升至约 9.5%，固定 25.5/74.5 权重的债券风险贡献随之飙升至 69.0%，组合总波动跃至 9.0%。

虽然资金像是分散配置，股票仍占据 91.4% 的组合风险，组合年化波动为 11.0%。

**采用 Euler 波动分解计算；切到“两资产风险平价”后再切换相关性，可观察风险占比恒定 50/50 时，相关性翻正怎样把总波动从 4.6% 推高到 6.8%。**

按波动率倒数把资金配成 **25.5% SPY ＋ 74.5% IEF** 时，只要两腿各自波动率比值 \(\sigma_S / \sigma_B\) 保持不变，股债风险贡献在任何相关性下都维持在 **50% / 50%**。但实盘存在两重容易被忽略的脆弱性：第一，**波动率体制会突变**——2022 年急加息把 IEF 波动率从 5.9% 推升至近 9.5%（点击上方第 4 组预设可见），沿用平静期权重会让重仓债券瞬间贡献近七成风险，而机械按动态波动率降仓又容易在冲击后顺周期砍在低位；第二，**纯倒数波动率对起始估值盲视**——长债收益率跌到 0.5%–1.5% 历史极低位、赔率高度不对称时，模型反而会给债券塞进最大资金与杠杆。同时，光有股票和名义国债两腿也防不住 1970 年代或 2022 年那种通胀飙升冲击。

[^qian-2005]: Edward E. Qian（PanAgora Asset Management），[Risk Parity Portfolios: Efficient Portfolios Through True Diversification](https://www.panagora.com/assets/PanAgora-Risk-Parity-Portfolios-Efficient-Portfolios-Through-True-Diversification.pdf)，2005 年 9 月，提出风险平价概念并以 1983—2004 年 Russell 1000 与 Lehman Aggregate 证明 60/40 组合 93% 的风险和 95.6% 的大额月度损失来自股票。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/risk-parity-all-weather/#nb-p04-risk-contribution) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/risk-parity-all-weather.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/risk-parity-all-weather.md)

<!-- Generated from published notebook Markdown. -->
