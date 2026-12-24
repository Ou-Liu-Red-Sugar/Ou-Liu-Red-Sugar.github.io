# 估值分歧与证据核查

卖出一股要收到 106.25 美元，公司的每股收益得有多少？从两种算法的分歧查到经销商库存，再读 CAT 如何解释不同地区的销量变化。

Entry: zh-counterparty-analysis-firewall | Node: NB-F06 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/counterparty-analysis-firewall.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [同一笔出价的两种解释](https://ou-liu-redsugar.com/agent/zh/read/counterparty-analysis-firewall/nb-f06-steelman.md)
- [厂商发货与客户购买](https://ou-liu-redsugar.com/agent/zh/read/counterparty-analysis-firewall/nb-f06-waterfall.md)
- [季报里的经销商库存](https://ou-liu-redsugar.com/agent/zh/read/counterparty-analysis-firewall/nb-f06-referee-reflexivity.md)
- [新材料能改动的判断](https://ou-liu-redsugar.com/agent/zh/read/counterparty-analysis-firewall/nb-f06-forward-update.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

在[上一篇](/zh/notebook/price-position-risk-reward-alternatives/)里，我们花 100 美元买一股，假定两年里能分到 4 美元。要赶上那张到期付 110.25 美元的债券，卖出这一股还得拿到 106.25 美元。要是两年后真有人愿意出这个价，我们今天能倒推出公司到时每股得赚多少钱吗？

## 同一笔出价的两种解释 {#nb-f06-steelman}

假设买家按市盈率出价，用公司到时刚公布的过去十二个月摊薄每股收益，乘以他愿意给的倍数。我们今天对这两项都只能作估计，不妨试试下面两种组合。

<figure class="flow-figure nc-fig " id="nb-f06-steelman-fig" aria-labelledby="nb-f06-steelman-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f06-steelman-fig-head">同一个卖价，两种盈利假设</p><span class="ff-sub">今天试算两年后的每股收益和市盈率</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>每股收益 4.25 美元</strong><span>4.25 × 25 倍</span><b>106.25 美元</b></div>
<div class="nc-case"><strong>每股收益 6.25 美元</strong><span>6.25 × 17 倍</span><b>106.25 美元</b></div>
</div>
<figcaption>每股收益均指卖出时最近已公布的连续十二个月摊薄每股收益。</figcaption>
</figure>

一种设想要求公司赚得更多，另一种则要求买家愿意为每一美元利润多付些钱。只知道卖价是 106.25 美元，分不清是哪一种。

可要是你估计每股能赚 4.25 美元，我却估到 6.25 美元，我们就能从这 2 美元的分歧查起。假设这家公司通过经销商卖机器。我看厂商这季比上季多卖了两成，便以为用机器的客户也多买了两成，往后经销商还会继续多进货。我对盈利的估计有一部分就靠这个判断。

## 厂商发货与客户购买 {#nb-f06-waterfall}

先看经销商的仓库。上季它进了 100 台，卖出 100 台，季末还剩 20 台。这一季厂商给它送了 120 台。<span data-text-versions id="nb-f06-text-a">假设厂商卖给经销商的单价不变，经销商收货时取得机器的控制权，厂商也在这时确认收入<span data-text-detail>。两季卖的都是同一款机器，不考虑退货、报废和调拨</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nc-fig " id="nb-f06-waterfall-fig" data-ff-views aria-labelledby="nb-f06-waterfall-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f06-waterfall-fig-head">经销商多进的 20 台机器去了哪里？</p><div class="ff-switch" role="group" aria-label="经销商多进的 20 台机器去了哪里？" hidden><button type="button" data-ff-view-choice="0" aria-pressed="true">售出 120 台</button><button type="button" data-ff-view-choice="1" aria-pressed="false">售出 100 台</button></div></div>
<div data-ff-only="0" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>现有库存</strong><span>上期结余</span><b>20 台</b></div>
<div class="nc-row"><strong>可供销售</strong><span>20 台 ＋ 本期进货 120 台</span><b>140 台</b></div>
<div class="nc-row"><strong>期末库存</strong><span>140 台 − 卖给客户 120 台</span><b>20 台</b></div>
</div>
</div>
<div data-ff-only="1" class="nc-view">
<div class="nc-rows">
<div class="nc-row"><strong>现有库存</strong><span>上期结余</span><b>20 台</b></div>
<div class="nc-row"><strong>可供销售</strong><span>20 台 ＋ 本期进货 120 台</span><b>140 台</b></div>
<div class="nc-row"><strong>期末库存</strong><span>140 台 − 卖给客户 100 台</span><b>40 台</b></div>
</div>
</div>
<figcaption>上期进货和销售各 100 台。本期都进了 120 台，切换客户实际买走的台数。</figcaption>
</figure>

要是经销商这季仍只卖出 100 台，多进的 20 台就全留在仓库里了。下季即便客户真要买 120 台，只要经销商打算把库存降回 20 台，它从厂商那里再进 100 台就够了。

要核对我那笔每股 6.25 美元的估计，光查厂商的发货单还不够。得先查经销商究竟卖出多少台，再看它下了多少补货订单。即便这两项都比上季多了，我们还得从销售额里扣掉成本、费用和税，算出归属于普通股股东的利润，再结合摊薄后的加权平均股数估计每股收益。

## 季报里的经销商库存 {#nb-f06-referee-reflexivity}

Caterpillar（CAT）在 2026 年 10 月 29 日公布了第三季度业绩。<span data-text-versions id="nb-f06-text-b">建筑机械部门（Construction Industries）的对外销售额同比增长 18%，其中拉美地区增长 26%<span data-text-detail>。整个部门的对外销售额从上年同期的 66.87 亿美元增至 79.12 亿美元，拉美地区从 6.54 亿美元增至 8.25 亿美元</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>两个增幅说的都是销售金额。至于销量为什么增加，整个部门的解释也适用于拉美吗？[^cat-release]

<figure class="flow-figure nc-fig " id="nb-f06-referee-fig" aria-labelledby="nb-f06-referee-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f06-referee-fig-head">CAT 的建筑机械销量为什么增加？</p><span class="ff-sub">2026 年第三季度与 2025 年同期比较</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>整个建筑机械部门</strong><span>销量增长的主要原因</span><b>终端客户多买了设备</b></div>
<div class="nc-case"><strong>同部门的拉美地区</strong><span>销量增长的主要原因</span><b>经销商库存变化的影响</b></div>
</div>
<figcaption>摘自 CAT 第三季度业绩公告第 7 页。公司分别解释了部门整体和各地区的销量变化。</figcaption>
</figure>

读到拉美这一行，能断定当地经销商这季增加了库存吗？我们另举个例子。假设去年同期经销商卖出 100 台，只向厂商进了 80 台。今年同期同样卖出 100 台，却进了 90 台。厂商比去年同期多卖了 10 台，经销商的库存却比本季初少了 10 台。

## 新材料能改动的判断 {#nb-f06-forward-update}

假设我们在 11 月 3 日根据这页公告写一则笔记。

> 2026 年 11 月 3 日。CAT 建筑机械部门在拉美的对外销售额同比增长 26%。公司把当地销量增长主要归因于经销商库存的变化。单凭这一页，还看不出当地终端客户有没有多买。接下来要查 CAT 在 10 月 29 日公布的零售统计，看能否单独查到这个部门在拉美的终端销量。

CAT 的第三季度 Form 10-Q 到 11 月 4 日才提交。[^cat-filing] 这份文件能用来补查前一天的笔记。要是它只重复了业绩公告里的解释，手上仍然只有同一家公司的说法。要是另有当地经销商的销售记录，就能核对终端客户到底买了多少。

回到开头那家假设的公司。如果记录显示经销商这一季只卖出 100 台，我就得撤回“客户也多买了两成”这个理由。可单凭这条记录，还推不出你估的每股 4.25 美元就对了。

即使我们对经营的判断完全一致，也可能给出不同的价钱。沿用[咖啡馆的例子](/zh/notebook/value-composition-staged-discount-multiples/#nb-f03-implied-multiples)，这次把增长率固定为零。假设咖啡馆从一年后开始，每年都能拿出 10 元分给股东，往后一直如此。你按 8% 折现，今天这笔现金流值 125 元。我要求 10% 的回报，算出来就只有 100 元。经销商的账能帮我们核对销量，买家愿意给多少倍市盈率，还得看他怎样估计以后的现金流，又要求多高的回报。

如果两年后我们正好要用这笔钱，届时又没人愿意出 106.25 美元，我们等得起吗？这就要从公司的账转到[自己的账户](/zh/notebook/account-goals-capital-hurdles/)上了。

[^cat-release]: Caterpillar Inc.，[Third-Quarter 2026 Results](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf)，2026 年 10 月 29 日，第 7 页 Construction Industries 的对外销售额和地区说明，第 10 页注 ii 提到同日公布的滚动三个月零售统计。
[^cat-filing]: SEC，[Caterpillar Inc. 2026 年第三季度 Form 10-Q 提交记录](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/0000018230-26-000057-index.htm)，Filing Date 为 2026 年 11 月 4 日。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
两组每股收益和市盈率相乘都得 106.25 美元。解释为何仅凭出价不能确定每股收益。用经销商库存说明如何核查销量的去向，再区分 CAT 整个建筑机械部门与拉美地区的销售额和销量，核对每份材料公布的日期。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-f06-cat-earnings-2026q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf"
      },
      "required_unit": {
        "locator": "第 7 页 Construction Industries",
        "scope": "核对销售额同比增幅，分别读整个部门和 Latin America 的销量说明。",
        "purpose": "区分终端客户购买和经销商库存变化。"
      },
      "title": "Caterpillar Reports Third-Quarter 2026 Results",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-10-29"
    },
    {
      "source_id": "nb-f06-cat-filing-2026q3",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/0000018230-26-000057-index.htm"
      },
      "required_unit": {
        "locator": "Filing Date、Period of Report",
        "scope": "核对法定报告提交日与财政季度的区别。",
        "purpose": "还原 11 月 3 日可以引用的材料。"
      },
      "title": "Caterpillar Inc. · Form 10-Q Filing Detail",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2026-11-04"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Caterpillar Reports Third-Quarter 2026 Results](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf): 建筑机械分部与拉美地区的销售额和销量变动原因。
- [Caterpillar Inc. · Form 10-Q Filing Detail](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/0000018230-26-000057-index.htm): CAT 截至 2026 年 9 月 30 日的季度申报记录。

## Content relations
```json
[
  {
    "from": "zh-counterparty-analysis-firewall",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、推算与经营判断](https://ou-liu-redsugar.com/zh/notebook/facts-judgments-price-firewall/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)
- [买入价格、持有回报与替代选择](https://ou-liu-redsugar.com/zh/notebook/price-position-risk-reward-alternatives/)
- [用钱日期、持仓与换仓成本](https://ou-liu-redsugar.com/zh/notebook/account-goals-capital-hurdles/)
- [组合再平衡、持续跟踪与复盘](https://ou-liu-redsugar.com/zh/notebook/portfolio-rebalancing-tracking-review/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-redsugar.com/zh/notebook/portfolio-diversification-hedging/)
- [保证金、对冲与期间现金](https://ou-liu-redsugar.com/zh/notebook/settlement-margin-cash/)
- [资本配置、激励与每股结果](https://ou-liu-redsugar.com/zh/notebook/capital-allocation-incentives-per-share/)
