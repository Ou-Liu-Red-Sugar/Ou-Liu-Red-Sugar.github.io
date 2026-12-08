# 资本配置、激励与每股结果

厘清 ROE、DuPont 三因子、ROIC（含与不含商誉）与 ROIIC 的公式边界、适用场景与失真陷阱；以 MSFT、KO、HD、MCD 与 AAPL 的 SEC 年报实证剥离杠杆幻觉，再拆解五条资金出路、回购价格纪律、管理层激励与 SBC 净股数影响，并附单屏五年资本配置推演器。

网页 / HTML: [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)

语言 / Language: zh · 更新 / Revised: 2026-12-08

最新 SEC 年报里，四家蓝筹企业的净资产收益率排出了反直觉座次：Coca-Cola（KO）以 46.0% 高出 Microsoft（MSFT）的 34.0%，Home Depot（HD）高达 145.5%，McDonald's（MCD）反而落为负值。

在[《盈利质量与可比口径》](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)核实当期利润真伪之后，还要继续追问这笔利润占用了多少资本、新投入的资金能赚回多少，以及管理层分配自由现金流的方式怎样改写每股结果——这需要依次用 ROE、ROIC 与 ROIIC 三把标尺拆开衡量。

## ROE 与 DuPont 三因子拆解：盈利能力还是财务杠杆 {#nb-e07-roe-dupont}

**净资产收益率**（Return on Equity，ROE）衡量归母净利润相对平均股东权益的回报效率。DuPont 财务高管 Donaldson Brown 将它拆解为三项乘积：[^mauboussin-roic]

\[
\text{ROE} = \frac{\text{归母净利润}}{\text{平均股东权益}} = \underbrace{\frac{\text{净利润}}{\text{收入}}}_{\text{净利率}} \times \underbrace{\frac{\text{收入}}{\text{平均总资产}}}_{\text{资产周转率}} \times \underbrace{\frac{\text{平均总资产}}{\text{平均股东权益}}}_{\text{权益乘数（杠杆）}}.
\]

等式把经营盈利与财务杠杆切开：**净利率**与**资产周转率**刻画生意本身的盈利厚度和周转速度，**权益乘数**则刻画负债与股本结构。权益越薄、乘数越大，同样的利润会被放大成更高的 ROE，四家公司的落差正源于此：

DuPont 三因子拆解：四家公司账面 ROE 为何拉出巨大落差

净利率 × 资产周转率 × 权益乘数 ＝ ROE · 均据 SEC 最新 Form 10-K 核对

四家上市公司 DuPont 三因子拆解对照：一、Microsoft（MSFT）FY2026：净利率 40.3% 乘以资产周转率 0.48 倍再乘以权益乘数 1.75 倍，得 ROE 34.0%，高利润率驱动、杠杆偏低。二、Coca-Cola（KO）FY2025：净利率 27.3% 乘以资产周转率 0.47 倍再乘以权益乘数 3.60 倍，得 ROE 46.0%，依靠两倍于 MSFT 的财务杠杆反超账面 ROE。三、Home Depot（HD）FY2025：净利率 8.6% 乘以资产周转率 1.64 倍再乘以权益乘数 10.34 倍，得 ROE 145.5%，累计 960 亿美元库存股压薄权益造成杠杆放大。四、McDonald's（MCD）FY2025：净利率 31.9%、资产周转率 0.47 倍，但因累计 793 亿美元库存股令平均股东权益落为 −2,794 M 美元，权益乘数与 ROE 变为负值（−306.5%），指标失去解释力。

**各家平均总资产与平均股东权益均取期初与期末均值；KO 归母净利润 13,107 M 美元对应归母平均权益 28,513 M 美元。橙底标出权益乘数偏高或权益为负的情形。**

