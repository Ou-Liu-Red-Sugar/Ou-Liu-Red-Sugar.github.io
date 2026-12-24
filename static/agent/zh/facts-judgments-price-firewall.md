# 事实、推算与经营判断

AMZN 缩短了部分服务器的折旧年限。多计了多少费用、实际换了多少机器、往后要多花多少钱，这三个问题各需要什么证据？

Entry: zh-facts-judgments-price-firewall | Node: NB-A05 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/facts-judgments-price-firewall/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/facts-judgments-price-firewall.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [折旧年限与设备更换](https://ou-liu-redsugar.com/agent/zh/read/facts-judgments-price-firewall/nb-a05-layers.md)
- [股价与筹资条件](https://ou-liu-redsugar.com/agent/zh/read/facts-judgments-price-firewall/nb-a05-price-channels.md)
- [同一笔支出的两种解释](https://ou-liu-redsugar.com/agent/zh/read/facts-judgments-price-firewall/nb-a05-anti-preset.md)
- [留给下一份财报的问题](https://ou-liu-redsugar.com/agent/zh/read/facts-judgments-price-firewall/nb-a05-empirical.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">

Amazon（AMZN）把一部分服务器和网络设备的预计使用年限从六年缩短到了五年。[^amzn-fy25] 读到这里，我们很容易顺着往下想。设备要提前一年换，公司就得更早掏钱，能留给股东的钱恐怕也少了。可这几步里，年报究竟证实了哪一步？

## 折旧年限与设备更换 {#nb-a05-layers}

早在 2024 年，AMZN 就决定提前淘汰一部分服务器和网络设备。公司在当年的年报里还披露，从 2025 年 1 月 1 日起，部分设备的预计使用年限将缩短一年。[^amzn-fy24] 那么，一台到了第三年还在机房里照常运行的服务器，账上会有什么变化？

我们先单看一批服务器。假定一家小厂在第一年年初付清 180 万元，当天就把这批服务器投入使用。小厂起初估计它们能用六年，按直线法计提折旧，预计残值为零。用了两年以后，小厂把这批服务器的预计使用年限改为从买来算起一共五年。

<figure class="flow-figure nc-fig " id="nb-a05-firewall-fig" aria-labelledby="nb-a05-firewall-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-a05-firewall-fig-head">180 万元设备成本怎样分摊</p><span class="ff-sub">从左到右每格一年，宽度按折旧额绘制 · 单位为万元</span></div>
<div class="nc-compare"><strong>总共用六年，剩余 120 万元分四年摊</strong><div class="nc-bands"><span class="used" style="--share:30" aria-label="第 1 年 30 万元">30</span><span class="used line" style="--share:30" aria-label="第 2 年 30 万元">30</span><span class="" style="--share:30" aria-label="第 3 年 30 万元">30</span><span class="" style="--share:30" aria-label="第 4 年 30 万元">30</span><span class="" style="--share:30" aria-label="第 5 年 30 万元">30</span><span class="" style="--share:30" aria-label="第 6 年 30 万元">30</span></div><strong>改为五年，剩余 120 万元分三年摊</strong><div class="nc-bands"><span class="used" style="--share:30" aria-label="第 1 年 30 万元">30</span><span class="used line" style="--share:30" aria-label="第 2 年 30 万元">30</span><span class="new" style="--share:40" aria-label="第 3 年 40 万元">40</span><span class="new" style="--share:40" aria-label="第 4 年 40 万元">40</span><span class="new" style="--share:40" aria-label="第 5 年 40 万元">40</span></div></div>
<figcaption>竖线标在第三年初。到第五年末，原估计下还剩 30 万元待摊，新估计下已提足折旧。</figcaption>
</figure>

前两年的折旧不用重算。到了第三年年初，账上还剩 120 万元要分摊，原来可以分四年摊完，现在只剩三年了。假定折旧都计入当期费用，其他项目不变，暂不计税，第三年的利润就会比沿用原估计少 10 万元。可设备款早就付清了，调整估计这一天，小厂并没有再付一笔钱。

<span data-text-versions id="nb-a05-estimate-scope">再看 AMZN 的 2025 年年报。公司把这次调整归因于技术进步加快，尤其是在人工智能和机器学习领域。据 AMZN 测算，跟沿用原估计相比，2025 年的折旧与摊销费用因此增加了 14 亿美元，净利润减少了 10 亿美元，主要影响 AWS。<span data-text-detail>这项测算涵盖受此次调整影响的两批设备，一批在 2024 年末已经入账，另一批是 2025 年新取得的。到 2025 年末，AMZN 的服务器和网络设备仍有按五年和六年计提折旧的两种情况。</span><button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>[^amzn-fy25]

把这几笔数字分开记，往后就容易核对了。AMZN 改了哪些设备的预计使用年限、公司披露了多少费用差额，都是可以查回年报的**事实**。小厂第三年的利润会少 10 万元，是按给定条件做的**推算**。至于技术进步会不会让 AMZN 更早换掉这批设备，属于**经营判断**。要检验这个判断，得去找设备实际用了多久的记录。

## 股价与筹资条件 {#nb-a05-price-channels}

假如消息公布后股价也跌了，能不能据此认定旧设备确实会提前退役？单看成交价，连买卖双方各自看了哪条消息都无从得知。

不过，假如公司打算发行新股买设备，股价就跟筹资有了关系。我们可以拿二级市场的成交价作参考，替另一家准备筹 600 万元的公司算一算。假定新股能全部发行出去，不计发行费用，每股少卖 10 元，公司得多发多少股？

<figure class="flow-figure nc-fig " id="nb-a05-reflexivity-fig" aria-labelledby="nb-a05-reflexivity-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-a05-reflexivity-fig-head">筹足 600 万元需要发行多少股</p><span class="ff-sub">假定普通股增发全部完成，不计发行费用</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>每股 30 元</strong><span>600 万元 ÷ 30 元/股</span><b>增发 20 万股</b></div>
<div class="nc-row"><strong>每股 20 元</strong><span>600 万元 ÷ 20 元/股</span><b>增发 30 万股</b></div>
</div>
<figcaption>筹得的现金一样，第二种发行条件下要多发 10 万股。</figcaption>
</figure>

发行前的股数相同，原股东手里的股数也不变，发行价越低，筹足这笔钱以后，原股东的持股比例就越小。至于每股价值怎样变化，还要看公司拿这笔钱买来的设备能赚多少。等发行完成，我们才能用公告里的实际发行价和股数，核对先前的推算。

## 同一笔支出的两种解释 {#nb-a05-anti-preset}

回到 AMZN 的机房。即使下一份报表里设备采购额增加了，旧机器也未必换得更快了。公司可以把新买的服务器装进原来的机房，替换旧机器，也可以用它们扩建机房。两件事还可以同时发生。

<figure class="flow-figure nc-fig " id="nb-a05-empirical-fig" aria-labelledby="nb-a05-empirical-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-a05-empirical-fig-head">新增采购用在哪里</p><span class="ff-sub">从采购记录往下查，先区分两种用途</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>替换旧机器</strong><span>查同一批设备的退役、处置或转用记录</span><b>旧设备实际用了几年？</b></div>
<div class="nc-case"><strong>扩建机房</strong><span>查新机房的安装与验收记录</span><b>新增了多少可用容量？</b></div>
</div>
<figcaption>两种用途可以并存。仅凭采购总额，分不出各自占了多少。</figcaption>
</figure>

假如我们请 Agent 去查旧机器的去向，它找回了五家媒体的报道。点开引文一看，五家都在转述 AMZN 年报里那段关于预计使用年限的披露。读完这五篇，我们仍然不知道旧机器去了哪里。

要是供应商另有发货记录，我们还可以核对客户、设备和交货时间。对得上这批采购，就多了一份交货的证据。至于 AMZN 把设备装在哪里，又撤下了哪些旧机器，供货方未必知道。

## 留给下一份财报的问题 {#nb-a05-empirical}

假定我们在 2026 年 2 月 6 日读完 AMZN 的 2025 年年报，当天就能记下两件事。公司已经缩短了部分设备的预计使用年限，也曾决定提前淘汰一部分设备。至于这次调整涉及的设备有多少实际提前了一年退役，两份年报还给不出答案。[^amzn-fy24]

往后如果 AMZN 披露了同一批设备的实际使用年数，我们就能核对“提前一年换”这个猜想。假如旧设备仍在承担别的计算任务，新买的服务器都装进了新机房，那就得重新估计有多少钱花在了替换旧机器上。

要判断留给股东的钱会不会减少，还得看新设备带来的经营现金净流入能否抵过多付的购置款，以及这些钱分别在什么时候付出去、收回来。从买下服务器到客户用上算力、公司开始收费，中间还要等多久？下一篇[《经营瓶颈与条件推演》](/zh/notebook/business-paths-drivers-remainder/)接着追这笔投入。

[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026 年 2 月 6 日提交。Note 1 的 Use of Estimates 说明调整范围、生效日及对当年费用和净利润的影响，Property and Equipment 列明折旧方法和使用年限。
[^amzn-fy24]: Amazon.com, Inc.，[FY2024 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm)，Note 1 的 Use of Estimates 分别说明预计使用年限变更和提前淘汰部分设备的决定。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
先核对 AMZN 连续两份年报中的会计估计与设备淘汰决定。用假设小厂和另一家筹资公司的算例，区分折旧、购置付款与发行股数，再比较替换与扩建分别需要哪些证据。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-a05-amzn-fy24",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm"
      },
      "required_unit": {
        "locator": "Note 1, Use of Estimates，年报第 41 页。",
        "scope": "预计使用年限的变更及提前淘汰部分设备的决定。",
        "purpose": "区分会计估计变更和实际更换设备。"
      },
      "title": "Amazon.com, Inc. FY2024 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2024 (ended 2024-12-31)"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Note 1，Use of Estimates 及 Property and Equipment, Net，年报第 41、47 页。",
        "scope": "2025 年改变部分设备预计使用年限的原因与当期影响。",
        "purpose": "核对适用范围，区分折旧费用和设备付款。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Amazon.com, Inc. FY2024 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872425000004/amzn-20241231.htm): Note 1 分列使用年限的调整与提前淘汰设备的决定。
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.

## Content relations
```json
[
  {
    "from": "zh-facts-judgments-price-firewall",
    "relation": "part_of",
    "to": "topic-A",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [Agent 时代的基本面投资](https://ou-liu-redsugar.com/zh/notebook/investment-returns/)
- [亏损、波动与持有能力](https://ou-liu-redsugar.com/zh/notebook/loss-volatility-holding-capacity/)
- [盈利质量与可比口径](https://ou-liu-redsugar.com/zh/notebook/earnings-quality-comparability/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-redsugar.com/zh/notebook/portfolio-diversification-hedging/)
- [经营瓶颈与条件推演](https://ou-liu-redsugar.com/zh/notebook/business-paths-drivers-remainder/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)
- [估值分歧与证据核查](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/)
