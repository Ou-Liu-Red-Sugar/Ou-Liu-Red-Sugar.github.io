# 盈利质量与可比口径

厘清 GAAP 与 Non-GAAP 利润的 SEC 监管护栏及 Adjusted EBITDA、Adjusted Operating Income、Adjusted EPS 的适用边界；对照 MSFT、KO、SNOW 与 HPQ 真实调节表辨别合理剔除项与股权激励 SBC、连续重组等伪一次性项，并以现金印证、META 与 GOOGL 服务器折旧延寿及股数稀释完成盈利质量体检。

网页 / HTML: [盈利质量与可比口径](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)

语言 / Language: zh · 更新 / Revised: 2026-12-08

2026 年 2 月 25 日，**Snowflake**（SNOW）发布 2026 财年业绩，同一份公告摆出两份相反成绩单：按美国公认会计准则（GAAP），全年净亏损 **13.32 亿美元**（每股 −3.95 美元）；按**非 GAAP**（Non-GAAP）口径，公司反而盈利 **4.66 亿美元**（每股 1.25 美元，按次日收盘 173.06 美元算约 138.3 倍市盈率）。[^snow-fy26]，[^market-closes]

同一家公司、同一段十二个月的经营，为什么既能写成“巨亏 13.3 亿”，又能写成“盈利 4.7 亿”？就像上篇[《债务、融资与现金低谷》](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)末尾看到的 BA 账面营业利润混入了 9,672 M 美元一次性资产处置收益一样，真要拿利润去比较两家公司、判断偿债能力或算市盈率，还得把一次性项和管理层的调整口径拆开，再用现金流、折旧估计和稀释股数做一轮体检。

## GAAP 与 Non-GAAP：监管护栏与常见调整指标 {#nb-e06-gaap-nongaap}

同一家公司同时报出两套利润，源于财报要兼顾两种用途。**GAAP**（美国公认会计准则）是经独立审计的统一底线，保证跨公司、跨年份按同一把尺子记账；但当非主业投资大起大落、或碰上罕见诉讼与退租减值时，GAAP 净利润常会被偶发噪声掩盖。**Non-GAAP** 则是管理层在此基础上做加减后的补充口径，用来展示其眼中的经常性盈利。

管理层既有帮读者去噪的善意，也有把利润改好看的冲动。为此，美国证监会（SEC）给 Non-GAAP 划了四条硬护栏：[^sec-nongaap-cdi]，[^sec-frm-nongaap]

1. **GAAP 同等突出**：只要出现 Non-GAAP 数字，最直接可比的 GAAP 指标必须放在同等或更醒目的位置，不能拿一整张“Non-GAAP 利润表”冒充正式主表。
2. **逐项定量调节表**（Reconciliation）：每项历史 Non-GAAP 指标都须从最接近的 GAAP 起点出发，逐笔列清加减金额与原因。
3. **禁剔常态现金费用**：维持生意正常运转的现金经营开支，即便隔一两年才冒头一次，也不能当成“异常项”抹掉。
4. **双向对称与两年红线**：不能只剔亏损却留下同期一次性收益；过去两年发生过、或未来两年合理可能再发生的项目，均不得贴上“非经常”标签。

一般而言，SEC 护栏只管“不误导、有披露、可回溯”，并不替投资者裁定每一项加回值不值得认可——例如股权激励属于非现金薪酬，监管并不一刀切禁止加回，最终取舍只能由读者自己完成（上述护栏源自 SEC Regulation G、Regulation S-K Item 10(e) 及 Non-GAAP Financial Measures C&DI：同等突出度对应 Item 10(e)(1)(i)(A) 与 Question 102.10(a)；定量调节表对应 Regulation G 与 Item 10(e)(1)(i)(B)；禁止剔除常态现金费用对应 Rule 100(b) 与 Question 100.01；双向对称与两年红线对应 Question 100.03 与 Item 10(e)(1)(ii)(B)。此外，Question 100.02 要求跨期口径一致，变更须说明并视重要性重述；Question 100.04 禁止改写 GAAP 确认计量原则，如将分期确认的订阅收入改为按开票确认；Question 102.11 规定调整项不可直接以税后净额打包，所得税影响须单独列行并说明依据；Question 102.05 与 102.07 明确自由现金流无统一定义，禁止列报“每股自由现金流”或“每股 EBITDA”）。

