# 事前留档、口径排雷与前向基本面复盘

作为主线收束篇，系统梳理真实财报研读与跨公司对账中最易踩空的余量展平、分部重分类误读、XBRL 标签换代漏计现金、非 GAAP 租赁双扣与报告期错配等口径陷阱，建立事前留档、四维复核与到期按实际基本面价值检验的完整闭环。

Entry: zh-forward-review-accounting-traps | Node: NB-J03 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线收束篇 NB-J03《事前留档、口径排雷与前向基本面复盘》，承接 NB-F06 对手盘拆解与 NB-I02 跨公司三表对账，系统总结真实财报研读与批量取数中的九类典型陷阱及前向复盘闭环：（1）估值与反方研读三类失真（#nb-j03-counterparty-postmortem）：AMZN 将 90% 路径除以 0.90 归一化抹平 10% 纯下行余量导致每股虚高 14.86 美元；CAT 反方初稿误把铁路业务由 P&E 调入 RI 的内部重划当成资产剥离、把远期 1.5GW 扩产规划当成已交付，经 10-Q 原件勘误将待修差额从 +26.04 压回 +5.51 美元/股；UNH 等复杂财报研读中防范 Agent 二手摘录张冠李戴，要求逐项回查 SEC 原件定位。（2）批量取数三处隐蔽盲区（#nb-j03-code-bugs）：分批行情漏接最新交易周掩盖 GOOGL 真实最大回撤（29.27% 误算为 19.31%）；SEC XBRL 科目换代漏抓 DebtSecuritiesCurrent（341.43 亿美元）将 NVDA 净现金 +232.20 亿美元误算成净负债；跨公司简单等权平均制造虚假增速剪刀差。（3）跨附注口径清洗（#nb-j03-filing-dedup）：META 非 GAAP CapEx（349.1 亿美元）已含 9.64 亿美元融资租赁本金，防重复扣除；CRWV 区分 10-K（67%）与 Q2 10-Q（36%）客户集中度频率错配及补齐附注 75.13 亿美元一年到期短债；GOOGL 剔除含在 228 亿美元担保总额内的 66 亿美元 TPU 回购重叠，定标 985 亿美元非重叠表外兜底。（4）四维事前自检与前向基本面复盘（#nb-j03-forward-review）：封存前核查本案逻辑、跨案宿疾、口径链路与研究纪律，不做历史股价回测，待 1–3 年期满代入实际经营结果重算基本面价值检验判断。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-i02-cat-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 16 Segment Information（Rail 业务由 Power & Energy 调入 Resource Industries，9M26 外部收入 24.71 亿美元）及 MD&A 1.5GW 产能计划表述。",
        "scope": "核对 CAT 申报文件对分部重分类与产能重启时态的原始措辞，与对手盘声称“剥离”及“已交付”的 7 项失真对照。",
        "purpose": "演示回查原始 10-Q 附注如何澄清分部内部重分类与产能时态误读，将虚假估值修正从 +26.04 压回 +5.51 美元/股。"
      },
      "title": "Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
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
      "source_id": "nb-i02-nvda-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm"
      },
      "required_unit": {
        "locator": "Condensed Consolidated Balance Sheets（Cash and cash equivalents 224.43 亿美元、Marketable securities / DebtSecuritiesCurrent 341.43 亿美元、Total debt 333.66 亿美元）。",
        "scope": "核对遗漏 DebtSecuritiesCurrent（341.43 亿美元流动有价债务证券）时如何将 NVDA 误判为净负债，补齐后现金及短期投资达 565.86 亿美元（净现金 +232.20 亿美元）。",
        "purpose": "揭示 SEC XBRL 会计标签换代在批量取数中引发的百亿美元级口径偏差。"
      },
      "title": "NVIDIA Corporation：Q2 FY2027 Form 10-Q（截至 2026-07-26）",
      "authors": [
        "NVIDIA Corporation"
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-i02-meta-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm"
      },
      "required_unit": {
        "locator": "MD&A Non-GAAP Free Cash Flow 调节表（非 GAAP CapEx 349.1 亿美元 vs GAAP CapEx 339.42 亿美元及融资租赁本金偿付）。",
        "scope": "核对非 GAAP CapEx 已包含当季 9.64 亿美元融资租赁本金，再重复扣除 35.23 亿美元 TTM 融资租赁会造成双重计算。",
        "purpose": "建立跨口径自由现金流与现金跑道测算的防重复纪律。"
      },
      "title": "Meta Platforms, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Meta Platforms, Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

