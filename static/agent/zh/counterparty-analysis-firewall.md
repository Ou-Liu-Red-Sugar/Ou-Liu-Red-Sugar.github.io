# 对手盘分析、四分法防火墙与前向更新

从旧式内部反方升级为对手盘分析与独立防火墙裁判：站在现价反向交易侧完成纯非价格钢人论证、A/B/C/D 序贯归因瀑布、带截止日裁判信号与反身性校验，用 AMZN（−41.99 美元）与 CAT（+283.74 美元）审计实证演示如何在严守“moves 不碰权重”的前提下完成前向更新。

Entry: zh-counterparty-analysis-firewall | Node: NB-F06 | Language: zh | Editorial revision: 2026-11-28

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线第三幕收束篇 NB-F06《对手盘分析、四分法防火墙与前向更新》，承接 NB-A05 价格防火墙与 NB-F05 价格位置读法，并向第五幕 NB-J03《对手盘复盘、数据除错与前向迭代》过渡。全篇分四节：一、对手盘钢人论证（#nb-f06-steelman）：解释旧式 8-Agent 默认推翻内部核查为何仍漏掉 GOOGL 与 CAT 的系统性价差，引入职责分离的双轨复核（客观核查轨三态裁决 vs 对手盘分析师 + 防火墙裁判博弈轨），要求对手盘按现价反向立论、拆分 who.fundamental 与 who.structural、严格用非价格 F-* 事实做钢人论证并拦截幽灵事实编号。二、A→B→C→D 序贯归因瀑布（#nb-f06-waterfall）：要求四类归因严格闭合 price − our_value，明晰 A（建模缺陷与漏同步）、B（真基本面分歧：保持权重并挂带数据源与截止日的 arbiter 裁判信号进 would_change_my_mind）、C（估值参数分歧，如 λ 与 g_steady）、D（资金流与反垃圾桶规则：非零必带 clues 或 gaps）；用双视图切换瀑布图呈现 AMZN 审计实证（292.68 美元 → A −16.88 / B −15.42 / C −6.34 / D −3.35 → 250.69 美元，总差 −41.99 美元）与 CAT 审计实证（340.20 美元 → A +5.51 / B +139.15 / C +101.70 / D +37.38 → 623.94 美元，总差 +283.74 美元），并解释终值非线性乘数下序贯与单改的差异。三、独立防火墙裁判与反身性（#nb-f06-referee-reflexivity）：展示 referee.by ≠ author 如何将 CAT 草案 A 类缺陷从 +26.04 美元压回 +5.51 美元（纠偏“剥离铁路”与“1.5GW 已发货”失真）并在 AMZN 上坐实 A1 −14.86 美元与 A4 缺共识覆盖，配决策门图说明 moves（数/理由/信号）严禁指向 /weights 与 /residual，同时对扣 CapEx 投机/庞氏企业强制校验融资反身性回路（并纳入 CAT 上游花费者预付款及无价格上限 ASR 回购反噬）。四、前向更新与事后复盘（#nb-f06-forward-update）：明确剪枝/并枝入 archive/ 不复活旧编号，到期按实现的基本面价值重算归因（没问到、没搜到、读了没想到、记账）。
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
        "scope": "核对 CAT 781 亿美元积压、8,706 M 客户预付款、Rail 由 P&E 内部重分类至 RI（非剥离）及前三季 7,745 M 回购（均价约 773 美元/股）。",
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

仅靠内部自洽核查，挡不住重大的系统性定价盲区。2026 年 11 月初，研究流程里那套由“四组找茬 + 四组默认反驳”组成的八 Agent 内部审校在 **Alphabet Inc.**（GOOGL）与 **Caterpillar Inc.**（CAT）上连跑多轮，依然遗漏了模型价值与市价之间高达四成以上的偏离。原因出在审校视角：内部反方只检查“文件里有没有写到免责注释”，只要原文写了“已在利润率里”，质疑就会被判成不成立，根本没站到交易桌对面去问“今天按现价接盘或卖出的人究竟看到了什么”。

