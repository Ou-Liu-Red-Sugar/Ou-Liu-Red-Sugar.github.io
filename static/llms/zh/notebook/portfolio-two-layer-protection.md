# 组合共同暴露、生态位共因与两层防线

以反赌徒生存底线统筹组合保护：常态依赖生态位暴露上限、生息短债干火药与资产负债表缓冲实现零保费防守；警戒期再由三张表交错对账张力、隐含波动率 IV 与路径森林价值区间触发 Put Spread、Collar、Seagull 或期货空头，并严格划清研究输入与组合执行边界。

网页 / HTML: [组合共同暴露、生态位共因与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)

语言 / Language: zh · 更新 / Revised: 2026-11-28

[《投资组合：分散、多资产与风险制衡》](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)拆穿了只看股票代码分散的错觉，也展示了常态下长期买看跌期权的损耗代价。实证表明，机械滚动买入深度虚值 Put 会因为长期支付波动率风险溢价而显著拉低组合长期净值，甚至在不少缓跌年份跑输直接降仓[^aqr-puts]，[^aqr-fastslow]。

既然常年买保险太贵、只看股票个数又拦不住同一条产业链的系统共振，反赌徒组合就把防御拆成两道阀门：平时靠零保费的结构约束守住生存底线，只有当跨公司报表张力亮灯时，才启动带明确赔率门槛的战术对冲。

## 反赌徒底线与两层防线的来源边界 {#nb-m03-two-layer-architecture}

风险与收益守恒决定了没有免费的超额收益。反赌徒框架放弃单一事件暴富的概率，先用不可被洗出局的底线保住复利连续性，再把风险预算留给经过高门槛筛选的赔率机会（详见[组合筛选门槛](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-M)）。在进入具体机制前，先要把研究底座和组合执行规则的出处边界划清楚。

`investing-forest` 在方法上明确止步于研究输出：它只计算非价路径权重、路径森林价值分位、`would_change_my_mind` 触发信号、国债基准收益率对比与 `Market Graph` 交错对账张力，不给出任何仓位比例或交易指令[^forest-boundary]。单生态位权重上限、生息短债干火药比例，以及期权与期货对冲规则，属于构建在这些研究输入之上的笔记本组合配置规则（`investing-forest` 的 `AGENTS.md` 与 `methods/forest.md` 规定“回报与目标价是条件陈述，是研究输出，不授权交易或仓位”；库内 `library/` 与 `graph/` 更不存放任何权重或目标价。任何把期权下单或仓位计算归因给研究脚本的做法都会越界）。

反赌徒两层防线：研究输出输入与组合执行层的职责边界

研究脚本止步于条件估值与状态读数，仓位与合约规则在组合层独立运行

两层防线分工图：左侧为 investing-forest 研究输出（仅产生条件陈述与测量），包括 niches/ 非价权重、路径森林 p10/p50/p90 与 would_change_my_mind、DTB3 至 DBAA 基准利率、以及 reconciliations.toml 跨报表张力。右侧为笔记本组合配置层，分为第一层常态零保费防线（生态位暴露上限、生息短债干火药、资产负债表生存缓冲）与第二层警戒期战术对冲（由张力与 IV 联动，受路径锚点与预期补偿大于成本加摩擦门槛约束）。

**研究体系只负责客观测量业务所处状态与价值分布；组合层据此在常态不耗保费、警戒期才动用合约工具。**

把两层分拆后，常态下的每一次防御都不消耗时间价值，反而把资金停在生息资产里等待高赔率偏差；只有当系统性风险积聚且合约定价划算时，组合才用有预算的对冲工具截断尾部损失。

## 常态防线一：生态位暴露上限与去矛盾权重 {#nb-m03-niche-caps}

把 **Taiwan Semiconductor Manufacturing Company Limited**（TSM）、**ASML Holding N.V.**（ASML）与 **Intel Corporation**（INTC）分开建模时，分析员容易犯一个隐蔽错误：在 TSM 路径里给先进制程紧缺极高权重，同时又在 ASML 或 INTC 模型里假定截然相反的资本开支或替代节奏。这种“自相矛盾的世界观”会在组合层放大同一因子的隐性杠杆。

生态位层（`niches/`）用一条刚性公式封死这一漏洞：成员路径权重等于生态位路径权重乘以条件权重，即 \(\text{member\_weight} = \text{niche\_weight} \times \text{conditional\_weight}\)，且每条生态位路径下成员条件权重之和严格等于 1.0（依据 `methods/changes/2026-11-05-niche-layer.md`：生态位权重仅引用公司合同、长协、行业出货预测与法案进度等非价格证据，绝不引入股价反推权重；成员从生态位整体继承无风险曲线、市场隐含 ERP 与未知余量 `residual`，各成员之间互不读取彼此路径与估值结果）。[^tsm-q3]，[^asml-q3]，[^intc-q3]

