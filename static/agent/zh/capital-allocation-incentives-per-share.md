# 资本配置、激励与每股结果

厘清 ROE、DuPont 三因子、ROIC（含与不含商誉）与 ROIIC 的公式边界、适用场景与失真陷阱；以 MSFT、KO、HD、MCD 与 AAPL 的 SEC 年报实证剥离杠杆幻觉，再拆解五条资金出路、回购价格纪律、管理层激励与 SBC 净股数影响，并附单屏五年资本配置推演器。

Entry: zh-capital-allocation-incentives-per-share | Node: NB-E07 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-E07《资本配置、激励与每股结果》，系统讲透 ROE、DuPont 三因子、ROIC（含与不含商誉）、ROIIC 及其适用场景与陷阱，并承接 NB-E06、NB-S02 与 NB-B01 落脚到资本配置、管理层激励与每股结果。全篇分四节：一、ROE 与 DuPont 三因子拆解：精确定义 ROE = 净利率 × 资产周转率 × 权益乘数，说明其适用于银行保险等金融业及低杠杆企业，以 SEC 经审计年报对比 MSFT FY26（34.0%，1.75× 杠杆）、KO FY25（46.0%，3.60× 杠杆）、HD FY25（145.5%，−959.71 亿美元库存股推升权益乘数至 10.34×）与 MCD FY25（−793.16 亿美元库存股令平均权益为 −27.94 亿美元、ROE 失效），揭示高杠杆与回购压薄权益的失真陷阱。二、ROIC：按 Michael J. Mauboussin 与 McKinsey 框架界定 NOPAT = EBIT × (1 − 有效税率) 与经营侧／融资侧等价投入资本（扣除超出收入 2% 的超额现金），解释回购为何不改变去超额现金后的 ROIC，区分含商誉 ROIC（历史并购总账）与不含商誉 ROIC（原厂效率），并对照四家公司排名反转（MSFT 35.2% / 53.1%、KO 18.5% / 25.5%、HD 24.7% [披露 25.7%] / 36.6%、MCD 27.1% / 29.7%），以经济利润 (ROIC − WACC) × IC 界定增长创造价值的条件。三、ROIIC：定义 ΔNOPAT / Δ投入资本并强调 3–5 年滚动滞后窗口，结合 Charlie Munger 1994 演讲引出内在价值复利增速 ≈ 再投资率 × ROIIC，对照 KO（三年 ROIIC 22.1%、低 CapEx 高分红现金牛）、MSFT（滞后三年 29.3%、同期因 FY26 千亿级 AI CapEx 回落至 20.1%）及高存量 ROIC 低效跨界再投资的价值毁灭陷阱，附三大指标完整判别图谱。四、资本配置五条出路、回购价格与管理层激励：沿 Warren Buffett 2012 信与 Mauboussin 2025 报告比较内生再投资、并购（McKinsey 破除商誉不摊销下的 EPS 增厚幻觉）、偿债（HD 并购后暂停回购）、分红与回购（100 美元内在价值下 75 美元折价买 vs 140 美元溢价买算术对照）；以 HD 与 KO 2026 DEF 14A 及 FW Cook Top 250 统计对照激励设计，并对比 MSFT FY26（回购 222.71 亿 vs SBC 124.05 亿、稀释股数仅降 0.16%）与 AAPL FY26（回购 863.90 亿 vs SBC 137.89 亿、期末股数净降 1.63%），配单屏互动五年资本配置推演器，收束至 Topic A 与 Topic F。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-e07-mauboussin-roic",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf"
      },
      "required_unit": {
        "locator": "How to Calculate ROIC、Practical Challenges（Excess Cash 与 Share Buybacks）、Measuring Incremental ROIC 与 Limitations of ROIC。",
        "scope": "核对 NOPAT、经营侧与融资侧投入资本等价关系、2% 收入经营现金经验基准、回购为何不改变去超额现金 ROIC、金融业为何改用 ROE 及三年滞后 ROIIC 计算方式。",
        "purpose": "核对本篇 ROIC 与 ROIIC 口径及金融业边界。"
      },
      "title": "Michael J. Mauboussin & Dan Callahan（2022）：Return on Invested Capital: How to Calculate ROIC and Handle Common Issues",
      "authors": [
        "Michael J. Mauboussin",
        "Dan Callahan"
      ],
      "version": "2026-11-27 核对原件 PDF"
    },
    {
      "source_id": "nb-e07-mauboussin-capalloc",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf"
      },
      "required_unit": {
        "locator": "Assessing Management's Capital Allocation Skills、Corporate Governance and Incentives（Exhibit 45–47）与 Five Principles of Capital Allocation。",
        "scope": "核对 2024 年美股 SBC 3,140 亿美元与总回购 1.1 万亿美元、FW Cook Top 250 高管长期激励指标权重分布及五条资金用途的比较标准。",
        "purpose": "核对资本配置原则与管理层激励数据。"
      },
      "title": "Michael J. Mauboussin & Dan Callahan（2025）：Capital Allocation: Results, Analysis, and Assessment",
      "authors": [
        "Michael J. Mauboussin",
        "Dan Callahan"
      ],
      "version": "2026-11-27 核对原件 PDF"
    },
    {
      "source_id": "nb-e07-hd-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm"
      },
      "required_unit": {
        "locator": "Item 7 Non-GAAP Financial Measures（ROIC 调节表与 Liquidity and Capital Resources）及 Item 8 三张主表。",
        "scope": "核对 HD FY2025 收入 164,683、营业利润 20,890、净利润 14,156、总债务 55,772、库存股 −95,971、股东权益 12,813（上财年 6,640）、商誉 22,344、公司披露 ROIC 25.7% 及并购后暂停回购政策。",
        "purpose": "核对高杠杆与大额历史回购拉高 ROE（145.5%）却显著高于 ROIC（24.7% / 25.7%）的实证案例。"
      },
      "title": "The Home Depot, Inc.：FY2025 Form 10-K（截至 2026-02-01）",
      "authors": [
        "The Home Depot, Inc."
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-e07-mcd-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm"
      },
      "required_unit": {
        "locator": "Consolidated Statement of Income、Consolidated Balance Sheet 与 Statement of Cash Flows。",
        "scope": "核对 MCD FY2025 收入 26,885、营业利润 12,393、净利润 8,563、库存股 −79,316、长期债务 39,973 及负股东权益 −1,791（2024 年末 −3,797）M 美元。",
        "purpose": "核对负股东权益令 ROE 失效而 ROIC 仍可准确衡量经营回报的极端案例。"
      },
      "title": "McDonald’s Corporation：FY2025 Form 10-K（截至 2025-12-31）",
      "authors": [
        "McDonald’s Corporation"
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-e07-aapl-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm"
      },
      "required_unit": {
        "locator": "Consolidated Statements of Operations、Balance Sheets、Shareholders' Equity 与 Cash Flows。",
        "scope": "核对 AAPL FY2026 收入 478,834、净利润 132,175、股东权益 112,093（上财年 73,733，ROE 142.3%）、回购 86,390、派息 15,721、CapEx 9,041、SBC 13,789 M 美元及期末流通股由 14,773 净减至 14,532 M 股。",
        "purpose": "核对大额净回购真正压减股本与 MSFT 回购主要用于对冲 SBC 的差异。"
      },
      "title": "Apple Inc.：FY2026 Form 10-K（截至 2026-09-26）",
      "authors": [
        "Apple Inc."
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-e01-msft-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm"
      },
      "required_unit": {
        "locator": "FY2026（截至 2026-06-30）利润表、资产负债表与现金流量表，结合 FY2023 Form 10-K（nb-e07-msft-fy23）核对三年投入资本与 NOPAT 变化。",
        "scope": "核对 MSFT FY2026 ROE 34.0%、含商誉 ROIC 35.2%、不含商誉 ROIC 53.1%、滞后三年 ROIIC 29.3%、同期三年 ROIIC 20.1% 及 SBC 12,405 与回购 22,271 M 美元。",
        "purpose": "核对低杠杆高 ROIC 扩产型龙头在 AI 重资本周期中的回报演变。"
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
        "locator": "FY2025（截至 2025-12-31）三张主表，结合 FY2023 Form 10-K（nb-e07-ko-fy23）与 2026 DEF 14A（nb-e07-ko-def14a）。",
        "scope": "核对 KO FY2025 ROE 46.0%、含商誉 ROIC 18.5%、不含商誉 ROIC 25.5%、三年 ROIIC 22.1%、CapEx 2,112 与现金分红 8,779 M 美元及 PSU 累计自由现金流指标。",
        "purpose": "核对高杠杆成熟现金牛的 ROE/ROIC 排名反转与分红型资本配置。"
      },
      "title": "The Coca-Cola Company：FY2025 全年业绩与 Form 10-K（截至 2025-12-31）",
      "authors": [
        "The Coca-Cola Company"
      ],
      "version": "2026-11-26 核对 SEC EDGAR"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127b">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

