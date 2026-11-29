# 组合共同暴露、共因上限与两层防线

以单路径生存底线与风险收益守恒统筹组合风控：日常依靠共同暴露仓位上限、生息短债现金储备与企业资产负债表缓冲实现零保费抗震；当跨公司三表对账亮起裂痕且预期拥挤时，再按隐含波动率（IV）水位与基本面价值分位启用看跌价差、领口、海鸥或期货空头做阶段性保护。

网页 / HTML: [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)

语言 / Language: zh · 更新 / Revised: 2026-11-29

[《投资组合：分散、多资产与风险制衡》](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)拆穿了只数股票个数做分散的错觉，也算清了常年滚动购买看跌期权的保费代价。长期实证反复印证，在常态市场里机械买入深度虚值 Put，会因为持续支付波动率风险溢价而拖累复利净值，在缓跌行情里往往还不如直接留出一部分现金储备[^aqr-puts]，[^aqr-fastslow]。

既然全年买期权保险太贵、单看代码分散又挡不住同一条产业链的共振回撤，稳健的独立账户就需要把防守拆成日常与非常态两道阀门：平时靠不付权利金的仓位结构与短债储备托底，等到跨公司财务账目出现实质裂痕且市场预期拥挤时，再按衍生品定价高低启用有预算、有退出条件的阶段性对冲。

## 单路径底线与研究、配置两道工序 {#nb-m03-two-layer-architecture}

风险收益守恒意味着任何保护都有标价。反赌徒的账户设计放弃靠单次重仓赌赢翻倍的侥幸，先把“不在低谷被迫出局”放在第一位，再把有限的风险预算留给赔率足够厚的基本面拐点（详见[组合筛选门槛](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-M)）。落到日常运作上，前段个股研究与后段组合管理承担着不同职责：

前段基本面与产业链研究只回答客观的条件问题——业务当下处在什么周期位置、未来一至三年几条演化路径各自对应什么价值区间、与无风险国库券相比留出了多少条件回报，以及看到什么经营信号说明原先判断错了；至于单类主题最多配几成仓位、账户留多少生息短债做储备、什么时候动用期权或期货锁下行，则由账户自身的资金期限、回撤承受力与组合防线规则拍板（把“这只股票值多少钱”与“我的账户该买多少、需不需要对冲”拆成前后两道工序，能够防止研究者因为手头仓位过重而美化基本面假设，也能避免仅仅因为某只股票存在温和低估就把整个账户暴露在单一产业周期之下）。

两层组合防线：从基本面与跨表信号到账户风控执行

前段研究提供价值区间与上下游账目状态，组合层在日常零保费与非常态合约对冲间切换

两层防线分工图：左侧前段基本面与跨表研究提供共享产业情景权重、个股路径价值分位（p10/p50/p90）与证伪观察指标、DTB3 至 DBAA 基准利率标尺，以及上下游三表对账信号。右侧组合风控层分为第一层日常零权利金防线（共同暴露仓位上限、生息短债储备、资产负债表偿债缓冲）与第二层非常态阶段性对冲（由跨表裂痕与隐含波动率 IV 水位联动选择 Put Spread、Collar、Seagull 或期货空头，且潜在赔付需覆盖保护成本与摩擦）。

**日常靠仓位结构与生息短债零损耗运行；当产业链账目与市场拥挤度同时拉响警报时，再启用带明确退出线的衍生品对冲。**

两层拆开以后，账户在绝大多数平静月份无需白交期权时间价值，闲置资金还能稳拿短债利息等待市场砸出好价格；等到系统性逆风真正积聚时，手头既有清晰的价值锚点来挑选行权价，也不会因恐慌而在波动率最高点盲目追买昂贵保险。

## 日常防线一：共同暴露上限与一致产业情景 {#nb-m03-niche-caps}

分别评估 **Taiwan Semiconductor Manufacturing Company Limited**（TSM）、**ASML Holding N.V.**（ASML）与 **Intel Corporation**（INTC）时，很容易落入一个隐蔽误区：在给 TSM 估值时重仓押注先进制程长期紧缺，转头给 ASML 或 INTC 建模时又假定另一套截然不同的行业扩产与份额替代节奏。这种跨公司假设打架，往往会让账户在不知不觉间对同一个半导体资本开支周期叠加上倍数的隐性敞口。

消除这种矛盾的办法，是先把同处一条核心赛道的企业放进统一的**产业共同情景**里：先根据晶圆长协、设备交期、下游算力预算与出口管制等非价格事实，定出行业层面的几条共享情景权重与未覆盖余量，再在每条行业情景下分别推算各家公司内部的条件权重，使单家公司的路径权重严格等于“行业情景权重 × 公司条件权重”（且同一行业情景下公司条件权重之和为 1）（统一产业底座还包括使用同一条无风险利率曲线与股票市场隐含风险溢价 ERP 作折现基准，避免因建模日期或折现率口径不一制造虚假的相对便宜假象；同时各家公司的具体利润率与估值仍按各自财报独立测算）。[^tsm-q3]，[^asml-q3]，[^intc-q3]