跨市场对照港股与国际财报时，还须留意即将落地的准则升级：国际财务报告准则 **IFRS 18**（香港同步实施 **HKFRS 18**）将于 **2027 年 1 月 1 日**起强制生效，把“营业利润”划为统一法定小计，并首次把管理层对外披露的自定义盈利指标（**MPM**，Management-Defined Performance Measures）纳入经审计附注调节表；中国大陆亦已于 2026 年 8 月正式发布对标 IFRS 18 的新 CAS 30（财会〔2026〕11 号，境内外同时上市及境外上市采用 IFRS／CAS 企业自 2027-01-01 同步执行，其余境内上市企业 2029 年起执行；三地准则框架对照见[《会计的边界、账簿流转与三地体制总图》](https://ou-liu-red-sugar.github.io/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-three-jurisdictions)）（IFRS 18／HKFRS 18 要求 2027 年首年追溯重述 2026 年比较期利润表，将收支统一划分为经营、投资、筹资、所得税与终止经营五大类，并在经审计附注中逐项披露 MPM 与最直接可比法定小计之间的调节额、所得税影响及非控制性权益效应，在国际准则端补齐了与美股 SEC Regulation G 对等的透明度）。

看懂监管底线后，财报和电话会里最常碰到的三类调整口径——**Adjusted EBITDA**、**Adjusted Operating Income** 与 **Adjusted EPS**——各自站在利润表的不同台阶，用途和踩坑边界一目了然：

从 GAAP 主干到三类 Non-GAAP 口径：公式与失效边界

GAAP 利润表主干分叉为三类 Non-GAAP 调整口径：EBITDA 偏偿债粗测但忽略维持 CapEx，Adjusted Operating Income 横比主业盈利但防剔除常态 SBC 或连续重组，Adjusted EPS 做股权估值但受分子与稀释分母双重影响。

**点击切换三类 Non-GAAP 指标。依据 SEC C&DI Section 103，标准 EBITDA 起点为 GAAP 净利润，额外剔除其他项目须改称 Adjusted EBITDA。**

三类口径里，**EBITDA** 在股权估值中尤其容易误导。债市契约拿它粗看短期偿债缓冲尚可理解，可厂房、基站和服务器都是提前掏现金买的，用旧后还得掏钱换新。Warren Buffett 在 2015 年股东信中提醒，折旧几乎总是真实现金成本，重资产行业的维持性资本开支常高于折旧，拿 EBITDA 估值只会把公司看便宜。[^buffett-2015]

## 逐项拆解 Non-GAAP 调整项：哪些该剔除，哪些不能剔除 {#nb-e06-adjustments}

面对五花八门的调节表，不必全盘照收，也没必要一概拒斥。按经济性质把常见调整项分成三类，就能迅速分清哪些在去噪、哪些在粉饰。

**第一类**是与主业无关的偶发噪声，前提是双向对称。非主业**权益法投资净收益**（对具重大影响的参股公司按持股比例并入盈亏，ASC 323）大起大落，或遇偶发税项与退租减值，涨跌都剔除反而看清主业。**Microsoft**（MSFT）FY26 扣回 OpenAI 权益法投资净收益，令 Non-GAAP 利润反低近 50 亿美元；[^msft-fy26] **The Coca-Cola Company**（KO）FY25 双向扣回后，可比增速也从 23% 回到 4%（明细核对：MSFT FY26 GAAP 净利润 133,749 M 美元同比增 31%，因 OpenAI 权益法投资税后影响由 FY25 的 −3,620 M 转为 FY26 的 +4,963 M 而被垫高 9 个百分点，对称扣回后 Non-GAAP 净利润 128,786 M 美元同比增 22%，且 12,405 M 美元 SBC 全部保留在成本内。KO FY25 归属 GAAP 净利润 13,107 M 美元、稀释 EPS 3.04 美元，加回 867 M 减值与 73 M 重组的同时，对称扣回 878 M 一次性税务利好、66 M 处置净利得与 163 M 其他净收益，得可比净利润 12,958 M 美元、稀释 EPS 3.00 美元，正是《收入增长与市场预期》采用的同口径基数；SNOW FY26 退出 San Mateo 办公楼计提的 108.6 M 美元减值也属偶发项）。[^ko-fy25]

**第二类**是看用途决定的灰色项——**并购无形资产摊销**。公司溢价收购同行后，多付对价会分摊到客户关系、商标或专利上逐年摊销。Warren Buffett 给过一条实用分界：外购软件会过时重买，摊销算真成本；记账分摊的“客户关系”不会按年蒸发，看现有业务盈利能力时可暂分开看。[^buffett-2015] 但若公司靠年年并购撑增长，长期忽略摊销等于免掉了收购本钱。

**第三类**是不应盲目剔除的“伪一次性”项，常见雷区是**股权激励费用**（SBC）与**连续重组**。不少科技公司把 SBC 整笔加回，理由是发股票不花当期现金。可 Warren Buffett 反问：“既然叫薪酬，薪酬如果不是费用，它还能是什么？”[^buffett-2015] 用股票代发工资，只是把人力开支转嫁给老股东；对早期高速成长期企业而言，合理比例的股权激励确实能帮助保留账面现金跑道，判别健康扩张与掠夺性稀释的关键在于 SBC 占营收比重是否随规模稳步收敛、以及年化净股本稀释是否显著低于每股业务增速。反观 SNOW FY26（SBC 仍占收入 36.5% 且同步耗费巨额回购与代扣税现金），两条路都躲不开真实代价：[^snow-fy26]

为什么“SBC 是非现金费用”只是错觉（SNOW FY2026）

不回购就摊薄每股现金流，回购对冲就把工资搬进融资现金流

SNOW 股票报酬

16.0 亿美元

含税加回 17.1 亿 · 占收入 36.5%

**路径一：不回购** 转盈稀释股数 +10.3%

**→ 老股份额稀释** 摊薄每股自由现金流

**路径二：回购对冲** 融资流出 15.5 亿美元

**→ 挪到融资端的工资** 已超全年 11.2 亿 FCF

**SNOW FY2026 融资流出 15.5 亿美元含回购 8.74 亿与员工归属税净额结算 6.73 亿；两条路径都躲不开真实人力代价。**

正因如此，核对[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)里的回购时，得先扣掉对冲 SBC 摊薄的部分。另一大雷区是**连续重组**（Restructuring）：十几年关厂一次可以单列，可 **HP Inc.**（HPQ）连剔三年重组费，年报当天又推未来三年新计划，[^hpq-fy25]，[^hpq-fy24] 说明它已是常态经营开支。把 MSFT、SNOW 与 HPQ 并排看，同一规则下的正反走向清清楚楚：

同套 Non-GAAP 规则的三种用法：克制扣回、高 SBC 洗白与连续重组

MSFT FY2026（M 美元）：GAAP 净利润 133,749 对称向下扣回 OpenAI 投资净收益 −4,963 得 Non-GAAP 净利润 128,786（反低 3.7%），且 12,405 M 股权激励全程保留为费用。

SNOW FY2026（M 美元）：GAAP 净亏损 −1,331.6 加回办公减值与无形摊销 +225.0 及高额 SBC 含税 +1,710.7、扣税 −138.2 后扭亏为 Non-GAAP 净利润 +465.9。

HP Inc.（HPQ）连续重组警示：FY23 剔除 527 M、FY24 剔除 301 M、FY25 剔除 405 M，且新宣布 FY26–FY28 预计再发生约 650 M 重组费。

**点击切换三家样本。MSFT 演示提升可比性的克制用法；SNOW 与 HPQ 展示 SBC 加回与连续重组如何抬高账面盈利。**

## 互动调节审查：亲手重算独立可比利润与市盈率落差 {#nb-e06-auditor}

读财报时养成一个习惯：把管理层的调节表当成**原材料清单**，逐行勾选自己认可的剔除项，算出**独立可比利润**再重算市盈率。下面内置了 **SNOW**、**HPQ** 与 **MSFT** 三组真实财报，你可以切换公司并逐项勾选，实时观察利润、稀释股数和市盈率的落差：

GAAP → Non-GAAP 互动调节审查器：逐项重算独立可比利润与 P/E

Snowflake FY2026（截至 2026-01-31）· 参考价 173.06 美元（2026-02-26 收盘）

互动 GAAP 至 Non-GAAP 调节审查器（三组真实公司预设）：一、Snowflake（SNOW）FY2026（参考价 173.06 美元）：GAAP 归属净亏损 −1,331.6 M（337.5 M 股，EPS −3.95 美元，P/E 亏损）；管理层 Non-GAAP 归属净利润 +465.9 M（372.3 M 稀释股，EPS 1.25 美元，P/E 138.3 倍）。调节项含办公退租减值 +108.6 M、并购债务重组净项 +6.3 M、并购无形资产摊销 +110.1 M 与股权激励 SBC +1,710.7 M（全选配套所得税 −138.2 M）。默认仅认可前两项偶发项、拒绝 SBC 与无形摊销时，独立可比利润仍为 −1,224.7 M（EPS −3.63 美元，深度亏损），比管理层口径低 1,690.6 M。二、HP Inc.（HPQ）FY2025（参考价 23.98 美元）：GAAP 净利润 2,529 M（953 M 股，EPS 2.65 美元，P/E 9.0 倍），管理层 Non-GAAP 2,972 M（EPS 3.12 美元，P/E 7.7 倍）；若认可偶发并购诉讼与一次性税项正常化及无形摊销、但拒绝连续三年发生的 405 M 重组费，独立可比利润降至 2,631.8 M（EPS 2.76 美元），P/E 由 7.7 倍升至 8.7 倍。三、Microsoft（MSFT）FY2026（参考价 451.10 美元）：GAAP 净利润 133,749 M（7,453 M 股，EPS 17.95 美元，P/E 25.1 倍），对称扣回 OpenAI 权益法投资净收益 −4,963 M 得 Non-GAAP 128,786 M（EPS 17.28 美元，P/E 26.1 倍）；另有反向模拟项演示若效仿同行加回 12,405 M 股权激励（税后约 +9,999 M），P/E 会被人为压低至 24.2 倍。

拒绝剔除 1,710.7 M 股权激励后，SNOW 独立可比利润仍为 −1,224.7 M 美元（深度亏损），与管理层 Non-GAAP 的 +465.9 M（138.3 倍 P/E）形成根本反差。

**三家公司参考价均取各自财报发布后次一交易日收盘价；全部勾选实际调节项时精确还原至管理层披露的 Non-GAAP 归属净利润与稀释 EPS。**

在三组预设之间切一遍，结论就很直观：跨公司比较市盈率前，须先把各家的盈利口径拉回同一条起跑线。拿 MSFT 不剔除 SBC 的 26.1 倍 P/E，去和一家踢掉三成以上收入占比 SBC 的软件公司比倍数，等于拿两把刻度不同的秤称体重。

## 会计估计、现金印证与股数口径：盈利质量的三道体检 {#nb-e06-quality}

就算绕开所有 Non-GAAP 包装、只看经过审计的 **GAAP 利润**，两家净利润完全相同的公司，盈利含金量仍可能差很远。筛出账面水分，通常要做三道体检。

**第一道体检**看**经营现金流／净利润**与**应计项比例**。权责发生制下的利润由“已落袋的现金”和“靠赊销、备货或账面估计撑起的应计项”组成，常用两把尺子交叉印证：

\[
\text{现金含金量}=\frac{\text{经营现金流（CFO）}}{\text{净利润}},\qquad
\text{应计项比例}=\frac{\text{净利润}-\text{经营现金流（CFO）}}{\text{期初期末平均总资产}}.
\]

**Richard G. Sloan** 在 1996 年检验了三十年间四万余个美股公司年度样本后发现，靠应收账款激增、存货积压或费用资本化撑起的“高应计盈利”，次年持续性明显弱于有现金流托底的盈利；市场常常只盯利润数字，导致高应计公司随后一年普遍跑输。[^sloan-1996]

有两类跨准则与并购期常见失真，光看当期利润表很难察觉：一是**研发与软件资本化双向口径差**——国际准则 IFRS（IAS 38）、香港 HKAS 38 与中国大陆 CAS 6 均允许满足技术可行性等条件的开发阶段支出资本化为无形资产（具体科目落点见[复式记账与科目表](https://ou-liu-red-sugar.github.io/zh/accounting/double-entry-debits-credits-coa/#ac-02-chart-of-accounts)），美股内部开发软件准则（ASC 350-40）与对外销售软件准则（ASC 985-20）亦允许类似处理，相较全额费用化会同时抬高当期营业利润与经营现金流（流出转入投资现金流）；但反过来，US GAAP 强制把绝大部分有机研发与获客当期费用化，也会系统性压低有机研发型成长股的表观利润与净资产（相对于建厂资本化的重资产公司或并购入账无形资产的同行），因此跨公司对比须把研发处理拉到同一口径（统一费用化或统一资本化摊销）后再比较；二是**连续并购积累的商誉与品牌减值风险**——例如 **The Kraft Heinz Company**（KHC）在激进并购整合后多年呈现高账面利润率，却在 FY2018 Form 10-K 中一次性确认约 **155 亿美元**第四季度（全年累计 **159 亿美元**，含约 70 亿美元商誉与 89 亿美元 Kraft、Oscar Mayer 等商标）非现金减值，暴露出长期压缩品牌投入换取短期利润的真实代价。[^khc-10k-18]

不过，这一比值切忌机械照套，双向背离都得顺着现金流量表查明原因。CFO 远低于净利，有时只因偶发大额付款（例如 KO FY25 付清一次性 fairlife 尾款，还原后便回到 1 倍以上）[^ko-fy25]，或是高增速正营运资本企业正常扩产备货（如[《收入、回款与营运资本》](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/)里的 NVDA）；CFO 远高于净利，则要分清是 MSFT 式折旧与预收款支撑（仍须对照[《利润、资本开支与现金》](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/)查资本开支）、衰退企业清库存收旧账带来的短期回血，还是 SNOW 式被巨额 SBC 加回撑胖的表观现金流。[^msft-fy26]，[^snow-fy26]

**第二道体检**查**会计估计变动**。一台数据中心服务器到底能用 4 年、5.5 年还是 6 年，并没有固定物理标准，全凭管理层估计。近年来算力开支大增，**Meta Platforms**（META）与 **Alphabet**（GOOGL）等云巨头陆续拉长了服务器折旧年限：[^meta-10k-25]，[^googl-10k-23] 账面折旧一降，当期 GAAP 利润立刻变厚，可公司银行账户并没有多进一分钱。

延长服务器折旧年限：账面利润瞬间增厚，现金流一分未变

META FY25（延至 5.5 年）与 GOOGL FY23（4→6 年）10-K 附注实证

估计变更（ASC 250）

折旧 4 年 → 6 年

未来适用法 · 不重述历史期数字

利润表：GAAP 净利瞬增 +4.1%–4.3%

META +25.9 亿 · GOOGL +30.0 亿

现金流量表：CFO 与 FCF 变动 ＝ 0

折旧在 CFO 加回 · CapEx 已付 · 税法独立

**折旧延寿采用未来适用法，首年同比利润增速会被自然垫高，但硬件真实损耗与自由现金流一分未变。**

读到这类附注时，要穿透首年被垫高的同比增速，追问背后的经营现实：机房里的通用服务器与 AI 芯片在软件调度优化后，经济寿命到底真的拉长到了 5.5 至 6 年，还是随着芯片换代提速，几年后反而会集中爆发提前报废与减值？值得留意的是，美国会计准则已发布 **ASU 2024-03**（利润表费用拆解，DISE），自 **2026 年 12 月 15 日之后开始的年度报告期**（对自然年美股上市公司即 FY2027 年报起）要求在附注中逐项拆出存货采购、员工薪酬、折旧与无形资产摊销，未来核查各费用线内的折旧变动将更直接。

折旧年限调整在准则上属于“会计估计变更”，只向前摊薄剩余账面净值而不重述上年，且不影响税法折旧下的当期实付现金税（依 ASC 250，延寿变更首年的营业利润同比增速会被机械垫高；税务端仍按加速折旧表申报，账税差异只变动递延所得税负债，一分钱现金也没多进账；上述 ASU 2024-03 经 ASU 2025-01 明确生效期后，还将自 FY2028 季报起覆盖中期披露，便于按季追踪主营成本与研发费用内嵌折旧）。

**第三道体检**核对**基本股数与稀释股数**（Basic vs Diluted）。盈利质量不只看分子，分母变动同样决定每一股能分到多少利润。基本股数只算已发行普通股，稀释股数还会计入尚未归属的限制性股票单位（RSU）、行权价低于市价的价内期权和可转债等潜在新股。

常被忽略的股数陷阱叫**反稀释规则**（Anti-dilution）：公司在 GAAP 亏损时，把潜在新股放进分母反而会把每股亏损除小，因此准则规定亏损期一律跳过潜在稀释股份。结果一朝转盈，这些潜伏股份会瞬间涌进分母——SNOW FY26 的股数就在转盈口径下猛跳 **10.3%**，而成熟巨头 MSFT 的基本与稀释股数几乎重合（计算规则上，期权与 RSU 按库存股法 Treasury Stock Method 扣减行权款可购回股数，可转债按假设转换法 If-Converted Method 在分子加回税后债息并在分母计入全部转股。SNOW FY26 亏损期反稀释锁在 337.5 M 股，转盈后计入 23.7 M 股员工股权激励与 14.6 M 股可转债、扣减 3.5 M 股防稀释看涨期权对冲合约［Capped Calls］，跳升至 372.3 M 股，将 EPS 从 1.38 美元压低至 1.25 美元；MSFT FY26 基本 7,429 M 对稀释 7,453 M 股，差幅仅 0.3%）。[^snow-fy26]，[^msft-fy26]

GAAP 盈利质量的三道体检：现金、折旧与分母

现金印证体检：MSFT CFO/净利 1.37 倍（再核 1,159 亿 CapEx）；KO 报表 0.56 倍还原 fairlife 尾款后 1.03 倍；SNOW 亏 13.3 亿靠 SBC 加回撑出 CFO +12.2 亿。

折旧延寿体检：META FY25 延至 5.5 年增厚净利 25.9 亿，GOOGL FY23 延至 6 年增厚净利 30.0 亿，CFO 均无变化。

分母稀释体检：MSFT FY26 基本与稀释股数仅差 +0.3%；SNOW FY26 转盈触发 34.8 M 净稀释股（+10.3%），压低 Non-GAAP EPS。

**点击切换三道 GAAP 体检。估值与跨年比较时，须将分子调整、现金流与稀释分母合在一起核验。**

把利润分子、现金印证、折旧估计和股数分母校准到同一把尺子后，财报里的盈利才真正可比。接下来要追问的是：公司赚回来的真现金流向了再投资、并购、还债还是回购，管理层激励又怎样塑造这些取舍——下一篇[《资本配置、激励与每股结果》](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)继续展开。

[^snow-fy26]: Snowflake Inc.，[FY2026 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/1640147/000162828026011631/fy2026q4earnings.htm)（2026-02-25）与 [FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1640147/000164014726000008/snow-20260131.htm)，截至 2026-01-31 的利润表、现金流量表、GAAP—Non-GAAP 调节表及稀释股数明细。
[^market-closes]: 财报后次一交易日收盘参考价：SNOW 2026-02-26 收盘 173.06 美元、HPQ 2025-11-26 收盘 23.98 美元，以及 MSFT 2026-07-30 收盘 451.10 美元（与《亏损、波动与持有能力》一致），见 [Yahoo Finance 历史行情](https://finance.yahoo.com/quote/SNOW/history/)。
[^sec-nongaap-cdi]: U.S. Securities and Exchange Commission，[Non-GAAP Financial Measures — Compliance and Disclosure Interpretations（C&DI）](https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures)，最近更新 2022-12-13，涵盖 Question 100.01–100.04、102.03、102.05、102.07、102.10–102.11 与 103.01–103.02。
[^sec-frm-nongaap]: U.S. Securities and Exchange Commission，[Financial Reporting Manual Topic 8（Section 8130：Regulation G 与 Regulation S-K Item 10(e)）](https://www.sec.gov/about/divisions-offices/division-corporation-finance/financial-reporting-manual/frm-topic-8)，2026-11-27 查阅。
[^buffett-2015]: Warren Buffett，[Berkshire Hathaway Inc. 2015 Shareholder Letter](https://www.berkshirehathaway.com/letters/2015ltr.pdf)，2016-02-27，关于收购无形资产摊销、股权激励费用（Stock-based compensation）与折旧／EBITDA 的原文论述。
[^msft-fy26]: Microsoft Corporation，[FY2026 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29，截至 2026-06-30 的 OpenAI 权益法投资影响 Non-GAAP 调节表、SBC 费用、CFO 及基本／稀释股数原件。
[^ko-fy25]: The Coca-Cola Company，[FY2025 全年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-10，截至 2025-12-31 的 GAAP 与 Comparable（Non-GAAP）利润及 EPS 调节表与 fairlife 尾款说明。
[^hpq-fy25]: HP Inc.，[FY2025 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/47217/000004721725000068/hp103125exhibit991q425.htm)，2025-11-25，截至 2025-10-31 的 GAAP—Non-GAAP 调节表与 Fiscal 2026 Plan（预计 650 M 美元重组费）披露。
[^hpq-fy24]: HP Inc.，[FY2024 Q4 及全财年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/47217/000004721724000075/hp103124exhibit991q424.htm)，2024-11-26，核对 FY2023 重组及其他费用 527 M 与 FY2024 301 M 美元。
[^sloan-1996]: Richard G. Sloan，[Do Stock Prices Fully Reflect Information in Accruals and Cash Flows About Future Earnings?](https://publications.aaahq.org/accounting-review/issue/71/3)，*The Accounting Review*，Vol. 71, No. 3（1996 年 7 月），pp. 289–315。
[^meta-10k-25]: Meta Platforms, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm)，截至 2025-12-31，Note 1（Use of Estimates）关于服务器与网络资产延至 5.5 年减少折旧 2.92 B、增加净利润 2.59 B 美元（稀释 EPS +1.00 美元）的披露。
[^googl-10k-23]: Alphabet Inc.，[FY2023 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204424000022/goog-20231231.htm)，2024-01-31 提交，Note 1（Use of Estimates）关于服务器折旧由 4 年延至 6 年减少折旧 3.9 B、增加净利润 3.0 B 美元（每股 +0.24 美元）的披露。

[^khc-10k-18]: The Kraft Heinz Company，[FY2018 Form 10-K（截至 2018-12-29）](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/0001637459-19-000049-index.htm)，2019-06-07 提交，Item 7 与 Note 10 Goodwill and Intangible Assets（第四季度约 155 亿美元、全年累计 159 亿美元商誉与无形资产减值）。
