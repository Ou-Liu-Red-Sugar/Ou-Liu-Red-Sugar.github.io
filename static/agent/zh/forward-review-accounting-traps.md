# 事前记录与基本面复盘

经营现金流增加了，就能证明某位客户按时付了款吗？从 CAT 铁路业务的季度口径，到 META 连续三年的现金收支，看看怎样用新材料核对旧判断。

Entry: zh-forward-review-accounting-traps | Node: NB-J03 | Language: zh | Editorial revision: 2026-12-24

[网页原文](https://ou-liu-redsugar.com/zh/notebook/forward-review-accounting-traps/) · [纯正文与脚注](https://ou-liu-redsugar.com/llms/zh/notebook/forward-review-accounting-traps.md) · [Agent 索引](https://ou-liu-redsugar.com/agent/zh/index.md)

## 按节读取

- [原始披露与统计期间](https://ou-liu-redsugar.com/agent/zh/read/forward-review-accounting-traps/nb-j03-counterparty-postmortem.md)
- [批量取数与序列更新的三处隐蔽盲区](https://ou-liu-redsugar.com/agent/zh/read/forward-review-accounting-traps/nb-j03-code-bugs.md)
- [跨财报附注清洗：防重复扣减与报告期错配](https://ou-liu-redsugar.com/agent/zh/read/forward-review-accounting-traps/nb-j03-filing-dedup.md)
- [事前记录与事后核对](https://ou-liu-redsugar.com/agent/zh/read/forward-review-accounting-traps/nb-j03-forward-review.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

假如你在去年年末写过一句“客户已经验收，明年回款会增加”，今年读到现金流量表，经营现金流果然增加了。这句话就算说对了吗？

公司可能收回了那笔款，也可能只是推迟了向供应商付款。要分清这两种解释，我们得知道原来指的是哪一份合同、当时读到了什么，以及后来哪一条记录能跟它对上。

## 原始披露与统计期间 {#nb-j03-counterparty-postmortem}

先从一笔容易算重的销售额说起。Caterpillar（CAT）的 2026 年第二季报里，铁路业务（Rail）有两个数，8.83 亿美元和 16.39 亿美元。再从第三季度业绩公告里查到 8.32 亿美元。要算前三季度的合计，该取哪几个数？[^cat-q3]

<span data-text-versions id="nb-j03-text-cp">先读表头。8.83 亿美元是第二季度单季，16.39 亿美元是截至 6 月底的六个月<span data-text-detail>。再看业务归属。对照两份材料中 Resource Industries 的 Rail 行，核对的是对外销售额。一个分部里找不到原来的行名时，还要查其他分部及重分类说明</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nc-fig " id="nb-j03-fig-counterparty" aria-labelledby="nb-j03-fig-counterparty-head">
<div class="ff-head"><p class="ff-title" id="nb-j03-fig-counterparty-head">铁路业务前三季度卖了多少？</p><span class="ff-sub">CAT · 2026 年，单位为亿美元</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>第二季报</strong><span>上半年合计</span><b>16.39</b></div>
<div class="nc-row"><strong>第三季度业绩稿</strong><span>当季销售额</span><b>8.32</b></div>
<div class="nc-row"><strong>前三季度</strong><span>16.39 ＋ 8.32</span><b>24.71</b></div>
</div>
<figcaption>两份材料中的 Rail 都列在 Resource Industries 对外销售额下。第二季度单季的 8.83 亿美元已包括在上半年合计中。</figcaption>
</figure>

如果 Agent 只摘下行名和金额，漏掉表头，我们就很难发现第二季度被加了两次。把原表名、期间、单位和所在行都留下，换成 UnitedHealth Group（UNH）这类附注很多的公司，也能照着记录回去核对。[^unh-q3]

## 批量取数与序列更新的三处隐蔽盲区 {#nb-j03-code-bugs}

用电子表格或脚本批量拉取行情与 SEC XBRL 财报数据时，工具不会像人那样“觉得数字不对劲”——只要取数口径漏掉一个新科目或少接一段行情，它就会面不改色地输出差出几百亿美元的结果。

<span data-text-versions id="nb-j03-text-bugs">实操中尤需防备三处静默取数盲区：一是**分批行情漏接最新窗口**，如跟踪 Alphabet（GOOGL）财报后走势时停在旧批次收盘价，直接截断后续深跌回撤；二是 **XBRL 会计标签换代**，如 NVIDIA（NVDA）将大额高流动性短期债券单列于 `DebtSecuritiesCurrent` 科目，若脚本只抓传统现金科目就会把净现金龙头倒算成净负债；三是前篇剖析过的**跨公司简单等权平均**，被小基数翻倍扩产样本拉出虚假的行业撕裂警报<span data-text-detail>（对应下图三组数值对照：GOOGL 补齐最新交易周后真实最大回撤由 19.31% 还原为 29.27%；NVDA 在 224.43 亿美元现金及等价物之外补回 341.43 亿美元流动有价债务证券后，广义现金达 565.86 亿美元，相对 333.66 亿美元总债务实为净现金 +232.20 亿美元；但凡自动化读数与季报首页常识相悖，先查资产负债表流动资产前四行与序列截止日即可定位）</span>。[^nvda-q2]<sup>，</sup>[^googl-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-bugs">
<div class="ff-head"><p class="ff-title">批量取数的三类静默盲区：失真读数与核对原件后的真值</p><span class="ff-sub">行情续接遗漏、XBRL 科目换代与等权平均最易制造无声的数量级偏差</span></div>
<div class="nb-fig-stage">
<div class="nb-branches">
  <div class="nb-pair-row" style="--row-c:#b5483a;--row-bg:#fdf6f5">
    <div class="nb-pair-a"><strong>① 行情序列漏接最新窗口（停在旧批次收盘）</strong><span style="color:#b5483a">失真：</span>GOOGL 回撤 19.31% · 同期标普仅显 0.79%</div>
    <div class="nb-pair-b"><strong style="color:#145343">→ 真实回撤 29.27%（差 9.96 pp）</strong>对齐最新收盘 · 标普回撤 5.95%</div>
  </div>
  <div class="nb-pair-row" style="--row-c:#b5483a;--row-bg:#fdf6f5">
    <div class="nb-pair-a"><strong>② XBRL 科目换代漏抓短投（漏 DebtSecuritiesCurrent）</strong><span style="color:#b5483a">失真：</span>NVDA 现金仅 224.4 亿美元 · 误判为净负债 +109.2 亿美元</div>
    <div class="nb-pair-b"><strong style="color:#145343">→ 现金＋短债 565.9 亿美元</strong>真实净现金 +232.2 亿美元</div>
  </div>
  <div class="nb-pair-row" style="--row-c:#b5483a;--row-bg:#fdf6f5">
    <div class="nb-pair-a"><strong>③ 跨公司简单等权平均（小基数高增速拉偏）</strong><span style="color:#b5483a">失真：</span>增速差 +44.57 pp 假警报（+110.60% vs +66.03%）</div>
    <div class="nb-pair-b"><strong style="color:#145343">→ 增速差 +20.41 pp（正常传导）</strong>美元加权 +94.56% 对 +74.14%</div>
  </div>
</div>
</div>
<figcaption>自动化脚本提速的同时也会放大口径盲区；关键汇总指标落定前，先与原始资产负债表和最新行情截面做一次人工交叉抽检。</figcaption>
</figure>

凡是跟直观商业常识明显打架的极端指标——比如高毛利无长债压力的芯片龙头突然算出净负债——先别急着围绕它编造宏大叙事，回头查一眼取数标签和序列终点，往往就能省掉一场乌龙。

## 跨财报附注清洗：防重复扣减与报告期错配 {#nb-j03-filing-dedup}

就算每一个单独数字都取对了，把管理层业绩新闻稿（Non-GAAP）、季报（10-Q）和年报（10-K）拼在一起算现金跑道或表外负债时，依然容易掉进“同一笔钱扣两次”或“拿去年年报覆盖今年季报”的口径陷阱。

<span data-text-versions id="nb-j03-text-dedup">三家算力买方的附注核对提供了清晰的清洗示范：Meta Platforms（META）披露的非 GAAP 资本开支已将当季偿付的融资租赁本金并入其中，测算自由现金流时不能在非 GAAP 口径之上再扣一遍租赁本金；CoreWeave（CRWV）既需区分旧年报与最新季报的客户集中度频率变化，又要翻进债务附注把追索与非追索一年到期债务合并算全；GOOGL 管理层讨论中的能源与硬件担保总额原本已包含子项 TPU 回购担保，直接相加就会重复计入<span data-text-detail>（对应下图三组清洗账目：META 非 GAAP 资本开支 349.1 亿美元 ＝ GAAP 339.42 亿美元 ＋ 当季融资租赁 9.64 亿美元，去重后严苛现金跑道稳定在约 60 个月；CRWV 第一大客户占比由 2025 年报的 67.0% 降至 2026 Q2 单季 36%［第二、三大为 26% 与 10%］，补齐附注 75.13 亿美元短债后严苛跑道为 2.0 个月；GOOGL 剔除 66 亿美元重叠项后非重叠表外兜底定标为 985 亿美元）</span>。[^meta-q3]<sup>，</sup>[^crwv-10k]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-dedup">
<div class="ff-head"><p class="ff-title">跨附注口径清洗：META、CRWV 与 GOOGL 三类常见重算与错配</p><span class="ff-sub">混拼 GAAP 与非 GAAP、混用 10-K 与 10-Q 频率或漏看附注包涵关系都会扭曲底线测算</span></div>
<div class="nb-fig-stage">
<div class="nb-cols-3">
  <div class="nb-step is-warn">
    <p class="nb-step-title">META · 防租赁本金双扣</p>
    <ul class="nb-step-list">
      <li>GAAP CapEx 339.42 亿美元 ＋ 当季融资租赁 9.64 亿美元</li>
      <li class="is-em">＝ Non-GAAP 349.1 亿美元</li>
    </ul>
    <p class="nb-step-foot" style="color:#b5483a">勿在 Non-GAAP 上再扣租赁</p>
  </div>
  <div class="nb-step is-risk">
    <p class="nb-step-title">CRWV · 报告频率与短债全貌</p>
    <ul class="nb-step-list">
      <li>集中度：年报 67% 系旧口径，Q2 季报单季已降至 36%</li>
      <li>一年内到期债：主表 61.8 亿 → 附注追索＋非追索实为 <strong style="color:#b5483a">75.13 亿</strong></li>
    </ul>
  </div>
  <div class="nb-step is-core">
    <p class="nb-step-title">GOOGL · 跨段落担保去重</p>
    <ul class="nb-step-list">
      <li>简单相加 1,051 亿美元（66 亿 TPU 含于 228 亿内）</li>
      <li class="is-em">剔重定标：<strong>985 亿美元</strong>（757 数据中心 + 162 能源 + 66 TPU）</li>
    </ul>
  </div>
</div>
</div>
<figcaption>凡涉及非 GAAP 调节项、年报与季报混读或管理层讨论（MD&amp;A）汇总口径，定稿前均应回到附注明细表核对勾稽关系。</figcaption>
</figure>

## 事前记录与事后核对 {#nb-j03-forward-review}

有些错误，重算一次就能看出来。另一些错误，要等到下一份材料出现，才知道原来的解释缺了什么。

<span data-text-versions id="nb-j03-text-retro">写下最初判断的时候，顺便记下用的哪份材料、哪一天读到，以及接下来要核对什么<span data-text-detail>。如果涉及特定合同，写明客户、项目、交货日期和付款条件。若只拿到公司的合计数，就把还不能确认的地方留在记录里</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nc-fig " id="nb-j03-fig-review" aria-labelledby="nb-j03-fig-review-head">
<div class="ff-head"><p class="ff-title" id="nb-j03-fig-review-head">复盘时保留两份记录</p><span class="ff-sub">假设我们在第一份年报提交当天读到了它</span></div>
<div class="nc-pair">
<div class="nc-case"><strong>当时写下</strong><span>资料公布日、原表和计算口径</span><b>下一份年报要查哪一行？</b></div>
<div class="nc-case"><strong>后来补记</strong><span>新披露的数值和口径差别</span><b>原来的哪句话需要修改？</b></div>
</div>
<figcaption>一条记录讲当时知道什么，另一条讲后来又知道了什么。保留两次日期，才能还原判断改变的原因。</figcaption>
</figure>

拿 Meta Platforms（META）的三份年度数据试一次。这里是根据已经公布的年报重建的练习。2022 财年在 12 月 31 日结束，年度报告到 2023 年 2 月 2 日才提交。若我们要引用这份年报，记录日期最早也得从提交日算起。[^meta-filing]

> **模拟记录 · 2023 年 2 月 2 日**　2022 年经营活动净流入 504.75 亿美元，按公司的定义扣除购建固定资产支出和融资租赁本金，还剩 184.39 亿美元自由现金流。下一期若经营现金流增加，我想知道其中有多少能留下来。

下表用 META 的 2024 年年报回查三个财年。先沿用上面那笔扣除，逐年核算。[^meta-10k-24]

| META 财年数据 | 2022 | 2023 | 2024 |
|---|---:|---:|---:|
| 营业收入（亿美元） | 1,166.09 | 1,349.02 | 1,645.01 |
| 营业利润率 | 24.8% | 34.7% | 42.2% |
| 经营活动现金净额（亿美元） | 504.75 | 711.13 | 913.28 |
| 购建固定资产支出（亿美元） | 311.86 | 270.45 | 372.56 |
| 偿还融资租赁本金（亿美元） | 8.50 | 10.58 | 19.69 |
| 自由现金流（亿美元） | 184.39 | 430.10 | 521.03 |
| 稀释加权平均股数（亿股） | 27.02 | 26.29 | 26.14 |

2023 年，经营活动多带来 206.38 亿美元，留下的自由现金流却多了 245.71 亿美元。原因在支出端。公司花在固定资产上的钱比上年少了 41.41 亿美元，抵过了多付的 2.08 亿美元融资租赁本金。下一年，经营活动带来的现金增量几乎一样，最后却只多留下不到一半。

<figure class="flow-figure nc-fig " id="nb-j03-fig-fcf" aria-labelledby="nb-j03-fig-fcf-head">
<div class="ff-head"><p class="ff-title" id="nb-j03-fig-fcf-head">2024 年多出来的经营现金去了哪里？</p><span class="ff-sub">META · 相比 2023 年的增减额，单位为亿美元</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>经营现金净流入</strong><span>913.28 − 711.13</span><b>＋202.15</b></div>
<div class="nc-row"><strong>购建固定资产</strong><span>372.56 − 270.45</span><b>多付 102.11</b></div>
<div class="nc-row"><strong>融资租赁本金</strong><span>19.69 − 10.58</span><b>多付 9.11</b></div>
<div class="nc-row"><strong>自由现金流</strong><span>202.15 − 102.11 − 9.11</span><b>＋90.93</b></div>
</div>
<figcaption>按 META 年报的定义，从经营活动现金净额中扣除购建固定资产的支出与偿还的融资租赁本金。</figcaption>
</figure>

<span data-text-versions id="nb-j03-text-hardverify">现在可以把最初的问题回答得更具体。两年里经营现金流都增加了约 200 亿美元，购建固定资产的支出却先降后升，所以股东看到的自由现金流增量相差很大<span data-text-detail>。这里沿用公司披露的自由现金流口径。它仍有偿债和其他用途，未必全部用来分红</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

回到开头那句话。如果当初写的是“全公司经营现金流会增加”，现金流量表就能给出答案。要是写的是“这位客户会按期付款”，只有公司合计数，复盘到这里仍该留下一句“这笔款还没查到”。

[^meta-filing]: SEC，[META 2022 财年 Form 10-K 提交记录](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000013/0001326801-23-000013-index.html)，报告期末为 2022 年 12 月 31 日，提交日为 2023 年 2 月 2 日。
[^cat-q3]: Caterpillar Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm) 的 Resource Industries 对外销售额明细及[第三季度业绩公告](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf)第 8 页 Rail 行。
[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)（2026-11-03），分部收入消抵、医疗赔付准备金与财务附注结构。
[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)（2026-08-26），资产负债表流动资产项下现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）分列披露。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)（2026-10-29），MD&A 与附注关于数据中心、能源设备及 TPU 回购担保的包涵关系说明。
[^meta-q3]: Meta Platforms, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)（2026-10-22），MD&A 非 GAAP 资本开支与融资租赁本金偿付调节表。
[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)（2026-03-02），2025 年度客户集中度披露（67.0%）。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)（2026-08-12），Note 2（Q2 单季前三大客户占比 36%、26%、10%）及 Note 10（合并追索与非追索一年内到期债务合计 75.13 亿美元）。

[^meta-10k-24]: Meta Platforms, Inc.，[FY2024 Form 10-K（截至 2024-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm)，2025-01-30 提交，Consolidated Statements of Income、Consolidated Statements of Cash Flows（含 Free Cash Flow 调节）及加权稀释股数。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
从原始表头核对 CAT 铁路业务单季和累计数据。列出取数标签改变、遗漏与租赁本金重复扣除的检查方法。以 2023 年 2 月 2 日为模拟起点，用 META 年报复算三个财年的自由现金流，区分当时可用的事实与后来新增的记录。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-redsugar.com/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-j03-cat-q2-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm"
      },
      "required_unit": {
        "locator": "Resource Industries · Rail",
        "scope": "核对单季 883 M 美元与半年 1,639 M 美元。",
        "purpose": "避免重复累加第二季度。"
      },
      "title": "Caterpillar Inc. · Q2 2026 Form 10-Q",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-08-05"
    },
    {
      "source_id": "nb-j03-unh-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm"
      },
      "required_unit": {
        "locator": "Form 10-Q 财务附注与研究事实台账核对范围。",
        "scope": "核对复杂医疗保险财报分析中逐项回查原始 SEC 披露定位、防范二手摘录张冠李戴或虚构出处的必要性。",
        "purpose": "说明在 Agent 辅助研究中对每条关键事实做原件定位核验的原因。"
      },
      "title": "UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "UnitedHealth Group Incorporated"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-nvda-10q-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm"
      },
      "required_unit": {
        "locator": "Condensed Consolidated Balance Sheets（Cash and cash equivalents 224.43 亿美元、Marketable securities / DebtSecuritiesCurrent 341.43 亿美元、Total debt 333.66 亿美元）。",
        "scope": "核对遗漏 DebtSecuritiesCurrent（341.43 亿美元流动有价债务证券）时如何将 NVDA 误判为净负债，补齐后现金及短期投资达 565.86 亿美元（净现金 +232.20 亿美元）。",
        "purpose": "揭示 SEC XBRL 会计标签换代在批量取数中引发的百亿美元级口径偏差。"
      },
      "title": "NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-meta-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm"
      },
      "required_unit": {
        "locator": "MD&A Non-GAAP Free Cash Flow 调节表（非 GAAP CapEx 349.1 亿美元 vs GAAP CapEx 339.42 亿美元及融资租赁本金偿付）。",
        "scope": "核对非 GAAP CapEx 已包含当季 9.64 亿美元融资租赁本金，再重复扣除 35.23 亿美元 TTM 融资租赁会造成双重计算。",
        "purpose": "建立跨口径自由现金流与现金跑道测算的防重复纪律。"
      },
      "title": "Meta Platforms, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Meta Platforms, Inc."
      ],
      "version": "2026-10-22 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-f06-cat-earnings-2026q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf"
      },
      "required_unit": {
        "locator": "第 8 页 Resource Industries · Rail。",
        "scope": "2026 年第三季度的铁路业务对外销售额。",
        "purpose": "与上半年累计额相加。"
      },
      "title": "Caterpillar Reports Third-Quarter 2026 Results",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-10-29"
    },
    {
      "source_id": "nb-j03-meta-2022-filing",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000132680123000013/0001326801-23-000013-index.html"
      },
      "required_unit": {
        "locator": "Period of Report、Filing Date",
        "scope": "核对报告期与提交日。",
        "purpose": "记录最早可以使用该报告的日期。"
      },
      "title": "Meta Platforms, Inc. · FY2022 Form 10-K Filing Detail",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2023-02-02"
    },
    {
      "source_id": "nb-hist-meta-10k-24",
      "access": {
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm",
        "kind": "selected_chapters"
      },
      "required_unit": {
        "locator": "Free Cash Flow 调节表与 Consolidated Statements of Income。",
        "scope": "2022 至 2024 财年的营业利润、收入、现金流与稀释股数。",
        "purpose": "核对三年自由现金流及两次增量的差别。"
      },
      "title": "Meta Platforms, Inc.：FY2024 Form 10-K（截至 2024-12-31，2025-01-30 提交）",
      "authors": [
        "Meta Platforms, Inc."
      ],
      "version": "2025-01-30"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Sources
- [NVIDIA FY2026 Form 10-K — Markets, Manufacturing and Customers](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVDA 的计算平台可以以机架系统、子系统、模块及相关软件服务交付。；直接采购者与实际部署使用者可以不同。；公司采用晶圆代工和合同制造，明确提到 TSMC 制造晶圆与 CoWoS 封装技术。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [Caterpillar Reports Third-Quarter 2026 Results](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/3q26/3q26-caterpillar-inc-financial-results.pdf): 建筑机械分部与拉美地区的销售额和销量变动原因。
- [Meta Platforms, Inc.：FY2024 Form 10-K（截至 2024-12-31，2025-01-30 提交）](https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm): Meta Platforms FY2024 Form 10-K 完整三年比较报表：FY2022–FY2024 营收 116,609 → 134,902 → 164,501 M 美元；营业利润 28,944（24.8%）→ 46,751（34.7%）→ 69,380 M 美元（42.2%）；经营现金流 50,475 → 71,113 → 91,328 M 美元；资本开支 31,186 → 27,045 → 37,256 M 美元（2024 年另付融资租赁本金 1,969 M 美元，FCF 52,103 M 美元）；稀释股数 2,702 → 2,629 → 2,614 M 股。
- [Caterpillar Inc. · Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm): 按 Rail 行核查第二季度和上半年的对外销售额。
- [CoreWeave, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm): CoreWeave 2025 财年年报（2026-03-02 提交 SEC）：披露年度客户集中度 67.0%，与 2026 年 Q2 Form 10-Q 的 36% 形成年报—季报频率错配除错样本。
- [Meta Platforms, Inc. · FY2022 Form 10-K Filing Detail](https://www.sec.gov/Archives/edgar/data/1326801/000132680123000013/0001326801-23-000013-index.html): 2022 年报的报告期间与实际提交日期。
- [UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm): UnitedHealth Group 2026 年第 3 季度 Form 10-Q（2026-11-03 提交 SEC）：用于说明复杂分部与准备金附注研读中逐条回查 SEC 原始披露定位、防范二手摘录失真的核验方法。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第三季度 Form 10-Q（2026-10-29 提交 SEC）：截至 2026-09-30，TTM 经营现金流 1,795.5 亿、CapEx 1,598.0 亿、利息 30.8 亿、资本化利息 11.8 亿、12 个月到期债务 10.2 亿美元；Note 4 披露表外未起租租赁承诺 1,305.0 亿美元，Note 5 披露股权出资承诺 219.0 亿美元，非重叠表外兜底合计 985 亿美元（数据中心 757 亿、能源设备 162 亿及 TPU 回购担保 66 亿美元），并列示 904.0 亿美元权益证券。
- [Meta Platforms, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第三季度 Form 10-Q（2026-10-22 提交 SEC）：截至 2026-09-30，现金及有价证券 82,449 M 美元、TTM 经营现金流 1,330.9 亿、CapEx 1,044.4 亿、利息 25.9 亿、12 个月到期债务 27.5 亿美元；披露表外未起租租赁承诺 3,557.3 亿美元、总不可撤销承诺 4,545.2 亿美元（含 2027 年 1,214.1 亿美元），并说明 Q3 非 GAAP CapEx 349.1 亿美元已包含 9.64 亿美元融资租赁本金（对应 GAAP CapEx 339.42 亿美元）。
- [Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第一季度 Form 10-Q（2026-09-11 提交 SEC）：截至 2026-08-31，TTM 经营现金流 469.4 亿（含 160.0 亿美元客户押金流入）、CapEx 756.6 亿、利息 51.0 亿、12 个月到期债务 76.2 亿美元，扣 CapEx 后覆盖倍数 −2.26 倍（庞氏姿态）；Q1 经营现金流 231.0 亿美元含客户押金及递延收入净流入 153.6 亿美元（66.5%），并披露表外未起租租赁承诺 2,880.0 亿美元（TTM CapEx 的 3.81 倍，FY27Q2 至 FY29 陆续起租）。

## Content relations
```json
[
  {
    "from": "zh-forward-review-accounting-traps",
    "relation": "part_of",
    "to": "topic-J",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、推算与经营判断](https://ou-liu-redsugar.com/zh/notebook/facts-judgments-price-firewall/)
- [估值分歧与证据核查](https://ou-liu-redsugar.com/zh/notebook/counterparty-analysis-firewall/)
- [跨公司三表印证与产业链对账](https://ou-liu-redsugar.com/zh/notebook/cross-company-three-statements/)
- [上下游分工与利润分配](https://ou-liu-redsugar.com/zh/notebook/value-chain-profit-allocation/)
- [需求、库存与产能周期](https://ou-liu-redsugar.com/zh/notebook/demand-inventory-capacity-cycles/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-redsugar.com/zh/notebook/claims-bridge-minsky-posture/)
