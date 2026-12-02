# 从账户目标与研究到资本取舍

承接多资产组合地基与单票价格位置分析，把账户期限、币种、税务与生存底线放进同一决策表；用宽漏斗高拒绝率瀑布把名义预期回报剥皮至净进攻补偿，锁定能改写仓位的决定性未知，并将“拒绝并持有附息短债干粉”确立为合法且常见的默认结果。

网页 / HTML: [从账户目标与研究到资本取舍](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/)

语言 / Language: zh · 更新 / Revised: 2026-12-02

拿到一份经过对手盘拆解与原件核验的单票研究后，最容易迈错的一步，是把“这只股票低估了 15%”直接等同于“现在就该买进 15% 仓位”。股票的合理价值由企业现金流决定，但一笔钱能不能投进去、该配多深、值不值得卖掉旧持仓去换它，还要过账户自身这把尺子。

承接卷一[《投资组合：分散、多资产与风险制衡》](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)与卷五[《价格位置、Risk-Reward 与替代比较》](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)，本篇正式从单家公司回到真实账户：先立起约束决策表，再用**宽漏斗高拒绝率**门槛瀑布筛掉赔率偏薄的候选，集中精力补齐决定性未知，并确立持有附息短债等待的默认态。

## 先立账户约束表：期限、币种、税务与底线 {#nb-m02-account-ledger}

同一只经过严密核验的股票，交到两位投资人手里可能得出完全相反的操作结论。研究部门产出的路径区间与条件回报是客观输入，真正把研究转成交易指令的，是账户自身的四项物理约束：[^sec-alloc]

