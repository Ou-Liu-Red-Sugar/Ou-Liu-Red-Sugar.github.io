# 组合共同暴露、共因上限与两层防线

机房运营商和设备供应商都靠同一笔订单收钱，两只股票一起跌会让账户亏多少？先算合计持仓的影响，再比较留现金、减仓和买期权各能解决什么问题。

网页 / HTML: [组合共同暴露、共因上限与两层防线](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/)

语言 / Language: zh · 更新 / Revised: 2026-12-24

上篇的账户买了两只股票，一家公司经营机房，另一家给它送设备。如果推迟的是同一个客户的项目，两家公司都可能晚收钱。多买一只股票，反倒让更多的钱系在了同一笔订单上。

我们可以少投一些，也可以保留持仓，另外买一份有期限的保护。[《投资组合：分散、多资产与风险制衡》](https://ou-liu-redsugar.com/zh/notebook/portfolio-diversification-hedging/)讨论过持续买入看跌期权的成本。这里把两种办法放回同一个账户，看看各自能防住什么。[^aqr-puts]，[^aqr-fastslow]

## 持仓安排与合约保护 {#nb-m03-two-layer-architecture}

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

## 共同风险与合计持仓上限 {#nb-m03-niche-caps}

从晶圆制造和设备供应看，Taiwan Semiconductor Manufacturing（TSM）和 Intel（INTC）推迟扩产，可能改变 ASML Holding（ASML）的交付安排。核对三家公司时，要把晶圆厂的开工时间、设备交货时间和各自的收款条款放在一起。某一座厂推迟开工，并不能告诉我们三只股票各会跌多少。[^tsm-q3]，[^asml-q3]，[^intc-q3]

回到机房的例子。假设账户有 10 万元，拿出 4 万元平分给两家公司。我们给这个项目定了一条限制，在下面这次压力测试里，合计损失不超过 4,000 元。为了单独看这两笔持仓，先假定其余资金都是现金。真实账户若还持有相关基金或衍生品，也要把它们在同一次冲击下的变化算进去。

同一个项目延期，两笔持仓一起跌

**机房运营商** 持仓 20,000 元，假设跌 20% **−4,000 元**

**设备供应商** 持仓 20,000 元，假设跌 15% **−3,000 元**

**合计损失** 4,000 ＋ 3,000 元 **占账户 7%**

**机房运营商** 持仓 10,000 元，假设跌 20% **−2,000 元**

**设备供应商** 持仓 10,000 元，假设跌 15% **−1,500 元**

**合计损失** 2,000 ＋ 1,500 元 **占账户 3.5%**

**账户共 10 万元，未投入的部分持有现金。两种跌幅均为压力测试的假设，暂不计税费和利息。**

原来的两笔持仓一共亏 7,000 元，减半后亏 3,500 元。若想知道按原比例最多可以投入多少，先算每元投资在这次测试里会亏多少。两只股票各占一半，每投入 1 元就亏 0.175 元。用 4,000 元除以 0.175，合计投入上限约为 22,857 元。要是跌幅比设想的更大，实际损失也会超过 4,000 元。

## 账户的备用金与公司的偿债能力 {#nb-m03-dry-powder}

同样是留钱，三个月后要用的钱和十年后才到期的债券并不一定合适。若利率上升，提前卖出长债可能要承受损失。2023 年 Silicon Valley Bank（SIVB）遇到大额存款流出时，长期证券的账面损失就限制了它筹措现金的选择。[^svb-fed] 账户里若用短期国债或 SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）准备近期支出，也要区分债券到期兑付和基金卖出后到账的日期。[^bil]

比较国债与企业债时，先核对报价方式，再看期限和信用风险。例如，假设一张剩余 91 天的美国国库券按 4% 的银行贴现率报价，按买价和 365 天折算的简单年化收益率约为 4.097%，即 365 × 0.04 ÷ (360 − 91 × 0.04)。这仍只是一张短票的报价换算。[^fred-dtb3]，[^fred-dgs10]

期限、信用和报价口径

美国国债与企业债的五个收益率读数 · 2026 年 10 月 29 日

DTB3（3M 短债） **4.097%** 短债储备底座

DGS2（2Y 国债） **4.61%**

DGS10（10Y 国债） **4.98%**

DAAA（Aaa 企业债） **5.98%**

DBAA（Baa 企业债） **6.47%**

长期债券可能需要在到期前出售。企业债还要承担发行人的信用风险。

**三个月国库券已按示例期限换算。不同期限的报价不能直接当成同一持有期的回报。**

账户里的现金解决了我们自己付账的问题。公司的贷款能否续上，还得回到[公司的偿债安排](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)。假如借款先到期，客户后付款，企业可能需要卖资产或增发股票才能补上缺口。

## 行权价与到期保护范围 {#nb-m03-tactical-hedge}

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

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。
[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交；风险溢价基准参考 Aswath Damodaran 公开 S&P 500 隐含股权风险溢价（ERP 3.92%，2026 年 11 月初口径）。
[^asml-q3]: ASML Holding N.V.，[Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交。
[^intc-q3]: Intel Corporation，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)，2026-10-30 提交。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 2 年期国债收益率 DGS2（4.61%）。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债收益率。
[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于非对称赔率与逻辑证伪时果断止损退出的讨论。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中仓位、流动性敏感度与错误控制的公开记录。

[^svb-fed]: Board of Governors of the Federal Reserve System，[Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)，2023-04-28，关于 913 亿美元长久期 HTM 债券、逾 150 亿美元未实现亏损与单日 420 亿美元挤兑的官方复盘。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，关于跨式对冲（IRC Section 1092 Straddles）持股期重置及推定出售（IRC Section 1259 Constructive Sales）的联邦税务规则。