纸面上的估值公式总是整洁漂亮，真正动手翻阅几十份年报季报时，把结论带偏的却往往是藏在角落里的细节：随手做了一次权重归一化就抹掉了尾部风险，漏看一行附注就把内部重分类当成了资产剥离，或是因为财报切换了会计科目名称而漏算了三百多亿美元短期债券。

承接[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)与[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)，作为整套笔记主线的收束篇，我们把真实公司研读中最具代表性的九类算账与读表陷阱摊开剖析，并说明在不依赖历史股价回测的前提下，怎样靠**事前留档、四维自检与到期基本面复盘**让研究能力逐年复利积累。

## 估值与反方复核中的三类高频失真 {#nb-j03-counterparty-postmortem}

把多路径推演与对手盘拆解落到具体公司时，最容易放过三类看似合理、实则扭曲估值的失误：数学上的尾部抹平、财报附注的时态与语义误读，以及二手摘录的凭空拼凑。

<span data-text-versions id="nb-j03-text-cp">以三家大型美股的一手研读为例：在评估 **Amazon.com, Inc.**（AMZN）时，如果保留了 10% 尚未完整建模的纯下行风险余量，却按日常习惯把其余 90% 路径的权重除以 `0.90` 做“归一化加权”，就会把尾部拖累凭空抹平，令每股期望价值虚高 `14.86 美元`（由 277.82 美元抬升至 292.68 美元）；在拆解 **Caterpillar Inc.**（CAT）的买方逻辑时，若未细读分部附注，很容易把 2026 年 3 月铁路业务从动力与能源（P&amp;E）调入资源工业（RI）的内部重划误读成“剥离低毛利铁路资产”，还把远期 1.5GW 扩产规划误写成“当季已发运”，仅这两处误读就会虚增逾 `20 美元/股`的估值调整；而在梳理 **UnitedHealth Group Incorporated**（UNH）这类附注极度复杂的医疗保险财报时，Agent 在汇总反方论点时甚至可能拼凑出原件里并不存在的条款编号，唯有逐条核对 SEC 原始披露位置才能当场识破<span data-text-detail>（AMZN 的原件核查同时堵住了另外三处细微偏差：将某条路径独有的硬件成本让利假设隔离在该路径内部［每股影响约 −1.93 至 −2.15 美元，避免误作全路径通扣 −7.63 美元］、对齐最新季末信用利差观测日，并防止企业价值桥与利润表重复扣除经营租赁；CAT 经回查 10-Q Note 16 核实铁路业务前三季外部收入仍达 24.71 亿美元、分文未卖，将真正成立的模型待修项从每股 +26.04 美元大幅核减至 +5.51 美元）</span>。[^amzn-q3]<sup>，</sup>[^cat-q3]<sup>，</sup>[^unh-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-counterparty" data-ff-views>
<div class="ff-head"><p class="ff-title">估值与反方研读的三类典型失真及原件勘误</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 余量抹平陷阱</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 分部与时态误读</button><button type="button" data-ff-view-choice="unh" aria-pressed="false">UNH · 原件出处核验</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn" aria-label="AMZN 研读勘误：一、将 90% 已知路径权重除以 0.90 归一化抹平了 10% 纯下行未知余量，导致期望价值从 277.82 美元虚高 14.86 美元至 292.68 美元；二、检查是否遗漏市场一致预期对应的盈利路径；三、将单路径硬件让利假设严格限制在该分支内（每股影响 −1.93 美元），防止跨路径误扣，同时避免企业价值桥与利润表双重扣除经营租赁。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="20" width="212" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="122" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">AMZN 初算常见偏差</text>
  <text x="30" y="74" font-size="11.5" fill="#3c4c44">• 除以 0.90 抹平 10% 下行余量</text>
  <text x="30" y="96" font-size="11.5" fill="#b5483a">  期望虚高 +14.86 美元/股</text>
  <text x="30" y="120" font-size="11.5" fill="#3c4c44">• 单路径成本假设误作全局通扣</text>
  <text x="30" y="144" font-size="11.5" fill="#5e6d65">• 漏查市场共识盈利上沿路径</text>
  <line x1="228" y1="95" x2="264" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-a)"/>
  <rect x="270" y="20" width="434" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="487" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">原件复核后的校准处理</text>
  <text x="288" y="76" font-size="11.5" fill="#22392f">1. 保留显式余量权重，含余量基准回归 277.82 美元/股</text>
  <text x="288" y="102" font-size="11.5" fill="#22392f">2. 硬件让利严格锁在对应分支（−1.93 美元而非全局 −7.63 美元）</text>
  <text x="288" y="128" font-size="11.5" fill="#22392f">3. 核查经营租赁在利润表与资产负债桥之间不重复扣减</text>
  <text x="288" y="152" font-size="11.5" fill="#8f6033">4. 补入 FTC 广告诉讼与融资窗口收窄的后续跟踪路标</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden aria-label="CAT 研读勘误：初稿误把铁路业务由动力与能源分部调入资源工业分部（前三季外部收入 24.71 亿美元）当成“剥离铁路”，又把 1.5GW 远期扩产计划写成“2026Q4 已交付”，虚报 +26.04 美元/股修正额。回查 10-Q Note 16 与电话会原文后否决失实指控，真实口径微调仅 +5.51 美元/股。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="20" width="248" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="140" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">CAT 反方初稿误读（+26.04/股）</text>
  <text x="30" y="76" font-size="11.5" fill="#3c4c44">• 误把铁路分部内部调拨当“剥离”</text>
  <text x="30" y="100" font-size="11.5" fill="#3c4c44">• 误把 1.5GW 远期规划写“已交付”</text>
  <text x="30" y="124" font-size="11.5" fill="#3c4c44">• 混入截止日后数据并高估分布凸性</text>
  <text x="30" y="150" font-size="11.5" fill="#b5483a">声称己方低估：+26.04 美元/股</text>
  <line x1="264" y1="95" x2="306" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-b)"/>
  <rect x="312" y="20" width="392" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="508" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">回查 10-Q 附注与电话会原件后（+5.51/股）</text>
  <text x="330" y="76" font-size="12" fill="#22392f">1. Note 16 证实铁路仅调入 RI（9M26 收入 24.71 亿），零剥离</text>
  <text x="330" y="102" font-size="12" fill="#22392f">2. 1.5GW 系重启产能计划，2026Q4 刚起步、2027 年爬坡</text>
  <text x="330" y="128" font-size="12" fill="#22392f">3. 剔除夸大后真实口径修正缩减 79%，仅 +5.51 美元/股</text>
  <text x="330" y="152" font-size="11.5" fill="#5e6d65">注：参数抽样实测分布凸性为 +4.23 美元（低于初稿声称的 +6.21）</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="unh" hidden aria-label="UNH 复杂财报出处核验：面对业务条线与准备金科目繁多的财报，Agent 生成高强度反驳时容易拼凑不存在的附注编号或混用外部转述。建立逐条回查 SEC 原始表项与行号的硬规矩后，凡无法在原件定位的数字一律不得进入估值依据。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f1-c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="28" width="248" height="134" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="140" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">UNH 二手摘录与幻觉风险</text>
  <text x="30" y="88" font-size="12" fill="#3c4c44">复杂附注摘要易出现张冠李戴</text>
  <text x="30" y="112" font-size="13" font-weight="700" fill="#b5483a">乃至编造无法定位的事实出处</text>
  <text x="30" y="140" font-size="11.5" fill="#5e6d65">仅靠阅读流畅度极难肉眼察觉</text>
  <line x1="264" y1="95" x2="306" y2="95" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f1-c)"/>
  <rect x="312" y="28" width="392" height="134" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="508" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">一手原件定位核验纪律</text>
  <text x="330" y="88" font-size="12" fill="#22392f">• 每条关键数据绑定 SEC 申报文件、表名与具体时期</text>
  <text x="330" y="114" font-size="12" fill="#22392f">• 自动化脚本与人工抽查双重核对出处真实性</text>
  <text x="330" y="140" font-size="11.5" fill="#23695a">凡在原件查无实据的论据，一律退回重查</text>