最新 SEC 年报里，四家蓝筹企业的净资产收益率排出了反直觉座次：Coca-Cola（KO）以 46.0% 高出 Microsoft（MSFT）的 34.0%，Home Depot（HD）高达 145.5%，McDonald's（MCD）反而落为负值。

在[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)核实当期利润真伪之后，还要继续追问这笔利润占用了多少资本、新投入的资金能赚回多少，以及管理层分配自由现金流的方式怎样改写每股结果——这需要依次用 ROE、ROIC 与 ROIIC 三把标尺拆开衡量。

## ROE 与 DuPont 三因子拆解：盈利能力还是财务杠杆 {#nb-e07-roe-dupont}

**净资产收益率**（Return on Equity，ROE）衡量归母净利润相对平均股东权益的回报效率。DuPont 财务高管 Donaldson Brown 将它拆解为三项乘积：[^mauboussin-roic]

\[
\text{ROE} = \frac{\text{归母净利润}}{\text{平均股东权益}} = \underbrace{\frac{\text{净利润}}{\text{收入}}}_{\text{净利率}} \times \underbrace{\frac{\text{收入}}{\text{平均总资产}}}_{\text{资产周转率}} \times \underbrace{\frac{\text{平均总资产}}{\text{平均股东权益}}}_{\text{权益乘数（杠杆）}}.
\]

等式把经营盈利与财务杠杆切开：**净利率**与**资产周转率**刻画生意本身的盈利厚度和周转速度，**权益乘数**则刻画负债与股本结构。权益越薄、乘数越大，同样的利润会被放大成更高的 ROE，四家公司的落差正源于此：

<figure class="flow-figure e07-dupont" id="nb-e07-dupont-fig">
<div class="ff-head"><p class="ff-title">DuPont 三因子拆解：四家公司账面 ROE 为何拉出巨大落差</p><span class="ff-sub">净利率 × 资产周转率 × 权益乘数 ＝ ROE · 均据 SEC 最新 Form 10-K 核对</span></div>
<div class="business-exchange" aria-label="四家上市公司 DuPont 三因子拆解对照：一、Microsoft（MSFT）FY2026：净利率 40.3% 乘以资产周转率 0.48 倍再乘以权益乘数 1.75 倍，得 ROE 34.0%，高利润率驱动、杠杆偏低。二、Coca-Cola（KO）FY2025：净利率 27.3% 乘以资产周转率 0.47 倍再乘以权益乘数 3.60 倍，得 ROE 46.0%，依靠两倍于 MSFT 的财务杠杆反超账面 ROE。三、Home Depot（HD）FY2025：净利率 8.6% 乘以资产周转率 1.64 倍再乘以权益乘数 10.34 倍，得 ROE 145.5%，累计 960 亿美元库存股压薄权益造成杠杆放大。四、McDonald's（MCD）FY2025：净利率 31.9%、资产周转率 0.47 倍，但因累计 793 亿美元库存股令平均股东权益落为 −2,794 M 美元，权益乘数与 ROE 变为负值（−306.5%），指标失去解释力。">
<div class="e07-dhead"><span>公司 / 财年</span><span>净利率</span><span></span><span>资产周转率</span><span></span><span>权益乘数（杠杆）</span><span></span><span>账面 ROE</span></div>
<div class="e07-drows">
<div class="e07-drow" style="--e07-c:#23695a">
<div class="e07-dname"><strong>Microsoft（MSFT）· FY26</strong><small>平均权益 3,929 亿美元</small></div>
<div class="e07-dfac"><em>净利率</em><b>40.3%</b></div><span class="e07-op">×</span>
<div class="e07-dfac"><em>资产周转</em><b>0.48×</b></div><span class="e07-op">×</span>
<div class="e07-dfac e07-lev-ok"><em>权益乘数</em><b>1.75×</b></div><span class="e07-op">＝</span>
<div class="e07-dres"><b>34.0%</b><small>高净利率主导</small></div>
</div>
<div class="e07-drow" style="--e07-c:#a8743f">
<div class="e07-dname"><strong>Coca-Cola（KO）· FY25</strong><small>平均权益 285 亿美元</small></div>
<div class="e07-dfac"><em>净利率</em><b>27.3%</b></div><span class="e07-op">×</span>
<div class="e07-dfac"><em>资产周转</em><b>0.47×</b></div><span class="e07-op">×</span>
<div class="e07-dfac e07-lev-hi"><em>权益乘数</em><b>3.60×</b></div><span class="e07-op">＝</span>
<div class="e07-dres"><b>46.0%</b><small>杠杆抬高 ROE</small></div>
</div>
<div class="e07-drow" style="--e07-c:#b86b35">
<div class="e07-dname"><strong>Home Depot（HD）· FY25</strong><small>平均权益仅 97 亿美元</small></div>
<div class="e07-dfac"><em>净利率</em><b>8.6%</b></div><span class="e07-op">×</span>
<div class="e07-dfac"><em>资产周转</em><b>1.64×</b></div><span class="e07-op">×</span>
<div class="e07-dfac e07-lev-hi"><em>权益乘数</em><b>10.34×</b></div><span class="e07-op">＝</span>
<div class="e07-dres e07-warn"><b>145.5%</b><small>回购压薄分母</small></div>
</div>
<div class="e07-drow" style="--e07-c:#8c4a3c">
<div class="e07-dname"><strong>McDonald’s（MCD）· FY25</strong><small>平均权益 −28 亿美元</small></div>
<div class="e07-dfac"><em>净利率</em><b>31.9%</b></div><span class="e07-op">×</span>
<div class="e07-dfac"><em>资产周转</em><b>0.47×</b></div><span class="e07-op">×</span>
<div class="e07-dfac e07-lev-hi"><em>权益乘数</em><b>负权益</b></div><span class="e07-op">＝</span>
<div class="e07-dres e07-warn"><b>失真</b><small>分母为负不可比</small></div>
</div>
</div>
</div>
<figcaption>各家平均总资产与平均股东权益均取期初与期末均值；KO 归母净利润 13,107 M 美元对应归母平均权益 28,513 M 美元。橙底标出权益乘数偏高或权益为负的情形。</figcaption>
</figure>

<span data-text-versions id="nb-e07-text-dupont">放大效应来自负债与回购对分母的压缩：长期举债叠加持续回购令资产负债表上的库存股累积为大额负项，股东权益被不断压薄乃至归负，稳健利润除以极小分母便推高甚至扭曲了 ROE，Apple（AAPL）同样呈现这一特征<span data-text-detail>（据各家最新 Form 10-K，金额折合亿美元：KO 总债务 454.92 亿叠加库存股 −564.23 亿，将平均归母权益压至 285.13 亿；HD 累计库存股 −959.71 亿与总债务 557.72 亿使平均权益仅剩 97.27 亿；AAPL FY2026 单年回购 863.90 亿，4.11 倍权益乘数将 ROE 推至 142.3%；MCD 营业利润率高达 46.1%、净利润 85.63 亿，但 −793.16 亿库存股与 399.73 亿长债令期末股东权益从 −37.97 亿延续为 −17.91 亿，分母为负导致 ROE 失效）</span>。[^msft-fy26]<sup>，</sup>[^ko-fy25]<sup>，</sup>[^hd-fy25]<sup>，</sup>[^aapl-fy26]<sup>，</sup>[^mcd-fy25]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

