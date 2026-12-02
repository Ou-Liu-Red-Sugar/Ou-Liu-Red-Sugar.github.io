# 对手盘分析、四分法拆解与前向更新

从内部自洽挑刺走向交易对手盘视角：站在当前市价反向交易一侧构建纯非价格钢人论证，按四步序贯瀑布拆解现价与内在价值的差额，结合原件复核、融资反身性校验与前向路径更新，在 AMZN 与 CAT 财报案例中守住“拆解价差而不迎合股价改权重”的底线。

Entry: zh-counterparty-analysis-firewall | Node: NB-F06 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷五收束篇 NB-F06《对手盘分析、四分法拆解与前向更新》，承接 NB-A05 价格隔离原则与 NB-F05 价格位置读法，并衔接卷六组合保护与卷七前向复盘。全篇分四节：一、对手盘钢人论证（#nb-f06-steelman）：解释为何内部自洽挑刺容易漏掉市价与估值的巨大裂口，引入客观账目核查与对手盘博弈双轨制，区分基本面对手盘与结构性资金（被动篮子、负 FCF 筛选、10b5-1 减持、无价限回购），要求钢人论证严格依据非价格事实。二、A / B / C / D 四步序贯价差拆解（#nb-f06-waterfall）：按 A（己方漏算或口径差错）、B（真基本面分歧：维持原权重并设定带截止日的双向观察指标）、C（折现率与稳态参数分歧）、D（制度约束与资金流：严守反垃圾桶原则，需附真实线索）闭合现价与我方价值差额，并用 AMZN（292.68 美元对比现价 250.69 美元，差 −41.99 美元）与 CAT（340.20 美元对比现价 623.94 美元，差 +283.74 美元）展示完整瀑布与非线性乘数顺序效应。三、独立原件复核与权重隔离（#nb-f06-referee-reflexivity）：通过回查 SEC 原件纠偏反方失实陈述（如 CAT 铁路分部内部重分类被误读为剥离，A 类差额由 +26.04 压回 +5.51 美元/股）与坐实己方疏漏（如 AMZN 10% 下行余量展平虚高 14.86 美元/股），确保在拆解价差时不顺手迎合市价改动路径权重，同时检查跨主体融资反身性。四、前向路径更新与事后基本面复盘（#nb-f06-forward-update）：随季报淘汰失效路径或合并收敛分支，观察期满按实际经营数字重算基本面价值并归因复盘。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Commitments、Fair Value（Anthropic/OpenAI 投资）、Legal Proceedings（FTC 诉讼）与 Segment Information。",
        "scope": "核对 AMZN 298,800 M 三级 AI 实验室投资、5,780 亿美元 AWS 积压、164,922 M 未起租租约、FTC 广告诉讼及 223.3 M 股未归属 RSU。",
        "purpose": "核对 AMZN 卖方对手盘钢人论证与 B 类／D 类归因的原始事实依据。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Note 1（服务器折旧年限）与 Segment Results（AWS 历史营业利润率与资产）。",
        "scope": "核对 AMZN 服务器 5 年折旧缩短与 AWS 利润率历史基线。",
        "purpose": "核对 B1 围绕 AWS 长期营业利润率分歧的基准锚。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Segment Information（Rail 重分类至 RI 与 Note 15 未分摊差额）、Contract Liabilities 与 Repurchases。",
        "scope": "核对 CAT 780 亿美元积压、8,706 M 客户预付款、Rail 由 P&E 内部重分类至 RI（非剥离）及前三季 7,745 M 回购（均价约 773 美元/股）。",
        "purpose": "验证防火墙裁判纠正“剥离铁路”事实幻觉与 A/B/C/D 归因精确闭合。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-f04-cat-10k-25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm"
      },
      "required_unit": {
        "locator": "Segment Realignment 说明与历史分部营业利润率基线。",
        "scope": "核对 CAT 2026 年 3 月铁路业务内部分部重分类前的历史基准与周期回撤幅度。",
        "purpose": "区分模型重分类口径滞后（A2）与真正的周期体制迁移分歧（B1/B2）。"
      },
      "title": "Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-02-13 提交（截至 2025-12-31）"
    },
    {
      "source_id": "nb-f06-cat-def14a-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm"
      },
      "required_unit": {
        "locator": "Executive Compensation（年度 OPACC／调整后营业利润与长期 ROIC／TSR 权重）。",
        "scope": "核对 CAT 管理层薪酬考核无回购价格上限约束，与 773 美元/股高位 ASR 回购反身回路的关联。",
        "purpose": "核对高估值买方对手盘与公司高价回购之间的反身性通道。"
      },
      "title": "Caterpillar Inc.：2026 Form DEF 14A（股东大会委托书）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-04-30 提交"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