放大效应来自负债与回购对分母的压缩：长期举债叠加持续回购令资产负债表上的**库存股**（权益类的 Debit 余额[备抵科目](https://ou-liu-red-sugar.github.io/zh/accounting/double-entry-debits-credits-coa/#ac-02-chart-of-accounts)，并非金融资产，直接冲减股东权益）累积为大额负项，股东权益被不断压薄乃至归负，稳健利润除以极小分母便推高甚至扭曲了 ROE，Apple（AAPL）同样呈现这一特征（据各家最新 Form 10-K，金额折合亿美元：KO 总债务 454.92 亿叠加库存股 −564.23 亿，将平均归母权益压至 285.13 亿；HD 累计库存股 −959.71 亿与总债务 557.72 亿使平均权益仅剩 97.27 亿；AAPL FY2026 单年回购 863.90 亿，4.11 倍权益乘数将 ROE 推至 142.3%；MCD 营业利润率高达 46.1%、净利润 85.63 亿，但 −793.16 亿库存股与 399.73 亿长债令期末股东权益从 −37.97 亿延续为 −17.91 亿，分母为负导致 ROE 失效）。[^msft-fy26]，[^ko-fy25]，[^hd-fy25]，[^aapl-fy26]，[^mcd-fy25]

正因如此，ROE 更适合存款与保单负债本身就是经营原料的银行和保险业——如 Michael J. Mauboussin 所言，ROE 之于金融业相当于 ROIC 之于实体企业；在非金融行业里，单看高 ROE 很容易把财务杠杆错当成经营护城河。[^mauboussin-roic]

## ROIC：剥离财务杠杆后的生意底色 {#nb-e07-roic}

比较非金融企业的生意质地，要把资本结构从分子分母同时剥离，计算**投入资本回报率**（ROIC）：[^mauboussin-roic]，[^mckinsey-roic]

\[
\text{ROIC} = \frac{\text{NOPAT}}{\text{平均投入资本}}, \qquad \text{NOPAT} = \text{EBIT} \times (1 - \text{有效税率}).
\]

分子 **NOPAT** 只算主营息税后营业利润（按常态边际税率扣除所得税，不计债息与闲置现金利息）；分母**投入资本**（Invested Capital）衡量真正锁在经营里的净资本——从资产端看等于“净营运资本 ＋ 固定资产净值 ＋ 表内经营租赁使用权资产 ＋ 商誉与无形资产”，从资金端等价于“有息债务 ＋ 租赁负债 ＋ 总股东权益 − 超额现金及有价证券”（两头会计恒等：成熟公司日常运营通常仅留约占年收入 2% 的运营现金，多出的超额现金不参与主营产出，不扣除会压低现金充沛企业的 ROIC；同时须把表内经营租赁资产与负债同步纳入投入资本，并注意分子对齐——US GAAP［ASC 842］下经营租赁租金全额进营业费用，计算 NOPAT 时应把隐含租赁利息加回 EBIT，而 IFRS 16／HKFRS 16／中国大陆 CAS 21 单一模型已将租赁折旧与利息拆列，EBIT 无需重复加回）。扣掉超额现金后，**股票回购不改变 ROIC**，因为权益减少会被超额现金减少或新增债务等额抵消，借债回购在此失去放大幻觉。[^mauboussin-roic]

跨表勾稽：从投入资本与 NOPAT 算到 ROIC，再叠出账面 ROE

ROIC 剥离资本结构看生意底色 · ROE 叠加借债与回购杠杆

分子：NOPAT

EBIT × (1 − 有效税率)

分母：投入资本

债 ＋ 权益 − 超额现金

  相除

ROIC

剥离借债与回购

＞ WACC 创造价值

  ＋ 杠杆

账面 ROE

净利 ÷ 平均权益

高杠杆／负权益失真

**经营侧（净营运资本 ＋ 固定资产 ＋ 商誉无形）与融资侧（有息债务 ＋ 权益 − 超额现金）等价；举债回购只改写 ROE，不改变 ROIC。**

分母还要切出**含商誉**与**不含商誉**两种口径：[^mckinsey-roic] 保留商誉给管理层历次并购算总账，扣掉商誉则检验原厂内生业务的资本效率。放进这套标尺，四家公司的排序立刻反转：

含商誉 ROIC 与账面 ROE 的排名反转（四家公司 10-K 实证）

绿条为含商誉 ROIC（剥离杠杆）· 琥珀／红条为账面 ROE（含杠杆与回购，0%–50% 同标尺，超界折断标注）

**含商誉 ROIC
    **账面 ROE（含杠杆／回购）

MSFT FY26 **ROIC 35.2%** · **ROE 34.0%** 净现金低杠杆

****

KO FY25 **ROIC 18.5%** · **ROE 46.0%** 3.6× 杠杆反超

****

HD FY25 **ROIC 24.7%** · **ROE 145.5%** 回购压薄（超标尺折断）

****

MCD FY25 **ROIC 27.1%** · **负权益失效**

****

0% 25% 50%+

**不含商誉 ROIC：MSFT 53.1%、HD 36.6%、MCD 29.7%、KO 25.5%。比较实体公司质地须先剥离杠杆看 ROIC。**

剥掉财务杠杆后，MSFT 的含商誉 ROIC 接近 KO 两倍，MCD 也显出特许加盟生意的真实回报；HD 公司口径 ROIC 从 FY2023 的 36.7% 回落至 FY2025 的 25.7%，根源在于收购 SRS 与 GMS 新增了大额商誉，剔除商誉后原厂内生回报仍达 36.6%，双口径把外延并购账与原厂经营账清楚分开（统一融资侧口径折算为亿美元：MSFT FY2026 有效税率 19.40%、NOPAT 1,251.27 亿，平均投入资本 3,550.87 亿［含商誉 1,195.80 亿］；KO FY2025 有效税率 17.88%、NOPAT 113.01 亿，平均投入资本 610.92 亿［含商誉 168.15 亿，若再扣除 129 亿无限期商标则达 36.0%］；HD FY2025 有效税率 23.90%、NOPAT 158.97 亿，期末现金 13.89 亿低于年收入的 2% 故无超额现金扣减，平均投入资本 643.04 亿；MCD FY2025 有效税率 21.42%、NOPAT 97.39 亿，平均投入资本 360.03 亿［若并入 142 亿经营租赁负债则 ROIC 约为 19%–20%］。此外需留意两类会计边界：高研发与品牌费用当期费用化对 ROIC 具有阶段性双向扭曲：在**成熟期**会因缩小投入资本分母而抬高表观 ROIC，但在**高速成长期**却会因压扁当期 NOPAT 分子而令表观 ROIC 偏低甚至转负；AAPL FY2026 因 1,484 亿应付及流动负债形成大额负营运资本，将投入资本压至 566 亿、表观 ROIC 推高至 230% 以上，实务中需结合自由现金流交叉判断）。[^hd-fy25]，[^mcd-fy25]，[^mauboussin-roic]

用 ROIC 减去**加权平均资本成本**（WACC），即得到**经济利润** \((\text{ROIC} - \text{WACC}) \times \text{投入资本}\)。按 Mauboussin 的“一美元测试”，若资本成本为 8%，把 10,000 美元投进年赚 500 美元（ROIC 5%）的项目只值 6,250 美元，越扩产越毁灭价值；年赚 800 美元仅打平成本；只有年赚 1,100 美元（11%）以上，扩产增长才真正增厚股东财富。[^mauboussin-roic]

## ROIIC：存量护城河与未来复利跑道 {#nb-e07-roiic}

存量 ROIC 反映历史平均回报，股价定价的却是未来增量现金流，衡量新钱投出去的效率要看**增量投入资本回报率**（ROIIC）：[^mauboussin-roic]

\[
\text{ROIIC} = \frac{\Delta \text{NOPAT}}{\Delta \text{投入资本}}.
\]

建厂、扩算力或并购会在当年先垫高分母，新增盈利往往滞后一至三年才逐步释放。Mauboussin 因此建议采用 **3 至 5 年滚动窗口**，并将投入资本变动向前平移一年对齐建设时滞（即用第 3 年减第 0 年的 NOPAT 增量，除以第 2 年减第 −1 年的投入资本增量，使先期资本开支与爬坡后的盈利窗口匹配），再乘以利润再投资率即可估算内生复利增速。[^mauboussin-roic]，[^mauboussin-capalloc]

使用 ROIIC 时须防备一个极易算错的归因陷阱：**存量业务波动污染**。如果某公司过去三年几乎没新增多少资本（分母 \(\Delta \text{投入资本}\) 很小），但恰好赶上存量老业务全线提价或行业景气从低谷反弹，分子 \(\Delta \text{NOPAT}\) 大幅跳升就会算出 80% 甚至 150% 的虚高 ROIIC——这笔增量利润其实来自老盘子顺风，并不能推导出“再投一笔新钱也能赚 80%”。另有一条针对轻资产成长股的口径边界：当软件、AI 或订阅企业的新增投资主要以当期费用化的研发与获客支出（\(\Delta\text{R\&D} + \Delta\text{S\&M}\)）体现、同时高递延收入又令账面 \(\Delta\text{投入资本}\) 接近零甚至为负时，资产负债表口径的 \(\Delta\text{NOPAT} / \Delta\text{投入资本}\) 会失去意义，应补充**增量毛利对照增量研发获客投入**或**研发资本化还原口径**交叉校验。因此检验 ROIIC 时，要先把存量业务维持常态利润率后的自然贡献扣掉，再核算真正由新增产能、新店或并购带来的增量回报；连续并购体还要在分母中保留商誉全额（不可剔除商誉算“有形 ROIC”自欺欺人——如 **The Kraft Heinz Company**（KHC）在 FY2018 一次性计提 155 亿美元第四季度商誉与商标减值，正是收购溢价透支真实回报后的延迟清算[^khc-10k-18]）。

ROE、ROIC 与 ROIIC 判别图谱：定义、适用场景与陷阱

ROE、ROIC 与 ROIIC 判别对照：ROE 适用金融业与低杠杆公司，警惕回购压负权益；ROIC 适用横向比实体护城河，须扣超额现金与辨商誉；ROIIC 用 3–5 年滚动窗口衡量新钱复利跑道，结合再投资率决定长期复利增速。

**点击切换三把回报尺子。实务宜三指标联读：DuPont 查杠杆，ROIC 看存量质地，3–5 年滚动 ROIIC 看未来跑道。**

1994 年 Charlie Munger 指出，长期持有一只股票的年化回报终会向企业自身的资本回报率靠拢——前提是企业既拥有高存量回报，又具备持续把增量利润按高回报投出去的跑道。[^munger-1994] 按存量 ROIC 与增量 ROIIC 的组合，高盈利企业会分化出三种典型形态（三年滚动测算，单位亿美元：KO 从 FY2022 到 FY2025 NOPAT 由 89.35 亿增至 113.01 亿，投入资本由 542.04 亿增至 649.20 亿，对应 ROIIC 约 22.1%；MSFT 从 FY2023 到 FY2026 NOPAT 由 717.23 亿增至 1,251.27 亿［净增 534.04 亿］，按滞后一年投入资本增量 1,821.68 亿测算 ROIIC 为 29.3%，按同期投入资本增量 2,660.39 亿测算则为 20.1%）：

- **窄跑道现金牛**：KO 边际回报稳健但行业销量空间有限，资本开支仅占收入 4.4%，遂将 87.79 亿美元用于现金分红。[^ko-fy25]，[^ko-fy23]
- **宽跑道扩产型**：MSFT 云业务滞后三年 ROIIC 达 29.3%，FY2026 单年资本开支跃升至 1,159.48 亿美元使同期口径回落至 20.1%，估值分歧集中在新算力回报能否持续跨过 WACC。[^msft-fy26]，[^msft-fy23]
- **增量失血陷阱**：存量业务 ROIC 高达 30%，管理层却将新增现金投入回报仅 5% 的跨界扩张；存量均值短期依然体面，滚动 ROIIC 则会率先亮起红灯。[^mckinsey-roic]

## 资本配置的五条出路、回购价格与管理层激励 {#nb-e07-allocation-incentives}

留存自由现金流交到管理层手里共有五条出路。Warren Buffett 在 2012 年股东信中概括过配置次序：先满足主业回报高于资本成本的内生扩张，剩余资金在并购、还债、回购与分红之间横向比价，流向风险调整后最能增厚每股内在价值的去处：[^berkshire-2012]，[^mauboussin-capalloc]

1 美元留存自由现金流的五条出路：增厚还是毁灭每股价值

统一标尺：风险调整后的每股长期内在价值变化

**① 内生再投资** 增厚：ROIIC ＞ WACC · 免溢价复利

毁灭：ROIIC ＜ WACC · 越扩越亏

**② 外部并购** 增厚：含商誉全价回报超 WACC

毁灭：溢价买低回报 · EPS 幻觉

**③ 偿还债务** 增厚：高息或临近债墙优先止血

毁灭：过度闲置低息现金失效率

**④ 股票回购** 增厚：买价低于内在价值折价注销

毁灭：高估追买或仅抵 SBC 摊薄

**⑤ 现金分红** 增厚：跑道耗尽还股东、防低效囤钱

毁灭：过早刚性派息挤占高回报扩张

**资本配置没有固定套路：高回报跑道充足时优先内生再投资，跑道收窄或负债偏高时转向降债、分红或折价回购。**

并购与偿债藏着两处常见误区：McKinsey 的实证指出，只要被收购标的的盈利盖过举债税后利息，哪怕全价投资回报率低于 WACC、实质毁灭价值，首年每股收益（EPS）账面上照样会显示“增厚”。[^mckinsey-roic] 溢价并购推高负债后主动停掉回购优先降杠杆，反而更能守住信用底线——HD 收购 SRS 后便暂停股票回购，仅保留 36.79 亿美元资本开支与 91.52 亿美元分红。[^hd-fy25]

分红与回购对每股价值的改写并不对称：调查显示逾六成 CFO 宁可放弃好项目也不愿削减刚性股息[^mauboussin-capalloc]；股票回购虽更灵活，成败却完全取决于买入价与每股内在价值的对比（详见[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)）。[^berkshire-2012] 假设一家公司拥有 900 美元经营资产与 100 美元现金、共 10 股（每股内在价值 100 美元）：拿 100 美元现金按 75 美元折价回购注销 1.333 股，留存每股价值升至 103.85 美元（+3.8%）；若按 140 美元高价追买，仅注销 0.714 股，留存每股价值反而跌至 96.92 美元（−3.1%）。这套价格纪律同样适用于反向动作——当高成长企业面临远超内生现金流的高 ROIIC 扩张机会，或股价显著高于内在价值时，主动股权增发或发行低息可转债既能以更低稀释筹足弹药，又能避免债务违约壁垒（具体算术见[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-price)）。

管理层为何偏离最优配置，答案往往写在股东大会委托书（Form DEF 14A）的薪酬考核表里：奖金若只挂钩营收规模或调整后 EBITDA，极易诱发冲规模的低效并购；当长期绩效股像 HD 那样把 50% 权重绑定三年平均 ROIC，或像 KO 那样纳入三年累计自由现金流，更能约束盲目低效并购；但仍须防备指标异化（Goodhart 定律）——成熟现金牛适用 FCF 与平均 ROIC 考核，若硬套到成长期或高存量回报公司，反而会诱发为冲三年 FCF 削减长期研发与品牌投入（类似前文 KHC 的教训），或因怕拉低存量平均 ROIC 而拒绝回报高于 WACC 的优质扩张项目（改用经济利润增量考核更能避免此弊）（据 FW Cook 对美股前 250 家大公司长期激励的统计，采用相对股东总回报 TSR 的占 73%、利润指标占 53%，而挂钩 ROIC 等资本效率指标的仅占 34%、现金流指标占 16%。HD 2026 DEF 14A 披露 FY2023–FY2025 平均 ROIC 目标为 39.2%、实际完成 37.4%，绩效股最终按 70.1% 折减兑现；KO 2025–2027 期绩效股则挂钩三年累计 358 亿美元自由现金流目标）。[^hd-def14a]，[^ko-def14a]，[^mauboussin-capalloc]

最后还要结合[《股票的类型、发行与交易形式》](https://ou-liu-red-sugar.github.io/zh/notebook/stock-types-issuance-trading/)，将股票回购与股权激励（SBC）放在一起核对**期末净股数**：MSFT FY2026 斥资 222.71 亿美元回购，但大半用于抵消 124.05 亿美元 SBC 新发股份，全年稀释股数仅微降 0.16%；AAPL 同年回购 863.90 亿美元远超 137.89 亿美元 SBC，期末流通股本净缩减 1.63%，真正提高了每一股背后的权益份额（2024 年标普成分股 SBC 总额达 3,140 亿美元，对照约 1.1 万亿美元总回购。按 FY2026 年报股数表核对：MSFT 加权稀释股数由 74.65 亿股微降至 74.53 亿股；AAPL 期末实际流通股数则由 147.73 亿股净减至 145.32 亿股。跨市场核对库存股时还须区分法域规则：香港注册上市公司自 2025 年 4 月 17 日《公司（修订）条例》生效起可合法持有库存股而非强制注销［香港非上市私人公司回购后仍须即刻注销］，中国大陆 A 股依《公司法》（2023 修订）第 162 条按用途设硬期限：用于减资的回购须自收购起 10 日内注销，用于股权激励、可转债转股或维护公司价值的库存股合计不超总股本 10% 且须在三年内转让或注销，三地制度差异见[《会计的边界、账簿流转与三地体制总图》](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-three-jurisdictions)）。[^mauboussin-capalloc]，[^msft-fy26]，[^aapl-fy26]

ROE / ROIC / ROIIC 与五年资本配置推演器

期初投入资本 100 美元/股 · 税后债务利率 4.5% · 资本成本 WACC 8.0%

财务杠杆（债务/权益）0.2×

利润再投资率70%

增量回报率 ROIIC28%

互动推演器默认展示高 ROIIC 扩产复利型设定（期初投入资本 100 美元/股、存量 ROIC 25.0%、债务权益比 0.2 倍、再投资率 70%、增量 ROIIC 28.0%）：左侧显示账面 ROE 29.1%、存量 ROIC 25.0%（杠杆放大仅 +4.1 个百分点）、增量 ROIIC 28.0%（高出 8.0% 资本成本 +20.0 个百分点），第 5 年末总 ROIC 升至 26.7%。右侧展示第 0 年至第 5 年每股 NOPAT 从 25.0 复利增至 61.2 美元（隐含年增速 19.6%），其中每期 30% 为当期可分配每股 FCF（第 0 年 7.5 升至第 5 年 18.4 美元，5 年累计 66.2 美元）、70% 留存再投资，策略较零增长净增厚内在价值 +83.0%。另外两套预设分别为轻资产高 ROIC 现金牛（ROIC 24%、杠杆 1.0 倍致 ROE 43.5%、再投资 20%、ROIIC 18%、5 年累计 FCF 106.9 美元）与借债拉高 ROE 但 ROIC 平庸型（ROIC 10%、杠杆 3.0 倍致 ROE 26.5%、再投资 60%、ROIIC 6% 低于 WACC，策略净毁灭价值 −4.6%）。

高复利扩产：将 70% 利润投入 28% 的增量跑道（超资本成本 +20.0 pp），每股盈利能力以 19.6%/年复利增至第 5 年 61.2 美元/股，当期 FCF 由 7.5 升至 18.4 美元/股，策略净增厚价值 +83.0%。

**杠杆恒等式：ROE ＝ ROIC ＋（债务 ÷ 权益）×（ROIC − 税后债务利率）。把预设切到“③ 借债拉高 ROE 但 ROIC 平庸型”后，试着拖动“财务杠杆”与“利润再投资率”，可以直观看到加杠杆只抬高 ROE、不增加一分经营现金流，而把低回报再投资率降到 0% 反而止住价值毁灭。**

到这里，从三表勾稽、营运资本、盈利质量到回报指标与资本配置已全盘合拢。如何把这份历史体检转成未来路径判断与赔率取舍，接下来进入卷五，先从[《事实、判断与“价格不进权重”》](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)立住证据与报价的防火墙，再沿[《业务路径、关键驱动与余量》](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)展开未来经营推演。

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。
[^mauboussin-capalloc]: Michael J. Mauboussin & Dan Callahan，[Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf)，Morgan Stanley Counterpoint Global Insights，2025-11-05。
[^mckinsey-roic]: McKinsey & Company，[Merger valuation: Time to jettison EPS](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps) 与 [Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/why-bad-multiples-happen-to-good-companies)，含商誉与不含商誉 ROIC 及并购 EPS 增厚幻觉分析。
[^munger-1994]: Charlie Munger，*A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business*（1994，USC Business School），引文核对见 [RBC BlueBay 研究引录](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf)。
[^berkshire-2012]: Warren Buffett，[Berkshire Hathaway 2012 Shareholder Letter（Dividends 节）](https://www.berkshirehathaway.com/letters/2012ltr.pdf)，资本配置排序与低于内在价值回购原则。
[^msft-fy26]: Microsoft Corporation，[FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)与 [FY2026 EX-99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29 提交。
[^msft-fy23]: Microsoft Corporation，[FY2023 Form 10-K（截至 2023-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/msft-20230630.htm)，用于 FY2022—FY2026 投入资本与三年滚动 ROIIC 核对。
[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)与 [FY2025 EX-99.1](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-20 提交。
[^ko-fy23]: The Coca-Cola Company，[FY2023 Form 10-K（截至 2023-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000002134424000009/ko-20231231.htm)，用于 FY2022—FY2025 三年滚动 ROIIC 核对。
[^hd-fy25]: The Home Depot, Inc.，[FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm)，2026-03-18 提交，Item 7 ROIC 调节表、资本配置政策与 Item 8 经审计财报。
[^hd-def14a]: The Home Depot, Inc.，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/354950/000035495026000090/hd-20260406.htm)，2026-04-07 提交，Performance Shares 三年平均 ROIC 权重（50%）与 FY2023—FY2025 实际兑现（70.1%）。
[^mcd-fy25]: McDonald’s Corporation，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm)，2026-02-24 提交，利润表、负股东权益资产负债表与库存股披露。
[^aapl-fy26]: Apple Inc.，[FY2026 Form 10-K（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)，2026-11-03 提交，净利润、股东权益、股票回购、SBC 费用与期末流通股变动。
[^ko-def14a]: The Coca-Cola Company，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/21344/000110465926028215/ko-20260429xdef14a.htm)，2026-03-16 提交，2025—2027 周期 PSU 业绩指标与三年累计自由现金流目标（358 亿美元）。

[^khc-10k-18]: The Kraft Heinz Company，[FY2018 Form 10-K（截至 2018-12-29）](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/0001637459-19-000049-index.htm)，2019-06-07 提交，Item 7 与 Note 10 商誉与无形资产减值披露。
