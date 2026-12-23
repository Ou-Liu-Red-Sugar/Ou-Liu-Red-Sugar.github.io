# 机会成本与风险补偿

NB-A04 · 复利、通胀与机会成本 · 修订于 2026-11-28

留足期间要用的钱之后，余下资金放在现金、短债还是股票里，要靠**机会成本**比较。以 2023 年 6 月拍卖的 52 周美国国债（发行价 95.015 / 100 面值，呼应前面的贴现机制）与同期 VOO、现金摆在一起：[^bill]

同一笔 10,000 美元的三种安排

2023 年 6 月 15 日 → 2024 年 6 月 13 日 · 虚线为 10,000 美元本金

保留不计息现金：期末 10,000 美元；决定时已知，金额不因行情变化，可以取用。

持有这笔短债至到期并另留余额：期末约 10,523 美元；决定时已知，买入价、面值与到期日已经给定。

持有 VOO 并把分配再投资：期末约 12,444 美元；这是事后结果，决定时只能依据经营与价格形成预期，途中承受市场波动。

0 本金 10,000 12,444

**短债每 100 美元面值的价格为 95.015：用 9,976.60 美元买入 10,500 美元面值，另留 23.40 美元现金。**

机会成本必须站在做决定的当时衡量：短债到期收回 10,523.40 美元在 2023 年买入那一刻就已锁定，VOO 的 12,444 美元则是事后结果。在 2023–2024 年这类高利率窗口，短债确定票息把股票的机会成本抬高了不少；回到 2010–2021 年多数年份短债接近 0%、扣除通胀实际为负的体制时，长期把钱停在现金或短债上反会持续折损购买力。另外，灵活现金并不必然等于 0% 活期——转入货币市场基金或高息活期账户可兼顾日内取用与随行就市的票息，但要留心部分券商默认现金扫账（sweep）利率极低的陷阱（短债 CUSIP 912797FS1，364 天，按每 100 美元面值认购、留存现金不计息、不计税费；拍卖结果中的 5.208% Investment Rate 为等价票息口径。VOO 按起止日调整后收盘价比例估算，采用事后数据）。[^bill]，[^voo-data]

若想以无风险收益为共同基准，直接比较“每承担一单位波动多赚了多少超额收益”，就需要用到 **Sharpe 比率**：[^sharpe]

\[
\operatorname{Sharpe}
=\frac{\text{平均超额收益}}{\text{超额收益的标准差}}.
\]

沿用 William F. Sharpe 原文里的简明对比（无风险 3%）：基金 X 预期 5%、标准差 10%（Sharpe 0.20）；基金 Y 预期 8%、标准差 20%（Sharpe 0.25）。引入无风险资产各配一半后，半仓 Y 的波动被压到和 X 完全一样的 10%，预期收益却高出 0.5 个百分点：

加入无风险资产以后的比较

Sharpe 原文假设数字 · 纵轴自 2% 起

横轴为收益标准差，纵轴为预期收益率（自 2% 起）。无风险资产位于标准差 0%、收益 3%；基金 X 位于标准差 10%、收益 5%；基金 Y 位于标准差 20%、收益 8%。从无风险资产连到 Y 的直线上，一半 Y 一半无风险资产的组合位于标准差 10%、收益 5.5%，与 X 的波动相同，预期收益高出 0.5 个百分点。

**虚线从无风险资产经过 Y，斜率就是 Y 的 Sharpe 比率 0.25；同一 10% 波动下，半仓组合比 X 高出 0.5 个百分点。**

Sharpe 提供了收益与波动的比较尺，但它把上行波动与下行暴跌同等计入分母，难以识别“平时平稳、极端崩盘”的负偏度策略（如卖波动率），且图示用无风险利率加杠杆沿直线外推的前提在个人账户里并不成立——真实融资利率明显高于无风险短债；落回决策时还须一并看基本面前景、价格与资金取用时间（标准 Sharpe 使用同频普通超额收益，不能直接把复合年化或平均对数收益代入分子。原文设无风险收益固定、无交易成本；历史样本常用样本均值与样本标准差，换算年度口径还需处理收益相关性）。

资金什么时候要用，决定了一笔钱能投入多久、期间要不要预留付款。下一篇[《投资期限与现金需要》](https://ou-liu-red-sugar.github.io/zh/notebook/investment-horizon-cash/#nb-a02-layers)就从资金用途与付款时间线展开。

[^bill]: TreasuryDirect，[2023-06-13 拍卖结果](https://www.treasurydirect.gov/instit/annceresult/press/preanre/2023/R_20230613_2.pdf)及[发行公告](https://www.treasurydirect.gov/instit/annceresult/press/preanre/2023/A_20230608_2.pdf)：364 天国债，CUSIP 912797FS1，每 100 美元面值价格 95.015222，2023-06-15 发行，2024-06-13 到期。10,500 美元面值的成本按美分取整，为 9,976.60 美元。

[^voo-data]: [Yahoo Finance：VOO 历史行情](https://finance.yahoo.com/quote/VOO/history/)，读取于 2026-09-26。2015-12-31 至 2025-12-31，调整后收盘价由 156.8276978 至 623.3413696，累计增长约 297.47%；2023-06-15 至 2024-06-13 的对应值为 389.5532837、484.7463074，增长约 24.44%。[每日输入](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-daily.csv)与[月末资金路径及购买力计算](https://ou-liu-red-sugar.github.io/notebook/compounding/voo-growth-purchasing-power.csv)供复算。

[^sharpe]: William F. Sharpe，[The Sharpe Ratio](https://web.stanford.edu/~wfsharpe/art/sr/SR.htm)，The Ratio、Time Dependence、Related Measures。X、Y 以及半仓 Y 的比较均来自原文假设，所有收益和标准差采用同一期口径。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-opportunity-cost) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/compounding-inflation-opportunity-cost.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/compounding-inflation-opportunity-cost.md)

<!-- Generated from published notebook Markdown. -->