承接[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)的信息防火墙与[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/#topic-F)的反读起点，这一篇把复核机制升级为**对手盘分析 + 独立防火墙裁判**：一边让对手盘用纯非价格事实做最强反击，一边锁死路径权重不被现价牵着走。

## 为什么只审内部自洽不够：对手盘钢人论证 {#nb-f06-steelman}

旧流程把“算账错没”和“投资分歧在哪”混在同一个辩论池里，既浪费算力，又容易护短。改版后的复核拆成职责分明的**双轨结构**：

- **客观核查轨**：只查算术恒等式、来源口径与估值构件是否违反规则，没有交易博弈；判定放弃默认驳回，改为中立三态（`成立`、`部分成立`、`驳回`）。
- **对手盘博弈轨**：先由**对手盘分析师**强制站到今天按现价与我方反向交易的一侧——我方价值高于现价就站卖方，低于现价就站买方，两者接近就做双向“同价不同梦”拆解——再把全部报告交给独立的**防火墙裁判**逐源复核。

<figure class="flow-figure" id="nb-f06-dualtrack-fig">
<div class="ff-head"><p class="ff-title">双轨复核与纯非价格钢人论证（Steelman）拆解</p><span class="ff-sub">先分清“内部算账纠错”与“对手盘立论”，再用非价格事实锁定攻击边界</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="双轨复核与钢人论证图：左侧客观核查轨仅查算术、来源口径与规则，采用成立、部分成立或驳回三态裁决；右侧对手盘博弈轨站到现价反向交易侧，先拆出基本面对手盘 who.fundamental 与结构性资金 who.structural，再仅引用冻结非价格 F-* 事实搭出最强钢人论证，严禁引用目标价或股价涨跌，脚本同步拦截幽灵编号。">
<svg viewBox="0 0 720 175" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="224" height="138" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="128" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">轨道一：客观核查轨</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 只查恒等式、来源口径与规则</text>
  <text x="32" y="94" font-size="11.5" fill="#3c4c44">• 放弃默认驳回护短机制</text>
  <text x="32" y="116" font-size="11.5" font-weight="600" fill="#23695a">• 三态裁决：成立／部分成立／驳回</text>
  <text x="32" y="140" font-size="10.5" fill="#5e6d65">不参与市场交易方向博弈</text>
  <rect x="260" y="18" width="444" height="138" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="482" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">轨道二：对手盘博弈轨（强制站到现价反向交易侧）</text>
  <text x="278" y="72" font-size="11.5" fill="#3c4c44">1. 画像拆解：基本面对手盘 who.fundamental vs 结构性资金 who.structural</text>
  <text x="278" y="96" font-size="11.5" fill="#3c4c44">2. 钢人论证（steelman）：只准引用冻结非价格 F-* 事实搭最强反方世界线</text>
  <text x="278" y="120" font-size="11.5" font-weight="700" fill="#b5483a">✕ 严禁拿“卖方目标价更高”或“股价已跌很多”充当论据</text>
  <text x="278" y="140" font-size="10.5" fill="#5e6d65">脚本逐条比对 sources/facts.json 拦截幽灵 F-* 编号与价格越界来源</text>
</svg>
</div>
<figcaption>职责分离消除“默认推翻质疑”的盲区，同时防止价格共识渗透进基本面钢人论证。</figcaption>
</figure>

对手盘分析分两步展开。第一步画像把**基本面对手盘**（`who.fundamental`）同受考核、因子篮子、10b5-1 减持或无价限回购驱动的**结构性资金**（`who.structural`）拆开：前者争论折旧年限或周期中枢，后者解释零买入减持、负 FCF 筛选或主题篮子系数（如 CAT 见顶后对 AI 发电篮子 \(\beta = 0.50\)、对 **Deere & Company**（DE）仅 \(0.06\)）如何制造供需倾斜；第二步**钢人论证**（`steelman`）只准引用已冻结的非价格事实编号搭出最强世界线，绝不拿“卖方目标价更高”或“股价已跌很多”充当论据。

<span data-text-versions id="nb-f06-text-ghost">工程校验会在这一步堵住两类常见作弊或幻觉<span data-text-detail>（其一，曾经有 Agent 在反驳时现场编造不存在的 `F-*` 事实编号，校验脚本现已逐条比对 `sources/facts.json`，出现幽灵编号立即报错中断；其二，如果 `steelman` 段落里直接或间接引用了“价格”“共识”或“资金流”类来源，脚本同样判定越界，强迫所有市场交易线索退回 `who.structural` 与 `D_flows`）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## A → B → C → D 序贯归因瀑布与反垃圾桶规则 {#nb-f06-waterfall}

搭完钢人论证后，对手盘分析师必须按固定顺序 **`A → B → C → D`** 拆解 `现价 − 我方价值` 价差，四类归因各有硬划界、绝不互相串门，且由脚本核对加总精确闭合 \(\sum A_{\text{defects}} + \sum B_{\text{fundamental}} + \sum C_{\text{valuation}} + D_{\text{flows}} = \text{price} - \text{our\_value}\)：

1. **A 类（我方漏事实或错建模）**：违反方法规则、改参漏同步或遗漏已冻结事实，经独立裁判核实后允许直接修模型。
2. **B 类（真基本面分歧）**：同一组非价格事实下的机制判断相反，此时**维持原判与权重不动**，每条须挂上可核验的裁判信号（`arbiter`：写明 `counterparty_wins_if`、`us_wins_if`、公开数据源与截止日 `by`），并同步写入“什么会让我改主意”。
3. **C 类（估值参数分歧）**：合法边界内的相对风险系数 \(\lambda\)、优势期长度与稳态增长率差，只供复查依据，绝不用现价倒推中心值。
4. **D 类（约束与资金流）**：受**反垃圾桶规则**约束——只要 \(|D| > 10^{-6}\) 就必须附带正向线索（`clues`）或明写数据缺口（`gaps`），禁止把解释不了的基本面差额扫进资金流残差。

<figure class="flow-figure" id="nb-f06-waterfall-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">审计后的 A → B → C → D 序贯归因瀑布（AMZN vs. CAT 实测）</p><div class="ff-switch" role="group" aria-label="切换公司案例" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 卖方对手盘（−41.99 美元）</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 买方对手盘（+283.74 美元）</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn" aria-label="AMZN 卖方对手盘序贯归因瀑布：我方同日期望 292.68 美元，经 A 类建模待修 −16.88（40.2%）、B 类基本面真分歧 −15.42（36.7%）、C 类估值参数 −6.34（15.1%）与 D 类资金供给约束 −3.35（8.0%），精确闭合至现价 250.69 美元，总差额 −41.99 美元。">
<svg viewBox="0 0 720 215" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-az-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="10" y="34" width="84" height="146" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="52" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">我方期望</text>
  <text x="52" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">$292.68</text>
  <text x="52" y="132" text-anchor="middle" font-size="10" fill="#5e6d65">2026-11-03</text>
  <text x="52" y="152" text-anchor="middle" font-size="10" fill="#5e6d65">庞氏姿态</text>
  <line x1="94" y1="107" x2="104" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="108" y="24" width="142" height="166" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="179" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">A. 缺陷 −$16.88</text>
  <text x="179" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 40.2%</text>
  <text x="118" y="92" font-size="10" fill="#3c4c44">A1 −$14.86 下行抹平</text>
  <text x="118" y="112" font-size="10" fill="#3c4c44">A2 −$1.93 硬件让利</text>
  <text x="118" y="132" font-size="10" fill="#3c4c44">A3 −$0.09 窗口收窄</text>
  <text x="118" y="152" font-size="10" fill="#3c4c44">A4 $0.00 共识缺口</text>
  <text x="179" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#b5483a">→ $275.80</text>
  <line x1="250" y1="107" x2="260" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="264" y="24" width="146" height="166" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="337" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">B. 分歧 −$15.42</text>
  <text x="337" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 36.7%</text>
  <text x="274" y="94" font-size="10" fill="#3c4c44">B1 −$8.17 AWS 5 年折旧</text>
  <text x="274" y="114" font-size="10" fill="#3c4c44">B2 −$3.00 2,988 亿投资</text>
  <text x="274" y="134" font-size="10" fill="#3c4c44">B3 −$4.25 FTC 广告诉讼</text>
  <text x="274" y="154" font-size="9.5" fill="#8f6033">全路径挂截止日信号</text>
  <text x="337" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#8f6033">→ $260.38</text>
  <line x1="410" y1="107" x2="420" y2="107" stroke="#b5483a" stroke-width="1.8" marker-end="url(#f06-az-r)"/>
  <rect x="424" y="34" width="96" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="472" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#22392f">C. −$6.34</text>
  <text x="472" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 15.1%</text>
  <text x="433" y="106" font-size="10" fill="#3c4c44">λ 0.96→0.975</text>
  <text x="433" y="126" font-size="10" fill="#3c4c44">期后 ROE 微调</text>
  <text x="472" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">→ $254.04</text>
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
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden aria-label="CAT 买方对手盘序贯归因瀑布：我方同日期望 340.20 美元，经裁判将 A 类草稿 +26.04 压减纠偏至 +5.51（1.9%）、B 类基本面真分歧 +139.15（49.0%）、C 类估值参数 +101.70（35.8%）与 D 类主题篮子及无价格纪律回购 +37.38（13.2%），精确闭合至现价 623.94 美元，总差额 +283.74 美元。">
<svg viewBox="0 0 720 215" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-ct-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="10" y="34" width="84" height="146" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="52" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">我方期望</text>
  <text x="52" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">$340.20</text>
  <text x="52" y="132" text-anchor="middle" font-size="10" fill="#5e6d65">2026-11-03</text>
  <text x="52" y="152" text-anchor="middle" font-size="10" fill="#5e6d65">MP&amp;E 对冲</text>
  <line x1="94" y1="107" x2="104" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="108" y="24" width="142" height="166" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="179" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">A. 缺陷 +$5.51</text>
  <text x="179" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">仅占 1.9%（已纠偏）</text>
  <text x="118" y="92" font-size="10" fill="#3c4c44">A1 +$2.83 收入锚调</text>
  <text x="118" y="112" font-size="10" fill="#3c4c44">A2 +$1.79 分部重分类</text>
  <text x="118" y="132" font-size="10" fill="#3c4c44">A3 +$4.23 分布凸性</text>
  <text x="118" y="152" font-size="10" fill="#3c4c44">A4 −$3.34 余量下界</text>
  <text x="179" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#23695a">→ $345.71</text>
  <line x1="250" y1="107" x2="260" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="264" y="24" width="146" height="166" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="337" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">B. 分歧 +$139.15</text>
  <text x="337" y="68" text-anchor="middle" font-size="10" fill="#5e6d65">占价差 49.0%</text>
  <text x="274" y="94" font-size="10" fill="#3c4c44">B1 +$72.20 O&amp;E 体制</text>
  <text x="274" y="114" font-size="10" fill="#3c4c44">B2 +$28.96 主电源周期</text>
  <text x="274" y="134" font-size="10" fill="#3c4c44">B3 +$37.99 建筑矿业</text>
  <text x="274" y="154" font-size="9.5" fill="#8f6033">全附 2027–28 裁判指标</text>
  <text x="337" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#8f6033">→ $484.86</text>
  <line x1="410" y1="107" x2="420" y2="107" stroke="#23695a" stroke-width="1.8" marker-end="url(#f06-ct-g)"/>
  <rect x="424" y="34" width="96" height="146" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="472" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#22392f">C. +$101.70</text>
  <text x="472" y="80" text-anchor="middle" font-size="10" fill="#5e6d65">占 35.8%</text>
  <text x="433" y="106" font-size="10" fill="#3c4c44">λ 1.00→0.86</text>
  <text x="433" y="126" font-size="10" fill="#3c4c44">g 2.5%→3.1%</text>
  <text x="472" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#22392f">→ $586.56</text>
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
<figcaption>点击切换两家双向实证。顺序不可交换：AMZN 暴露出四成价差来自内部建模待修项，而 CAT 的九成八价差源于基本面、参数与主题篮子定价。</figcaption>
</figure>

<span data-text-versions id="nb-f06-text-seq">固定 `A → B → C → D` 顺序还解决了一个计算细节：终值公式里的非线性乘数效应会随前一步基数改变后续参数增量<span data-text-detail>（例如在 CAT 原基线上单改 \(\lambda\) 与稳态增长，影响为 +71.06 美元/股；一旦 A、B 两步先抬高盈利基数，同一组参数经 \(1/(r_{\text{ss}} - g_{\text{steady}})\) 乘数放大后，序贯增量升至 +101.70 美元/股。AMZN 的 `A2` 参数独立影响 −2.15 美元/股，在 `A1` 之后序贯影响为 −1.93 美元/股）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 独立防火墙裁判、反身性检验与变动隔离 {#nb-f06-referee-reflexivity}

对手盘分析师自己也会为了“打赢”而夸大攻击、混淆时态或误读分部附注，因此必须设立第二道关卡——**独立防火墙裁判**（`referee.by ≠ author`），逐行反查原始 SEC 申报、重跑单点测算并把对手盘失真记入 `counterparty_errors`。[^cat-10q-26q3]

**Amazon.com, Inc.**（AMZN）与 CAT 的审计正体现了双向把关作用：[^amzn-10q-26q3]<sup>，</sup>[^cat-10k-25] 在 CAT 上，裁判核实铁路业务系 P&E 内部重分类至资源分部（RI）而非剥离（纠正 7 处误称及把 10MW 计划误写成“已发货 1.5GW”与超期共识规则误判），将 A 类缺陷从 `+26.04 美元/股`压回 `+5.51 美元/股`；在 AMZN 上，裁判拦截 4 处夸大，并坐实 10% 纯下行余量被 `normalized` 抹平高估 `14.86 美元/股`（`A1`）、最高路径仍低于共识盈利（`A4`）以及四条路径缺 FTC 广告保留价诉讼信号（`B3`）。

<figure class="flow-figure" id="nb-f06-referee-gate">
<div class="ff-head"><p class="ff-title">防火墙裁判决策门与变动隔离（moves 严禁触碰权重与余量）</p><span class="ff-sub">对手盘发现的 A 类与 B 类改进只能通过合规指针落地，权重变动另开非价格独立回合</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="防火墙裁判决策门图：上方左侧接收 A 类事实核查与 B 类裁判信号，经独立裁判逐源复核并校验投机或庞氏公司的反身性融资回路；右侧合规动作只允许写入路径 would_change_my_mind 信号、financing/window 状态或模型说明（moves），而 forest.json 的 /weights 与 /residual 挂起至 unmoved 由红线绝对锁死。">
<svg viewBox="0 0 720 210" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="f06-rg-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="f06-rg-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="12" y="22" width="166" height="166" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="95" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">对手盘提案与反身性</text>
  <text x="24" y="74" font-size="10.5" fill="#3c4c44">· A 类缺陷清单与 delta</text>
  <text x="24" y="96" font-size="10.5" fill="#3c4c44">· B 类双向裁判信号</text>
  <text x="24" y="118" font-size="10.5" fill="#3c4c44">· 投机／庞氏必填反身性：</text>
  <text x="32" y="138" font-size="10" fill="#5e6d65">AMZN 举债→2,988 亿→AWS</text>
  <text x="32" y="156" font-size="10" fill="#5e6d65">CAT 客户融资→87 亿预付</text>
  <text x="32" y="174" font-size="10" fill="#5e6d65">与 $773 无约束 ASR 回购</text>
  <line x1="178" y1="105" x2="204" y2="105" stroke="#23695a" stroke-width="2" marker-end="url(#f06-rg-g)"/>
  <rect x="210" y="22" width="188" height="166" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.6"/>
  <text x="304" y="48" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">独立防火墙裁判</text>
  <text x="304" y="68" text-anchor="middle" font-size="10.5" fill="#5e6d65">referee.by ≠ author</text>
  <text x="222" y="94" font-size="10.5" fill="#3c4c44">1. 逐源反查 10-K/10-Q/8-K</text>
  <text x="222" y="116" font-size="10.5" fill="#3c4c44">2. 重算 A 类单点与序贯净额</text>
  <text x="222" y="138" font-size="10.5" fill="#3c4c44">3. 录 counterparty_errors</text>
  <text x="222" y="160" font-size="10.5" fill="#3c4c44">4. 核查 B 类同步进改主意清单</text>
  <text x="304" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#b5483a">拦截一切指针越界</text>
  <path d="M398 72 C416 72 418 56 434 56" fill="none" stroke="#23695a" stroke-width="2" marker-end="url(#f06-rg-g)"/>
  <path d="M398 142 C416 142 418 156 434 156" fill="none" stroke="#b5483a" stroke-width="2" marker-end="url(#f06-rg-r)"/>
  <rect x="440" y="18" width="268" height="82" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="574" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">合法落地：moves（允许）</text>
  <text x="452" y="64" font-size="10.5" fill="#3c4c44">· 信号：paths/*/would_change_my_mind</text>
  <text x="452" y="84" font-size="10.5" fill="#3c4c44">· 理由与数字：financing/window · 口径</text>
  <rect x="440" y="114" width="268" height="78" rx="9" fill="#faeae7" stroke="#b5483a" stroke-width="1.5"/>
  <text x="574" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">红线锁死：严禁指向权重</text>
  <text x="452" y="160" font-size="10.5" font-weight="700" fill="#b5483a">✕ forest.json:/weights 或 /residual</text>
  <text x="452" y="178" font-size="10" fill="#5e6d65">动权重问题挂 unmoved，待非价格回合</text>
</svg>
</div>
<figcaption>反身性检验在扣 CapEx 为投机或庞氏时必填（如 AMZN 实验室输血回路），即使 CAT 自身强对冲，也须跟踪上游花费者预付款与高位 ASR 回购反噬。</figcaption>
</figure>

更重要的是，裁判必须检查 B 类裁判信号是否具备**双向对称性**。如果一条看空路径的“什么会让我改主意”只写了确认衰退的下行条件，而缺少买方或共识赢下时的向上证伪阈值（例如 CAT 2027–2028 年合并收入维持 `≥ 820 亿美元`且扣重组营业利润率 `≥ 21.0%`，或 AMZN AWS 分部利润率跌破 `31.0%` 与守住 `34.0%` 的对称门槛），研究团队就难以在对方胜出时及时认错。[^cat-def14a-26]

<span data-text-versions id="nb-f06-text-unmoved">对于裁判核实成立、但一旦修改就会触碰权重或牵动整套衍生算式的硬伤，处理办法是明确登记在 `unmoved` 清单而非当场偷改<span data-text-detail>（例如 AMZN 的 `A1` 与 `A4` 共识覆盖缺口，以及 CAT `A1/A2/A3` 涉及全路径衍生指标与分布重算的修正，都留在 `unmoved` 挂起。这既守住了“价格与对手盘回合不直接改动权重”的程序隔离，又把待办精确锁定到下一轮纯非价格重估回合，确保问题既不遗漏也不污染当期纪律）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 前向更新与事后基本面复盘 {#nb-f06-forward-update}

随着季度财报与监管公告陆续落地，路径森林沿两条明确规则前向演化。如果新事实否定了某条路径的生存前提，就把该路径移入 `archive/`（剪枝）并在日志记清死因；如果两条路径因关键分支消弭而合流，就并入接收路径并记明吸收了什么。唯一不能做的动作，是把已经剪掉的旧路径换个新数字原封不动塞回主目录——就算类似想法日后重现，也必须开一条新编号路径并写清继承来源。

在持续跟踪期，每次重大财报落地或现价与加权价值的偏离显著拉大时，只须重派一轮对手盘分析师按 `A → B → C → D` 更新对手盘记录，就能用最小算力检验新出现的价差是模型漏改、基本面新分歧还是短期资金流波动。

<figure class="flow-figure" id="nb-f06-forward-fig">
<div class="ff-head"><p class="ff-title">前向演化与到期事后基本面复盘闭环</p><span class="ff-sub">季度更新只剪枝／并枝与重跑归因；1–3 年终点按实现的基本面价值检验当年判断</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="前向演化与事后复盘图：左侧季度跟踪遇到否定前提的新事实则剪枝移入 archive/ 并禁止原号复活，分支消弭则并枝合流，现价拉大时重派一轮 A 到 B 到 C 到 D；右侧 1 至 3 年观察期满后，将实际营收、利润率、CapEx 与净股数代回冻结架构算出事后基本面价值，严禁拿当日股价涨跌反推对错，误差按没问到、没搜到、读了没想到或记账失误归因。">
<svg viewBox="0 0 720 175" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="f06-fw-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="18" width="322" height="138" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="177" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">持续跟踪期：剪枝、并枝与价差重算</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 剪枝：前提到期否定 → 移入 archive/ 记死因</text>
  <text x="32" y="94" font-size="11.5" fill="#b5483a">  （严禁原编号换数字复活，只准开新号继承）</text>
  <text x="32" y="116" font-size="11.5" fill="#3c4c44">• 并枝：分支消弭合流，写明吸收范围</text>
  <text x="32" y="140" font-size="11" fill="#5e6d65">• 价差拉大或重大财报：重派 A → B → C → D</text>
  <line x1="338" y1="87" x2="376" y2="87" stroke="#23695a" stroke-width="2" marker-end="url(#f06-fw-g)"/>
  <rect x="382" y="18" width="322" height="138" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="543" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">1–3 年终点：事后基本面价值复盘</text>
  <text x="398" y="72" font-size="11.5" fill="#3c4c44">• 将实际营收、利润率、CapEx 与净股数</text>
  <text x="398" y="94" font-size="11.5" fill="#3c4c44">  代回当年冻结架构，重算“当时到底值多少”</text>
  <text x="398" y="116" font-size="11.5" font-weight="700" fill="#b5483a">✕ 严禁拿当日股价涨跌反推研究对错</text>
  <text x="398" y="140" font-size="11" fill="#23695a">→ 按没问到／没搜到／没想到／记账四类归因</text>
</svg>
</div>
<figcaption>每一次前向更新与事后归因都沉淀进方法日志与除错规则，衔接第五幕全流程复盘。</figcaption>
</figure>

等最初设定的 1–3 年观察期走到终点，研究才迎来最终检验。此时绝不拿当日股价涨跌反推当初的对错，而是把期满后真正实现的营收、营业利润率、资本开支与净股数代回当年冻结的模型架构，核对“当初那家公司按真实结果到底值多少钱”。每一处价值偏差都按`没问到`、`没搜到`、`读了没想到`或`记账失误`四类归因沉淀进方法日志，再把跨系统教训接入[《对手盘复盘、数据除错与前向迭代》](/zh/notebook/post-mortem-firewall-debugging/)，让下一次研究起跑在更扎实的底座上。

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
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [保证金、对冲与期间现金](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)
- [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)