正因如此，ROE 更适合存款与保单负债本身就是经营原料的银行和保险业——如 Michael J. Mauboussin 所言，ROE 之于金融业相当于 ROIC 之于实体企业；在非金融行业里，单看高 ROE 很容易把财务杠杆错当成经营护城河。[^mauboussin-roic]

## ROIC：剥离财务杠杆后的生意底色 {#nb-e07-roic}

比较非金融企业的生意质地，要把资本结构从分子分母同时剥离，计算**投入资本回报率**（ROIC）：[^mauboussin-roic]<sup>，</sup>[^mckinsey-roic]

\[
\text{ROIC} = \frac{\text{NOPAT}}{\text{平均投入资本}}, \qquad \text{NOPAT} = \text{EBIT} \times (1 - \text{有效税率}).
\]

<span data-text-versions id="nb-e07-text-ic">分子 **NOPAT** 只算主营息税后营业利润（按常态边际税率扣除所得税，不计债息与闲置现金利息）；分母**投入资本**（Invested Capital）衡量真正锁在经营里的净资本——从资产端看等于“净营运资本 ＋ 固定资产净值 ＋ 表内经营租赁使用权资产 ＋ 商誉与无形资产”，从资金端等价于“有息债务 ＋ 租赁负债 ＋ 总股东权益 − 超额现金及有价证券”<span data-text-detail>（两头会计恒等：成熟公司日常运营通常仅留约占年收入 2% 的运营现金，多出的超额现金不参与主营产出，不扣除会压低现金充沛企业的 ROIC；同时务必把 ASC 842 确认的经营租赁资产与负债同步纳入，避免租店或租机房的公司表面 ROIC 虚高）</span>。扣掉超额现金后，**股票回购不改变 ROIC**，因为权益减少会被超额现金减少或新增债务等额抵消，借债回购在此彻底失去放大幻觉。[^mauboussin-roic]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure e07-roic-bridge" id="nb-e07-roic-fig">
<div class="ff-head"><p class="ff-title">跨表勾稽：从投入资本与 NOPAT 算到 ROIC，再叠出账面 ROE</p><span class="ff-sub">ROIC 剥离资本结构看生意底色 · ROE 叠加借债与回购杠杆</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 185" role="img" aria-label="三步勾稽路径：分子税后营业利润 NOPAT 除以分母平均投入资本（经营侧与融资侧等价）得到 ROIC（ROIC 高于 WACC 创造价值）；再叠加借债杠杆与回购压薄权益，得到账面 ROE。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="e07-r-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="e07-r-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="16" y="20" width="212" height="66" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="122" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">分子：NOPAT</text>
  <text x="122" y="70" text-anchor="middle" font-size="12" fill="#3c4c44">EBIT × (1 − 有效税率)</text>
  <rect x="16" y="100" width="212" height="66" rx="9" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.3"/>
  <text x="122" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">分母：投入资本</text>
  <text x="122" y="150" text-anchor="middle" font-size="12" fill="#5e6d65">债 ＋ 权益 − 超额现金</text>
  <line x1="228" y1="93" x2="274" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#e07-r-s)"/>
  <text x="251" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">相除</text>
  <rect x="280" y="34" width="176" height="118" rx="10" fill="#23695a"/>
  <text x="368" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#ffffff">ROIC</text>
  <text x="368" y="96" text-anchor="middle" font-size="12.5" fill="#e5efe9">剥离借债与回购</text>
  <text x="368" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#f5e6d3">＞ WACC 创造价值</text>
  <line x1="456" y1="93" x2="522" y2="93" stroke="#a8743f" stroke-width="2" marker-end="url(#e07-r-a)"/>
  <text x="489" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">＋ 杠杆</text>
  <rect x="528" y="34" width="176" height="118" rx="10" fill="#fcf8f3" stroke="#dfb98d" stroke-width="1.4"/>
  <text x="616" y="66" text-anchor="middle" font-size="18" font-weight="700" fill="#8f6033">账面 ROE</text>
  <text x="616" y="96" text-anchor="middle" font-size="12.5" fill="#3c4c44">净利 ÷ 平均权益</text>
  <text x="616" y="122" text-anchor="middle" font-size="12" fill="#b5483a">高杠杆／负权益失真</text>
</svg>
</div>
<figcaption>经营侧（净营运资本 ＋ 固定资产 ＋ 商誉无形）与融资侧（有息债务 ＋ 权益 − 超额现金）等价；举债回购只改写右侧 ROE，不改变 ROIC。</figcaption>
</figure>

分母还要切出**含商誉**与**不含商誉**两种口径：[^mckinsey-roic] 保留商誉给管理层历次并购算总账，扣掉商誉则检验原厂内生业务的资本效率。放进这套标尺，四家公司的排序立刻反转：

<figure class="flow-figure e07-reversal" id="nb-e07-reversal-fig">
<div class="ff-head"><p class="ff-title">含商誉 ROIC 与账面 ROE 的排名反转（四家公司 10-K 实证）</p><span class="ff-sub">绿条为含商誉 ROIC（剥离杠杆）· 琥珀条为账面 ROE（含杠杆与回购）</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 215" role="img" aria-label="四家公司含商誉 ROIC 到账面 ROE 排名反转：MSFT ROIC 35.2% 居首而 ROE 34.0%；KO ROIC 18.5% 靠 3.6 倍杠杆放大至 ROE 46.0%；HD ROIC 24.7% 靠回购压薄权益飙至 ROE 145.5%；MCD ROIC 27.1% 因负权益令 ROE 失效。" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="28" font-size="12.5" font-weight="700" fill="#5e6d65">公司</text>
  <text x="128" y="28" font-size="12.5" font-weight="700" fill="#23695a">含商誉 ROIC</text>
  <text x="364" y="28" font-size="12.5" font-weight="700" fill="#8f6033">账面 ROE</text>
  <line x1="20" y1="38" x2="700" y2="38" stroke="#dfe5dc"/>
  <text x="20" y="72" font-size="13.5" font-weight="700" fill="#22392f">MSFT FY26</text>
  <rect x="128" y="56" width="120" height="20" rx="4" fill="#23695a"/>
  <text x="258" y="72" font-size="13" font-weight="700" fill="#23695a">35.2%</text>
  <rect x="364" y="56" width="116" height="20" rx="4" fill="#6b9f8c"/>
  <text x="490" y="72" font-size="13" font-weight="700" fill="#22392f">34.0%（净现金低杠杆）</text>
  <text x="20" y="116" font-size="13.5" font-weight="700" fill="#22392f">KO FY25</text>
  <rect x="128" y="100" width="63" height="20" rx="4" fill="#23695a"/>
  <text x="201" y="116" font-size="13" font-weight="700" fill="#23695a">18.5%</text>
  <rect x="364" y="100" width="156" height="20" rx="4" fill="#a8743f"/>
  <text x="530" y="116" font-size="13" font-weight="700" fill="#8f6033">46.0%（3.6× 杠杆反超）</text>
  <text x="20" y="160" font-size="13.5" font-weight="700" fill="#22392f">HD FY25</text>
  <rect x="128" y="144" width="84" height="20" rx="4" fill="#23695a"/>
  <text x="222" y="160" font-size="13" font-weight="700" fill="#23695a">24.7%</text>
  <rect x="364" y="144" width="170" height="20" rx="4" fill="#b5483a"/>
  <path d="M510 142 L516 166 M518 142 L524 166" stroke="#ffffff" stroke-width="2.2"/>
  <text x="544" y="160" font-size="13" font-weight="700" fill="#b5483a">145.5%（回购压薄）</text>
  <text x="20" y="202" font-size="13.5" font-weight="700" fill="#22392f">MCD FY25</text>
  <rect x="128" y="186" width="92" height="20" rx="4" fill="#23695a"/>
  <text x="230" y="202" font-size="13" font-weight="700" fill="#23695a">27.1%</text>
  <rect x="364" y="186" width="170" height="20" rx="4" fill="#faeae7" stroke="#b5483a" stroke-dasharray="4 3"/>
  <text x="449" y="201" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">负权益失效</text>