先进制程共同驱动：统一行业情景与三家公司的风险分化

先进制程统一行业情景（2026 年 11 月初教学实证基准）向 TSM、ASML 与 INTC 输入相同的四条非价格行业情景权重：N1 紧缺延续 0.42、N2 2027 下半年产能消化 0.33、N3 出口管制与关税冲击 0.15、N4 超级周期 0.05，并单列 0.05 地缘冲突余量；共享稳态无风险基准 4.1725% 与 S&P 500 隐含 ERP 3.92%。组合层据此合并计算共同暴露上限。

0.05 地缘冲突余量下的三家公司估值分化：TSM 单独冲突估值跌至 18.65 美元（拉低整体期望 16.66 美元至 335.34 美元）；ASML 单独冲突估值 862.74 美元（拉低 14.98 美元至 1,147.35 美元）；INTC 因拥有美国本土先进制程替代产能，冲突估值反升至 53.35 美元（拉升整体期望 1.38 美元至 27.04 美元）。

**口径说明：三家公司置于同一组 2026Q3 财报后行业情景与折现基准（S&P 500 隐含 ERP 3.92%）下对照，切换右侧标签可见极端供应链冲击下的反向对冲特征。**

把三家公司放在同一组行业权重下对照，组合风控立刻有了抓手：TSM 与 ASML 虽然一处晶圆代工、一处光刻设备，但在常规景气周期（N1–N4）里高度同向起伏，建仓时应当合并计入**同一个共同暴露上限**，不能当成两笔互不相关的分散持仓；反观 INTC，在常规情景下估值远低于现价，唯有在 5% 地缘供应链中断余量里呈现本土替代产能价值，这说明它在组合里至多承担特定极端情景的偏斜对冲角色，不宜当作常规基本面主仓。

## 日常防线二：生息短债储备与资产负债表缓冲 {#nb-m03-dry-powder}

共同暴露上限管住了“同向买太多”，但当市场整体高估、多数标的赔率不够厚时，账户自然会留出一笔未投出的等待资金。如果把这笔钱长期停在零息现金里，通胀会悄悄侵蚀购买力；如果拿去买长久期国债博高息，碰上 2022 年那样的急剧加息周期又会先在防守仓位上亏掉本金。日常防线因此把待命现金停放在 1—3 个月美国短期国库券（如直接持有 T-Bills 或 **SPDR Bloomberg 1–3 Month T-Bill ETF**（BIL）[^bil]），既拿到完整的短端无风险票息，又把利率久期风险压到接近于零。

衡量一笔股票潜在回报值不值得动用这笔储备时，可以用美联储 FRED 公布的五档国债与企业债收益率作机会成本标尺。需要注意报价口径换算：二级市场 3 个月国库券（`DTB3`）按 360 天银行贴现率报价，与全年 365 天计息的国债或企业债对比前，要先按 \(\text{票息等价收益率} = \frac{365 \cdot dr}{360 - 91 \cdot dr} \times 100\%\)（其中 \(dr = \text{DTB3}/100\)）还原成同口径年化收益（以 2026 年 10 月末公开读数为例，`DTB3` 银行贴现率为 4.00%，折算后票息等价收益率为 4.097%；同期 2 年期美债 `DGS2` 为 4.61%、10 年期美债 `DGS10` 为 4.98%、Moody's Aaa 级企业债 `DAAA` 为 5.98%、Baa 级企业债 `DBAA` 为 6.47%。任何权益仓位不仅要承担经营不确定性，还得先跨过这组无风险与信用机会成本标尺）。[^fred-dtb3]，[^fred-dgs10]

生息短债储备与五档机会成本标尺（2026-11 研究截面）

待命资金停在 3 个月短债赚取约 4.1% 票息，权益出手的预期回报需显著跨过债市替代基准

五档收益率机会成本基准（截至 2026 年 10 月末公开观测）：DTB3 3个月国库券票息等价 4.097%（由银行贴现率 4.00% 折算）；DGS2 2年期美债 4.61%；DGS10 10年期美债 4.98%；DAAA 级企业债 5.98%；DBAA 级企业债 6.47%。配合持仓公司自身的资产负债表偿债缓冲，构成日常零保费防线。

**账户层留足生息短债，持仓企业层筛掉短债滚续脆弱标的，双管齐下才能在信用紧缩来临时从容逆向加仓。**