自己给自己的研究报告挑刺，很容易流于表面自洽：只要模型备忘录里提过一句“已考虑行业周期波动”或“利润率已留保守余地”，内部复核往往就会放行，却漏掉了模型估值与二级市场现价之间高达三四成的巨大裂口。真正能逼出盲区的问题只有一个——**今天在盘面上按现价跟你做反向交易的那批人，手里究竟握着什么证据，或者受制于什么制度约束？**

承接[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)的证据隔离原则与[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/price-position-risk-reward-alternatives/)的反读起点，本篇把投资判断的最后一道复核拆成**对手盘钢人论证**与**独立原件核查**：既强迫自己用最硬的非价格事实替交易对手辩护，又守住不因股价涨跌而暗中迎合市场调权重的底线。

## 为什么内部挑刺不够：对手盘钢人论证 {#nb-f06-steelman}

许多投研讨论之所以吵不出结果，是因为把“报表算没算错”和“未来怎么看”混在一锅里争辩。更清晰的办法是把复核拆成互不干扰的两条轨道：

- **客观账目核查轨**：专门检查会计恒等式、附注口径、折现公式与单位换算有没有硬伤，不掺杂多空立场，按成立、部分成立或不成立如实勘误。
- **对手盘博弈轨**：强制站到今天按现价与我方反向交易的一侧——若我方估值高于现价就替卖出者立论，低于现价就替买入者立论，两者接近则双向拆解“同价不同梦”——再由未参与建模的独立复核视角逐条对照原始财报检验真伪。

<figure class="flow-figure" id="nb-f06-dualtrack-fig">
<div class="ff-head"><p class="ff-title">双轨复核与纯非价格钢人论证（Steelman）</p><span class="ff-sub">先拆开“客观算账勘误”与“对手盘立论”，再用非价格事实锁定争论边界</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 175" role="img" aria-label="双轨复核与钢人论证图：左侧客观账目核查轨专门检查会计恒等式、附注口径与计算公式，按成立、部分成立或不成立如实裁决；右侧对手盘博弈轨强制站到现价反向交易侧，先区分基本面对手盘与受制度约束的结构性资金，再仅凭已公开的非价格经营事实搭出最强反方钢人论证，不拿卖方目标价或近期涨跌充当论据。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="224" height="138" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="128" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">轨道一：客观账目核查</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 核查恒等式、附注口径与算式</text>
  <text x="32" y="94" font-size="11.5" fill="#3c4c44">• 不预设护短立场，就事论事</text>
  <text x="32" y="116" font-size="11.5" font-weight="600" fill="#23695a">• 三态结论：成立／部分成立／不成立</text>
  <text x="32" y="140" font-size="10.5" fill="#5e6d65">只管账算没算对，不争多空观点</text>
  <rect x="260" y="18" width="444" height="138" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="482" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">轨道二：对手盘博弈轨（站到现价反向交易侧）</text>
  <text x="278" y="72" font-size="11.5" fill="#3c4c44">1. 对手盘画像：区分基本面分歧者 vs 受考核与规则驱动的结构性资金</text>
  <text x="278" y="96" font-size="11.5" fill="#3c4c44">2. 钢人论证（Steelman）：只用可核对的非价格经营事实搭出最强反方剧本</text>
  <text x="278" y="120" font-size="11.5" font-weight="700" fill="#b5483a">✕ 禁用“卖方目标价更高”或“股价已跌深”充当基本面论据</text>
  <text x="278" y="140" font-size="10.5" fill="#5e6d65">每条反方论据均须落回 SEC 财报、合同或行业一手出处</text>