</svg>
</div>
<figcaption>不含商誉 ROIC：MSFT 53.1%、HD 36.6%、MCD 29.7%、KO 25.5%。比较实体公司质地须先剥离杠杆看 ROIC。</figcaption>
</figure>

<span data-text-versions id="nb-e07-text-roic">剥掉财务杠杆后，MSFT 的含商誉 ROIC 接近 KO 两倍，MCD 也显出特许加盟生意的真实回报；HD 公司口径 ROIC 从 FY2023 的 36.7% 回落至 FY2025 的 25.7%，根源在于收购 SRS 与 GMS 新增了大额商誉，剔除商誉后原厂内生回报仍达 36.6%，双口径把外延并购账与原厂经营账清楚分开<span data-text-detail>（统一融资侧口径折算为亿美元：MSFT FY2026 有效税率 19.40%、NOPAT 1,251.27 亿，平均投入资本 3,550.87 亿［含商誉 1,195.80 亿］；KO FY2025 有效税率 17.88%、NOPAT 113.01 亿，平均投入资本 610.92 亿［含商誉 168.15 亿，若再扣除 129 亿无限期商标则达 36.0%］；HD FY2025 有效税率 23.90%、NOPAT 158.97 亿，期末现金 13.89 亿低于年收入的 2% 故无超额现金扣减，平均投入资本 643.04 亿；MCD FY2025 有效税率 21.42%、NOPAT 97.39 亿，平均投入资本 360.03 亿［若并入 142 亿经营租赁负债则 ROIC 约为 19%–20%］。此外需留意两类会计边界：高研发与品牌费用当期费用化对 ROIC 具有阶段性双向扭曲：在**成熟期**会因缩小投入资本分母而抬高表观 ROIC，但在**高速成长期**却会因压扁当期 NOPAT 分子而令表观 ROIC 偏低甚至转负；AAPL FY2026 因 1,484 亿应付及流动负债形成大额负营运资本，将投入资本压至 566 亿、表观 ROIC 推高至 230% 以上，实务中需结合自由现金流交叉判断）</span>。[^hd-fy25]<sup>，</sup>[^mcd-fy25]<sup>，</sup>[^mauboussin-roic]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

用 ROIC 减去**加权平均资本成本**（WACC），即得到**经济利润** \((\text{ROIC} - \text{WACC}) \times \text{投入资本}\)。按 Mauboussin 的“一美元测试”，若资本成本为 8%，把 10,000 美元投进年赚 500 美元（ROIC 5%）的项目只值 6,250 美元，越扩产越毁灭价值；年赚 800 美元仅打平成本；只有年赚 1,100 美元（11%）以上，扩产增长才真正增厚股东财富。[^mauboussin-roic]

## ROIIC：存量护城河与未来复利跑道 {#nb-e07-roiic}

存量 ROIC 反映历史平均回报，股价定价的却是未来增量现金流，衡量新钱投出去的效率要看**增量投入资本回报率**（ROIIC）：[^mauboussin-roic]

\[
\text{ROIIC} = \frac{\Delta \text{NOPAT}}{\Delta \text{投入资本}}.
\]

<span data-text-versions id="nb-e07-text-roiic-lag">建厂、扩算力或并购会在当年先垫高分母，新增盈利往往滞后一至三年才逐步释放。Mauboussin 因此建议采用 **3 至 5 年滚动窗口**，并将投入资本变动向前平移一年对齐建设时滞<span data-text-detail>（即用第 3 年减第 0 年的 NOPAT 增量，除以第 2 年减第 −1 年的投入资本增量，使先期资本开支与爬坡后的盈利窗口匹配）</span>，再乘以利润再投资率即可估算内生复利增速。[^mauboussin-roic]<sup>，</sup>[^mauboussin-capalloc]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

使用 ROIIC 时必须防备一个极易算错的归因陷阱：**存量业务波动污染**。如果某公司过去三年几乎没新增多少资本（分母 \(\Delta \text{投入资本}\) 很小），但恰好赶上存量老业务全线提价或行业景气从低谷反弹，分子 \(\Delta \text{NOPAT}\) 大幅跳升就会算出 80% 甚至 150% 的虚高 ROIIC——这笔增量利润其实来自老盘子顺风，并不能推导出“再投一笔新钱也能赚 80%”。另有一条针对轻资产成长股的口径边界：当软件、AI 或订阅企业的新增投资主要以当期费用化的研发与获客支出（`ΔR&D + ΔS&M`）体现、同时高递延收入又令账面 `Δ投入资本` 接近零甚至为负时，资产负债表口径的 `ΔNOPAT / Δ投入资本` 会失去意义，应补充**增量毛利对照增量研发获客投入**或**研发资本化还原口径**交叉校验。因此检验 ROIIC 时，要先把存量业务维持常态利润率后的自然贡献扣掉，再核算真正由新增产能、新店或并购带来的增量回报；连续并购体还要在分母中保留商誉全额（不可剔除商誉算“有形 ROIC”自欺欺人——如 Kraft Heinz 在 FY2018 一次性计提 154 亿美元第四季度商誉与商标减值，正是收购溢价透支真实回报后的延迟清算[^khc-10k-18]）。

<figure class="flow-figure e07-metrics-map" id="nb-e07-metrics-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">ROE、ROIC 与 ROIIC 判别图谱：定义、适用场景与陷阱</p><div class="ff-switch" role="group" aria-label="切换指标" hidden><button type="button" data-ff-view-choice="roe" aria-pressed="true">ROE · 股东账面</button><button type="button" data-ff-view-choice="roic" aria-pressed="false">ROIC · 存量底色</button><button type="button" data-ff-view-choice="roiic" aria-pressed="false">ROIIC · 增量跑道</button></div></div>
<div class="business-exchange" aria-label="ROE、ROIC 与 ROIIC 判别对照：ROE 适用金融业与低杠杆公司，警惕回购压负权益；ROIC 适用横向比实体护城河，须扣超额现金与辨商誉；ROIIC 用 3–5 年滚动窗口衡量新钱复利跑道，结合再投资率决定长期复利增速。">
<div data-ff-only="roe" class="e07-mcard" style="--e07-c:#a8743f">
<div class="e07-mhead"><strong>ROE · 净资产收益率</strong><small>股东账面资本的最终回报</small></div>
<div class="e07-mformula">归母净利润 ÷ 平均股东权益</div>
<div class="e07-mitem"><b>适用场景</b>银行、保险等以负债为经营原料的金融业；低杠杆企业的股东账面回报核验。</div>
<div class="e07-mitem e07-mwarn"><b>核心陷阱</b>举债与持续回购会压薄甚至压负净资产，把财务杠杆伪装成经营能力（如 HD 145.5%、MCD 负权益失效）。</div>
</div>
<div data-ff-only="roic" hidden class="e07-mcard" style="--e07-c:#23695a">
<div class="e07-mhead"><strong>ROIC · 投入资本回报率</strong><small>剥离杠杆后的存量生意底色</small></div>
<div class="e07-mformula">NOPAT ÷ 平均投入资本</div>
<div class="e07-mitem"><b>适用场景</b>跨公司横向比较非金融实体护城河；对照 WACC 判定增长创造还是毁灭价值（MSFT 35.2% vs KO 18.5%）。</div>
<div class="e07-mitem e07-mwarn"><b>核心陷阱</b>不适用于银行保险；未剔除超额现金、忽视商誉或极端负营运资本会扭曲可比性。</div>
</div>
<div data-ff-only="roiic" hidden class="e07-mcard" style="--e07-c:#3b6e8c">
<div class="e07-mhead"><strong>ROIIC · 增量投入资本回报</strong><small>衡量新钱的边际复利跑道</small></div>
<div class="e07-mformula">ΔNOPAT ÷ Δ投入资本（3–5 年滚动）</div>
<div class="e07-mitem"><b>适用场景</b>区分现金牛与复利扩产机器（KO 22.1% 跑道窄；MSFT 滞后三年 29.3%）。</div>
<div class="e07-mitem e07-mwarn"><b>核心陷阱</b>单年数字受并购与重资产建设时滞噪音干扰极大，必须结合 3–5 年窗口与 WACC。</div>
</div>
<div class="e07-mfoot">复利公式：<strong>内在价值长期复利增速 ≈ 再投资率 × ROIIC</strong>（仅当 ROIIC ＞ WACC 时，提高再投资率才增厚每股价值）</div>
</div>
<figcaption>点击切换三把回报尺子。实务宜三指标联读：DuPont 查杠杆，ROIC 看存量质地，3–5 年滚动 ROIIC 看未来跑道。</figcaption>
</figure>