先进制程生态位：统一路径权重与三家成员的分化响应

先进制程生态位（截至 2026-11-05，折现基准 2026-11-03）向 TSM、ASML 与 INTC 统一输出四条非价路径权重：N1 紧缺延续 0.42、N2 2027 下半年消化 0.33、N3 出口与关税冲击 0.15、N4 超级周期 0.05，并单列 0.05 台海冲突余量；同时共享同一条稳态 4.1725% 无风险基准与 3.92% S&P 500 隐含 ERP。组合层据此按生态位合并暴露上限，避免跨标的重复押注。

0.05 冲突余量下的成员分化：TSM 单独冲突估值跌至 18.65 美元（拉低整体期望 16.66 美元至 335.34 美元）；ASML 单独冲突估值 862.74 美元（拉低 14.98 美元至 1,147.35 美元）；INTC 因拥有唯一美国本土先进制程替代产能，冲突估值反升至 53.35 美元（拉升整体期望 1.38 美元至 27.04 美元）。

**口径：先进制程生态位截至 2026-11-05 权重与折现曲线（S&P 500 7,568.92 点隐含 ERP 3.92%），成员估值截至 2026-11-09（INTC 11-05）。**

切换到第二个视角能看到反直觉的内部制衡：同样共享一套外部情境，但 5% 冲突余量对三家公司的意义截然相反。组合层在设置上限时，不按“3 只股票各配 10%”简单相加，而是按共同驱动因子合并归因：当某只股票在常规路径下只值现价四成、却在尾部冲突场景呈现替代期权属性时，它在组合里的定位只能算作对应场景的偏斜配置，而不能充当主仓位。反过来，TSM 与 ASML 虽然处于产业链上下游不同环节，在正常商业周期里几乎同向波动，因此必须共享同一个生态位暴露天花板。

## 常态防线二：生息短债干火药与资产负债表缓冲 {#nb-m03-dry-powder}

生态位上限挡住了同向过重押注，但账户在市场高估或赔率不足时仍要留出未投出资金。如果把这笔干火药直接停在零息保证金账户里，通胀和机会成本会慢慢侵蚀购买力；如果把干火药换成高波动长久期国债，一旦碰上 2022 年那样的加息冲击反而会先亏掉本金。常态防线因此把待命资金停在 1—3 个月超短美债（如 **SPDR Bloomberg 1–3 Month T-Bill ETF**（BIL）[^bil] 或直接持有国库券），让干火药自带票息收益且久期近乎为零。

评估一笔权益机会值不值得扣动扳机时，组合规则使用美联储 FRED 每日公布的五档具名利率作为零权益风险或低信用风险对照，其中 13 周国库券银行贴现率 `DTB3` 须先通过 \(\text{yield\_pct} = \frac{365 \cdot dr}{360 - 91 \cdot dr} \times 100\) 换算为票息等价收益率（`dr = DTB3 / 100`）才能与国债及企业债同台比较（参考 `tools/yields.py`：观测数据按 `T − 1` 日历日发布滞后规则生效，即研究日仅读取上一工作日之前已公开的利率读数。截至 2026-11-03 基准，`DTB3` 为 4.00% 银行贴现率，折合 4.097% 票息等价收益；`DGS2`、`DGS10`、`DAAA` 与 `DBAA` 共同刻画短中长无风险及信用曲线梯度）。[^fred-dtb3]，[^fred-dgs10]

生息干火药与五档基准标尺（2026-11-03 研究基准）

未买股票的钱停在 DTB3 短债生息，所有权益路径年化回报须先跨过这组事实标尺

五档命名收益率基准（2026-10-29 观测，2026-11-03 可知）：DTB3 3个月国库券票息等价 4.097%（由银行贴现率 4.00% 经 365×dr/(360−91×dr)×100 折算）；DGS2 2年期美债 4.61%；DGS10 10年期美债 4.98%；DAAA 级企业债 5.98%；DBAA 级企业债 6.47%。配合被投公司自身的资产负债表生存缓冲（排除短期再融资脆弱标的），在常态下零保费托住组合流动性。

**生息短债的另一半防守来自持仓公司自身的资产负债表缓冲：避免在信用收紧前把头寸暴露于高再融资依赖的标的。**

