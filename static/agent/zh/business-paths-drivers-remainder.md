# 经营瓶颈与条件推演

机房晚通电两个月，公司是少收两个月的钱，还是晚两个月收齐？先查哪一步拖住交付，再看合同怎样规定服务期和到期日。

Entry: zh-business-paths-drivers-remainder | Node: NB-F02 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/business-paths-drivers-remainder/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/business-paths-drivers-remainder.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [交付前的最后一步](https://ou-liu-redsugar.com/agent/zh/read/business-paths-drivers-remainder/nb-f02-bottleneck-paths.md)
- [未售算力的购买条件](https://ou-liu-redsugar.com/agent/zh/read/business-paths-drivers-remainder/nb-f02-anchor-backlog.md)
- [晚交付两个月的现金账](https://ou-liu-redsugar.com/agent/zh/read/business-paths-drivers-remainder/nb-f02-drivers-convexity.md)
- [沿着同一次交付核查](https://ou-liu-redsugar.com/agent/zh/read/business-paths-drivers-remainder/nb-f02-shared-niche-consensus.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

设备款付出去了，服务器也运到了机房。什么时候才能收到客户的钱？假如通电比原计划晚了两个月，我们会少收两个月的钱，还是晚两个月收到同样多的钱？

## 交付前的最后一步 {#nb-f02-bottleneck-paths}

先站到客户这一边。我们租了一批算力训练模型，机房运营商把服务器的签收单发过来了，可训练任务还跑不起来。机器得通电、联网，还得一起通过测试。只要供电没跟上，即使再运来一车服务器，我们也得接着等。

假设设备安装和供电准备可以同时进行。两项工作都完成后，机房还要花一整周做联合测试，假定测试一次通过，客户随即验收。现在运营商愿意付一笔加急费，让其中一项准备工作提前一周完成。花在哪一项上，客户才能早一周用上算力？

<figure class="flow-figure nc-fig " id="nb-f02-bottleneck-fig" data-ff-views aria-labelledby="nb-f02-bottleneck-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f02-bottleneck-fig-head">哪笔加急费能让客户早一周用上设备？</p><div class="ff-switch" role="group" aria-label="哪笔加急费能让客户早一周用上设备？" hidden><button type="button" data-ff-view-choice="0" aria-pressed="true">原计划</button><button type="button" data-ff-view-choice="1" aria-pressed="false">安装早一周</button><button type="button" data-ff-view-choice="2" aria-pressed="false">供电早一周</button></div></div>
<div data-ff-only="0" class="nc-view">
<strong>原计划</strong><div class="nc-dates"><span>工作进度</span><span>第 1 周</span><span>第 2 周</span><span>第 3 周</span><span>第 4 周</span><span>第 5 周</span></div><div class="nc-dates"><span>安装</span><b class="nc-equip" style="grid-column:2/4">第 2 周末</b></div><div class="nc-dates"><span>供电</span><b class="nc-power" style="grid-column:2/6">第 4 周末</b></div><div class="nc-dates"><span>测试</span><b class="nc-check" style="grid-column:6/7">第 5 周末</b></div><div class="nc-issue">第 4 周末两项准备都已完成，最早在第 5 周末验收。</div>
</div>
<div data-ff-only="1" class="nc-view">
<strong>安装早一周</strong><div class="nc-dates"><span>工作进度</span><span>第 1 周</span><span>第 2 周</span><span>第 3 周</span><span>第 4 周</span><span>第 5 周</span></div><div class="nc-dates"><span>安装</span><b class="nc-equip" style="grid-column:2/3">第 1 周末</b></div><div class="nc-dates"><span>供电</span><b class="nc-power" style="grid-column:2/6">第 4 周末</b></div><div class="nc-dates"><span>测试</span><b class="nc-check" style="grid-column:6/7">第 5 周末</b></div><div class="nc-issue">第 4 周末两项准备都已完成，最早在第 5 周末验收。</div>
</div>
<div data-ff-only="2" class="nc-view">
<strong>供电早一周</strong><div class="nc-dates"><span>工作进度</span><span>第 1 周</span><span>第 2 周</span><span>第 3 周</span><span>第 4 周</span><span>第 5 周</span></div><div class="nc-dates"><span>安装</span><b class="nc-equip" style="grid-column:2/4">第 2 周末</b></div><div class="nc-dates"><span>供电</span><b class="nc-power" style="grid-column:2/5">第 3 周末</b></div><div class="nc-dates"><span>测试</span><b class="nc-check" style="grid-column:5/6">第 4 周末</b></div><div class="nc-issue">第 3 周末两项准备都已完成，最早在第 4 周末验收。</div>
</div>
<figcaption>安装和供电可以并行。两项都完成后开始测试，假定用时一周，一次通过。</figcaption>
</figure>

设备先装好，测试还得等通电。反过来，哪怕供电已经就绪，设备没装好也没法开始测试。要找出这里的**经营瓶颈**，我们可以像图中这样，每次只把一项工作提前，看看交付日期能不能跟着往前挪。假如两项工作恰好在同一天完成，单催哪一项都没用了。

## 未售算力的购买条件 {#nb-f02-anchor-backlog}

即使算力已经能用了，客户也未必会把它全部买走。CoreWeave（CRWV）在 2025 年 9 月 15 日提交的公告里披露了它在 9 月 9 日与 NVIDIA（NVDA）签下的一份订单。对于订单覆盖的数据中心，如果 CRWV 自己的客户没有用完约定范围内的算力，且 CRWV 满足交付和服务可用性要求，NVDA 就有义务买下剩余未售的算力。[^order]

我们把两批还没人用的服务器放在一起看。一批已经能按约定提供服务，只是暂时没找到足够多的客户。另一批还在等通电，交付不了。哪一批能算进 NVDA 的购买承诺？

<figure class="flow-figure nc-fig " id="nb-f02-anchor-fig" aria-labelledby="nb-f02-anchor-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f02-anchor-fig-head">NVDA 的购买义务覆盖哪些算力</p><span class="ff-sub">按 CRWV 的 8-K 摘要逐项核对</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>订单范围</strong><span>这批算力在所披露的订单范围内吗？</span><b>先对订单</b></div>
<div class="nc-row"><strong>协议期限</strong><span>协议及订单是否仍然有效？</span><b>核对终止条款</b></div>
<div class="nc-row"><strong>服务条件</strong><span>交付和服务可用性要求是否已经满足？</span><b>查履约记录</b></div>
</div>
<figcaption>符合条件时，NVDA 承担约定范围内剩余未售算力的购买义务，期限至 2032 年 4 月 13 日。</figcaption>
</figure>

<span data-text-versions id="nb-f02-order-terms">这项承诺能减轻第一批服务器投入使用后算力卖不完的压力。<span data-text-detail id="nb-f02-order-terms-detail">公告列明，这项购买义务持续至 2032 年 4 月 13 日，另有提前终止的约定。这个日期限定的是 NVDA 的购买义务。</span>至于第二批，光凭这份公告，我们不能把等通电的两个月也算成 NVDA 应该付钱的月份。迟交以后还能服务多久、什么时候能收到钱，还得看具体合同怎么写。<button type="button" class="text-version-toggle" data-text-version-toggle aria-controls="nb-f02-order-terms-detail" hidden></button></span>[^order]

## 晚交付两个月的现金账 {#nb-f02-drivers-convexity}

现在另设一家小机房，我们自己拟两份合同。两份合同原本都约定从第 1 月起服务八个月。每提供一个月服务，机房就在当月末收到 12 万元。第 0 月末，机房先付清设备款 60 万元。从第 1 月起，直到合同到期的那个月，机房每月末还要付 4 万元场租。

我们从零开始，逐月记下设备款、场租和服务费，月末同时收付，其他费用、税款、设备残值和融资暂不计入。要是按期交付，从第 1 月起每个月末都能净收 8 万元。

这一次，通电晚了两个月，交付也跟着推迟了两个月。机房到第 3 月初才能开始服务。甲合同保证客户能用满八个月，乙合同写定第 8 月末到期，过期不补。只换这条约定，机房最多要垫多少钱？等到最后一笔服务费到账，累计收支又差多少？

<figure class="flow-figure nc-fig " id="nb-f02-drivers-fig" data-ff-views aria-labelledby="nb-f02-drivers-fig-head">
<div class="ff-head"><p class="ff-title" id="nb-f02-drivers-fig-head">同一间机房的现金进出</p><div class="ff-switch" role="group" aria-label="同一间机房的现金进出" hidden><button type="button" data-ff-view-choice="0" aria-pressed="true">按期</button><button type="button" data-ff-view-choice="1" aria-pressed="false">甲 · 顺延</button><button type="button" data-ff-view-choice="2" aria-pressed="false">乙 · 不顺延</button></div></div>
<div data-ff-only="0" class="nc-view">
<strong>按期交付 · 第 1 至 8 月提供服务</strong>
<svg class="nc-plot" role="img" aria-label="按期交付。从第 0 月至第 8 月，各月末累计净额依次为 −60、−52、−44、−36、−28、−20、−12、−4、+4 万元。" viewBox="0 0 346 194" xmlns="http://www.w3.org/2000/svg"><text x="5" y="14">累计净额（万元）</text><text x="32" y="40.0" text-anchor="end">0</text><path d="M40 36.0H310" class="nc-rule" /><text x="32" y="69.6" text-anchor="end">−20</text><path d="M40 65.6H310" class="nc-rule" /><text x="32" y="99.2" text-anchor="end">−40</text><path d="M40 95.2H310" class="nc-rule" /><text x="32" y="128.8" text-anchor="end">−60</text><path d="M40 124.8H310" class="nc-rule" /><text x="40" y="181" text-anchor="middle">0</text><text x="94" y="181" text-anchor="middle">2</text><text x="148" y="181" text-anchor="middle">4</text><text x="202" y="181" text-anchor="middle">6</text><text x="256" y="181" text-anchor="middle">8</text><text x="310" y="181" text-anchor="middle">10</text><text x="331" y="181">月</text><polyline fill="none" stroke="var(--ff-share)" stroke-width="2.8" points="40,124.80 67,112.96 94,101.12 121,89.28 148,77.44 175,65.60 202,53.76 229,41.92 256,30.08"/><circle cx="40" cy="124.8" r="3.3" fill="var(--ff-cash)"/><circle cx="67" cy="112.96" r="3.3" fill="var(--ff-share)"/><circle cx="94" cy="101.12" r="3.3" fill="var(--ff-share)"/><circle cx="121" cy="89.28" r="3.3" fill="var(--ff-share)"/><circle cx="148" cy="77.44" r="3.3" fill="var(--ff-share)"/><circle cx="175" cy="65.6" r="3.3" fill="var(--ff-share)"/><circle cx="202" cy="53.76" r="3.3" fill="var(--ff-share)"/><circle cx="229" cy="41.92" r="3.3" fill="var(--ff-share)"/><circle cx="256" cy="30.08" r="3.3" fill="var(--ff-share)"/><text class="nc-low" x="41" y="143.8">−60</text><text class="nc-end" x="256" y="20.08" text-anchor="middle">+4</text></svg>
<div class="nc-sums"><span>最低累计净额<b>第 0 月 · −60 万元</b></span><span>最后一笔回款后<b>第 8 月 · +4 万元</b></span></div>
<div class="nc-issue">服务费 96 − 设备款 60 − 场租 32 = +4 万元</div>
</div>
<div data-ff-only="1" class="nc-view">
<strong>晚交付，服务满八个月 · 第 3 至 10 月提供服务</strong>
<svg class="nc-plot" role="img" aria-label="晚交付，服务满八个月。从第 0 月至第 10 月，各月末累计净额依次为 −60、−64、−68、−60、−52、−44、−36、−28、−20、−12、−4 万元。" viewBox="0 0 346 194" xmlns="http://www.w3.org/2000/svg"><text x="5" y="14">累计净额（万元）</text><text x="32" y="40.0" text-anchor="end">0</text><path d="M40 36.0H310" class="nc-rule" /><text x="32" y="69.6" text-anchor="end">−20</text><path d="M40 65.6H310" class="nc-rule" /><text x="32" y="99.2" text-anchor="end">−40</text><path d="M40 95.2H310" class="nc-rule" /><text x="32" y="128.8" text-anchor="end">−60</text><path d="M40 124.8H310" class="nc-rule" /><text x="40" y="181" text-anchor="middle">0</text><text x="94" y="181" text-anchor="middle">2</text><text x="148" y="181" text-anchor="middle">4</text><text x="202" y="181" text-anchor="middle">6</text><text x="256" y="181" text-anchor="middle">8</text><text x="310" y="181" text-anchor="middle">10</text><text x="331" y="181">月</text><polyline fill="none" stroke="var(--ff-share)" stroke-width="2.8" points="40,124.80 67,130.72 94,136.64 121,124.80 148,112.96 175,101.12 202,89.28 229,77.44 256,65.60 283,53.76 310,41.92"/><circle cx="40" cy="124.8" r="3.3" fill="var(--ff-share)"/><circle cx="67" cy="130.72" r="3.3" fill="var(--ff-share)"/><circle cx="94" cy="136.64" r="3.3" fill="var(--ff-cash)"/><circle cx="121" cy="124.8" r="3.3" fill="var(--ff-share)"/><circle cx="148" cy="112.96" r="3.3" fill="var(--ff-share)"/><circle cx="175" cy="101.12" r="3.3" fill="var(--ff-share)"/><circle cx="202" cy="89.28" r="3.3" fill="var(--ff-share)"/><circle cx="229" cy="77.44" r="3.3" fill="var(--ff-share)"/><circle cx="256" cy="65.6" r="3.3" fill="var(--ff-share)"/><circle cx="283" cy="53.76" r="3.3" fill="var(--ff-share)"/><circle cx="310" cy="41.92" r="3.3" fill="var(--ff-share)"/><text class="nc-low" x="95" y="155.64">−68</text><text class="nc-end" x="310" y="31.92" text-anchor="middle">−4</text></svg>
<div class="nc-sums"><span>最低累计净额<b>第 2 月 · −68 万元</b></span><span>最后一笔回款后<b>第 10 月 · −4 万元</b></span></div>
<div class="nc-issue">服务费 96 − 设备款 60 − 场租 40 = −4 万元</div>
</div>
<div data-ff-only="2" class="nc-view">
<strong>晚交付，到期不补 · 第 3 至 8 月提供服务</strong>
<svg class="nc-plot" role="img" aria-label="晚交付，到期不补。从第 0 月至第 8 月，各月末累计净额依次为 −60、−64、−68、−60、−52、−44、−36、−28、−20 万元。" viewBox="0 0 346 194" xmlns="http://www.w3.org/2000/svg"><text x="5" y="14">累计净额（万元）</text><text x="32" y="40.0" text-anchor="end">0</text><path d="M40 36.0H310" class="nc-rule" /><text x="32" y="69.6" text-anchor="end">−20</text><path d="M40 65.6H310" class="nc-rule" /><text x="32" y="99.2" text-anchor="end">−40</text><path d="M40 95.2H310" class="nc-rule" /><text x="32" y="128.8" text-anchor="end">−60</text><path d="M40 124.8H310" class="nc-rule" /><text x="40" y="181" text-anchor="middle">0</text><text x="94" y="181" text-anchor="middle">2</text><text x="148" y="181" text-anchor="middle">4</text><text x="202" y="181" text-anchor="middle">6</text><text x="256" y="181" text-anchor="middle">8</text><text x="310" y="181" text-anchor="middle">10</text><text x="331" y="181">月</text><polyline fill="none" stroke="var(--ff-share)" stroke-width="2.8" points="40,124.80 67,130.72 94,136.64 121,124.80 148,112.96 175,101.12 202,89.28 229,77.44 256,65.60"/><circle cx="40" cy="124.8" r="3.3" fill="var(--ff-share)"/><circle cx="67" cy="130.72" r="3.3" fill="var(--ff-share)"/><circle cx="94" cy="136.64" r="3.3" fill="var(--ff-cash)"/><circle cx="121" cy="124.8" r="3.3" fill="var(--ff-share)"/><circle cx="148" cy="112.96" r="3.3" fill="var(--ff-share)"/><circle cx="175" cy="101.12" r="3.3" fill="var(--ff-share)"/><circle cx="202" cy="89.28" r="3.3" fill="var(--ff-share)"/><circle cx="229" cy="77.44" r="3.3" fill="var(--ff-share)"/><circle cx="256" cy="65.6" r="3.3" fill="var(--ff-share)"/><text class="nc-low" x="95" y="155.64">−68</text><text class="nc-end" x="256" y="55.599999999999994" text-anchor="middle">−20</text></svg>
<div class="nc-sums"><span>最低累计净额<b>第 2 月 · −68 万元</b></span><span>最后一笔回款后<b>第 8 月 · −20 万元</b></span></div>
<div class="nc-issue">服务费 72 − 设备款 60 − 场租 32 = −20 万元</div>
</div>
<figcaption>第 0 月从付清设备款后算起。各月末同时收付，橙点为累计净额最低点。合同结束后停止计数。</figcaption>
</figure>

第 2 月末，无论签了哪份合同，机房都比按期交付少收了 24 万元。可要问为这次延期得多准备多少钱，答案是 8 万元。为什么这两个数不同？

按期交付时，机房最缺钱的那一刻就在第 0 月末，刚付完 60 万元设备款，此后每个月都能净收钱。交付推迟以后，机房还得先垫两个月的场租，直到第 2 月末，累计缺口才达到 68 万元。比较两种安排各自最大的缺口，就知道要多垫多少。即使客户同意顺延，眼前的场租也省不下来。

到了第 8 月末，甲乙两份合同下累计都还差 20 万元。乙到此为止，少收了两个月的服务费。甲还可以再做两个月，到第 10 月末收足原定的服务费。扣掉这两个月的场租，机房又收回了 16 万元，最后还差 4 万元。

这 4 万元是到合同结束时，服务费还没抵掉的设备款和场租。机房手上还有设备，接下来能不能接到新订单、转卖能收回多少钱，都会改变这笔投资的结果。

## 沿着同一次交付核查 {#nb-f02-shared-niche-consensus}

回到真实的机房，设备商说已经发货，运营商说设备到了，客户却说还没开始用。把三句话按日期排开，它们完全可以同时成立。

不妨先对一下机房地点、设备批次和合同范围。如果客户说的是另一个园区，三份材料就拼不出这次交付的经过。要是说的确实是同一批设备，接下来就去找通电和验收的日期。假如客户已经验收，运营商还没收到钱，我们就要转去查开票和付款条件了。

手上只有发货记录时，可以把两个问题留给下一次披露。服务从哪天算起？迟交以后，合同到期日跟不跟着往后挪？

最后，单看按期交付和甲合同下的客户回款。两种情况下，机房都能收足 96 万元，可甲合同下的每笔款都晚到两个月。早收到的钱可以先拿去还债或添置设备，晚收到的钱还要再等两个月才能用。下一篇[《价值构成、分阶段折现率与倍数反推》](/zh/notebook/value-composition-staged-discount-multiples/)把不同日子收到的钱折算到同一天来比较。

[^order]: CoreWeave, Inc.，[2025 年 9 月 15 日提交的 Form 8-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm)，Item 1.01，订单范围、服务要求、购买义务期限与终止条款。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
先确定限制交付的工作，再查订单覆盖哪些服务。区分 CRWV 披露的真实条款和假设机房的教学算例。按月核对两份合同的最大垫款与期末收支，并指出还需要哪些记录。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-f02-crwv-order-20250909",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm"
      },
      "required_unit": {
        "locator": "Item 1.01, Entry into a Material Definitive Agreement。",
        "scope": "核对 9 月 9 日的订单与 9 月 15 日的申报，查 NVDA 购买剩余算力的前提与期限。",
        "purpose": "区分设备到货、服务可用和买方付款义务。"
      },
      "title": "CoreWeave, Inc. · Form 8-K, Item 1.01 (September 2025)",
      "authors": [
        "CoreWeave, Inc."
      ],
      "version": "2025-09-15"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [CoreWeave, Inc. · Form 8-K, Item 1.01 (September 2025)](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm): 2025 年 9 月 9 日签署的订单中剩余未售算力的适用范围、服务与终止条件。

## Content relations
```json
[
  {
    "from": "zh-business-paths-drivers-remainder",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、推算与经营判断](https://ou-liu-redsugar.com/zh/notebook/facts-judgments-price-firewall/)
- [需求、库存与产能周期](https://ou-liu-redsugar.com/zh/notebook/demand-inventory-capacity-cycles/)
- [技术创新与商业化](https://ou-liu-redsugar.com/zh/notebook/tech-innovation-commercialization/)
- [债务、融资与现金低谷](https://ou-liu-redsugar.com/zh/notebook/debt-financing-cash-troughs/)
- [价值构成、分阶段折现率与倍数反推](https://ou-liu-redsugar.com/zh/notebook/value-composition-staged-discount-multiples/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)
- [估值分歧与证据核查](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-redsugar.com/zh/notebook/portfolio-two-layer-protection/)