1. **近期刚性付款与期限**：未来 12–24 个月内确定要用的购房、缴税或经营支出，呼应[《投资期限与现金需要》](https://ou-liu-red-sugar.github.io/zh/notebook/investment-horizon-cash/)，必须提前划出股票风险池，防止在周期低谷被迫变现。
2. **生活用币与资产币种**：资产以美元计价而支出以人民币、欧元或日元结算时，单票回报要叠加跨币种波动与换汇成本。
3. **账户税务结构**：免税或递延退休账户内部换仓无即期资本利得税，而应税证券账户卖出浮盈持仓会立刻触发联邦与地方税单，显著拉高换股门槛。[^irs-tc409]
4. **单路径生存底线**：先反推全部进攻仓位同时撞上承压路径（p10 与余量）时的账户总回撤，确保最坏情形下仍不触及追加保证金、生活断流或心理崩盘。

从单票研究到账户指令：四道账户约束过滤门

客观研究负责给出价值区间与风险边界，账户约束决定资金上限与能否入场

从单票研究到账户配置流向图：左侧输入单票研究产出的年化条件回报分布、下行底线、Minsky 偿债姿态与行业共同驱动；中间依次穿过四道账户物理约束门——一、期限与近期付款隔离，二、生活用币与汇率匹配，三、应税与免税账户税负差异，四、单路径最大回撤底线；右侧输出该标的在本账户下的合法仓位上限与最低过关回报门槛。

**把账户约束摆在桌面最前面，才能避免盲目照抄公开机构或他人持仓比例而承受超出自身期限的波动。**

## 宽漏斗高拒绝率：从毛回报到净进攻补偿 {#nb-m02-hurdle-waterfall}

遵循风险收益守恒，组合里任何一笔进攻性股票仓位都不能只拿名义预期涨幅去跟 0% 比较，须先严格扣除三道现实成本，再检验剩下的**净进攻补偿**：

$$\text{净进攻补偿} = \mathbb{E}[\text{毛年化回报}] - r_{\text{短债}} - c_{\text{保护}} - c_{\text{税费与换仓}}$$

其中 \(r_{\text{短债}}\) 锚定同币种无风险基准（如 2026-10 末 `DTB3` 票息等价 4.097%），[^fred-dtb3] \(c_{\text{保护}}\) 计入日常低波动结构储备拖拽或警戒期看跌价差与领口期权的摊销保费预算（呼应 AQR 关于保护成本不可免费取得的实证），[^aqr-puts] \(c_{\text{税费与换仓}}\) 则涵盖买卖价差、市场冲击、股息预扣以及实现资本利得税。一旦净进攻补偿过薄，哪怕故事再动听也直接放进拒绝名单。

宽漏斗高拒绝率过关门槛瀑布（2 年持有期年化口径）

宽漏斗门槛瀑布过关样本：毛年化预期回报 +14.5%，依次扣除 DTB3 无风险短债基准 4.1%、双层组合保护预算 1.4%、交易摩擦与边际利得税拖累 2.2%，最终保留 +6.8% 净进攻补偿，跨过账户 +5.0% 净超额门槛，获准进入进攻仓位评审。

宽漏斗门槛瀑布拦截样本：名义毛年化回报 +8.5%，扣除 DTB3 短债基准 4.1%、保护成本 1.4% 与常规交易税费 1.5% 后新资金净进攻补偿仅剩 +1.5%（低于 +5.0% 过关门槛）；若还需卖出已有浮盈仓位触发额外 1.8% 年化换仓税负，净进攻补偿直接跌至 −0.3%，果断拦截。

**点击切换过关与拦截对照。在应税账户里，卖掉浮盈老仓换进新标的时，新标的必须多跨过一道即期兑现的税单门槛。**

严谨核算应税账户时，需要将股票与短债替代同时折成**税后同口径**再相减（例如美债利息需按联邦普通所得税率缴纳，但豁免美国州及地方所得税；持有满一年的股票资本利得适用较低的长期联邦税率［0%、15% 或 20%］，持有未满一年则按普通税率计征［IRS Publication 550 与 Topic 409］。若卖出一只已有大幅未实现浮盈的老仓去换新股，相当于把本可递延多年的税款提前今天交掉，这笔提前流出的本金在未来几年损失的复利同样属于换仓门槛）。[^irs-pub550]，[^irs-tc409]

## 锁定决定性未知：研究预算不平均用力 {#nb-m02-decisive-unknowns}

宽漏斗意味着每考察二十家公司，最后真正过关建仓的往往不到两三家。如果对每一家初筛候选都把几百页 10-K、全部次要子分部和十年历史新闻平均读一遍，研究时间很快会被耗干，却仍没摸清真正决定买不买的那一两颗螺丝。

更高效的排兵布阵，是在初读路径价值区间与价格位置后，先标出**决定性未知**（Decisive Unknowns）——也就是“只要答案往相反方向挪一步，就会直接推翻建仓或拒绝结论”的那 1–2 个核心卡点。先把全部调研火力压在决定性未知上，一旦证伪就干脆停止深挖、立刻转下一家，绝不因为已经花了两天功夫而强行买进。

决定性未知筛查：把调研深度压在改写仓位的那一颗卡点上

先查能直接翻转买／不买结论的硬瓶颈，其余次要细节留待入围后再补齐

三家代表公司的决定性未知定位图：AMZN 折价区卡点为 5 年服务器折旧对 AWS 营业利润率的持续压制与 FTC 诉讼边界；CAT 溢价区卡点为发电业务能否跨周期抵消工程机械去库并撑住 623.94 美元高预期；CRWV 高杠杆区卡点为无担保高收益债约 15% 收益率下未来 12 个月 75.13 亿美元到期债务的融资窗口是否关闭。先查决定性未知，决定继续深挖还是果断拒绝。

**先用决定性未知做快速剪枝：像 CoreWeave（CRWV）在扣 CapEx 庞氏姿态下的融资窗口问题，一旦触及生存红线就直接排除出核心重仓。**

像 Amazon（AMZN）、Caterpillar（CAT）与 CoreWeave（CRWV）的对照正说明了不平均用力的价值：面对现价远高于路径中枢的 CAT，或者扣 CapEx 落入庞氏且短期偿债紧绷的 CRWV，研究者先用半天摸清核心卡点就足以做出“等待”或“排除”的资本决定，把最充裕的时间留给真正接近过关门槛的折价候选。[^amzn-10q-26q3]，[^cat-10q-26q3]，[^crwv-10q-26q2]

## 仓位分层与持有短债干粉的默认态 {#nb-m02-dry-powder-default}

许多公募或相对收益经理之所以在估值高位依然满仓硬扛，是因为基金契约强迫他们贴近指数基准，手里留三成现金就会被质疑“收管理费却不干活”。独立个人或灵活资金最大的制度优势，恰恰在于可以把**“拒绝交易、持有附息短期国债”设为合法且高频的默认结果**（现实替代阶梯详见卷五[《价格位置、Risk-Reward 与替代比较》](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)）。这里只需补上一条跨宏观周期的边界约束：当短期国债扣除通胀后的**真实收益率长期逼近零甚至为负**（例如 2010–2021 年多数年份）时，100% 停在现金会持续丧失购买力并造成多年踏空；因此在负实际利率体制下，账户可预先划定一笔**核心宽基指数或高现金流复利底仓**承担保值底盘，其余增量进攻资金与高估值阶段才继续严守宽漏斗与短债等待纪律。

把账户资本按赔率厚度、下行底线与资产负债表稳健度划进四个清晰层级，既能像 Stanley Druckenmiller 强调的那样把重仓留给赔率极度倾斜的少数拐点，又能避免为了凑满仓位把平庸标的塞进组合：[^druck-wizards]

账户四档仓位分层与默认附息短债底座

多数候选项落在拒绝清单，待命资金停在 1–3 个月国库券赚取正票息等待好球

账户四档资金归属分层图：第一档核心进攻仓面向净进攻补偿丰厚、Minsky 双口径稳健且通过对手盘复核的高赔率拐点；第二档观察试探仓用于赔率初现但决定性未知仍待下季财报印证的跟踪标的，严格限低仓位；第三档极端情景偏斜对冲仓仅在极小比例下承担特定尾部替代功能（如地缘冲突余量里的本土产能）；第四档默认附息短债干粉（T-Bills 或 BIL）承接全部未过关资金，零久期损耗赚取约 4.1% 票息并随时准备逆势出手。

**没有达到净进攻补偿门槛的资金自然停在 1–3 个月短债（如 SPDR Bloomberg 1–3 Month T-Bill ETF，BIL）中，既不闲置也不降格以求。**

把短债干粉设为默认底座以后，账户的容错率与从容度截然不同：当市场狂热把绝大多数标的推到门槛上方时，现金比例自然抬高，既省下保费又锁定正票息；当恐慌把基本面稳健的龙头砸回折价区时，手头现成的短债立刻变身无杠杆逆势弹药。[^bil]

不过，哪怕每一只入选核心仓的个股单独看都跨过了门槛，如果三四只股票恰好绑在同一条半导体或算力资本开支周期上，整个账户依然会暴露在单一共因回撤之下。下一篇[《组合共同暴露、共因上限与两层防线》](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)接着解决跨标的共同暴露上限，以及何时从日常零保费防线切换至阶段性衍生品保护。

[^sec-alloc]: U.S. Securities and Exchange Commission（Investor.gov），[Beginners' Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset-allocation-diversification-rebalancing)，关于投资期限、风险承受力与资产配置约束的基础说明。
[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，短期与长期资本利得税率分层规则。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 DGS10（4.98%）与 DBAA（6.47%）。
[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，关于组合下行保护显性成本的长期实证。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，美债利息联邦／州税区别与证券投资资本利得计税规则。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AWS 分部利润率与资本开支承诺。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，发电与工程机械板块分化及合同负债。
[^crwv-10q-26q2]: CoreWeave, Inc.，[2026 年第二季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，一年内到期债务 75.13 亿美元及未起租租约 355 亿美元。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于高选择度与把重仓留给极少数非对称赔率机会的讨论。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