生息干火药解决“账户层有没有子弹、会不会被迫割肉”，个股层面的生存缓冲同样不可或缺。按照[《索取权桥接、Minsky 融资姿态与普通股所得》](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)的口径，若被投企业扣除资本开支后已落入 `Ponzi` 区间、账上自由现金流撑不住 12 个月到期本息，那么哪怕组合层面留了短债，单一信用事件仍可能直接击穿单票本金。把脆弱资产先从重仓清单筛出去，常态防线才算真正闭合。

## 警戒期战术对冲：交错张力、IV 状态与路径锚点 {#nb-m03-tactical-hedge}

只有当 [Market Graph 2.0](https://ou-liu-red-sugar.github.io/zh/notebook/market-graph-three-statements/) 的交错对账（`reconciliations.toml`）持续亮起黄红灯——例如上下游资本开支与卖方收入增速撕裂的 `R.AI-BUYER-SELLER`，或买家经营现金流与利润背离的 `R.AI-INCOME-VS-CASHFLOW`——组合才把状态切入**警戒期**。此时是否买入对冲以及选择哪种工具，不再凭主观恐慌，而是受两条硬指标约束：隐含波动率（IV）所处的定价水位，以及预期补偿能否盖过保护成本与税费摩擦，即 \(\mathbb{E}[\text{对冲赔付}] > \text{保护成本} + \text{税费与交易摩擦}\)（以 **Amazon.com, Inc.**（AMZN）路径森林分布为例，截至 2026-11-09 采样 `n = 256` 次拉丁超立方抽样给出均值 292.68 美元、凸性 +7.64 美元、`p10` 154.40 美元、`p50` 293.30 美元、`p90` 419.97 美元，现价 250.69 美元位于第 35.8 百分位。若执行警戒期对冲，保护下限和减仓锚点可直接对齐 `p10` 与路径 `A1` 的 `would_change_my_mind` 触发条件——2027-07-31 前 AWS 营业利润率连续两季低于 33%）。[^amzn-q3]，[^oic-strat]

警戒期战术对冲选择矩阵：交错张力 × IV 水位 × 路径锚点

同一套保护需求，在低 IV 与高 IV 下对应的划算工具完全不同

警戒期战术对冲选择矩阵：横轴区分隐含波动率 IV 处于低位还是高位，纵轴区分保留上行空间与允许让渡或对称锁仓。低 IV 且需保留上行时选熊市看跌价差 Put Spread（买高行权 Put 并卖低行权 Put，压低权利金耗损）；高 IV 且愿意封顶上行时选领口策略 Collar（用卖出虚值 Call 权利金补贴买入 Put，甚至零净保费，上行封顶锚定在路径 p90 附近）；高 IV 且仅让渡极远端上行或承接浅回撤时选海鸥期权 Seagull；IV 极贵、基差友好且持仓相关性极高时改用股指或标的期货空头（无 Vega 溢价但须备足盯市保证金）。全部工具都须满足预期补偿大于保护成本加税费交易摩擦，并在触发 would_change_my_mind 或张力解除时撤除。

**期权买方保证金上限与期货逐日盯市机制见《保证金、对冲与期间现金》；各结构定价与策略边界见期权专题。**

这里有个最常踩空的执行区分：如果 `would_change_my_mind` 条件已经触发、基本面理由证伪，正确动作是直接减仓甚至清仓，而不是给坏生意套上 `Collar` 拖延认错；战术对冲只用于覆盖基本面尚未证伪、但系统性信用或估值张力逼近临界区的过渡窗口。具体的期权敏感度定价与多腿交收细节可转读[期权与期货专题](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-G)，保证金盯市划转见[《保证金、对冲与期间现金》](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)，而决定是否机械再平衡或让拐点赢家奔跑的后续调仓纪律，则承接至[组合再平衡专题](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-M)。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。
[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。
[^forest-boundary]: `investing-forest` 方法约定 `AGENTS.md` 与 `methods/forest.md`：条件目标价与回报区间仅为研究陈述，不输出组合权重或交易下单指令。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交；另结合生态位方法记录 `methods/changes/2026-11-05-niche-layer.md` 与 `niches/advanced-node/forest.json`（含 `ERPNov26` 隐含 ERP 3.92%）。
[^asml-q3]: ASML Holding N.V.，[Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交。
[^intc-q3]: Intel Corporation，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)，2026-10-30 提交。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测 4.00%（折算 4.097%）；结合 `tools/yields.py` 滞后逻辑与 DGS2（4.61%）。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债基准。
[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交；结合路径森林 `forests/AMZN/forest.json`（`n = 256` LHS 抽样均值 292.68 美元、p10 154.40 美元、p90 419.97 美元及路径 `A1` `would_change_my_mind` 边界）。
[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。