</svg>
</div>
<figcaption>点击切换三则排雷实例。流畅的文字推理替代不了原件核对——分部重划、扩产时态与余量算式都必须落回一手披露验算。</figcaption>
</figure>

这三则实例共同指向一条朴素经验：Agent 越擅长写出头头是道的分析长文，研究者就越要把精力放在核对**原件时态、分部定义与算术边界**上，绝不因为一段话读起来逻辑顺畅就省掉翻查 10-Q 附注的功夫。

## 批量取数与序列更新的三处隐蔽盲区 {#nb-j03-code-bugs}

用电子表格或脚本批量拉取行情与 SEC XBRL 财报数据时，工具不会像人那样“觉得数字不对劲”——只要取数口径漏掉一个新科目或少接一段行情，它就会面不改色地输出差出几百亿美元的结果。

<span data-text-versions id="nb-j03-text-bugs">实战中最值得警惕三类静默取数盲区：第一是**分批行情未续接最新窗口**——例如在跟踪 **Alphabet Inc.**（GOOGL）财报后走势时，若回撤计算停留在旧批次收盘价而漏接最新交易周序列，会把真实最大回撤 `29.27%` 误报成温和的 `19.31%`；第二是 **SEC XBRL 会计标签换代**——**NVIDIA Corporation**（NVDA）将 341.43 亿美元高流动性短期债券记在 `DebtSecuritiesCurrent`（流动有价债务证券）科目下，若取数模板只抓取传统的 `CashAndCashEquivalents`（224.43 亿美元）去对比 333.66 亿美元总债务，就会把一家手握 `+232.20 亿美元`净现金的企业倒算成净负债 `109.2 亿美元`；第三则是上一篇拆解过的**跨公司简单等权平均扭曲**，把小体量翻倍扩产企业与万亿美元巨头等权相加，平白造出 `+44.57 个百分点`的虚假供需裂口<span data-text-detail>（排查这类取数盲区最简明的办法是做“资产负债表常识抽检”：但凡自动拉出来的净债务、最大回撤或行业增速跟季报首页摘要出现数量级反差，先回查原始资产负债表流动资产前四行与行情截止日期，九成以上都能抓到科目换代或日期截断遗漏）</span>。[^nvda-q2]<sup>，</sup>[^googl-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-bugs">
<div class="ff-head"><p class="ff-title">批量取数的三类静默盲区：失真读数与核对原件后的真值</p><span class="ff-sub">行情续接遗漏、XBRL 科目换代与等权平均最易制造无声的数量级偏差</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三类批量取数盲区对照：一、行情序列漏接最新交易批次时，GOOGL 最大回撤被误算为 19.31%（标普回撤 0.79%），补齐最新行情后真实回撤为 29.27%（标普回撤 5.95%）；二、XBRL 取数漏掉 DebtSecuritiesCurrent（341.43 亿美元）时，NVDA 广义现金仅读出 224.43 亿美元并被误判为净负债 109.2 亿美元，补齐后现金加短期债券达 565.86 亿美元，实为净现金 +232.20 亿美元；三、跨公司增速用简单等权平均算出 +44.57 个百分点假警报，改按美元总规模加权后收敛为 +20.41 个百分点。">
<svg viewBox="0 0 720 210" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="j03-f2-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="16" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="38" font-size="12" font-weight="700" fill="#22392f">① 行情序列漏接最新窗口</text>
  <text x="28" y="57" font-size="11" fill="#5e6d65">停在旧批次收盘价算回撤</text>
  <rect x="250" y="16" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">GOOGL 回撤 19.31%（失真）</text>
  <text x="350" y="57" text-anchor="middle" font-size="11" fill="#5e6d65">同期标普回撤仅显 0.79%</text>
  <line x1="450" y1="43" x2="486" y2="43" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="16" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">真实回撤 29.27%（差 9.96pp）</text>
  <text x="599" y="57" text-anchor="middle" font-size="11" fill="#3c4c44">对齐最新收盘 · 标普回撤 5.95%</text>
  <rect x="14" y="80" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="102" font-size="12" font-weight="700" fill="#22392f">② XBRL 科目换代漏抓短投</text>
  <text x="28" y="121" font-size="11" fill="#5e6d65">漏读 DebtSecuritiesCurrent</text>
  <rect x="250" y="80" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">NVDA 现金仅 224.4 亿美元</text>
  <text x="350" y="121" text-anchor="middle" font-size="11" fill="#5e6d65">误判为净负债 +109.2 亿美元</text>
  <line x1="450" y1="107" x2="486" y2="107" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="80" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">现金＋短债 565.9 亿美元</text>
  <text x="599" y="121" text-anchor="middle" font-size="11" fill="#3c4c44">真实净现金 +232.2 亿美元</text>
  <rect x="14" y="144" width="222" height="54" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.2"/>
  <text x="28" y="166" font-size="12" font-weight="700" fill="#22392f">③ 跨公司简单等权平均</text>
  <text x="28" y="185" font-size="11" fill="#5e6d65">小基数高增速样本拉偏均值</text>
  <rect x="250" y="144" width="200" height="54" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="350" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">增速差 +44.57 pp（假警报）</text>
  <text x="350" y="185" text-anchor="middle" font-size="11" fill="#5e6d65">+110.60% 对比 +66.03%</text>
  <line x1="450" y1="171" x2="486" y2="171" stroke="#23695a" stroke-width="2" marker-end="url(#j03-f2-s)"/>
  <rect x="492" y="144" width="214" height="54" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="599" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">增速差 +20.41 pp（正常传导）</text>
  <text x="599" y="185" text-anchor="middle" font-size="11" fill="#3c4c44">美元加权 +94.56% 对 +74.14%</text>
</svg>
</div>
<figcaption>自动化脚本提速的同时也会放大口径盲区；关键汇总指标落定前，先与原始资产负债表和最新行情截面做一次人工交叉抽检。</figcaption>
</figure>

凡是跟直观商业常识明显打架的极端指标——比如高毛利无长债压力的芯片龙头突然算出净负债——先别急着围绕它编造宏大叙事，回头查一眼取数标签和序列终点，往往就能省掉一场乌龙。

## 跨财报附注清洗：防重复扣减与报告期错配 {#nb-j03-filing-dedup}

就算每一个单独数字都取对了，把管理层业绩新闻稿（Non-GAAP）、季报（10-Q）和年报（10-K）拼在一起算现金跑道或表外负债时，依然容易掉进“同一笔钱扣两次”或“拿去年年报覆盖今年季报”的口径陷阱。

<span data-text-versions id="nb-j03-text-dedup">三家算力买方的附注核对提供了清晰的判别样本：第一，**Meta Platforms, Inc.**（META）在业绩表里披露的非 GAAP 资本开支（2026Q3 为 349.1 亿美元）已经把当季偿付的 9.64 亿美元融资租赁本金算在了里面（对应 GAAP 资本开支为 339.42 亿美元），若测算现金流时在非 GAAP 资本开支之上再扣一遍过去十二个月 35.23 亿美元的融资租赁本金，就会把同一笔租赁支出扣两次；第二，**CoreWeave, Inc.**（CRWV）在 2025 年报（10-K）里的第一大客户收入占比高达 67.0%，而到了 2026 年二季报（10-Q）单季已分散至 36%（第二、三大客户分别为 26% 与 10%），同时其一年内到期债务在标准 XBRL 主表行显示为 61.8 亿美元，翻进附注合并追索与非追索短债后实为 75.13 亿美元；第三，GOOGL 在 2026Q3 讨论中分别提及数据中心兜底 757 亿美元、能源与硬件担保 228 亿美元以及其中包含的 TPU 回购担保 66 亿美元，若不看包涵关系直接相加就会多算出 66 亿美元，去重后真实非重叠表外兜底应为 985 亿美元<span data-text-detail>（对齐上述口径后，META 在严苛压力测试下的现金跑道无论按“GAAP 资本开支加融资租赁本金”还是“非 GAAP 资本开支不重复扣租赁”均一致落在约 60 个月；CRWV 补齐 75.13 亿美元短债全口径后严苛跑道定格在 2.0 个月；GOOGL 的非重叠表外承诺则清晰拆分为 757 亿美元数据中心兜底、162 亿美元能源设备担保与 66 亿美元 TPU 回购担保）</span>。[^meta-q3]<sup>，</sup>[^crwv-10k]<sup>，</sup>[^crwv-q2]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-j03-fig-dedup">
<div class="ff-head"><p class="ff-title">跨附注口径清洗：META、CRWV 与 GOOGL 三类常见重算与错配</p><span class="ff-sub">混拼 GAAP 与非 GAAP、混用 10-K 与 10-Q 频率或漏看附注包涵关系都会扭曲底线测算</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="三项财报附注口径清洗：一、META：GAAP 资本开支 339.42 亿美元加当季融资租赁本金 9.64 亿美元等于非 GAAP 资本开支 349.1 亿美元，测算自由现金流时不得在非 GAAP 口径上重复扣除融资租赁；二、CRWV：区分 2025 年报 67.0% 与 2026Q2 季报 36% 的客户集中度报告期差异，并用债务附注全口径 75.13 亿美元一年到期债务替代主表简项 61.8 亿美元；三、GOOGL：66 亿美元 TPU 回购担保原本已包含在 228 亿美元 MD&amp;A 担保总额内，剔除重复后非重叠表外兜底由 1,051 亿美元校准为 985 亿美元。">
<svg viewBox="0 0 720 190" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="214" height="150" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="123" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">META · 防租赁本金双扣</text>
  <text x="30" y="76" font-size="11.5" fill="#3c4c44">GAAP CapEx：339.42 亿美元</text>
  <text x="30" y="98" font-size="11.5" fill="#3c4c44">＋ 当季融资租赁 9.64 亿美元</text>
  <text x="30" y="120" font-size="11.5" fill="#23695a">＝ Non-GAAP 349.1 亿美元</text>
  <text x="30" y="148" font-size="11" fill="#b5483a">勿在 Non-GAAP 上再扣租赁</text>
  <rect x="253" y="20" width="214" height="150" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="360" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">CRWV · 报告频率与短债全貌</text>
  <text x="267" y="76" font-size="11.5" fill="#3c4c44">集中度：年报 67% 系旧口径</text>
  <text x="267" y="98" font-size="11.5" fill="#23695a">Q2 季报单季已降至 36%</text>
  <text x="267" y="122" font-size="11.5" fill="#3c4c44">一年内到期债：主表 61.8 亿</text>
  <text x="267" y="148" font-size="11" fill="#b5483a">附注追索＋非追索实为 75.13 亿</text>
  <rect x="490" y="20" width="214" height="150" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="597" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">GOOGL · 跨段落担保去重</text>
  <text x="504" y="76" font-size="11.5" fill="#3c4c44">简单相加：1,051 亿美元</text>
  <text x="504" y="98" font-size="11.5" fill="#b5483a">（66 亿 TPU 含于 228 亿内）</text>
  <text x="504" y="122" font-size="12" font-weight="700" fill="#23695a">剔重定标：985 亿美元</text>
  <text x="504" y="148" font-size="11" fill="#5e6d65">757 数据中心 + 162 能源 + 66 TPU</text>
</svg>
</div>
<figcaption>凡涉及非 GAAP 调节项、年报与季报混读或管理层讨论（MD&amp;A）汇总口径，定稿前均应回到附注明细表核对勾稽关系。</figcaption>
</figure>

## 四维事前自检与到期基本面复盘闭环 {#nb-j03-forward-review}

排掉一两次具体错误并不难，难的是不让同类疏漏换一家公司又卷土重来。每次做完一轮深度研究，在把底稿封存归档之前，值得用四个互相独立的检查视角过一遍筛子：

<span data-text-versions id="nb-j03-text-retro">第一看**本案闭环**——各路径假设、对手盘四步拆解与双向证伪指标是否严丝合缝；第二看**跨案宿疾**——对照自己以往踩过的坑，检查这次有没有重犯高估周期峰值或漏算稀释的老毛病；第三看**数据与附注链路**——抽检关键现金、短债、租赁与加权口径是否直通 SEC 原件；第四看**研究纪律**——核实全过程有没有偷看后见信息、有没有因为近期股价大涨大跌而暗中挪动路径权重<span data-text-detail>（把每次复核抓出的共性疏漏记进自己的研究检查清单——例如“查科技硬件必核对流动有价债券科目”“查高扩产买方必核对非 GAAP 资本开支是否已含融资租赁”——下次遇到同行业公司时就能在动笔前直接避坑）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure research-loop" id="nb-j03-fig-retro">
<div class="ff-head"><p class="ff-title">研究封存前的四维自检与前向基本面复盘闭环</p><span class="ff-sub">事前留档锁住当下依据，一至三年期满按实际经营结果检验方法成色</span></div>
<ol class="rl-steps business-exchange" aria-label="四维事前自检与前向复盘闭环：一、本案闭环核查路径估值、对手盘拆解与双向证伪路标是否完整；二、跨案对照排查是否重犯过往研究中的常见偏差；三、数据链路核验 XBRL 标签、附注去重与加权口径；四、纪律自检确认严守披露截止日与价格不进权重。封存留档后等待 1 至 3 年期满，代入实际兑现的经营现金流与股本核对基本面价值，将共性教训沉淀进下一轮研究清单。">
<li><span class="rl-who rl-who-agent">维度一 · 本案逻辑</span><strong>核查闭环与路标</strong><small>路径、对手盘拆解与双向证伪线</small></li>
<li><span class="rl-who rl-who-both">维度二 · 跨案对照</span><strong>排查重复习惯偏差</strong><small>比对过往高估利润率或漏算稀释教训</small></li>
<li><span class="rl-who rl-who-agent">维度三 · 口径链路</span><strong>抽检原件与去重</strong><small>核实短投标签、租赁调节与加权分母</small></li>
<li><span class="rl-who g1-who-human">维度四 · 独立纪律</span><strong>守住时点与非价格边界</strong><small>确认零后见信息、不随股价挪权重</small></li>
</ol>
<div class="rl-return"><span>事前冻结底稿 · 1–3 年到期按实际经营结果重算基本面价值，把真教训写进下一轮防错清单</span></div>
</figure>

封存底稿之后的最终检验，始终遵循那条不迎合短期行情的准则：**不做历史股价回测，也不拿事后答案回头修饰旧报告**。每份研究都在完成日把事实、推算与路径权重原样留档；等到一至三年观察期走完、真实财报尘埃落定时，再把这几年企业实际兑现的营业收入、利润率、资本开支与净股数代回当年的估值框架，按**事后实现的基本面价值**去复核当初的价值区间判断是否站得住脚，而不拿短期二级市场的估值泡沫或恐慌抛售充当对错裁判。

回望整套笔记主线：从开篇[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)立下的单路径生存底线与风险收益守恒出发，穿过商业模式与[三张财务报表](/zh/notebook/three-financial-statements/)的经营肌理，走过[多路径索取权桥接与 Minsky 融资姿态](/zh/notebook/claims-bridge-minsky-posture/)、[对手盘钢人拆解](/zh/notebook/counterparty-analysis-firewall/)与[账户两层组合防线](/zh/notebook/portfolio-two-layer-protection/)，最后收束于跨公司三表对账与前向基本面复盘——投资世界里没有一劳永逸的必胜公式，真正能够伴随独立资金穿越周期的，是守住不归零底线的克制、算清每一份风险代价的诚实，以及把每一次读表排雷都化作下一轮认知护栏的耐心。

[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)（2026-10-30）及 [FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，关于 AWS 分部利润率、服务器折旧年限、经营租赁与表外承诺的原始披露。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04，Note 16 分部重分类披露）与 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)。
[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)（2026-11-03），分部收入消抵、医疗赔付准备金与财务附注结构。
[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)（2026-08-26），资产负债表流动资产项下现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）分列披露。
[^googl-q3]: Alphabet Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)（2026-10-29），MD&A 与附注关于数据中心、能源设备及 TPU 回购担保的包涵关系说明。
[^meta-q3]: Meta Platforms, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)（2026-10-22），MD&A 非 GAAP 资本开支与融资租赁本金偿付调节表。
[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)（2026-03-02），2025 年度客户集中度披露（67.0%）。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)（2026-08-12），Note 2（Q2 单季前三大客户占比 36%、26%、10%）及 Note 10（合并追索与非追索一年内到期债务合计 75.13 亿美元）。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [NVIDIA Corporation：FY2026 Form 10-K（截至 2026-01-25）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm): NVIDIA 2026 财年年报（2026 年 2 月 25 日提交 SEC）：财年截止于每年一月最后一个周日（2026 财年截至 2026 年 1 月 25 日），展示跨自然年财年与季度编号的典型错位。
- [Caterpillar Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第 3 季度 Form 10-Q（2026-11-04 提交 SEC）：披露发电设备客户预付款达 87.06 亿美元（环比 +19.6%）、Rail 分部由 Power & Energy 重分类至 Resource Industries（9M26 外部收入 24.71 亿美元）及 1.5GW 发动机产能计划重启而非已交付口径。
- [CoreWeave, Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第 2 季度 Form 10-Q（2026-08-12 提交 SEC）：披露单一大客户收入占比已由 2025 年报的 67.0% 降至 Q2 的 36%（客户 B 占 26%、客户 C 占 10%），并披露有追索权与无追索权 12 个月到期债务合计 75.13 亿美元及递延收入 96.92 亿美元。
- [Alphabet Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第 3 季度 Form 10-Q（2026-10-29 提交 SEC）：披露数据中心信用衍生与合资兜底（757 亿美元）、能源设备担保（162 亿美元）与 TPU 回购担保（66 亿美元），剔除包涵重复后非重叠表外兜底总计 985 亿美元。
- [Meta Platforms, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第 3 季度 Form 10-Q（2026-10-22 提交 SEC）：披露 Q3 非 GAAP 资本开支 349.1 亿美元已包含约 9.64 亿美元融资租赁本金支付（对应 GAAP 资本开支 339.42 亿美元），并披露未起租表外租赁承诺 3,557.3 亿美元。
- [NVIDIA Corporation：Q2 FY2027 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第 2 季度 Form 10-Q（2026-08-26 提交 SEC）：合并资产负债表将 341.43 亿美元短期可变现债务证券记入 DebtSecuritiesCurrent（叠加 224.43 亿美元现金及等价物后现金及短期投资总额达 565.86 亿美元），并披露 AI 云业务租赁担保（35 亿美元）与额外采购/投资承诺。
- [Oracle Corporation：Q1 FY2027 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第 1 季度 Form 10-Q（2026-09-11 提交 SEC）：披露资本开支大幅扩张、TTM 客户押金净流入（160.0 亿美元）、未起租数据中心租赁承诺（2,880.0 亿美元）与资本开支后融资缺口。
- [Caterpillar Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm): Caterpillar 2026 年第 2 季度 Form 10-Q（2026-08-05 提交 SEC）：配合 Q3 Form 10-Q 核对 Rail 分部重分类与产能重启时态表述，验证对手盘“剥离”误读与裁判修正。
- [CoreWeave, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm): CoreWeave 2025 财年年报（2026-03-02 提交 SEC）：披露年度客户集中度 67.0%，与 2026 年 Q2 Form 10-Q 的 36% 形成年报—季报频率错配除错样本。
- [UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm): UnitedHealth Group 2026 年第 3 季度 Form 10-Q（2026-11-03 提交 SEC）：用于说明复杂分部与准备金附注研读中逐条回查 SEC 原始披露定位、防范二手摘录失真的核验方法。
- [Amazon.com, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第 3 季度 Form 10-Q（2026-10-30 提交 SEC）：披露 AWS 营业利润率、资本开支与未起租数据中心租赁承诺，用于核对多路径假设、阶段性对冲锚点与对手盘价差拆解。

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
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [跨公司三表印证与产业链对账](https://ou-liu-red-sugar.github.io/zh/notebook/cross-company-three-statements/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [需求、库存与产能周期](https://ou-liu-red-sugar.github.io/zh/notebook/demand-inventory-capacity-cycles/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
