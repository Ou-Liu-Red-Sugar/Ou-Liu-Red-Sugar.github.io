# 行权价与到期保护范围

NB-M03 · 组合共同暴露、共因上限与两层防线 · 修订于 2026-12-24

假如我们要在三个月后卖出股票，担心股价跌到 90 美元以下，可以先看看三个月后到期、行权价为 90 美元的看跌期权。下面都按每股计算，假定持股与合约覆盖数量相同，持有到期。到期价值计入净权利金，忽略资金利息、税费和提前行权。[^oic-strat]

买入看跌期权（Put），我们就有权按约定价格卖出股票。若同时卖出一份行权价更低的看跌期权，可以收回一部分权利金，但股价跌破较低的行权价后，期权组合能补回的钱就不再增加。另一种办法是卖出看涨期权（Call）来抵减保费，代价是股价大涨时可能需要按约定价格交出股票。

假设你持有 1 股现价 **100 美元**的股票，想给未来 3 个月加一道跌价防线，四种常见做法在到期不同股价下的净价值如下（示意报价）：

| 保护结构（期初股票 100 美元） | 期初净保费 | 到期涨至 120 美元 | 到期平盘 100 美元 | 到期跌至 85 美元 | 到期腰斩至 60 美元 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 不买保险（裸持正股） | 0 美元 | 120 美元 | 100 美元 | 85 美元 | 60 美元 |
| 单腿买 90 Put（全额保底） | 付 3 美元 | 117 美元 | 97 美元 | 87 美元 | **87 美元（保住极端左尾）** |
| 90–75 Put Spread（买 90 Put ＋ 卖 75 Put） | 付 1.5 美元 | 118.5 美元 | 98.5 美元 | 88.5 美元 | **73.5 美元（低于 75 后恢复敞口）** |
| 90–108 Collar 领口（买 90 Put ＋ 卖 108 Call） | 约 0 美元 | **108 美元（按 108 美元交股）** | 100 美元 | 90 美元 | **90 美元（保底且近零净保费）** |

四种阶段性对冲的到期净值折线对照（以 100 美元正股为基准）

虚线为裸持正股，实线为组合到期净价值；一眼看清保底、封顶与左尾截断边界

① 单腿买 90 Put（付保费 $3） 跌穿 $90 保底 $87

单腿 90 Put 到期净值折线：股价 60 至 90 美元锁定 87 美元保底，90 以上随正股上行。

$60 $90 $120

② 90–75 Put Spread（省保费） 90–75 保底 $88.5 · 破 $75 裸露

90 至 75 Put Spread 到期净值折线：75 至 90 美元保底 88.5 美元，跌破 75 美元后重新下行暴露左尾。

$60 $75 $90 $120

③ 90–108 领口 Collar（近零保费） $90 保底 · $108 封顶

90 至 108 领口 Collar 到期净值折线：90 美元以下保底，108 美元以上收益封顶。

$60 $90 $108 $120

④ 股指期货空头对冲 抵消市场波动 · 需盯市现金

股指期货空头对冲折线：横轴 60 至 120 美元区间呈水平对冲线，无波动率溢价但需盯市现金。

$60 $90 $120

**前三幅图沿用上表。第四幅假设股指期货刚好抵消持股的市场涨跌，个股与指数走势不同时会有偏差。**

同样是一份保护，到期损益和持有期间的现金要求可能很不一样。

1. **保护范围**。上表中，单买 90 Put，扣掉 3 美元权利金，持股到期至少还值 87 美元。再卖出 75 Put，期权价差的最高赔付就只有 15 美元。若股价跌到 60 美元，扣掉净权利金后只剩 73.5 美元。
2. **保护期限**。若项目推迟半年，三个月的保护可能在回款以前就结束了。合约到期再续买，新的权利金要看当时的报价。
3. **个股期权流动性滑点与展期风险**：中小盘或远月个股期权买卖价差极大，多腿结构往返滑点可能吞掉大半保护收益，流动性不足时宁可缩减正股仓位或改用高流动性宽基指数期权／期货；使用领口（Collar）时若股价急涨打穿卖出 Call 行权价，强行平仓展期会造成现金亏损或被迫交出股票。
4. **应税账户的持股期重置与推定出售税雷**：对美国应税证券账户而言，在持有未满一年的浮盈股票上叠加深度保护性 Put 或窄幅领口，可能触发联邦税法 **IRC Section 1092（Straddle 跨式规则）**导致长期资本利得持股期暂停或重置、损失被递延，极端窄领口更可能触及 **IRC Section 1259（Constructive Sale 推定出售）**当期立刻确认应税利得；[^irs-pub550] 动用期权保护前先核对账户税务属性。

买保护以前，可以像 Stanley Druckenmiller 在访谈中谈到的那样，再检查一次当初持仓的理由。[^druck-wizards]，[^druck-losttree] 如果客户取消订单，给股票买一份看跌期权也不能让订单回来。至于期货每天怎样结算，见[《保证金、对冲与期间现金》](https://ou-liu-redsugar.com/zh/notebook/settlement-margin-cash/)。下一篇[《组合再平衡、持续跟踪与复盘》](https://ou-liu-redsugar.com/zh/notebook/portfolio-rebalancing-tracking-review/)回到持仓本身，讨论股价和经营情况变化后，什么时候需要调整股数。

[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。

[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，关于跨式对冲（IRC Section 1092 Straddles）持股期重置及推定出售（IRC Section 1259 Constructive Sales）的联邦税务规则。

[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于非对称赔率与逻辑证伪时果断止损退出的讨论。

[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中仓位、流动性敏感度与错误控制的公开记录。

---

[原文位置](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/#nb-m03-tactical-hedge) · [本篇全文](https://ou-liu-redsugar.com/llms/zh/notebook/portfolio-two-layer-protection.md) · [资料与口径](https://ou-liu-redsugar.com/agent/zh/portfolio-two-layer-protection.md)

<!-- Generated from published notebook Markdown. -->