</svg>
</div>
<figcaption>把算账勘误与多空交锋分开后，既能及时修补己方计算疏漏，又能看清市场分歧究竟落在哪项经营假设上。</figcaption>
</figure>

对手盘分析分两步展开。第一步先区分**基本面对手盘**与受制度约束的**结构性资金**：前者围绕折旧年限、产能消化或稳态利润率得出相反结论；后者则受制于主题 ETF 申赎、剔除负自由现金流标的的风控筛选，或公司自身不设价格上限的加速回购（例如 Caterpillar（CAT）高位股价对 AI 发电主题篮子的联动 beta 升至 0.50，对传统农机同行 Deere（DE）仅 0.06）。第二步构建**钢人论证**（Steelman），替基本面对手盘搭出逻辑最严密的反方路径，且每条论据只准引用已公开的非价格事实。

<span data-text-versions id="nb-f06-text-ghost">用 Agent 辅助撰写反方钢人论证时，尤需核查两类常见失真<span data-text-detail>（一是为了增强反驳气势而张冠李戴乃至凭空捏造财报附注数据，故每一条反方论据都要回查原始披露页码与表项；二是把近期资金流向、卖方目标价或估值倍数扩张悄悄混进基本面段落，这类交易层线索应严格归入结构性供需与资金流项下单独评估）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 四步序贯价差拆解与反垃圾桶原则 {#nb-f06-waterfall}

先用一笔 **100 元对 140 元的四步小瀑布**跑通整个拆解流程：假设我方算出某公司加权价值 100 元、今日市价 140 元（溢价 +40 元）。按固定顺序逐一过筛——**A 步**复核财报发现漏算 6 元现金，我方先诚实把估值调到 106 元（剩余价差 +34 元）；**B 步**读出买方对手盘赌新产线满产更早、对应 +22 元真实经营分歧（保留原权重并立下两季后产能观察路标）；**C 步**发现市场用的折现率略低、解释 +8 元参数分歧；**D 步**最后只剩 +4 元归入指数被动资金流入。四笔相加 \(6 + 22 + 8 + 4 = +40\) 元精确闭合，既修了硬伤，又没把没想明白的 40 元一股脑倒进“市场疯狂”的垃圾桶。

搭好钢人论证后，对真实大公司同样按固定顺序将现价与我方加权价值的总差额拆进四个抽屉，逐项闭合 \(\sum A + \sum B + \sum C + D = \text{现价} - \text{我方价值}\)：

1. **A 类 · 口径或算术待修**：遗漏已披露附注、跨表口径错位或算式有误；核实后直接修补底稿。
2. **B 类 · 真实基本面分歧**：基于同一批事实对商业演化得出相反判断；**维持原路径权重不变**，同步写明带截止日的双向观察路标。
3. **C 类 · 估值参数分歧**：合理区间内的风险系数 \(\lambda\) 或稳态增速差异；用于读出市场隐含久期，不拿现价倒推己方参数。
4. **D 类 · 制度约束与资金流**：被动篮子申赎、无价限回购或持仓限制带来的供需折溢价；严守**反垃圾桶原则**，每笔归因均须附上可核实的交易或制度线索。

<figure class="flow-figure" id="nb-f06-waterfall-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">A / B / C / D 四步序贯价差拆解（AMZN 与 CAT 财报实证）</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 卖方对手盘（−41.99 美元）</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 买方对手盘（+283.74 美元）</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn">
<svg viewBox="0 0 720 215" role="img" aria-label="AMZN 卖方对手盘序贯归因瀑布：我方同日期望 292.68 美元，经 A 类建模待修 −16.88（40.2%）、B 类基本面真分歧 −15.42（36.7%）、C 类估值参数 −6.34（15.1%）与 D 类资金供给约束 −3.35（8.0%），精确闭合至现价 250.69 美元，总差额 −41.99 美元。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-az-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="10" y="34" width="84" height="146" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="52" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">我方期望</text>
  <text x="52" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">$292.68</text>
  <text x="52" y="132" text-anchor="middle" font-size="10" fill="#5e6d65">2026-11-03</text>
  <text x="52" y="152" text-anchor="middle" font-size="10" fill="#5e6d65">扩产融资期</text>
  <line x1="94" y1="107" x2="104" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="108" y="24" width="142" height="166" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="179" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">A. 口径待修 −$16.88</text>
  <text x="179" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 40.2%</text>
  <text x="118" y="92" font-size="10" fill="#3c4c44">A1 −$14.86 余量抹平</text>
  <text x="118" y="112" font-size="10" fill="#3c4c44">A2 −$1.93 硬件让利</text>
  <text x="118" y="132" font-size="10" fill="#3c4c44">A3 −$0.09 窗口收窄</text>
  <text x="118" y="152" font-size="10" fill="#3c4c44">A4 $0.00 共识覆盖</text>
  <text x="179" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#b5483a">余 $275.80</text>
  <line x1="250" y1="107" x2="260" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="264" y="24" width="146" height="166" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="337" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">B. 经营分歧 −$15.42</text>
  <text x="337" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 36.7%</text>
  <text x="274" y="94" font-size="10" fill="#3c4c44">B1 −$8.17 AWS 5 年折旧</text>
  <text x="274" y="114" font-size="10" fill="#3c4c44">B2 −$3.00 2,988 亿投资</text>
  <text x="274" y="134" font-size="10" fill="#3c4c44">B3 −$4.25 FTC 广告诉讼</text>
  <text x="274" y="154" font-size="9.5" fill="#8f6033">均附带截止日观察指标</text>
  <text x="337" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#8f6033">余 $260.38</text>
  <line x1="410" y1="107" x2="420" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="424" y="34" width="96" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="472" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#22392f">C. −$6.34</text>
  <text x="472" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 15.1%</text>
  <text x="433" y="106" font-size="10" fill="#3c4c44">λ 0.96 至 0.975</text>
  <text x="433" y="126" font-size="10" fill="#3c4c44">稳态回报微调</text>
  <text x="472" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">余 $254.04</text>
  <line x1="520" y1="107" x2="530" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="534" y="34" width="88" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="578" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#5e6d65">D. −$3.35</text>
  <text x="578" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 8.0%</text>
  <text x="543" y="106" font-size="9.5" fill="#3c4c44">零回购 RSU</text>
  <text x="543" y="126" font-size="9.5" fill="#3c4c44">负 FCF 筛选</text>
  <text x="578" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">闭合 $0.00</text>
  <rect x="630" y="52" width="80" height="110" rx="8" fill="#22392f"/>
  <text x="670" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#d7e8df">当日现价</text>
  <text x="670" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">$250.69</text>
  <text x="670" y="138" text-anchor="middle" font-size="10" fill="#d7e8df">差 −$41.99</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden>
<svg viewBox="0 0 720 215" role="img" aria-label="CAT 买方对手盘序贯归因瀑布：我方同日期望 340.20 美元，经原件核实将 A 类草稿 +26.04 压减纠偏至 +5.51（1.9%）、B 类基本面真分歧 +139.15（49.0%）、C 类估值参数 +101.70（35.8%）与 D 类主题篮子及无价格纪律回购 +37.38（13.2%），精确闭合至现价 623.94 美元，总差额 +283.74 美元。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-ct-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="10" y="34" width="84" height="146" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="52" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">我方期望</text>
  <text x="52" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">$340.20</text>
  <text x="52" y="132" text-anchor="middle" font-size="10" fill="#5e6d65">2026-11-03</text>
  <text x="52" y="152" text-anchor="middle" font-size="10" fill="#5e6d65">制造业稳健</text>
  <line x1="94" y1="107" x2="104" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="108" y="24" width="142" height="166" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="179" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">A. 口径待修 +$5.51</text>
  <text x="179" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">仅占 1.9%（已勘误）</text>
  <text x="118" y="92" font-size="10" fill="#3c4c44">A1 +$2.83 收入基数</text>
  <text x="118" y="112" font-size="10" fill="#3c4c44">A2 +$1.79 分部重分类</text>
  <text x="118" y="132" font-size="10" fill="#3c4c44">A3 +$4.23 分布凸性</text>
  <text x="118" y="152" font-size="10" fill="#3c4c44">A4 −$3.34 余量下界</text>
  <text x="179" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#23695a">升至 $345.71</text>
  <line x1="250" y1="107" x2="260" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="264" y="24" width="146" height="166" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="337" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">B. 经营分歧 +$139.15</text>
  <text x="337" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 49.0%</text>
  <text x="274" y="94" font-size="10" fill="#3c4c44">B1 +$72.20 发电利润中枢</text>
  <text x="274" y="114" font-size="10" fill="#3c4c44">B2 +$28.96 主电源周期</text>
  <text x="274" y="134" font-size="10" fill="#3c4c44">B3 +$37.99 建筑矿业</text>
  <text x="274" y="154" font-size="9.5" fill="#8f6033">均附 2027–28 观察门槛</text>
  <text x="337" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#8f6033">升至 $484.86</text>
  <line x1="410" y1="107" x2="420" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="424" y="34" width="96" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="472" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#22392f">C. +$101.70</text>
  <text x="472" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 35.8%</text>
  <text x="433" y="106" font-size="10" fill="#3c4c44">λ 1.00 至 0.86</text>
  <text x="433" y="126" font-size="10" fill="#3c4c44">g 2.5% 至 3.1%</text>
  <text x="472" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">升至 $586.56</text>
  <line x1="520" y1="107" x2="530" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="534" y="34" width="88" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="578" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#5e6d65">D. +$37.38</text>
  <text x="578" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 13.2%</text>
  <text x="543" y="106" font-size="9.5" fill="#3c4c44">电力 β 0.50</text>
  <text x="543" y="126" font-size="9.5" fill="#3c4c44">$773 ASR 回购</text>
  <text x="578" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">闭合 $0.00</text>
  <rect x="630" y="52" width="80" height="110" rx="8" fill="#23695a"/>
  <text x="670" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#d7e8df">当日现价</text>
  <text x="670" y="114" text-anchor="middle" font-size="15" font-weight="700" fill="#ffffff">$623.94</text>
  <text x="670" y="138" text-anchor="middle" font-size="10" fill="#d7e8df">差 +$283.74</text>
</svg>
</div>
<figcaption>点击切换两家实证案例。AMZN 的负价差中有四成来自己方待修口径偏差，而 CAT 的正价差有九成八来自长期景气外推、稳态折现参数与主题资金流。</figcaption>
</figure>

<span data-text-versions id="nb-f06-text-seq">坚持按 A、B、C、D 先后顺序逐步推进，是因为终值折现公式存在非线性乘数效应：前一步盈利基数改变后，同一组折现率与稳态增长率变动对应的每股金额也会跟着放大或缩小<span data-text-detail>（例如在 CAT 原盈利基线上单独调整风险系数 \(\lambda\) 与稳态增长率，每股变动为 +71.06 美元；当 A、B 两步先把远期盈利基数抬高后，同一组参数经 \(1/(r_{\text{ss}} - g_{\text{steady}})\) 乘数作用，序贯增量升至 +101.70 美元/股。AMZN 的硬件让利项单独测算为 −2.15 美元/股，放在 A1 修正之后序贯测算则为 −1.93 美元/股）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 独立原件复核、反身性检验与权重隔离 {#nb-f06-referee-reflexivity}

替交易对手写钢人论证时，分析者或 Agent 同样可能为了“把价差凑圆”而夸大事实、弄混披露时态，甚至读错分部重分类附注。因此还需一道**独立原件复核**——不看双方的辩论摘要，直接翻回 SEC Form 10-K、10-Q 与委托书原文逐项验算。[^cat-10q-26q3]

Amazon（AMZN）与 CAT 的实证复核直观体现了原件把关的作用：[^amzn-10q-26q3]<sup>，</sup>[^cat-10k-25] 在 CAT 上，翻回季报分部附注即发现反方草稿把铁路业务的内部重划误读成“资产剥离”，剔除这类时态与口径失实后，己方真正待修的 A 类偏差从草稿的 +26.04 美元/股大幅压回 +5.51 美元/股；而在 AMZN 上，A 步原件复核坐实了初稿（292.68 美元）将 10% 纯下行余量直接归一化抹平（修正 −14.86 美元至卷五统一的审定基准 277.82 美元，仍高于 250.69 美元现价），并补齐了反垄断诉讼跟踪路标。

<figure class="flow-figure" id="nb-f06-referee-gate">
<div class="ff-head"><p class="ff-title">原件复核与权重隔离门：修补事实疏漏，锁住非价格权重</p><span class="ff-sub">对手盘拆解只用于勘误模型口径与补充双向观察指标，不随市价挪动路径权重</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 210" role="img" aria-label="原件复核与权重隔离图：左侧输入对手盘 A 类勘误、B 类分歧指标与融资反身性线索；中间独立核对原始 10-K、10-Q、8-K 附注并重算序贯金额；右侧将核实无误的口径纠偏与双向证伪指标写入跟踪清单，同时严格锁住路径权重与显式余量不在价格拆解环节当场改动，留待下一轮纯非价格经营评估统一重算。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="f06-rg-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="f06-rg-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="12" y="22" width="166" height="166" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="95" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">对手盘拆解与反身性线索</text>
  <text x="24" y="74" font-size="10.5" fill="#3c4c44">· A 类口径疏漏与每股差额</text>
  <text x="24" y="96" font-size="10.5" fill="#3c4c44">· B 类双向证伪观察指标</text>
  <text x="24" y="118" font-size="10.5" fill="#3c4c44">· 跨主体融资反身性链条：</text>
  <text x="32" y="138" font-size="10" fill="#5e6d65">AMZN 发债与 AI 实验室订单</text>
  <text x="32" y="156" font-size="10" fill="#5e6d65">CAT 客户融资与 87 亿预付款</text>
  <text x="32" y="174" font-size="10" fill="#5e6d65">及 $773 无价限 ASR 回购</text>
  <line x1="178" y1="105" x2="204" y2="105" stroke="#23695a" stroke-width="2" marker-end="url(#f06-rg-g)"/>
  <rect x="210" y="22" width="188" height="166" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.6"/>
  <text x="304" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">独立原件复核</text>
  <text x="304" y="68" text-anchor="middle" font-size="10.5" fill="#5e6d65">脱离多空辩稿 · 直查一手披露</text>
  <text x="222" y="94" font-size="10.5" fill="#3c4c44">1. 逐项回查 10-K / 10-Q / 8-K</text>
  <text x="222" y="116" font-size="10.5" fill="#3c4c44">2. 重算单点与序贯估值影响</text>
  <text x="222" y="138" font-size="10.5" fill="#3c4c44">3. 剔除反方时态与分部误读</text>
  <text x="222" y="160" font-size="10.5" fill="#3c4c44">4. 核查 B 类指标是否双向对称</text>
  <text x="304" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#b5483a">严防借复核之名迎合现价</text>
  <path d="M398 72 C416 72 418 56 434 56" fill="none" stroke="#23695a" stroke-width="2" marker-end="url(#f06-rg-g)"/>
  <path d="M398 142 C416 142 418 156 434 156" fill="none" stroke="#b5483a" stroke-width="2" marker-end="url(#f06-rg-r)"/>
  <rect x="440" y="18" width="268" height="82" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="574" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">当轮允许更新：口径与观察路标</text>
  <text x="452" y="64" font-size="10.5" fill="#3c4c44">· 补入双向证伪门槛与跟踪截止日</text>
  <text x="452" y="84" font-size="10.5" fill="#3c4c44">· 修正算术疏漏、分部口径与筹资条款</text>
  <rect x="440" y="114" width="268" height="78" rx="9" fill="#faeae7" stroke="#b5483a" stroke-width="1.5"/>
  <text x="574" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">当轮严格冻结：路径权重与余量</text>
  <text x="452" y="160" font-size="10.5" font-weight="700" fill="#b5483a">✕ 不在看着现价拆差额时顺手改权重</text>
  <text x="452" y="178" font-size="10" fill="#5e6d65">需增补路径或重估权重时，另开非价格评估</text>
</svg>
</div>
<figcaption>即便企业自身现金充裕（如 CAT 制造业），复核时也要同步检查下游买方融资条件恶化对预付款的传导，以及高位无价限回购对每股价值的反噬。</figcaption>
</figure>

复核 B 类分歧时，还要核查观察路标是否**双向对称**。若看空判断只写“利润率跌破某条线算我对”，却不写“收入与利润率守住哪条线算买方对手盘看对”（如 CAT 2027–2028 年合并收入守住 820 亿美元以上且营业利润率不低于 21.0%，或 AMZN AWS 营业利润率跌破 31.0% 与守住 34.0% 的对称门槛），后续跟踪就会退化成单向找证据。[^cat-def14a-26]

<span data-text-versions id="nb-f06-text-unmoved">一旦复核揪出了牵动路径结构或权重的真问题（比如漏掉了市场共识对应的经营路径，或下行余量处理不当），稳妥的纪律是先单独登记待办，留到下一轮屏蔽股价的纯基本面重估中修改，而不在盯着盘面价差做拆解的当下顺手拨动权重<span data-text-detail>（把“看着现价找盲区”和“凭非价格证据定权重”从时间与工序上彻底隔开，既能把对手盘暴露出来的真疏漏逐一修好，又能防止分析者在潜意识里把权重调到离现价更近的舒适区）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 前向路径更新与到期基本面复盘 {#nb-f06-forward-update}

随着后续季报、客户合同与行业数据一季季披露，原先推演的几条路径也要按事实自然演进：若某条路径赖以成立的关键前提已被新事实证伪，就正式淘汰该路径并记明失效原因；若两条原本分叉的路径随着不确定性消除而殊途同归，就合并简化。留档时不涂改历史判断记录，哪怕日后行业出现相似新逻辑，也按新证据另立分支，以便事后清楚回溯认知演变。

每次重大财报落地、或个股触发[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)所述的无同业共振异常深跌冻结门（如卷一 FISV 案例）时，重新跑一遍 A、B、C、D 四步拆解，就能迅速分辨眼前的异动究竟来自基本面新变化，还是被动资金调仓与情绪摆动。

<figure class="flow-figure" id="nb-f06-forward-fig">
<div class="ff-head"><p class="ff-title">持续跟踪更新与 1–3 年到期基本面复盘</p><span class="ff-sub">季度跟踪淘汰失效分支；观察期满按实际兑现的基本面价值复核当初判断</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 175" role="img" aria-label="持续跟踪与到期基本面复盘图：左侧季度跟踪遇到被新事实证伪的路径即淘汰归档并保留原记录，分叉消除则合并简化，财报落地或价差拉大时重做四步价差拆解；右侧 1 至 3 年观察期满后，将实际实现的营收、利润率、资本开支与净股数代回当年估值结构重算事后基本面价值，不拿当日股价涨跌倒推研究对错，并将偏差归入没问到、没查到、读了没想到或计算口径失误四类。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-fw-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="18" width="322" height="138" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="177" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">持续跟踪期：剪枝、合并与价差重拆</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 淘汰分支：关键前提被证伪即归档记明原因</text>
  <text x="32" y="94" font-size="11.5" fill="#b5483a">  （保留原始留档记录，不事后涂改旧预测）</text>
  <text x="32" y="116" font-size="11.5" fill="#3c4c44">• 合并分支：关键分歧消弭后合流简化</text>
  <text x="32" y="140" font-size="11" fill="#5e6d65">• 重大财报或价差走阔：重做 A / B / C / D 拆解</text>
  <line x1="338" y1="87" x2="376" y2="87" stroke="#23695a" stroke-width="2" marker-end="url(#f06-fw-g)"/>
  <rect x="382" y="18" width="322" height="138" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="543" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">1–3 年期满：事后基本面价值复盘</text>
  <text x="398" y="72" font-size="11.5" fill="#3c4c44">• 将实际兑现的收入、利润率、CapEx 与净股数</text>
  <text x="398" y="94" font-size="11.5" fill="#3c4c44">  代回当年估值结构，重算“当时到底值多少”</text>
  <text x="398" y="116" font-size="11.5" font-weight="700" fill="#b5483a">✕ 不拿期满当天的股价涨跌充当对错裁判</text>
  <text x="398" y="140" font-size="11" fill="#23695a">• 按没问到／没查到／没想到／口径失误归因</text>
</svg>
</div>
<figcaption>事前留档配合到期基本面复核，把每一次研究偏差转化为下一轮跨公司研究的防错经验。</figcaption>
</figure>

等到 1–3 年观察期满，检验研究质量看的是真实经营结果，不看到期当天的股价：把实际兑现的收入、利润率、资本开支与净股数代回原估值框架，重算“按真实经营结果看当初到底值多少”（详细口径排雷与事后复核流程留到卷七[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)展开）。单家公司的多路径估值、融资底线与对手盘复核走到这里已经闭合，接下来进入卷六[《从账户目标与研究到资本取舍》](/zh/notebook/account-goals-capital-hurdles/)，把通过检验的候选放回真实账户的税费、保护成本与替代基准里做取舍。

[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），三级 AI 实验室投资、AWS 积压、未起租租约、FTC 广告诉讼与未归属 RSU 明细。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），确定积压、合同负债、Rail 分部内部重分类与 ASR 回购执行。
[^cat-10k-25]: Caterpillar Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm)，2026-02-13 提交（截至 2025-12-31），历史周期营收与分部重分类口径基准。
[^cat-def14a-26]: Caterpillar Inc.，[2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm)，2026-04-30 提交，高管年度 OPACC 与长期 ROIC／TSR 薪酬考核结构（无回购价格上限约束）。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Amazon.com, Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/tm261382-1_def14a.htm): Amazon 2026 年股东大会委托书（2026-04-09 提交）：披露管理层 RSU 长期授予周期、股本稀释政策及高管薪酬与股东利益一致性结构。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Caterpillar Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm): Caterpillar 2026 年股东大会委托书（2026-04-30 提交）：披露高管年度激励（调整后营业利润与 OPACC 合计占 50%–66%、服务收入占其余）及长期激励（三年平均 ROIC 与相对 TSR 各半），未设置股票回购价格纪律上限。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。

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
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [价格位置、Risk-Reward 与替代比较](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)
- [从账户目标与研究到资本取舍](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/)
- [组合再平衡、持续跟踪与复盘](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-rebalancing-tracking-review/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [保证金、对冲与期间现金](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)
- [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)