1994 年 Charlie Munger 指出，长期持有一只股票的年化回报终会向企业自身的资本回报率靠拢——前提是企业既拥有高存量回报，又具备持续把增量利润按高回报投出去的跑道。[^munger-1994] <span data-text-versions id="nb-e07-text-roiic-calc">按存量 ROIC 与增量 ROIIC 的组合，高盈利企业会分化出三种典型形态<span data-text-detail>（三年滚动测算，单位亿美元：KO 从 FY2022 到 FY2025 NOPAT 由 89.35 亿增至 113.01 亿，投入资本由 542.04 亿增至 649.20 亿，对应 ROIIC 约 22.1%；MSFT 从 FY2023 到 FY2026 NOPAT 由 717.23 亿增至 1,251.27 亿［净增 534.04 亿］，按滞后一年投入资本增量 1,821.68 亿测算 ROIIC 为 29.3%，按同期投入资本增量 2,660.39 亿测算则为 20.1%）</span>：<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

- **窄跑道现金牛**：KO 边际回报稳健但行业销量空间有限，资本开支仅占收入 4.4%，遂将 87.79 亿美元用于现金分红。[^ko-fy25]<sup>，</sup>[^ko-fy23]
- **宽跑道扩产型**：MSFT 云业务滞后三年 ROIIC 达 29.3%，FY2026 单年资本开支跃升至 1,159.48 亿美元使同期口径回落至 20.1%，估值分歧集中在新算力回报能否持续跨过 WACC。[^msft-fy26]<sup>，</sup>[^msft-fy23]
- **增量失血陷阱**：存量业务 ROIC 高达 30%，管理层却将新增现金投入回报仅 5% 的跨界扩张；存量均值短期依然体面，滚动 ROIIC 则会率先亮起红灯。[^mckinsey-roic]

## 资本配置的五条出路、回购价格与管理层激励 {#nb-e07-allocation-incentives}

留存自由现金流交到管理层手里共有五条出路。Warren Buffett 在 2012 年股东信中概括过配置次序：先满足主业回报高于资本成本的内生扩张，剩余资金在并购、还债、回购与分红之间横向比价，流向风险调整后最能增厚每股内在价值的去处：[^berkshire-2012]<sup>，</sup>[^mauboussin-capalloc]

<figure class="flow-figure e07-alloc-tree" id="nb-e07-alloc-tree-fig">
<div class="ff-head"><p class="ff-title">1 美元留存自由现金流的五条出路：增厚还是毁灭每股价值</p><span class="ff-sub">统一标尺：风险调整后的每股长期内在价值变化</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 225" role="img" aria-label="留存自由现金流的五条出路增厚与毁灭条件对照：一、内生再投资：ROIIC 高于 WACC 加速复利，低于则越扩越亏；二、外部并购：全价含商誉回报超 WACC 增厚，高溢价并购拉低 ROIC；三、偿还债务：高息或近债墙优先止血，过度去杠杆浪费效率；四、股票回购：折价低于内在价值增厚，高估追买或仅抵 SBC 则转移价值；五、现金分红：跑道耗尽还钱避囤积，错失高 ROIIC 扩张则伤复利。" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="26" font-size="12.5" font-weight="700" fill="#5e6d65">资金出路</text>
  <text x="176" y="26" font-size="12.5" font-weight="700" fill="#23695a">增厚每股价值</text>
  <text x="454" y="26" font-size="12.5" font-weight="700" fill="#b5483a">毁灭每股价值</text>
  <line x1="20" y1="36" x2="700" y2="36" stroke="#dfe5dc"/>
  <text x="20" y="66" font-size="13.5" font-weight="700" fill="#22392f">① 内生再投资</text>
  <text x="176" y="66" font-size="13" fill="#23695a">ROIIC ＞ WACC · 免溢价复利</text>
  <text x="454" y="66" font-size="13" fill="#8f6033">ROIIC ＜ WACC · 越扩越亏</text>
  <line x1="20" y1="80" x2="700" y2="80" stroke="#eef1ec"/>
  <text x="20" y="106" font-size="13.5" font-weight="700" fill="#22392f">② 外部并购</text>
  <text x="176" y="106" font-size="13" fill="#23695a">含商誉全价回报超 WACC</text>
  <text x="454" y="106" font-size="13" fill="#8f6033">溢价买低回报 · EPS 幻觉</text>
  <line x1="20" y1="120" x2="700" y2="120" stroke="#eef1ec"/>
  <text x="20" y="146" font-size="13.5" font-weight="700" fill="#22392f">③ 偿还债务</text>
  <text x="176" y="146" font-size="13" fill="#23695a">高息或临近债墙优先止血</text>
  <text x="454" y="146" font-size="13" fill="#8f6033">过度闲置低息现金失效率</text>
  <line x1="20" y1="160" x2="700" y2="160" stroke="#eef1ec"/>
  <text x="20" y="186" font-size="13.5" font-weight="700" fill="#22392f">④ 股票回购</text>
  <text x="176" y="186" font-size="13" fill="#23695a">买价低于内在价值折价注销</text>
  <text x="454" y="186" font-size="13" fill="#8f6033">高估追买或仅抵 SBC 摊薄</text>
  <line x1="20" y1="200" x2="700" y2="200" stroke="#eef1ec"/>
  <text x="20" y="220" font-size="13.5" font-weight="700" fill="#22392f">⑤ 现金分红</text>
  <text x="176" y="220" font-size="13" fill="#23695a">跑道耗尽还股东、防低效囤钱</text>
  <text x="454" y="220" font-size="13" fill="#8f6033">过早刚性派息挤占高回报扩张</text>
</svg>
</div>
<figcaption>资本配置没有固定套路：高回报跑道充足时优先内生再投资，跑道收窄或负债偏高时转向降债、分红或折价回购。</figcaption>
</figure>

并购与偿债藏着两处常见误区：McKinsey 的实证指出，只要被收购标的的盈利盖过举债税后利息，哪怕全价投资回报率低于 WACC、实质毁灭价值，首年每股收益（EPS）账面上照样会显示“增厚”。[^mckinsey-roic] 溢价并购推高负债后主动停掉回购优先降杠杆，反而更能守住信用底线——HD 收购 SRS 后便暂停股票回购，仅保留 36.79 亿美元资本开支与 91.52 亿美元分红。[^hd-fy25]

分红与回购对每股价值的改写并不对称：调查显示逾六成 CFO 宁可放弃好项目也不愿削减刚性股息[^mauboussin-capalloc]；股票回购虽更灵活，成败却完全取决于买入价与每股内在价值的对比（详见[《股东回报：分红、回购与增发》](/zh/notebook/shareholder-returns-buybacks-issuance/)）。[^berkshire-2012] 假设一家公司拥有 900 美元经营资产与 100 美元现金、共 10 股（每股内在价值 100 美元）：拿 100 美元现金按 75 美元折价回购注销 1.333 股，留存每股价值升至 103.85 美元（+3.8%）；若按 140 美元高价追买，仅注销 0.714 股，留存每股价值反而跌至 96.92 美元（−3.1%）。这套价格纪律同样适用于反向动作——当高成长企业面临远超内生现金流的高 ROIIC 扩张机会，或股价显著高于内在价值时，主动股权增发或发行低息可转债既能以更低稀释筹足弹药，又能避免债务违约壁垒（具体算术见[《股东回报：分红、回购与增发》](/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-price)）。

