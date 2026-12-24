# 用钱日期、持仓与换仓成本

股票赚了钱，账单仍可能付不清。把用款日期排好，再比较继续持有和现在换股，两年后各能留下多少钱。

Entry: zh-account-goals-capital-hurdles | Node: NB-M02 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/account-goals-capital-hurdles/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/account-goals-capital-hurdles.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [账户里的付款日](https://ou-liu-redsugar.com/agent/zh/read/account-goals-capital-hurdles/nb-m02-account-ledger.md)
- [换仓时的税款](https://ou-liu-redsugar.com/agent/zh/read/account-goals-capital-hurdles/nb-m02-hurdle-waterfall.md)
- [会改变决定的材料](https://ou-liu-redsugar.com/agent/zh/read/account-goals-capital-hurdles/nb-m02-decisive-unknowns.md)
- [预留款与持仓规模](https://ou-liu-redsugar.com/agent/zh/read/account-goals-capital-hurdles/nb-m02-dry-powder-default.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">

[上一篇](/zh/notebook/counterparty-analysis-firewall/)最后，我们担心两年后要用钱时，股票卖不到 106.25 美元。现在假设两年后有一张 110.25 美元的账单到期。今天手里有 100 美元，买上篇那只股票和买那张债券，到付款那天有什么不同？

## 账户里的付款日 {#nb-m02-account-ledger}

先不计税费。假如买股票，两年里一共分到 4 美元，留作现金，不计利息。到要用钱时，这一股只能按买价卖掉。假如买两年期零息债券，发行人按约兑付 110.25 美元。我们先假定两种安排下的钱都能在付款前到账。

<figure class="flow-figure nc-fig " id="nb-m02-account-fig" aria-labelledby="nb-m02-account-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-m02-account-fig-head">两年后的账单要付 110.25 美元</p><span class="ff-sub">今天投入 100 美元，金额均为美元</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>买一股股票</strong><span>卖股款 100 ＋ 分红 4</span><b>还差 6.25</b></div>
<div class="nc-case"><strong>买两年期零息债券</strong><span>到期按约兑付 110.25</span><b>刚好付清</b></div>
</div>
<figcaption>假定两笔钱都能在付款前到账，期间的分红留在手里，不计利息。</figcaption>
</figure>

买股票赚了钱，付账时却还差 6.25 美元。就算能从别处补上这 6.25 美元，我们还是得卖掉股票。要是想把股票留在手里，除了收到的 4 美元分红，还得另有 106.25 美元现金可用。我们能等多久，跟哪一天要用这笔钱有关。[^allocation]

<span data-text-versions id="nb-m02-text-a">核对账单时，还要看用什么币种付款、钱哪天能到付款账户<span data-text-detail>。假如账单用人民币结算，卖股收到的却是美元，就得按实际换到的人民币金额比较。成交以后，还要给交收、换汇和银行转账留出时间</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 换仓时的税款 {#nb-m02-hurdle-waterfall}

现在先把付账的钱留足，另看一笔可以继续持有的股票。你当初花了 100 美元，如今这笔股票值 160 美元。要是看中了另一家公司，卖掉旧股以后，能把这 160 美元全换成新股吗？

<span data-text-versions id="nb-m02-text-b">假设每次卖出股票时，只要卖价高于买入成本，我们就在卖出当天从赚到的差价里留出 20% 作为税款<span data-text-detail>。这里把买入成本当作计税基础。税率和留款时间都是为了比较两种做法而设的。实际税负还要看持有期限、损益相抵后的净额和应税收入等条件</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>留出的税款不再投资，也不算进手里能用的钱。两只股票都不分红，不计交易费用。[^gains]

<figure class="flow-figure nc-fig " id="nb-m02-waterfall-fig" aria-labelledby="nb-m02-waterfall-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-m02-waterfall-fig-head">卖出旧股后能用多少钱换股？</p><span class="ff-sub">假定卖出时留出收益的 20% 作税款</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>已实现收益</strong><span>160 − 100</span><b>60 美元</b></div>
<div class="nc-row"><strong>留出税款</strong><span>60 × 20%</span><b>12 美元</b></div>
<div class="nc-row"><strong>可以买新股</strong><span>160 − 12</span><b>148 美元</b></div>
</div>
<figcaption>税款按赚到的钱算。留足税款以后，剩余卖股款全部用来买新股。</figcaption>
</figure>

今天拿去买新股的钱少了 12 美元，两年后就一定少拿 12 美元吗？假设新旧两只股票今后两年都涨了 25%，我们在两年后的同一天卖清手里的股票。算卖出时赚了多少，旧股还得按原来的 100 美元成本算，新股的买入成本则是 148 美元。

<figure class="flow-figure nc-fig m02-cash tex2jax_ignore" id="nb-m02-hurdle-lab" aria-labelledby="nb-m02-hurdle-lab-head" data-m02-hurdle-lab>
<div class="ff-head"><p class="ff-title" id="nb-m02-hurdle-lab-head">两年后都卖掉，各能留下多少？</p><span class="ff-sub">旧股买入成本 100 美元，金额均为美元</span></div>
<div class="m02-controls"><div class="m02-control"><label for="nb-m02-gain">旧股已有浮盈</label><output for="nb-m02-gain" data-m02-out="gain">60%</output>
<input data-m02-in="gain" id="nb-m02-gain" type="range" min="0" max="100" step="10" value="60" disabled></div><div class="m02-control"><label for="nb-m02-tax">假设税率</label><output for="nb-m02-tax" data-m02-out="tax">20%</output>
<input data-m02-in="tax" id="nb-m02-tax" type="range" min="0" max="30" step="10" value="20" disabled></div><div class="m02-control"><label for="nb-m02-old">旧股此后两年涨幅</label><output for="nb-m02-old" data-m02-out="old">25%</output>
<input data-m02-in="old" id="nb-m02-old" type="range" min="0" max="50" step="1" value="25" disabled></div><div class="m02-control"><label for="nb-m02-new">新股此后两年涨幅</label><output for="nb-m02-new" data-m02-out="new">25%</output>
<input data-m02-in="new" id="nb-m02-new" type="range" min="0" max="50" step="1" value="25" disabled></div></div><div class="m02-reserve"><span>换股时先留税款 <b data-m02-out="reserve">12.00</b></span><button data-m02-reset type="button" disabled>恢复原例</button></div><div class="nc-pair"><div class="nc-case"><strong>继续持有旧股</strong><div><span>继续投入</span><b data-m02-out="hold-start">160.00</b></div><div><span>到期卖出</span><b data-m02-out="hold-sale">200.00</b></div><div><span>期末留税</span><b data-m02-out="hold-tax">20.00</b></div><div><span>最后到手</span><b data-m02-out="hold-cash">180.00</b></div></div><div class="nc-case"><strong>现在换成新股</strong><div><span>继续投入</span><b data-m02-out="swap-start">148.00</b></div><div><span>到期卖出</span><b data-m02-out="swap-sale">185.00</b></div><div><span>期末留税</span><b data-m02-out="swap-tax">7.40</b></div><div><span>最后到手</span><b data-m02-out="swap-cash">177.60</b></div></div></div><div data-m02-out="comparison" class="m02-compare" aria-live="polite" aria-atomic="true">换股后比继续持有少拿 2.40 美元</div>
<figcaption>浮盈是旧股相对买入成本已上涨的比例。两只股票此后的涨幅均为两年累计值。</figcaption>
</figure>
<script src="/notebook/capital-hurdles/ui.js?v=20261224a" defer></script>

继续持有旧股，两年后到手 180 美元。今天换股，到时能拿到 177.60 美元。为什么只差 2.40 美元？

原来那 60 美元的浮盈，等到两年后卖出旧股时也要留税。晚卖两年，这 12 美元就能跟着旧股再涨 25%，多赚 3 美元。从这 3 美元里再扣掉 20%，正好剩下 2.40 美元。

如果旧股仍涨 25%，新股要涨多少才能赶上？今天投入新股的 148 美元，两年后扣完税得变成 180 美元。<span data-text-versions id="nb-m02-text-c">算下来，新股两年的累计涨幅约需达到 27.03%<span data-text-detail>。税后要多拿 32 美元，税前就得先赚 \(32/0.8=40\) 美元。再用 40 美元除以买入新股的 148 美元，就得到所需的涨幅</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>保持其他条件不变，把图里的新股涨幅调到 27%，再调到 28%，看看两次算出来的金额各比继续持有多了多少或少了多少。

## 会改变决定的材料 {#nb-m02-decisive-unknowns}

我们有什么理由相信新股的涨幅能比旧股高出这 2.03 个百分点？假设这家公司正在建一座机房，刚宣布服务器提前一周到货。想想[卷五那座机房](/zh/notebook/business-paths-drivers-remainder/#nb-f02-bottleneck-paths)，客户会因此提前一周付钱吗？

按原计划，设备安装完还得等通电。如果供电日期没变，把设备提前一周装好，联合测试也只能等到原定的通电日才开始。就算供电也提前了，客户提早验收，合同仍可能约定从原定日期起收费。

要核对“能提前收钱”这条换仓理由，可以先查供电进度，再看合同从哪天开始计费、开票后多久付款。即使能早收钱，合同是否也会早到期、这笔生意能多赚多少、今天的股价里已经反映了多少，还得另算。

## 预留款与持仓规模 {#nb-m02-dry-powder-default}

回到开头那张两年后到期的美元账单。这次把准备付账和买股票的钱合在一起，假设账户里一共有 210.25 美元。花 100 美元买一股，余下的 110.25 美元留作现金，到了付款日就不用卖股。

同样是这 210.25 美元，若再花 100 美元买另一家公司的股票，手里就只剩 10.25 美元现金。假如两年里没有其他资金进账，两只股票的分红加上这笔现金又不够付账，到时就得卖掉一部分股票。

假如第一家公司经营机房，第二家公司给它供应设备，同一个客户推迟机房项目，设备订单和服务收费都可能跟着往后挪。我们的账单却还在原来的日子到期。多买了这一只股票，究竟分散了多少风险？下一篇从[几笔持仓的共同风险](/zh/notebook/portfolio-two-layer-protection/)算起。

[^allocation]: SEC Investor.gov，[Time Horizon](https://www.investor.gov/introduction-investing/investing-basics/glossary/time-horizon)，投资期限与用款目标。
[^gains]: IRS，[Topic No. 409, Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，资产成本、已实现收益与持有期限。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
假设账户在两年后要付 110.25 美元，先核对付款日的现金。单独比较一笔成本 100、市值 160 美元的持仓，假设每次卖出都留出收益的 20% 作税款。分别算持有和换股后两年同涨 25% 的净额，说明今天预留的 12 美元和期末差额为什么不同。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m02-investor-time-horizon",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.investor.gov/introduction-investing/investing-basics/glossary/time-horizon"
      },
      "required_unit": {
        "locator": "Time Horizon",
        "scope": "识别从今天到用款日的时间。",
        "purpose": "解释为什么同一笔持仓放在两个账户里，持有条件可能不同。"
      },
      "title": "Time Horizon",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "Investor.gov Glossary"
    },
    {
      "source_id": "nb-m02-irs-tc409",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.irs.gov/taxtopics/tc409"
      },
      "required_unit": {
        "locator": "Capital Gains and Losses",
        "scope": "卖出所得、调整后的计税基础和持有期限。",
        "purpose": "核对已实现收益口径。练习中的 20% 是假设税率。"
      },
      "title": "IRS Tax Topic No. 409：Capital Gains and Losses",
      "authors": [
        "Internal Revenue Service"
      ],
      "version": "2026-12-02 核对 IRS"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Time Horizon](https://www.investor.gov/introduction-investing/investing-basics/glossary/time-horizon): 用款目标与投资期限。
- [IRS Tax Topic No. 409：Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409): 美国国税局（IRS）关于短期与长期资本利得税率分层、持有满一年门槛及资本亏损年度抵扣限额的公开税则说明。

## Content relations
```json
[
  {
    "from": "zh-account-goals-capital-hurdles",
    "relation": "part_of",
    "to": "topic-M",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [投资期限与现金需要](https://ou-liu-redsugar.com/zh/notebook/investment-horizon-cash/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-redsugar.com/zh/notebook/portfolio-diversification-hedging/)
- [买入价格、持有回报与替代选择](https://ou-liu-redsugar.com/zh/notebook/price-position-risk-reward-alternatives/)
- [估值分歧与证据核查](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/)
- [组合再平衡、持续跟踪与复盘](https://ou-liu-redsugar.com/zh/notebook/portfolio-rebalancing-tracking-review/)
