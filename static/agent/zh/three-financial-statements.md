# 三张财报与经营活动

区分时点快照与期间录像，借一家简化制造厂的六笔交易联动看懂利润表、资产负债表与现金流量表怎样同步改写；再以 Microsoft（MSFT）FY26 与 Coca-Cola（KO）FY25 真实财报拆解“利润不等于现金”的两种方向，并厘清财年、自然年与报告时滞。

Entry: zh-three-financial-statements | Node: NB-E01 | Language: zh | Editorial revision: 2026-12-08

[网页原文](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/) · [纯正文与脚注](https://ou-liu-red-sugar.github.io/llms/zh/notebook/three-financial-statements.md) · [Agent 索引](https://ou-liu-red-sugar.github.io/agent/zh/index.md)

## 按节读取

- [三张报表的分工：时点快照与期间录像](https://ou-liu-red-sugar.github.io/agent/zh/read/three-financial-statements/nb-e01-three-statements.md)
- [跟随一家简化制造厂：六笔交易同步改写三张表](https://ou-liu-red-sugar.github.io/agent/zh/read/three-financial-statements/nb-e01-walkthrough.md)
- [经营、投资与融资现金流：真实财报里的两种背离](https://ou-liu-red-sugar.github.io/agent/zh/read/three-financial-statements/nb-e01-cash-flows.md)
- [财年、自然年、季度编号与报告时滞](https://ou-liu-red-sugar.github.io/agent/zh/read/three-financial-statements/nb-e01-fiscal-calendar.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261208b">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

前两篇[《客户、产品与收费方式》](/zh/notebook/customers-products-pricing/)与[《收入增长与市场预期》](/zh/notebook/revenue-growth-expectations/)把公司怎么收钱、收入怎样增长拆清了，下一个问题立刻落到账本上：像[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)里的 GE Vernova（GEV）燃气轮机订单，签单、交付确认收入与收到货款往往不在同一天；[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)里提到的 Microsoft（MSFT）在 2026 年 7 月 29 日就发了 **FY26 Q4** 财报，为何刚过七月就结束了“2026 财年”？

要读懂一家上市公司的全部财务数字，得把**利润表**（Income Statement）、**资产负债表**（Balance Sheet）和**现金流量表**（Cash Flow Statement）合在一起看。它们分别从权责成果、存量家底和现金流转三个机位，记录同一段经营活动。

## 三张报表的分工：时点快照与期间录像 {#nb-e01-three-statements}

按照美国证监会（SEC）《Beginners’ Guide to Financial Statements》的划分，三张报表先按时间属性分成两类：[^sec-guide]

- **资产负债表**（时点快照）：拍下某一天收盘那一刻（例如 2026 年 6 月 30 日）公司手里有多少**资产**（现金、应收账款、存货、厂房设备、商誉等），欠了别人多少**负债**（应付账款、预收客户款、银行借款与债券等），剩余归股东所有的净值就是**股东权益**。任意一个时点都满足会计恒等式：

\[
\text{总资产}=\text{总负债}+\text{股东权益}.
\]

- **利润表**（期间录像：权责发生制）：记录两个时点之间（一个季度或一个财年）企业交付了多少商品和服务（**收入**），为此消耗了多少对应成本与费用（**营业成本、研发、销售、管理、折旧、利息与税费**），最后得出**净利润**与**每股收益**（EPS）。权责发生制盯的是“有没有完成交付、有没有发生经济消耗”，不管现金当天有没有进出银行账户。
- **现金流量表**（期间录像：收付实现制）：记录同一期间里银行账户真金白银的流入和流出，并按性质拆成三栏——主营业务收付的**经营现金流**（CFO）、买厂房设备或买卖投资的**投资现金流**（CFI），以及借还债、增发、回购和派息的**融资现金流**（CFF）。

<span data-text-versions id="nb-e01-text-statements">三张表靠两条硬勾稽紧紧锁在一起：利润表的净利润减去现金分红后，滚入资产负债表的**留存收益**（股东权益）；现金流量表三栏净额加上期初现金，正好等于期末资产负债表上的**现金余额**<span data-text-detail>（完整法定年报通常还附第四张主表——股东权益变动表，用于承接绕过净利润直接计入权益的“其他综合收益”如外币折算差额与跨期套期储备。另需留意 2027 年起两项重大报表列报升级：国际与香港准则下的 **IFRS 18／HKFRS 18** 将自 2027-01-01 强制生效并追溯重述 2026 比较期，把利润表固定划分为经营、投资、筹资等五大类并强制列示“营业利润”小计及管理层业绩指标 MPM 调节；美国 US GAAP 下的 **ASU 2024-03**（经 ASU 2025-01 明确于 2027 财年对公众企业生效）则要求在附注把成本费用进一步拆出存货采购、员工薪酬、折旧与摊销）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure e01-link-map" id="nb-e01-link-map">
<div class="ff-head"><p class="ff-title">三张报表的两条硬勾稽：现金流与留存收益</p><span class="ff-sub">单位：美元 · 沿用下方制造厂 Q1 账本（详细科目见下方互动账本）</span></div>
<div class="nb-fig-stage">
<div class="nb-fork">
  <div class="nb-step">
    <p class="nb-step-title">期初资产负债表</p>
    <p class="nb-step-text">1 月 1 日时点</p>
    <p class="nb-step-foot" style="font-weight:700">现金 0 · 权益 0</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-branches">
    <div class="nb-step is-core">
      <p class="nb-step-title">现金流量表（Q1 期间）</p>
      <p class="nb-step-text">CFO +20k · CFI −60k · CFF +145k</p>
      <p class="nb-step-foot" style="color:var(--ff-share);font-weight:700">期末现金 ＝ 105,000（直连期末资产端）</p>
    </div>
    <div class="nb-step is-warn">
      <p class="nb-step-title">利润表（Q1 权责期间）</p>
      <p class="nb-step-text">收入 75,000 → 营业利润 22,000 · 净利润 17,000（分红 5,000）</p>
      <p class="nb-step-foot" style="color:var(--ff-cash-text);font-weight:700">留存收益 +12k（直连期末权益端）</p>
    </div>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-core">
    <p class="nb-step-title">期末资产负债表 (3/31)</p>
    <ul class="nb-step-list">
      <li class="is-em"><strong>现金 105,000</strong> · 总资产 ＝ 202,000</li>
      <li>负债 90,000 ＋ 权益 112,000</li>
      <li class="is-warn"><strong>含留存收益 12,000</strong>（投入 100k ＋ 留存 12k）</li>
    </ul>
  </div>
</div>
</div>
<figcaption>先抓这两条跨表硬桥，下一节的互动账本可以逐笔回放应收 30k、存货 10k、设备净值 57k、应付 40k 与借款 50k 的完整变动。</figcaption>
</figure>

## 跟随一家简化制造厂：六笔交易同步改写三张表 {#nb-e01-walkthrough}

抽象看定义容易犯晕，我们直接跟着一家简化的零件装配小厂走完第一个季度。六笔真实生意里最常见的交易依次发生：股东出资加银行借款、现金买机器、赊购原材料、交付产品并部分赊销、支付工资利息税并计提折旧、最后向股东派发现金分红。

默认页面展示第 ⑥ 步的期末全貌；点击上方步骤 ① 至 ⑥，逐笔看每一件事怎样同步改写三张表（橙底高亮行即该步发生变动的科目）：

<figure class="flow-figure e01-ledger" id="nb-e01-ledger" data-e01-ledger>
<div class="ff-head"><p class="ff-title">一家简化制造厂的一季度账本：六笔交易联动三张表</p><span class="ff-sub">单位：美元 · 教学简化设定 · 每一步均严格满足三表勾稽</span></div>
<div class="e01-steps" hidden><button type="button" data-e01-step="1">① 筹资起步</button><button type="button" data-e01-step="2">② 现金买设备</button><button type="button" data-e01-step="3">③ 赊购原料</button><button type="button" data-e01-step="4">④ 交付并赊销</button><button type="button" data-e01-step="5">⑤ 费用与折旧</button><button type="button" data-e01-step="6" aria-pressed="true">⑥ 派息期末</button></div>
<div class="e01-panels business-exchange" aria-label="简化制造厂第一季度六步交易联动结果（单位：美元）：第 1 步股东出资 100,000 加银行借款 50,000，利润为 0、融资现金流 +150,000、资产与负债权益均为 150,000。第 2 步现金 60,000 买设备，利润仍为 0、投资现金流 −60,000、现金 90,000 加设备 60,000。第 3 步赊购原料 40,000，存货与应付账款同增 40,000，总资产 190,000。第 4 步消耗 30,000 存货交付售出 75,000（现收 45,000、赊销应收 30,000），毛利 +45,000、经营现金流 +45,000。第 5 步付现工资房租 20,000 与利息税 5,000，另计提非现金折旧 3,000，净利润落为 +17,000，经营现金流为 +20,000（高于净利润 3,000）。第 6 步派发现金股息 5,000，净利润不变仍为 +17,000，融资现金流降为 +145,000，期末现金 105,000、应收 30,000、存货 10,000、设备净值 57,000、总资产 202,000，等于应付 40,000 加借款 50,000 加实收资本 100,000 加留存收益 12,000。">
<div class="e01-card">
<div class="e01-chead"><strong>利润表</strong><span>本季累计</span></div>
<div class="e01-rows">
<div class="e01-row" data-e01-row="is-rev"><span>营业收入</span><strong data-e01-v="is-rev">75,000</strong></div>
<div class="e01-row" data-e01-row="is-cogs"><span>营业成本</span><strong data-e01-v="is-cogs">−30,000</strong></div>
<div class="e01-row" data-e01-row="is-opex"><span>工资与房租</span><strong data-e01-v="is-opex">−20,000</strong></div>
<div class="e01-row" data-e01-row="is-dep"><span>设备折旧（非现金）</span><strong data-e01-v="is-dep">−3,000</strong></div>
<div class="e01-row" data-e01-row="is-inttax"><span>利息与所得税</span><strong data-e01-v="is-inttax">−5,000</strong></div>
<div class="e01-row e01-tot" data-e01-row="is-ni"><span>净利润</span><strong data-e01-v="is-ni">+17,000</strong></div>
</div>
</div>
<div class="e01-card">
<div class="e01-chead"><strong>现金流量表</strong><span>本季累计</span></div>
<div class="e01-rows">
<div class="e01-row" data-e01-row="cf-cfo"><span>经营现金流 CFO</span><strong data-e01-v="cf-cfo">+20,000</strong></div>
<div class="e01-row" data-e01-row="cf-cfi"><span>投资现金流 CFI</span><strong data-e01-v="cf-cfi">−60,000</strong></div>
<div class="e01-row" data-e01-row="cf-cff"><span>融资现金流 CFF</span><strong data-e01-v="cf-cff">+145,000</strong></div>
<div class="e01-row e01-tot" data-e01-row="cf-cash"><span>期末现金余额</span><strong data-e01-v="cf-cash">105,000</strong></div>
</div>
</div>
<div class="e01-card">
<div class="e01-chead"><strong>资产负债表</strong><span>当前时点</span></div>
<div class="e01-bs-cols">
<div>
<div class="e01-bs-sub">资产（钱花在哪）</div>
<div class="e01-rows">
<div class="e01-row" data-e01-row="bs-cash"><span>现金</span><strong data-e01-v="bs-cash">105,000</strong></div>
<div class="e01-row" data-e01-row="bs-ar"><span>应收账款</span><strong data-e01-v="bs-ar">30,000</strong></div>
<div class="e01-row" data-e01-row="bs-inv"><span>存货</span><strong data-e01-v="bs-inv">10,000</strong></div>
<div class="e01-row" data-e01-row="bs-ppe"><span>设备净值</span><strong data-e01-v="bs-ppe">57,000</strong></div>
<div class="e01-row e01-tot"><span>总资产</span><strong data-e01-v="bs-ta">202,000</strong></div>
</div>
</div>
<div>
<div class="e01-bs-sub">负债与权益（钱从哪来）</div>
<div class="e01-rows">
<div class="e01-row" data-e01-row="bs-ap"><span>应付账款</span><strong data-e01-v="bs-ap">40,000</strong></div>
<div class="e01-row" data-e01-row="bs-debt"><span>银行借款</span><strong data-e01-v="bs-debt">50,000</strong></div>
<div class="e01-row" data-e01-row="bs-pic"><span>实收资本</span><strong data-e01-v="bs-pic">100,000</strong></div>
<div class="e01-row" data-e01-row="bs-re"><span>留存收益</span><strong data-e01-v="bs-re">12,000</strong></div>
<div class="e01-row e01-tot"><span>负债＋权益</span><strong data-e01-v="bs-tle">202,000</strong></div>
</div>
</div>
</div>
</div>
</div>
<p class="e01-note" data-e01-note>⑥ 派发现金股息 5,000（期末全貌）：分红属于利润分配，不改变利润表净利润（仍为 17,000）；现金从融资活动流出 5,000，期末留存收益落在 12,000，三表精确咬合。</p>
<figcaption>间接法核对经营现金流：净利润 17,000 ＋ 非现金折旧 3,000 − 应收增加 30,000 − 存货增加 10,000 ＋ 应付增加 40,000 ＝ +20,000 美元。</figcaption>
</figure>

沿着这六步走一遍，初学者最容易踩的四个会计误区自然理顺：

1. **融到钱不等于赚到钱**（步骤 ①）：股东投进来 100,000 美元、银行贷进来 50,000 美元，账户现金立刻鼓起来，但利润表纹丝不动；资产负债表同时记下实收资本与银行借款。
2. **买机器当天不算费用**（步骤 ② 与 ⑤）：花 60,000 美元买一台用五年的设备，现金立刻在投资活动流出，利润表当天不扣费用，改按使用年限每季计提 3,000 美元**折旧**慢慢摊进成本，同时把资产负债表里的设备净值压低到 57,000 美元。
3. **确认收入不等于收到现金**（步骤 ③ 与 ④）：产品交付客户就记 75,000 美元收入和 30,000 美元存货成本，可现金只收回 45,000 美元，其余 30,000 美元挂在应收账款上；同时欠着供应商 40,000 美元原料款还没付，这两头错期正是营运资本调节的来源。
4. **现金分红不是利润表费用**（步骤 ⑥）：派发 5,000 美元股息后，净利润仍是 17,000 美元，真正减少的是银行现金和期末留存收益（由 17,000 降至 12,000）。

如果想顺着账簿上游看清这六笔交易怎样经由 Debit / Credit 复式分录和科目表写入总账并时刻守恒，可衔接基础会计学笔记[《复式记账的守恒结构：Debit / Credit 方向、科目表与会计分录》](/zh/accounting/double-entry-debits-credits-coa/)。

## 经营、投资与融资现金流：真实财报里的两种背离 {#nb-e01-cash-flows}

把这套框架放进真实上市公司按美国公认会计准则（GAAP）编报的 SEC 正式年报，就能看到“净利润不等于现金变动”会在两个相反方向同时出现。这里取前文反复读过的两家公司——正在全力扩建 AI 数据中心的 **Microsoft**（MSFT，2026 财年截至 2026 年 6 月 30 日），以及轻资产浓缩液模式的 **The Coca-Cola Company**（KO，2025 财年截至 2025 年 12 月 31 日）：

<figure class="flow-figure e01-real-cf" id="nb-e01-real-cf" data-ff-views>
<div class="ff-head"><p class="ff-title">真实财报里的三表对照：重资本扩张（MSFT）vs 轻资产（KO）</p><div class="ff-switch" role="group" aria-label="切换公司" hidden><button type="button" data-ff-view-choice="msft" aria-pressed="true">MSFT · FY2026</button><button type="button" data-ff-view-choice="ko" aria-pressed="false">KO · FY2025</button></div></div>
<div data-ff-only="msft" class="business-exchange" aria-label="Microsoft（MSFT）FY2026（M 美元）：营收 331,839、GAAP 净利润 133,749；经营现金流 CFO +182,935、投资现金流 CFI −139,500（含 CapEx −115,948）、融资现金流 CFF −52,546（派息回购 −48,716）；期末现金反降 9,307 至 20,935，固定资产净值激增 108,110 至 313,076。">
<div class="e01-rcard" style="--e01-c:#23695a">
<div class="e01-rhead"><strong>Microsoft（MSFT）· FY2026</strong><small>截至 2026-06-30 · 重资本扩张期</small></div>
<div class="e01-rsec"><div class="e01-rsec-t">利润表与现金流量表（期间）</div><div class="e01-ritems">
<div class="e01-ri"><span>总收入 / 营业利润 / GAAP 净利润</span><b>331,839 / 155,237 / 133,749</b></div>
<div class="e01-ri"><span>经营现金流 CFO（高出净利润 492 亿）</span><b class="e01-pos">+182,935</b></div>
<div class="e01-ri"><span>投资 CFI（含 CapEx −115,948）/ 融资 CFF</span><b class="e01-neg">−139,500 / −52,546</b></div>
</div></div>
<div class="e01-rsec"><div class="e01-rsec-t">资产负债表落点（2026-06-30 时点）</div><div class="e01-ritems">
<div class="e01-ri"><span>总资产 ＝ 负债 ＋ 权益</span><b>758,376 ＝ 315,989 ＋ 442,387</b></div>
<div class="e01-ri"><span>期末现金 / 固定资产净值</span><b>20,935（↓9,307）/ 313,076（↑108,110）</b></div>
</div></div>
<p class="e01-rnote">CFO 远超净利，但 1,159 亿美元算力 CapEx 与 487 亿美元派息回购令期末现金反降、固定资产激增。</p>
</div>
</div>
<div data-ff-only="ko" hidden class="business-exchange" aria-label="Coca-Cola（KO）FY2025（M 美元）：营收 47,941、合并净利润 13,137（归母 13,107）；经营现金流 CFO +7,408（因支付 6,069 M 美元 fairlife 或有对价尾款低于净利润）、投资 CFI −67（CapEx 仅 −2,112）、融资 CFF −8,140（分红 −8,779）；期末总资产 104,816 等于负债 70,541 加权益 34,275。">
<div class="e01-rcard" style="--e01-c:#a8743f">
<div class="e01-rhead"><strong>Coca-Cola（KO）· FY2025</strong><small>截至 2025-12-31 · 轻资产浓缩液模式</small></div>
<div class="e01-rsec"><div class="e01-rsec-t">利润表与现金流量表（期间）</div><div class="e01-ritems">
<div class="e01-ri"><span>净营业收入 / 营业利润 / 合并净利润</span><b>47,941 / 13,762 / 13,137</b></div>
<div class="e01-ri"><span>经营现金流 CFO（含 fairlife 尾款 −6,069）</span><b class="e01-pos">+7,408</b></div>
<div class="e01-ri"><span>投资 CFI（CapEx 仅 −2,112）/ 融资 CFF</span><b class="e01-neg">−67 / −8,140</b></div>
</div></div>
<div class="e01-rsec"><div class="e01-rsec-t">资产负债表落点（2025-12-31 时点）</div><div class="e01-ritems">
<div class="e01-ri"><span>总资产 ＝ 负债 ＋ 权益</span><b>104,816 ＝ 70,541 ＋ 34,275</b></div>
<div class="e01-ri"><span>期末现金 / 应付及应计费用</span><b>10,270 / 14,813（↓6,899）</b></div>
</div></div>
<p class="e01-rnote">GAAP 经营现金流比净利低 57 亿美元，主因是在 2025 年结清了前期已计提的 60.69 亿美元 fairlife 并购尾款。</p>
</div>
</div>
<figcaption>点击切换两家公司完整三表快照（单位：M 美元，CapEx 为资本开支）。数字取自 SEC 官方 10-K，期末现金变动另含少量汇率折算与受限现金口径差。</figcaption>
</figure>

看 MSFT，利润表和经营现金流都极强，但全年砸下 **1,159 亿美元**扩建服务器与数据中心，叠加 487 亿美元派息和回购，结果账面现金及等价物反降 93 亿美元，固定资产净值则净增逾千亿。[^msft-fy26]

<span data-text-versions id="nb-e01-text-real">反过来读 KO，GAAP 经营现金流比净利润低 57 亿美元，主因是在 2025 年一次性结清了 **60.69 亿美元**按并购后业绩表现追加结算的 fairlife 收购尾款（会计称或有对价）；对照资产负债表里“应付及应计费用”同步锐减近 69 亿美元便能确认，剔除这笔历史负债清偿后，全年自由现金流仍达 **113.65 亿美元**<span data-text-detail>（Microsoft FY2026 经营现金流高出净利润 491.86 亿美元，主要加回项包括非现金折旧与摊销 385.34 亿、股权激励费用 124.05 亿、递延所得税 141.89 亿以及客户预付未实现收入净增 93.61 亿，同时扣减应收账款净增 127.37 亿与投资重估收益 110.47 亿；资产负债表上现金及等价物为 209.35 亿，另持短期投资 559.08 亿。Coca-Cola FY2025 资本开支仅 21.12 亿美元，资产负债表总负债 70,541 M 美元为流动负债 21,281 加长期债务 42,119、其他非流动负债 4,735 与递延税负债 2,406 之和，总权益 34,275 含少数股东权益 2,106）</span>。[^ko-fy25]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

应收账款、存货、应付账款怎样吞吐短期资金，留到下一篇[《收入、回款与营运资本》](/zh/notebook/revenue-collections-working-capital/)专门展开；资本开支与折旧的时间差怎样改写利润和自由现金流，则由[《利润、资本开支与现金》](/zh/notebook/profit-capex-cash/)承接。

## 财年、自然年、季度编号与报告时滞 {#nb-e01-fiscal-calendar}

读懂单家公司的三张表之后，跨公司对比前还要过一道时间口径关：**上市公司的财年未必等于自然年**（1 月 1 日至 12 月 31 日）。

美股公司可以按自身业务淡旺季选定财年（Fiscal Year，简称 FY）截止日，惯例往往按**财年结束那一天的自然年份**来给整个财年命名。把本系列反复出现的三家公司摆在同一条时间轴上，就能解开[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)里“MSFT 为何在 2026 年 7 月发 FY26 Q4 财报”的疑问：

<figure class="flow-figure e01-calendar" id="nb-e01-calendar-fig">
<div class="ff-head"><p class="ff-title">财年与自然年错位对照：KO、MSFT 与 NVDA 的“Q4”各在几月</p><span class="ff-sub">同一条自然时间轴（2025-01 → 2026-09）· 虚线亮框标出各家 Q4 季度</span></div>
<div class="business-exchange" aria-label="对照三家公司官方财年与自然年的错位：一、Coca-Cola（KO）：财年截至 12 月 31 日，FY2025 覆盖 2025 年 1 月至 12 月，Q4 为 2025 年 10 至 12 月，与自然年几乎重合，2026 年 2 月 20 日提交 10-K。二、Microsoft（MSFT）：财年截至 6 月 30 日，FY2026 覆盖 2025 年 7 月至 2026 年 6 月，FY26 Q4 为 2026 年 4 至 6 月，2026 年 7 月 29 日盘后发布业绩并提交 10-K。三、NVIDIA（NVDA）：财年截至每年一月最后一个周日，FY2026 覆盖 2025 年 1 月底至 2026 年 1 月 25 日（十一个月落在自然年 2025 年），FY26 Q4 为 2025 年 11 月至 2026 年 1 月 25 日，2026 年 2 月 25 日提交 10-K。">
<div class="e01-taxis"><span>公司 / 财年</span><span>25Q1</span><span>25Q2</span><span>25Q3</span><span>25Q4</span><span>26Q1</span><span>26Q2</span><span>26Q3</span></div>
<div class="e01-trows">
<div class="e01-trow">
<div class="e01-tname"><strong>KO · FY25</strong><small>截至 12 月 31 日</small></div>
<div class="e01-ttrack"><div class="e01-tbar" style="--l:0%;--w:57.1%;--c:#a8743f">FY2025（2025-01 → 2025-12）</div><div class="e01-tbar-q4" style="--ql:42.8%;--qw:14.3%"></div></div>
<div class="e01-tmeta">FY25 Q4 ＝ 自然 2025 年 10—12 月 · 2026-02-20 提交 Form 10-K（与自然年对齐）</div>
</div>
<div class="e01-trow">
<div class="e01-tname"><strong>NVDA · FY26</strong><small>截至 1 月末周日</small></div>
<div class="e01-ttrack"><div class="e01-tbar" style="--l:4.7%;--w:57.1%;--c:#5986a1">FY2026（2025-02 → 2026-01-25）</div><div class="e01-tbar-q4" style="--ql:47.5%;--qw:14.3%"></div></div>
<div class="e01-tmeta">FY26 Q4 ＝ 2025 年 11 月—2026 年 1 月 25 日 · 2026-02-25 提交 10-K（约 11 个月落在自然年 2025）</div>
</div>
<div class="e01-trow">
<div class="e01-tname"><strong>MSFT · FY26</strong><small>截至 6 月 30 日</small></div>
<div class="e01-ttrack"><div class="e01-tbar" style="--l:28.6%;--w:57.1%;--c:#23695a">FY2026（2025-07 → 2026-06-30）</div><div class="e01-tbar-q4" style="--ql:71.4%;--qw:14.3%"></div></div>
<div class="e01-tmeta">FY26 Q4 ＝ 自然 2026 年 4—6 月 · 2026-07-29 发布业绩并提交 10-K（呼应前文业绩日）</div>
</div>
</div>
</div>
<figcaption>三家公司 12 个月完整财年各占 4 个自然季宽度；跨公司横向对比收入增速或估值倍数时，需对齐至相同自然时段或采用 TTM（滚动十二个月）。</figcaption>
</figure>

<span data-text-versions id="nb-e01-text-filing">除此之外，还要区分**报告截止日**与**实际披露日**之间的时滞。按 SEC 规则，MSFT、KO、NVDA 这类大型加速申报人须在财年结束后 **60 个自然日内**提交经审计的 **Form 10-K**、季末后 **40 个自然日内**提交 **Form 10-Q**，通常先经 8-K 业绩新闻稿公布主要数字，再补交附注全文<span data-text-detail>（SEC Rule 12b-2 另规定：加速申报人 Accelerated Filer 的 10-K / 10-Q 期限为 75 / 40 个自然日，非加速申报人 Non-Accelerated Filer 为 90 / 45 个自然日；外国私人发行人如 TSMC、ASML 则通常提交 Form 20-F 年报。部分零售与消费公司采用 52/53 周财年，如 KO 前三季截至周五、第四季截至 12 月 31 日，遇到 53 周财年时还需留意同比多出一周的日历效应）</span>。[^sec-deadlines]<sup>，</sup>[^nvda-fy26]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

跨公司比较不同财年截止日的企业——比如拿 1 月末结账的 NVDA 对照 6 月末结账的 MSFT——不能直接把各自的“FY26”硬比，需要先将最近四个季度加总成同一窗口附近的 **TTM**（Trailing Twelve Months，滚动十二个月）；中国大陆企业则依《会计法》强制实行公历自然年（1 月 1 日至 12 月 31 日），香港、大陆与美国三地账簿体制及管理账／法定报表／税务表的上游生成链见基础会计学[《会计的边界、账簿流转与三地体制总图》](/zh/accounting/accounting-boundaries-three-jurisdictions/)。

读财报时养成固定顺序——先核对报告期间与截止时点、再看利润表权责结果、对照现金流量表经营与投资净额、最后回到资产负债表检验现金、应收、存货、固定资产与债务的存量变化——三张报表就能拼出企业完整的资金循环。下一篇[《收入、回款与营运资本》](/zh/notebook/revenue-collections-working-capital/)紧接着拆解应收、存货与应付怎样在短期内吞吐现金。

<script src="/notebook/three-statements/ui.js?v=20261127b" defer></script>

[^sec-guide]: U.S. Securities and Exchange Commission，[Beginners’ Guide to Financial Statements](https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements)，三张主表与股东权益变动表分工及会计恒等式说明，2026-11-26 查阅。
[^msft-fy26]: Microsoft Corporation，[FY2026 Q4 及全财年业绩公告（EX-99.1，同日提交 FY2026 Form 10-K）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29，截至 2026-06-30 的利润表、资产负债表与现金流量表原件。
[^ko-fy25]: The Coca-Cola Company，[FY2025 全年业绩公告（EX-99.1）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)与 [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)（2026-02-20 提交），截至 2025-12-31 的三张主表与 fairlife 6,069 M 美元或有对价自由现金流调节表。
[^sec-deadlines]: U.S. Securities and Exchange Commission，[Final Rule 33-8644: Revisions to Accelerated Filer Definition and Accelerated Deadlines for Filing Periodic Reports](https://www.sec.gov/files/rules/final/33-8644.pdf)，大型加速申报人 10-K（60 日）与 10-Q（40 日）提交期限规则。
[^nvda-fy26]: NVIDIA Corporation，[FY2026 Form 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)，2026-02-25 提交，财年截至每年一月最后一个周日（FY2026 截至 2026-01-25）。

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-E01《三张财报与经营活动》，承接 NB-A01 的签单／确认收入／回款错期与 NB-A03 留下的 MSFT 财年口径问题。全篇分四节：一、三张报表分工：依 SEC Beginners’ Guide 区分资产负债表（时点快照，Assets = Liabilities + Equity）、利润表（期间权责发生制）与现金流量表（期间经营 CFO / 投资 CFI / 融资 CFF），用勾稽总图建立期初时点→期间录像→期末时点的双条硬连接。二、简化制造厂六步联动推演（交互式账本）：股东出资 100,000 + 借款 50,000 → 现金 60,000 买设备 → 赊购 40,000 原料 → 消耗 30,000 存货交付售出 75,000（现收 45,000 + 应收 30,000）→ 付现工资房租利息税 25,000 + 非现金折旧 3,000（净利 +17,000、CFO +20,000）→ 派发股息 5,000（净利不变、期末现金 105,000、留存收益 12,000、总资产 = 总负债 + 权益 = 202,000），精准消除四大常见误区。三、真实 10-K 对照两种“利润 ≠ 现金”方向：Microsoft FY2026（截至 2026-06-30，收入 331,839、净利 133,749、CFO 182,935、CapEx −115,948、期末现金反降 9,307 而固定资产净值增至 313,076 M 美元）vs Coca-Cola FY2025（截至 2025-12-31，收入 47,941、合并净利 13,137、GAAP CFO 因支付 6,069 M 美元 fairlife 或有对价尾款落至 7,408，CapEx 仅 2,112，剔除该一次性清偿后自由现金流 11,365 M 美元）。四、财年与自然年时间线：对照 KO（12 月 31 日）、NVDA（1 月末周日，FY26 截至 2026-01-25）与 MSFT（6 月 30 日，FY26 Q4 为 2026 年 4—6 月并于 7 月 29 日披露），说明 SEC 10-K/10-Q 提交期限（60/40 日）与跨公司 TTM 对齐。不展开细粒度营运资本周转或复杂会计调整（留待 E02/E03/E06）。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-e01-sec-guide",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements"
      },
      "required_unit": {
        "locator": "Balance Sheets、Income Statements 与 Cash Flow Statements 基础定义与会计恒等式。",
        "scope": "核对三张主表各自的时点／期间口径与基本分类。",
        "purpose": "核对本篇三表分工与基本术语。"
      },
      "title": "SEC：Beginners’ Guide to Financial Statements",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-e01-msft-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm"
      },
      "required_unit": {
        "locator": "FY2026（截至 2026-06-30）Income Statements、Balance Sheets 与 Cash Flows Statements。",
        "scope": "核对 MSFT 收入 331,839、净利润 133,749、CFO 182,935、CapEx −115,948、期末现金 20,935 及固定资产净值 313,076（M 美元）。",
        "purpose": "核对经营现金流高于净利润但期末现金反降的真实案例。"
      },
      "title": "Microsoft Corporation：FY2026 Q4 及全财年业绩公告与 Form 10-K（截至 2026-06-30）",
      "authors": [
        "Microsoft Corporation"
      ],
      "version": "2026-11-26 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-e01-ko-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm"
      },
      "required_unit": {
        "locator": "FY2025（截至 2025-12-31）Consolidated Statements of Income、Balance Sheets、Cash Flows 及 Free Cash Flow 调节表。",
        "scope": "核对 KO 收入 47,941、合并净利润 13,137、CFO 7,408、fairlife 或有对价现金支付 6,069、CapEx −2,112 及分红 −8,779（M 美元）。",
        "purpose": "核对一次性负债清偿导致经营现金流低于净利润的真实案例。"
      },
      "title": "The Coca-Cola Company：FY2025 全年业绩与 Form 10-K（截至 2025-12-31）",
      "authors": [
        "The Coca-Cola Company"
      ],
      "version": "2026-11-26 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d01-nvda",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
      },
      "required_unit": {
        "locator": "Form 10-K 封面：Fiscal year ended January 25, 2026（每年一月最后一个周日）。",
        "scope": "对照 KO（12 月底）、MSFT（6 月底）与 NVDA（1 月底）的财年与自然年差异。",
        "purpose": "核对本篇财年与季度编号时间线。"
      },
      "title": "NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customers",
      "authors": [
        "NVIDIA"
      ],
      "version": "财年截至 2026-01-25"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customers](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVDA 的计算平台可以以机架系统、子系统、模块及相关软件服务交付。；直接采购者与实际部署使用者可以不同。；公司采用晶圆代工和合同制造，明确提到 TSMC 制造晶圆与 CoWoS 封装技术。
- [The Coca-Cola Company：FY2025 全年业绩与 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm): Coca-Cola 2025 财年（截至 2025 年 12 月 31 日，Form 10-K 于 2026 年 2 月 20 日提交）三张主表：净营业收入 47,941 M 美元、营业利润 13,762 M 美元、合并净利润 13,137 M 美元（归属股东 13,107）；因支付 6,069 M 美元 fairlife 或有对价尾款，GAAP 经营现金流为 7,408 M 美元，资本开支 −2,112 M 美元，现金股息 −8,779 M 美元；期末总资产 104,816、总负债 70,541、总权益 34,275。
- [Microsoft Corporation：FY2026 Q4 及全财年业绩公告与 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm): Microsoft 2026 年 7 月 29 日披露之 2026 财年（截至 2026 年 6 月 30 日）三张主表：总收入 331,839 M 美元、营业利润 155,237 M 美元、净利润 133,749 M 美元；经营现金流 182,935 M 美元、固定资产资本开支 −115,948 M 美元、投资现金流 −139,500 M 美元、融资现金流 −52,546 M 美元；期末总资产 758,376 M 美元（固定资产净值 313,076、现金及等价物 20,935）、总负债 315,989、股东权益 442,387。
- [SEC Final Rule 33-8644：Periodic Report Filing Deadlines（Form 10-K / 10-Q）](https://www.sec.gov/files/rules/final/33-8644.pdf): SEC 定期报告提交期限规则：大型加速申报人（Large Accelerated Filer）年报 Form 10-K 须在财年结束后 60 个自然日内提交，季报 Form 10-Q 须在季度结束后 40 个自然日内提交；加速申报人为 75 / 40 日，非加速申报人为 90 / 45 日。
- [SEC：Beginners’ Guide to Financial Statements](https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements): 美国证监会官方财务报表入门指南：界定资产负债表（时点快照与恒等式 Assets = Liabilities + Shareholders’ Equity）、利润表（期间收入费用与净利润）、现金流量表（经营、投资与融资三类现金流）及股东权益变动表的分工。

## Content relations
```json
[
  {
    "from": "zh-three-financial-statements",
    "relation": "part_of",
    "to": "topic-E",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [Agent 时代的基本面投资](https://ou-liu-red-sugar.github.io/zh/notebook/investment-returns/)
- [亏损、波动与持有能力](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [收入增长与市场预期](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)
