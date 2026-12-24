{
  "title": "组合再平衡、持续跟踪与复盘",
  "description": "一笔持仓从 2 万元涨到 3 万元，为什么占比会超过上限？试着补入现金或卖出部分股票，再看两种做法分别改变了什么。",
  "layout": "entry",
  "notebookid": "zh-portfolio-rebalancing-tracking-review",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-portfolio-rebalancing-tracking-review"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

假如一笔持仓从 2 万元涨到 3 万元，公司刚公布的财报也证实了我们看好的生意在增长。这个时候，为什么还会有人考虑减仓？

先回到[上篇的账户](/zh/notebook/portfolio-two-layer-protection/)。即使我们一股都没多买，这家公司在账户里占的份额也可能已经超过原来定下的上限。

## 持仓比例的变化 {#nb-m05-three-way-fork}

假设账户原有 10 万元，其中 2 万元买了这只股票，给它定的持仓上限是 25%。当这笔持仓涨到 3 万元时，它占账户的比例会升到 30% 吗？

<figure class="flow-figure nc-fig " id="nb-m05-fork-fig" aria-labelledby="nb-m05-fork-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-m05-fork-fig-head">持仓从 20% 变成约 27.3%</p><span class="ff-sub">假设另外 8 万元资产的市值不变</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>原持仓</strong><span>2 万元 ÷ 10 万元</span><b>20.0%</b></div>
<div class="nc-row"><strong>上涨后</strong><span>3 万元 ÷ 11 万元</span><b>27.3%</b></div>
<div class="nc-row"><strong>若上限为 25%</strong><span>11 万元 × 25%</span><b>27,500 元</b></div>
</div>
<figcaption>原持仓上涨一半后，整个账户也跟着增值。分母要用新的账户总额。</figcaption>
</figure>

新占比比上限多出约 2.3 个百分点。要不要调整，取决于当初为什么设这条上限。若它是为了给一笔确定的付款留出钱，公司多签了几份订单也不会让付款日期推迟。

## 机械再平衡的边界与低摩擦执行次序 {#nb-m05-mechanical-rebalance}

关于再平衡最常见的误解，是以为频繁“高抛低吸”能稳赚一笔额外超额收益。Vanguard 针对多资产组合的长期实证早已给出了冷静结论：再平衡的核心职责是**把组合风险拉回预设目标，防止资产漂移让账户暗中变成高波动单边押注**，而非刻意追逐收益增强。[^vanguard-rebal]

如果原来的目标比例没有变，价格波动却让持仓偏离了目标，我们可以比较补入新资金和卖出部分持仓的效果。[^sec-alloc] 若同一只股票放在不同账户里，还得把它们合起来看。

<figure class="flow-figure" id="nb-m05-rebal-order-fig">
<div class="ff-head"><p class="ff-title">调整比例时可以用哪些钱？</p><span class="ff-sub">先看资金来源，再比较交易成本</span></div>
<div class="nb-fig-stage">
<div class="nb-flow">
  <div class="nb-step is-core">
    <p class="nb-step-title">新增资金</p>
    <ul class="nb-step-list">
      <li>新增薪资／存入资金、持仓股息与到期短债回款</li>
      <li>定向补入低配资产或短债</li>
    </ul>
    <p class="nb-step-foot">能否减少卖出旧仓的数量？</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step">
    <p class="nb-step-title">合并看各个账户</p>
    <ul class="nb-step-list">
      <li>把同一股票在不同账户的份额加起来</li>
      <li>从整体家庭资产表看权重</li>
    </ul>
    <p class="nb-step-foot">检查取款限制和可用日期</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">卖出原有持仓</p>
    <ul class="nb-step-list">
      <li>核对各批股份的取得日期、成本和税务处理</li>
      <li>估算支付税款和交易费用后的余额</li>
    </ul>
    <p class="nb-step-foot">按实际可用款重新核算</p>
  </div>
</div>
</div>
<figcaption>如果一笔钱已经指定用途，就不能再拿同一笔钱去补另一项持仓。</figcaption>
</figure>

<span data-text-versions id="nb-m05-text-freq">检查比例不一定要交易。每次小幅偏离都买卖，增加的费用和提前缴纳的税款可能抵消调整的好处<span data-text-detail>。例如，美国联邦所得税对资本利得的常见分类中，持有超过一年通常才算长期。具体税负还要看计税基础、其他损益和账户规则</span>。[^vanguard-rebal]<sup>，</sup>[^irs-tc409]<sup>，</sup>[^irs-pub550]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 新增资金与持仓理由 {#nb-m05-let-winners-run}

假定刚才的 25% 是我们决定遵守的上限。要是恰好有一笔工资到账，能不能一股都不卖？

把这笔钱放进账户，保留原有的 3 万元持仓。要让它只占四分之一，总资产得有 12 万元。

<figure class="flow-figure nc-fig " id="nb-m05-winners-fig" data-ff-views aria-labelledby="nb-m05-winners-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-m05-winners-fig-head">新增一笔钱，能把占比降回 25% 吗？</p><div class="ff-switch" role="group" aria-label="新增一笔钱，能把占比降回 25% 吗？" hidden><button type="button" data-ff-view-choice="0" aria-pressed="true">没有新钱</button><button type="button" data-ff-view-choice="1" aria-pressed="false">新存 1 万元</button></div></div>
<div data-ff-only="0" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>总资产</strong><span>持仓 3 万元，其他资产 8 万元</span><b>11 万元</b></div>
<div class="nc-row"><strong>按上限持有</strong><span>11 万元 × 25%</span><b>27,500 元</b></div>
<div class="nc-row"><strong>需转出</strong><span>30,000 − 27,500</span><b>2,500 元</b></div>
</div>
</div>
<div data-ff-only="1" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>总资产</strong><span>11 万元 ＋ 1 万元</span><b>12 万元</b></div>
<div class="nc-row"><strong>按上限持有</strong><span>12 万元 × 25%</span><b>30,000 元</b></div>
<div class="nc-row"><strong>需转出</strong><span>原持仓 30,000 元</span><b>0 元</b></div>
</div>
</div>
<figcaption>假定卖出的资金继续留在账户，暂不计税费和价格波动。把原有现金挪到另一个子账户，不会增加总资产。</figcaption>
</figure>

这两种办法都能回到 25%。卖掉部分股票，股数会减少。补入新钱，原有股数不变。但如果担心的是这家公司本身，补入现金并不能减少它每跌一元给我们造成的损失。

比如一笔订单原来是我们持股的理由，后来客户取消订单，就得回到[当初的证据](/zh/notebook/counterparty-analysis-firewall/)，看原有判断还剩多少依据。Stanley Druckenmiller 在访谈里谈到改变判断和调整仓位。[^druck-wizards]<sup>，</sup>[^druck-losttree] 至于自己的持股成本，它能帮我们算盈亏，却不能回答客户会不会回来。

<span data-text-versions id="nb-m05-text-meta-run">反过来，公司赚到的钱也可能随着股价上涨而增加。例如 Meta Platforms（META）2022 年营业利润约为 289 亿美元，到 2024 年已增至约 694 亿美元<span data-text-detail>。按 2024 年年报的三年对照，2022、2023 和 2024 年的营业利润分别为 289.44 亿、467.51 亿和 693.80 亿美元</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>[^meta-10k-24] 现在能把三年的数字放在一起读。若要复盘 2023 年的一次调仓，就得先查当时已经有哪些材料。

## 调仓记录与事后得失 {#nb-m05-decision-journal}

<span data-text-versions id="nb-m05-text-journal">假如我们卖出 2,500 元的股票以后，股价又涨了一倍，原来那次减仓算错了吗？先看当时记下的理由<span data-text-detail>。例如，持仓涨到 3 万元，账户总额 11 万元，单家公司上限 25%。付款日前没有新资金到账，卖出 2,500 元，所得留在账户内</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>照这份记录，减仓解决的是占比超限。事后少赚了多少钱，可以另算。

<figure class="flow-figure nc-fig" id="nb-m05-journal-fig" aria-labelledby="nb-m05-journal-head">
<div class="ff-head"><p class="ff-title" id="nb-m05-journal-head">减仓 2,500 元以后</p><span class="ff-sub">卖出所得留作现金，其他资产不变</span></div>
<div class="nc-rows">
<div class="nc-case"><strong>减仓当天</strong><b>持仓占 25%</b><span>27,500 ÷ 110,000，刚好回到上限。</span></div>
<div class="nc-case"><strong>如果随后股价翻倍</strong><b>少赚 2,500 元</b><span>卖出的那部分本来能涨到 5,000 元。</span></div>
<div class="nc-case"><strong>如果随后股价减半</strong><b>少亏 1,250 元</b><span>卖出的那部分本来会跌到 1,250 元。</span></div>
</div>
<figcaption>两种结果都和一直持有 3 万元股票相比。暂不计利息、分红、税费和后续交易。</figcaption>
</figure>

如果涉及几家相互供货的公司，先得把各家的公告日期和交易对象对上。卷七的[《Agent 协作分工：机制判断与事实核对》](/zh/notebook/agent-collaboration-judgment-verification/)讨论怎样让 Agent 帮我们核对这些记录。

[^vanguard-rebal]: Vanguard Research，[Rational Rebalancing: An Analytical Approach to Multiasset Portfolio Rebalancing Decisions and Insights](https://corporate.vanguard.com/content/dam/corp/research/pdf/rational_rebalancing_analytical_approach_to_multiasset_portfolio_rebalancing.pdf)，2026-12-02 查阅，关于再平衡风险控制目标、频率与阈值及交易税费成本权衡的实证研究。
[^sec-alloc]: U.S. Securities and Exchange Commission（Investor.gov），[Beginners' Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset)，关于利用新增资金、股息与偏离阈值执行组合再平衡的官方指引。
[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，长短期资本利得持有期限分界与亏损抵扣规则。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，投资账户税务批次与资本利得计算口径。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于紧握基本面兑现的赢家与看错逻辑时迅速离场的仓位纪律。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中持仓风险控制与回撤管理的公开讨论。

[^meta-10k-24]: Meta Platforms, Inc.，[FY2024 Form 10-K（截至 2024-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm)，2025-01-30 提交，FY2022–FY2024 三年比较利润表、现金流量表（2024 年经营现金流 91,328 M 美元、FCF 52,103 M 美元）及加权稀释股数。