<span data-text-versions id="nb-e07-text-incentives">管理层为何偏离最优配置，答案往往写在股东大会委托书（Form DEF 14A）的薪酬考核表里：奖金若只挂钩营收规模或调整后 EBITDA，极易诱发冲规模的低效并购；当长期绩效股像 HD 那样把 50% 权重绑定三年平均 ROIC，或像 KO 那样纳入三年累计自由现金流，更能约束盲目低效并购；但仍须防备指标异化（Goodhart 定律）——成熟现金牛适用 FCF 与平均 ROIC 考核，若硬套到成长期或高存量回报公司，反而会诱发为冲三年 FCF 削减长期研发与品牌投入（类似前文 KHC 的教训），或因怕拉低存量平均 ROIC 而拒绝回报高于 WACC 的优质扩张项目（改用经济利润增量考核更能避免此弊）<span data-text-detail>（据 FW Cook 对美股前 250 家大公司长期激励的统计，采用相对股东总回报 TSR 的占 73%、利润指标占 53%，而挂钩 ROIC 等资本效率指标的仅占 34%、现金流指标占 16%。HD 2026 DEF 14A 披露 FY2023–FY2025 平均 ROIC 目标为 39.2%、实际完成 37.4%，绩效股最终按 70.1% 折减兑现；KO 2025–2027 期绩效股则挂钩三年累计 358 亿美元自由现金流目标）</span>。[^hd-def14a]<sup>，</sup>[^ko-def14a]<sup>，</sup>[^mauboussin-capalloc]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-e07-text-sbc">最后还要结合[《股票的类型、发行与交易形式》](/zh/notebook/stock-types-issuance-trading/)，将股票回购与股权激励（SBC）放在一起核对**期末净股数**：MSFT FY2026 斥资 222.71 亿美元回购，但大半用于抵消 124.05 亿美元 SBC 新发股份，全年稀释股数仅微降 0.16%；AAPL 同年回购 863.90 亿美元远超 137.89 亿美元 SBC，期末流通股本净缩减 1.63%，真正提高了每一股背后的权益份额<span data-text-detail>（2024 年标普成分股 SBC 总额达 3,140 亿美元，对照约 1.1 万亿美元总回购。按 FY2026 年报股数表核对：MSFT 加权稀释股数由 74.65 亿股微降至 74.53 亿股；AAPL 期末实际流通股数则由 147.73 亿股净减至 145.32 亿股）</span>。[^mauboussin-capalloc]<sup>，</sup>[^msft-fy26]<sup>，</sup>[^aapl-fy26]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure e07-roic-lab" id="nb-e07-roic-lab" data-e07-roic>
<div class="ff-head"><p class="ff-title">ROE / ROIC / ROIIC 与五年资本配置推演器</p><span class="ff-sub">期初投入资本 100 美元/股 · 税后债务利率 4.5% · 资本成本 WACC 8.0%</span></div>
<div class="e07-controls" hidden>
<div class="e07-presets">
<button type="button" data-e07-preset="cashcow" aria-pressed="false">① 轻资产高 ROIC 现金牛</button>
<button type="button" data-e07-preset="compounder" aria-pressed="true">② 高 ROIIC 扩产复利型</button>
<button type="button" data-e07-preset="levered" aria-pressed="false">③ 借债拉高 ROE 但 ROIC 平庸型</button>
</div>
<div class="e07-sliders">
<div class="e07-sbox">
<div class="e07-shead"><label for="e07-sl-lev">财务杠杆（债务/权益）</label><output for="e07-sl-lev" data-e07-out="lev">0.2×</output></div>
<input id="e07-sl-lev" type="range" min="0" max="4" step="0.2" value="0.2" data-e07-input="lev" aria-valuetext="0.2 倍（债务 / 权益）" disabled>
</div>
<div class="e07-sbox">
<div class="e07-shead"><label for="e07-sl-reinv">利润再投资率</label><output for="e07-sl-reinv" data-e07-out="reinv">70%</output></div>
<input id="e07-sl-reinv" type="range" min="0" max="90" step="5" value="70" data-e07-input="reinv" aria-valuetext="70%" disabled>
</div>
<div class="e07-sbox">
<div class="e07-shead"><label for="e07-sl-roiic">增量回报率 ROIIC</label><output for="e07-sl-roiic" data-e07-out="roiic">28%</output></div>
<input id="e07-sl-roiic" type="range" min="4" max="35" step="1" value="28" data-e07-input="roiic" aria-valuetext="28%" disabled>
</div>
</div>
</div>
<div class="e07-stage business-exchange" aria-label="互动推演器默认展示高 ROIIC 扩产复利型设定（期初投入资本 100 美元/股、存量 ROIC 25.0%、债务权益比 0.2 倍、再投资率 70%、增量 ROIIC 28.0%）：左侧显示账面 ROE 29.1%、存量 ROIC 25.0%（杠杆放大仅 +4.1 个百分点）、增量 ROIIC 28.0%（高出 8.0% 资本成本 +20.0 个百分点），第 5 年末总 ROIC 升至 26.7%。右侧展示第 0 年至第 5 年每股 NOPAT 从 25.0 复利增至 61.2 美元（隐含年增速 19.6%），其中每期 30% 为当期可分配每股 FCF（第 0 年 7.5 升至第 5 年 18.4 美元，5 年累计 66.2 美元）、70% 留存再投资，策略较零增长净增厚内在价值 +83.0%。另外两套预设分别为轻资产高 ROIC 现金牛（ROIC 24%、杠杆 1.0 倍致 ROE 43.5%、再投资 20%、ROIIC 18%、5 年累计 FCF 106.9 美元）与借债拉高 ROE 但 ROIC 平庸型（ROIC 10%、杠杆 3.0 倍致 ROE 26.5%、再投资 60%、ROIIC 6% 低于 WACC，策略净毁灭价值 −4.6%）。">
<div class="e07-panel">
<div>
<div class="e07-phead"><strong>回报率落差仪表</strong><span>竖线 ＝ 8.0% WACC</span></div>
<div class="e07-gauge-list">
<div class="e07-gitem"><div class="e07-gmeta"><span>账面 ROE（含杠杆）</span><strong data-e07-out="roe-val">29.1%</strong></div><div class="e07-gtrack"><div class="e07-gfill e07-gfill-roe" data-e07-bar="roe" style="--w:48.5%"></div><i class="e07-wacc-pin" aria-hidden="true"></i></div></div>
<div class="e07-gitem"><div class="e07-gmeta"><span>期初存量 ROIC（去杠杆）</span><strong data-e07-out="roic-val">25.0%</strong></div><div class="e07-gtrack"><div class="e07-gfill e07-gfill-roic" data-e07-bar="roic" style="--w:41.7%"></div><i class="e07-wacc-pin" aria-hidden="true"></i></div></div>
<div class="e07-gitem"><div class="e07-gmeta"><span>增量回报率 ROIIC</span><strong data-e07-out="roiic-val">28.0%</strong></div><div class="e07-gtrack"><div class="e07-gfill e07-gfill-roiic" data-e07-bar="roiic" style="--w:46.7%"></div><i class="e07-wacc-pin" aria-hidden="true"></i></div></div>
</div>
</div>
<div class="e07-kpis">
<div class="e07-kpi"><span>杠杆放大</span><strong data-e07-out="lev-gap">+4.1 pp</strong></div>
<div class="e07-kpi"><span>ROIIC − WACC</span><strong class="e07-pos" data-e07-out="wacc-spread">+20.0 pp</strong></div>
<div class="e07-kpi"><span>第 5 年 ROIC</span><strong data-e07-out="roic5">26.7%</strong></div>
</div>
</div>
<div class="e07-panel">
<div>
<div class="e07-phead"><strong>五年期每股盈利与自由现金流路径</strong><span>单位：美元 / 股</span></div>
<div class="e07-bars-wrap">
<div class="e07-col" data-e07-yr="0"><span class="e07-col-val">25.0</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:28.6%"></div><div class="e07-seg-fcf" style="height:12.3%"></div></div><span class="e07-col-yr">Y0</span></div>
<div class="e07-col" data-e07-yr="1"><span class="e07-col-val">29.9</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:34.2%"></div><div class="e07-seg-fcf" style="height:14.7%"></div></div><span class="e07-col-yr">Y1</span></div>
<div class="e07-col" data-e07-yr="2"><span class="e07-col-val">35.8</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:40.9%"></div><div class="e07-seg-fcf" style="height:17.5%"></div></div><span class="e07-col-yr">Y2</span></div>
<div class="e07-col" data-e07-yr="3"><span class="e07-col-val">42.8</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:48.9%"></div><div class="e07-seg-fcf" style="height:21.0%"></div></div><span class="e07-col-yr">Y3</span></div>
<div class="e07-col" data-e07-yr="4"><span class="e07-col-val">51.2</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:58.5%"></div><div class="e07-seg-fcf" style="height:25.1%"></div></div><span class="e07-col-yr">Y4</span></div>
<div class="e07-col" data-e07-yr="5"><span class="e07-col-val">61.2</span><div class="e07-col-stack"><div class="e07-seg-reinv" style="height:70.0%"></div><div class="e07-seg-fcf" style="height:30.0%"></div></div><span class="e07-col-yr">Y5</span></div>
</div>
<div class="e07-blegend"><div class="e07-bleg-keys"><span class="e07-bk-fcf">当期可分配 FCF</span><span class="e07-bk-reinv">留存再投资</span></div><span>柱顶数字 ＝ 每股 NOPAT</span></div>
</div>
<div class="e07-kpis">
<div class="e07-kpi"><span>复利增速 g</span><strong data-e07-out="growth-g">19.6%/年</strong></div>
<div class="e07-kpi"><span>5 年累计 FCF</span><strong data-e07-out="cum-fcf">66.2 美元</strong></div>
<div class="e07-kpi"><span>较零增长价值</span><strong class="e07-pos" data-e07-out="val-lift">+83.0%</strong></div>
</div>
</div>
</div>
<p class="e07-note" data-e07-note aria-live="polite">高复利扩产：将 70% 利润投入 28% 的增量跑道（超资本成本 +20.0 pp），每股盈利能力以 19.6%/年复利增至第 5 年 61.2 美元/股，当期 FCF 由 7.5 升至 18.4 美元/股，策略净增厚价值 +83.0%。</p>
<figcaption>杠杆恒等式：ROE ＝ ROIC ＋（债务 ÷ 权益）×（ROIC − 税后债务利率）。把预设切到“③ 借债拉高 ROE 但 ROIC 平庸型”后，试着拖动“财务杠杆”与“利润再投资率”，可以直观看到加杠杆只抬高 ROE、不增加一分经营现金流，而把低回报再投资率降到 0% 反而止住价值毁灭。</figcaption>
</figure>