账户手握短债储备解决了“下跌时有没有钱补仓”，被投企业自身的资产负债表则决定了“下跌时底牌会不会永久毁损”。接回[《索取权桥接、Minsky 融资姿态与普通股所得》](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)的偿债测试：若一家企业扣除刚性资本开支后连一年内到期本息都无法覆盖、全靠高收益债或高位增发续命，一旦外部信用窗口收紧，股价大跌会直接演变为低价稀释与本金永久折损。把这类脆弱标的排除在核心重仓之外，日常零保费防线才真正闭环。

## 阶段性战术对冲：跨表裂痕、波动率水位与价值锚点 {#nb-m03-tactical-hedge}

日常防线之上，什么时候才值得额外掏钱动用期权或期货做第二层对冲？触发开关设在**跨公司三表账目出现实质裂痕且市场预期高度拥挤**之时——例如下游买方资本开支增速远超经营现金流、上游卖方表外担保与融资应收急剧膨胀，或客户预收款边际转弱而二级市场估值仍停在乐观高位（完整跨表监测见第五幕[《跨公司三表印证与产业链对账》](https://ou-liu-red-sugar.github.io/zh/notebook/cross-company-three-statements/)）。进入戒备窗口后，具体选哪种合约工具取决于当时的期权隐含波动率（IV）水位与成本赔率关系，即 \(\mathbb{E}[\text{对冲赔付}] > \text{权利金或基差成本} + \text{交易与税费摩擦}\)（实操中，期权行权价可直接锚定个股多路径推演的价值分位：以 **Amazon.com, Inc.**（AMZN）2026Q3 后的多路径分布为例，256 次参数抽样给出的价值分布第 10 百分位 `p10` 约为 154.40 美元、中位数 `p50` 约 293.30 美元、第 90 百分位 `p90` 约 419.97 美元，现价 250.69 美元处于第 35.8 百分位；阶段性看跌价差的下端行权价与上端卖出认购行权价，即可参照基本面分布的 `p10` 与 `p90` 区间设定，并在跨表裂痕收敛或股价跌回深度安全区后及时平仓撤防）。[^amzn-q3]，[^oic-strat]

阶段性合约对冲选择矩阵：隐含波动率（IV）水位 × 上行取舍 × 价值锚点

同样的下行保护需求，在低 IV 与高 IV 环境下划算的合约结构截然不同

阶段性对冲选择矩阵：横轴区分期权隐含波动率 IV 处于低位还是高位，纵轴区分保留大部分上行空间与允许封顶上行或对称锁仓。低 IV 且保留上行时选熊市看跌价差 Put Spread（买近端虚值 Put 同时卖更深虚值 Put 锚定 p10，压低权利金损耗）；高 IV 且保留近端上行时选三腿海鸥结构 Seagull（Put Spread 叠加卖出远端 p90 附近虚值 Call 补贴保费）；高 IV 且愿封顶上行过渡时选领口策略 Collar（买保护 Put 同步卖备兑 Call 实现低净保费乃至零净保费）；IV 极高、基差合理且组合与指数高度联动时改用股指期货空头（无波动率溢价，但需留足现金应对逐日盯市）。

**期权权利金封顶与期货逐日盯市的现金流差异见《保证金、对冲与期间现金》；各多腿期权结构的定价细节见期权专题。**

执行层面还要守住一条果断的分界：如果原先设定的**基本面证伪条件已经触发**（例如核心业务连续两季跌破关键利润率底线或大客户流失），应直接减仓乃至清仓退出，绝不能给逻辑已经坏掉的持仓套上 `Collar` 拖延认错。阶段性衍生品对冲只服务于“长期经营逻辑依然完好、但短期跨表信用裂痕或估值拥挤度逼近临界区”的过渡窗口（吸收 Stanley Druckenmiller 看错快砍、看对拿住的仓位纪律[^druck-wizards]，[^druck-losttree]）。期权敏感度与保证金交收细则可进一步选读[期权策略专题](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-G)与[《保证金、对冲与期间现金》](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)；至于正常持仓期间如何权衡机械再平衡与让拐点赢家继续奔跑，则在[组合再平衡篇](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-M)接着展开。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。
[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交；风险溢价基准参考 Aswath Damodaran 公开 S&P 500 隐含股权风险溢价（ERP 3.92%，2026 年 11 月初口径）。
[^asml-q3]: ASML Holding N.V.，[Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交。
[^intc-q3]: Intel Corporation，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)，2026-10-30 提交。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 2 年期国债收益率 DGS2（4.61%）。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债收益率。
[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AWS 分部利润率与表外承诺披露；文内多路径价值分位（p10 / p50 / p90）为基于该期披露构建的教学演算示例。
[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于非对称赔率与逻辑证伪时果断止损退出的讨论。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中仓位、流动性敏感度与错误控制的公开记录。