到这里，从三表勾稽、营运资本、盈利质量到回报指标与资本配置已全盘合拢。如何把这份历史体检转成未来路径判断与赔率取舍，接下来进入卷五，先从[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)立住证据与报价的防火墙，再沿[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)展开未来经营推演。

<script src="/notebook/capital-allocation/ui.js?v=20261202a" defer></script>

[^mauboussin-roic]: Michael J. Mauboussin & Dan Callahan，[Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf)，Morgan Stanley Counterpoint Global Insights，2022-10-06。
[^mauboussin-capalloc]: Michael J. Mauboussin & Dan Callahan，[Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf)，Morgan Stanley Counterpoint Global Insights，2025-11-05。
[^mckinsey-roic]: McKinsey & Company，[Merger valuation: Time to jettison EPS](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps) 与 [Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/why-bad-multiples-happen-to-good-companies)，含商誉与不含商誉 ROIC 及并购 EPS 增厚幻觉分析。
[^munger-1994]: Charlie Munger，*A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business*（1994，USC Business School），引文核对见 [RBC BlueBay 研究引录](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf)。
[^berkshire-2012]: Warren Buffett，[Berkshire Hathaway 2012 Shareholder Letter（Dividends 节）](https://www.berkshirehathaway.com/letters/2012ltr.pdf)，资本配置排序与低于内在价值回购原则。
[^msft-fy26]: Microsoft Corporation，[FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm)与 [FY2026 EX-99.1](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm)，2026-07-29 提交。
[^msft-fy23]: Microsoft Corporation，[FY2023 Form 10-K（截至 2023-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/msft-20230630.htm)，用于 FY2022—FY2026 投入资本与三年滚动 ROIIC 核对。
[^ko-fy25]: The Coca-Cola Company，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm)与 [FY2025 EX-99.1](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm)，2026-02-20 提交。
[^ko-fy23]: The Coca-Cola Company，[FY2023 Form 10-K（截至 2023-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000002134424000009/ko-20231231.htm)，用于 FY2022—FY2025 三年滚动 ROIIC 核对。
[^hd-fy25]: The Home Depot, Inc.，[FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm)，2026-03-18 提交，Item 7 ROIC 调节表、资本配置政策与 Item 8 经审计财报。
[^hd-def14a]: The Home Depot, Inc.，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/354950/000035495026000090/hd-20260406.htm)，2026-04-07 提交，Performance Shares 三年平均 ROIC 权重（50%）与 FY2023—FY2025 实际兑现（70.1%）。
[^mcd-fy25]: McDonald’s Corporation，[FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm)，2026-02-24 提交，利润表、负股东权益资产负债表与库存股披露。
[^aapl-fy26]: Apple Inc.，[FY2026 Form 10-K（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)，2026-11-03 提交，净利润、股东权益、股票回购、SBC 费用与期末流通股变动。
[^ko-def14a]: The Coca-Cola Company，[2026 Form DEF 14A](https://www.sec.gov/Archives/edgar/data/21344/000110465926028215/ko-20260429xdef14a.htm)，2026-03-16 提交，2025—2027 周期 PSU 业绩指标与三年累计自由现金流目标（358 亿美元）。

[^khc-10k-18]: The Kraft Heinz Company，[FY2018 Form 10-K（截至 2018-12-29）](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/0001637459-19-000049-index.htm)，2019-06-07 提交，Item 7 与 Note 10 商誉与无形资产减值披露。


## Sources
- [The Coca-Cola Company：FY2025 全年业绩与 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000162828026006642/a2025q4earningsreleaseex-9.htm): Coca-Cola 2025 财年（截至 2025 年 12 月 31 日，Form 10-K 于 2026 年 2 月 20 日提交）三张主表：净营业收入 47,941 M 美元、营业利润 13,762 M 美元、合并净利润 13,137 M 美元（归属股东 13,107）；因支付 6,069 M 美元 fairlife 或有对价尾款，GAAP 经营现金流为 7,408 M 美元，资本开支 −2,112 M 美元，现金股息 −8,779 M 美元；期末总资产 104,816、总负债 70,541、总权益 34,275。
- [Microsoft Corporation：FY2026 Q4 及全财年业绩公告与 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323632/msft-ex99_1.htm): Microsoft 2026 年 7 月 29 日披露之 2026 财年（截至 2026 年 6 月 30 日）三张主表：总收入 331,839 M 美元、营业利润 155,237 M 美元、净利润 133,749 M 美元；经营现金流 182,935 M 美元、固定资产资本开支 −115,948 M 美元、投资现金流 −139,500 M 美元、融资现金流 −52,546 M 美元；期末总资产 758,376 M 美元（固定资产净值 313,076、现金及等价物 20,935）、总负债 315,989、股东权益 442,387。
- [Apple Inc.：FY2026 Form 10-K（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm): Apple 2026 财年年报（2026 年 11 月 3 日提交 SEC）：总净销售 478,834 M 美元、营业利润 158,063、净利润 132,175（稀释 EPS 8.98 美元）；期末总资产 404,548（上财年 359,241）、总债务 80,111（上财年 98,657）、现金与有价证券合计 136,935（上财年 132,420）、股东权益 112,093（上财年 73,733），账面 ROE 达 142.3%；全年现金回购 86,390、派息 15,721、CapEx 仅 9,041、股权激励费用 13,789 M 美元，期末流通股由 14,773 百万股净减至 14,532 百万股。
- [The Home Depot, Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/354950/000035495026000090/hd-20260406.htm): Home Depot 2026 年高管薪酬委托书（2026 年 4 月 7 日提交 SEC）：长期绩效股（Performance Shares）由三年平均 ROIC（权重 50%）与三年平均营业利润（权重 50%）等权决定；FY2023—FY2025 考核周期三年平均 ROIC 目标 39.2%、实际达成 37.4%，营业利润实际 211.5 亿美元低于目标 228.4 亿美元，最终绩效股兑现比例折减至 70.1%。
- [The Home Depot, Inc.：FY2025 Form 10-K（截至 2026-02-01）](https://www.sec.gov/Archives/edgar/data/354950/000162828026019436/hd-20260201.htm): Home Depot 2025 财年年报（2026 年 3 月 18 日提交 SEC）：净销售额 164,683 M 美元、营业利润 20,890、税前利润 18,602、所得税 4,446、净利润 14,156；期末总资产 105,095（上财年 96,119）、商誉 22,344（上财年 19,475）、现金 1,389（上财年 1,659）、总债务 55,772（上财年 53,383）、库存股 −95,971、股东权益 12,813（上财年 6,640）；Item 7 披露公司口径 NOPAT 15,897 与 ROIC 25.7%（FY24 为 31.3%、FY23 为 36.7%），并披露因 SRS 与 GMS 并购暂停回购（FY25 回购 0、派息 9,152、CapEx 3,679）优先减债。
- [The Coca-Cola Company：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/21344/000110465926028215/ko-20260429xdef14a.htm): Coca-Cola 2026 年委托书（2026 年 3 月 16 日提交 SEC）：2025—2027 周期高管绩效股单元（PSU）由净营业收入增速、EPS 增速与三年累计自由现金流（目标 358 亿美元）三项等权决定，并叠加相对总股东回报（TSR）调节系数。
- [The Coca-Cola Company：FY2023 Form 10-K（截至 2023-12-31）](https://www.sec.gov/Archives/edgar/data/21344/000002134424000009/ko-20231231.htm): Coca-Cola 2023 财年年报（截至 2023-12-31）：FY2022 净营收 43,004、营业利润 10,909、税前利润 11,686、所得税 2,115 M 美元；2022 年末总债务 39,149、总权益 25,826、现金与有价证券 11,631 M 美元，与 FY2025 年报联算三年滚动 ROIIC（约 22.1%）及低再投资率现金牛特征。
- [Michael J. Mauboussin & Dan Callahan（2025）：Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf): Morgan Stanley Counterpoint Global Insights 资本配置更新报告（2025-11-05）：覆盖 1970—2024 年美股资本来源与用途，比较内生再投资、并购、分红与回购的价值创造边界，汇总 2024 年美国上市公司 SBC 费用 3,140 亿美元与总回购 1.1 万亿美元及 FW Cook Top 250 高管长期激励指标分布（TSR 73%、利润/EPS 53%、资本效率 34%、收入 25%、现金流 16%）。
- [Michael J. Mauboussin & Dan Callahan（2022）：Return on Invested Capital: How to Calculate ROIC and Handle Common Issues](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_returnoninvestedcapital.pdf): Morgan Stanley Counterpoint Global Insights 专题报告（2022-10-06）：系统界定 NOPAT 与经营侧／融资侧投入资本的等价核算，提出按收入约 2% 保留经营现金以剔除超额现金的经验基准，说明回购为何提升 ROE 却不改变去超额现金后的 ROIC、为何金融业应改用 ROE 而非 ROIC，并对比含商誉与不含商誉 ROIC 及三年滚动滞后 ROIIC 的计算口径。
- [McDonald’s Corporation：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm): McDonald’s 2025 财年年报（2026 年 2 月 24 日提交 SEC）：总收入 26,885 M 美元、营业利润 12,393、税前利润 10,897、所得税 2,334、净利润 8,563；因累计库存股达 −79,316 M 美元（950.0 百万股）叠加 39,973 M 美元长期债务，期末股东权益为负值 −1,791 M 美元（2024 年末 −3,797 M 美元），令账面 ROE 数学失真，而去杠杆口径含商誉 ROIC 约 27.1%。
- [McKinsey & Company：Merger valuation: Time to jettison EPS 与 Why bad multiples happen to good companies](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/merger-valuation-time-to-jettison-eps): McKinsey 企业估值与资本配置研究（Tim Koller 估值框架）：区分不含商誉 ROIC（衡量原厂经营资产效率）与含商誉 ROIC（将并购溢价计入分母检验历史并购资本效率），指出商誉不再摊销后多数低回报并购仍能制造首年 EPS 增厚幻觉，唯有收购回报高于加权平均资本成本（WACC）才真正创造股东价值。
- [Microsoft Corporation：FY2023 Form 10-K（截至 2023-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000095017023035122/msft-20230630.htm): Microsoft 2023 财年年报（截至 2023-06-30）：FY2023 收入 211,915、营业利润 88,523、税前利润 89,311、所得税 16,950、净利润 72,361 M 美元；2023 年 6 月 30 日总债务 47,237（2022 年 49,781）、股东权益 206,223（2022 年 166,542）、现金及短期投资 111,262（2022 年 104,757），与 FY2026 年报联算三年滚动滞后 ROIIC（29.3%）与同期三年 ROIIC（20.1%）。
- [Charlie Munger（1994）：A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf): Charlie Munger 1994 年在南加州大学商学院演讲核心论断：长期持有股票的年化回报终将趋近于底层企业的资本回报率——若企业四十年资本回报率仅 6%，即便大幅折价买入也难逃约 6% 回报；反之若能持续数十年以 18% 复利再投资，即便买入价偏贵仍能取得可观复利结果。
- [The Kraft Heinz Company：FY2018 Form 10-K（截至 2018-12-29，2019-06-07 提交）](https://www.sec.gov/Archives/edgar/data/1637459/000163745919000049/0001637459-19-000049-index.htm): Kraft Heinz FY2018 Form 10-K（Item 7 与 Note 10 Goodwill and Intangible Assets）：并购整合后于 2018 财年确认约 154 亿美元（全年累计 159 亿美元，含商誉约 70 亿美元及 Kraft、Oscar Mayer 等无固定期限商标约 89 亿美元）非现金减值损失，呈现连续并购商誉积累后的盈利质量与资本配置反例。
- [Berkshire Hathaway：2012 年股东信](https://www.berkshirehathaway.com/letters/2012ltr.pdf): Berkshire Hathaway：2012 年股东信，Dividends 部分，讨论业务投入、收购、回购价格与股东分配的取舍；本文采用资金用途与回购价格的比较关系，不沿用其中的估值假设或历史回购门槛。

## Content relations
```json
[
  {
    "from": "zh-capital-allocation-incentives-per-share",
    "relation": "part_of",
    "to": "topic-E",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [三张财报与经营活动](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)
- [股东回报：分红、回购与增发](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/)
- [股票的类型、发行与交易形式](https://ou-liu-red-sugar.github.io/zh/notebook/stock-types-issuance-trading/)
- [复利、通胀与机会成本](https://ou-liu-red-sugar.github.io/zh/notebook/compounding-inflation-opportunity-cost/)
