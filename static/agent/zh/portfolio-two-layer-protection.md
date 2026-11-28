# 组合共同暴露、生态位共因与两层防线

以反赌徒生存底线统筹组合保护：常态依赖生态位暴露上限、生息短债干火药与资产负债表缓冲实现零保费防守；警戒期再由三张表交错对账张力、隐含波动率 IV 与路径森林价值区间触发 Put Spread、Collar、Seagull 或期货空头，并严格划清研究输入与组合执行边界。

Entry: zh-portfolio-two-layer-protection | Node: NB-M03 | Language: zh | Editorial revision: 2026-11-28

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线 NB-M03《组合共同暴露、生态位共因与两层防线》，承接 NB-P01、NB-B03、NB-F04 与 NB-F06，构建反赌徒生存底线下的两层组合保护框架。全篇严格划清出处边界：investing-forest（AGENTS.md / methods/forest.md）只生成研究输出（niches/ 非价权重与统一折现曲线、路径森林 p10/p50/p90 与 would_change_my_mind、DTB3–DBAA 收益率基准、Market Graph 交错对账张力），组合暴露上限、生息短债干火药比例与期权／期货战术对冲规则均为笔记本组合层的配置纪律，绝不将交易下单或仓位计算归因给研究脚本。常态零保费防线含三部分：（1）生态位暴露上限（member_weight = niche_weight × conditional_weight，以 TSM、ASML、INTC 共享 N1–N4 权重与 0.05 冲突余量为例，防止跨标的自相矛盾下注并揭示冲突期替代期权分化）；（2）生息短债干火药（DTB3 银行贴现率 4.00% 折算 4.097% 票息等价收益，与 DGS2 4.61%、DGS10 4.98%、DAAA 5.98%、DBAA 6.47% 构成五档事实标尺，T−1 日历日滞后）；（3）借 Minsky 偿付姿态筛除资产负债表脆弱标的。警戒期战术对冲由 reconciliations.toml 交错张力触发，结合 IV 水位与路径森林锚点（如 AMZN p10 154.40 / p50 293.30 / p90 419.97 美元与 2027-07-31 AWS 营业利润率 33% 证伪条件）在 Put Spread、Collar、Seagull 与期货空头间切换，且须通过预期补偿大于保护成本加税费交易摩擦门槛；基本面已证伪时直接减仓而非套用 Collar 拖延。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m03-fred-dtb3",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31"
      },
      "required_unit": {
        "locator": "2026-10-29 观测值（4.00% 银行贴现口径）。",
        "scope": "核对 3 个月美国国库券折现率及票息等价折算（4.097%）与 DGS2（4.61%）、DGS10（4.98%）、DAAA（5.98%）、DBAA（6.47%）无风险及信用机会成本基准。",
        "purpose": "为常态零保费防线中的生息短债干火药提供可验证的机会成本标尺。"
      },
      "title": "FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）",
      "authors": [
        "Board of Governors of the Federal Reserve System",
        "Federal Reserve Bank of St. Louis"
      ],
      "version": "2026-11-28 核对 FRED"
    },
    {
      "source_id": "nb-p05-aqr-puts",
      "access": {
        "kind": "pdf_full_text",
        "uri": "https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts"
      },
      "required_unit": {
        "locator": "全篇核心结论与机械滚动买入看跌期权的长期收益率损耗对比。",
        "scope": "核对常态下持续购买保护性看跌期权如何因波动率风险溢价与路径依赖拖累长期复合回报。",
        "purpose": "论证为何常态防守应依赖零保费结构约束而非长期支付期权保费。"
      },
      "title": "Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts",
      "authors": [
        "Roni Israelov"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-b03-options-2",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://prd-web.optionseducation.org/strategies/all-strategies-en"
      },
      "required_unit": {
        "locator": "Protective Put、Bear Put Spread 与 Collar 策略结构与盈亏边界。",
        "scope": "核对价差与领口结构在封顶上行、降低净权利金支出以及保证金规则上的差异。",
        "purpose": "支撑警戒期在低 IV 与高 IV 状态下按赔率与成本比切换衍生工具。"
      },
      "title": "OIC：All Strategies",
      "authors": [
        "OIC"
      ],
      "version": "本篇核对日期：2026-09-26；各输入时点及采用范围见正文"
    },
    {
      "source_id": "nb-m03-amzn-q3-26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Segment Information（AWS 营业收入与营业利润率）及 Commitments and Contingencies。",
        "scope": "核对 AWS 营业利润率 33% 证伪阈值对应的基准披露口径及资本开支承诺。",
        "purpose": "说明如何把路径森林价值区间与 would_change_my_mind 触发日期锚定到战术对冲退出规则。"
      },
      "title": "Amazon.com, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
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

[《投资组合：分散、多资产与风险制衡》](/zh/notebook/portfolio-diversification-hedging/)拆穿了只看股票代码分散的错觉，也展示了常态下长期买看跌期权的损耗代价。实证表明，机械滚动买入深度虚值 Put 会因为长期支付波动率风险溢价而显著拉低组合长期净值，甚至在不少缓跌年份跑输直接降仓[^aqr-puts]<sup>，</sup>[^aqr-fastslow]。

既然常年买保险太贵、只看股票个数又拦不住同一条产业链的系统共振，反赌徒组合就把防御拆成两道阀门：平时靠零保费的结构约束守住生存底线，只有当跨公司报表张力亮灯时，才启动带明确赔率门槛的战术对冲。

## 反赌徒底线与两层防线的来源边界 {#nb-m03-two-layer-architecture}

风险与收益守恒决定了没有免费的超额收益。反赌徒框架放弃单一事件暴富的概率，先用不可被洗出局的底线保住复利连续性，再把风险预算留给经过高门槛筛选的赔率机会（详见[组合筛选门槛](/zh/notebook/#topic-M)）。在进入具体机制前，先要把研究底座和组合执行规则的出处边界划清楚。

<span data-text-versions id="nb-m03-text-boundary">`investing-forest` 在方法上明确止步于研究输出：它只计算非价路径权重、路径森林价值分位、`would_change_my_mind` 触发信号、国债基准收益率对比与 `Market Graph` 交错对账张力，不给出任何仓位比例或交易指令[^forest-boundary]。单生态位权重上限、生息短债干火药比例，以及期权与期货对冲规则，属于构建在这些研究输入之上的笔记本组合配置规则<span data-text-detail>（`investing-forest` 的 `AGENTS.md` 与 `methods/forest.md` 规定“回报与目标价是条件陈述，是研究输出，不授权交易或仓位”；库内 `library/` 与 `graph/` 更不存放任何权重或目标价。任何把期权下单或仓位计算归因给研究脚本的做法都会越界）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-architecture">
<div class="ff-head"><p class="ff-title">反赌徒两层防线：研究输出输入与组合执行层的职责边界</p><span class="ff-sub">研究脚本止步于条件估值与状态读数，仓位与合约规则在组合层独立运行</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="两层防线分工图：左侧为 investing-forest 研究输出（仅产生条件陈述与测量），包括 niches/ 非价权重、路径森林 p10/p50/p90 与 would_change_my_mind、DTB3 至 DBAA 基准利率、以及 reconciliations.toml 跨报表张力。右侧为笔记本组合配置层，分为第一层常态零保费防线（生态位暴露上限、生息短债干火药、资产负债表生存缓冲）与第二层警戒期战术对冲（由张力与 IV 联动，受路径锚点与预期补偿大于成本加摩擦门槛约束）。">
<svg viewBox="0 0 720 210" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m03-f1-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="m03-f1-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="14" y="22" width="212" height="166" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="120" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#22392f">investing-forest 研究输出</text>
  <text x="120" y="70" text-anchor="middle" font-size="11.5" fill="#5e6d65">AGENTS.md：不授权仓位或交易</text>
  <line x1="28" y1="82" x2="212" y2="82" stroke="#dfe5dc" stroke-width="1"/>
  <text x="30" y="103" font-size="12" fill="#3c4c44">• niches/ 非价路径与 ERP</text>
  <text x="30" y="125" font-size="12" fill="#3c4c44">• p10/p50/p90 与证伪日期</text>
  <text x="30" y="147" font-size="12" fill="#3c4c44">• DTB3–DBAA 收益率对照</text>
  <text x="30" y="169" font-size="12" fill="#3c4c44">• reconciliations 交错张力</text>
  <line x1="226" y1="66" x2="264" y2="66" stroke="#23695a" stroke-width="2" marker-end="url(#m03-f1-s)"/>
  <line x1="226" y1="150" x2="264" y2="150" stroke="#a8743f" stroke-width="2" marker-end="url(#m03-f1-a)"/>
  <rect x="270" y="18" width="436" height="86" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="288" y="42" font-size="13.5" font-weight="700" fill="#23695a">第一层 · 常态零保费防线（笔记本组合规则）</text>
  <text x="288" y="64" font-size="11.5" fill="#3c4c44">① 生态位聚合上限（防同因多投） · ② 生息短债干火药（留足加仓余粮）</text>
  <text x="288" y="85" font-size="12" fill="#3c4c44">③ 资产负债表缓冲（借 Minsky 偿付姿态筛除脆弱标的）</text>
  <rect x="270" y="116" width="436" height="78" rx="10" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.5"/>
  <text x="288" y="140" font-size="13.5" font-weight="700" fill="#8f6033">第二层 · 警戒期战术对冲（张力亮灯时按门槛启用）</text>
  <text x="288" y="162" font-size="12" fill="#3c4c44">对账张力 × IV 水平定工具：Put Spread / Collar / Seagull / 期货空头</text>
  <text x="288" y="181" font-size="11.5" fill="#5e6d65">门槛：预期补偿 ＞ 保护成本 ＋ 摩擦税费；触发路径锚点或证伪日期即撤</text>
</svg>
</div>
<figcaption>研究体系只负责客观测量业务所处状态与价值分布；组合层据此在常态不耗保费、警戒期才动用合约工具。</figcaption>
</figure>

把两层分拆后，常态下的每一次防御都不消耗时间价值，反而把资金停在生息资产里等待高赔率偏差；只有当系统性风险积聚且合约定价划算时，组合才用有预算的对冲工具截断尾部损失。

## 常态防线一：生态位暴露上限与去矛盾权重 {#nb-m03-niche-caps}

把 **Taiwan Semiconductor Manufacturing Company Limited**（TSM）、**ASML Holding N.V.**（ASML）与 **Intel Corporation**（INTC）分开建模时，分析员容易犯一个隐蔽错误：在 TSM 路径里给先进制程紧缺极高权重，同时又在 ASML 或 INTC 模型里假定截然相反的资本开支或替代节奏。这种“自相矛盾的世界观”会在组合层放大同一因子的隐性杠杆。

<span data-text-versions id="nb-m03-text-niche">生态位层（`niches/`）用一条刚性公式封死这一漏洞：成员路径权重等于生态位路径权重乘以条件权重，即 \(\text{member\_weight} = \text{niche\_weight} \times \text{conditional\_weight}\)，且每条生态位路径下成员条件权重之和严格等于 1.0<span data-text-detail>（依据 `methods/changes/2026-11-05-niche-layer.md`：生态位权重仅引用公司合同、长协、行业出货预测与法案进度等非价格证据，绝不引入股价反推权重；成员从生态位整体继承无风险曲线、市场隐含 ERP 与未知余量 `residual`，各成员之间互不读取彼此路径与估值结果）</span>。[^tsm-q3]<sup>，</sup>[^asml-q3]<sup>，</sup>[^intc-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-niche" data-ff-views>
<div class="ff-head"><p class="ff-title">先进制程生态位：统一路径权重与三家成员的分化响应</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="weights" aria-pressed="true">共因权重与折现底座</button><button type="button" data-ff-view-choice="divergence" aria-pressed="false">冲突余量下的分化</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="weights" aria-label="先进制程生态位（截至 2026-11-05，折现基准 2026-11-03）向 TSM、ASML 与 INTC 统一输出四条非价路径权重：N1 紧缺延续 0.42、N2 2027 下半年消化 0.33、N3 出口与关税冲击 0.15、N4 超级周期 0.05，并单列 0.05 台海冲突余量；同时共享同一条稳态 4.1725% 无风险基准与 3.92% S&P 500 隐含 ERP。组合层据此按生态位合并暴露上限，避免跨标的重复押注。">
<svg viewBox="0 0 720 195" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m03-f2-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
  </defs>
  <rect x="16" y="24" width="240" height="148" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="136" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">先进制程生态位（N1–N4 + 余量）</text>
  <text x="32" y="72" font-size="12" fill="#22392f">N1 紧缺延续 0.42 · N2 消化 0.33</text>
  <text x="32" y="94" font-size="12" fill="#22392f">N3 出口/关税 0.15 · N4 超周期 0.05</text>
  <text x="32" y="116" font-size="12" fill="#b5483a">冲突未知余量 residual = 0.05</text>
  <line x1="32" y1="129" x2="240" y2="129" stroke="#c8dad0" stroke-width="1"/>
  <text x="32" y="150" font-size="11.5" fill="#5e6d65">共享 ERP 3.92% · 稳态 rf 4.1725%</text>
  <line x1="256" y1="50" x2="312" y2="40" stroke="#23695a" stroke-width="1.8" marker-end="url(#m03-f2-s)"/>
  <line x1="256" y1="98" x2="312" y2="98" stroke="#23695a" stroke-width="1.8" marker-end="url(#m03-f2-s)"/>
  <line x1="256" y1="146" x2="312" y2="156" stroke="#23695a" stroke-width="1.8" marker-end="url(#m03-f2-s)"/>
  <rect x="318" y="18" width="386" height="46" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="334" y="46" font-size="12.5" font-weight="700" fill="#22392f">TSM</text>
  <text x="388" y="46" font-size="12" fill="#3c4c44">现价 404.80 美元 · 同日加权 352.00（0.87×）</text>
  <rect x="318" y="75" width="386" height="46" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="334" y="103" font-size="12.5" font-weight="700" fill="#22392f">ASML</text>
  <text x="388" y="103" font-size="12" fill="#3c4c44">现价 1,552.14 美元 · 同日加权 1,162.33（0.75×）</text>
  <rect x="318" y="132" width="386" height="46" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="334" y="160" font-size="12.5" font-weight="700" fill="#22392f">INTC</text>
  <text x="388" y="160" font-size="12" fill="#3c4c44">现价 60.55 美元 · 同日加权 25.66（0.42×）</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="divergence" hidden aria-label="0.05 冲突余量下的成员分化：TSM 单独冲突估值跌至 18.65 美元（拉低整体期望 16.66 美元至 335.34 美元）；ASML 单独冲突估值 862.74 美元（拉低 14.98 美元至 1,147.35 美元）；INTC 因拥有唯一美国本土先进制程替代产能，冲突估值反升至 53.35 美元（拉升整体期望 1.38 美元至 27.04 美元）。">
<svg viewBox="0 0 720 195" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="28" width="214" height="140" rx="10" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="125" y="56" text-anchor="middle" font-size="13.5" font-weight="700" fill="#b5483a">TSM · 极度受损</text>
  <text x="125" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">冲突估值 18.65 美元</text>
  <text x="125" y="114" text-anchor="middle" font-size="12" fill="#b5483a">含余量值 335.34（−16.66）</text>
  <text x="125" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">区间 299.64 — 731.95</text>
  <rect x="253" y="28" width="214" height="140" rx="10" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="360" y="56" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">ASML · 需求折损</text>
  <text x="360" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">冲突估值 862.74 美元</text>
  <text x="360" y="114" text-anchor="middle" font-size="12" fill="#8f6033">含余量值 1,147.35（−14.98）</text>
  <text x="360" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">区间 935.98 — 2,335.16</text>
  <rect x="488" y="28" width="214" height="140" rx="10" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="595" y="56" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">INTC · 替代期权</text>
  <text x="595" y="88" text-anchor="middle" font-size="15" font-weight="700" fill="#22392f">冲突估值 53.35 美元</text>
  <text x="595" y="114" text-anchor="middle" font-size="12" fill="#23695a">含余量值 27.04（+1.38）</text>
  <text x="595" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">区间 9.73 — 66.61</text>
</svg>
</div>
<figcaption>口径：先进制程生态位截至 2026-11-05 权重与折现曲线（S&amp;P 500 7,568.92 点隐含 ERP 3.92%），成员估值截至 2026-11-09（INTC 11-05）。</figcaption>
</figure>

切换到第二个视角能看到反直觉的内部制衡：同样共享一套外部情境，但 5% 冲突余量对三家公司的意义截然相反。组合层在设置上限时，不按“3 只股票各配 10%”简单相加，而是按共同驱动因子合并归因：当某只股票在常规路径下只值现价四成、却在尾部冲突场景呈现替代期权属性时，它在组合里的定位只能算作对应场景的偏斜配置，而不能充当主仓位。反过来，TSM 与 ASML 虽然处于产业链上下游不同环节，在正常商业周期里几乎同向波动，因此必须共享同一个生态位暴露天花板。

## 常态防线二：生息短债干火药与资产负债表缓冲 {#nb-m03-dry-powder}

生态位上限挡住了同向过重押注，但账户在市场高估或赔率不足时仍要留出未投出资金。如果把这笔干火药直接停在零息保证金账户里，通胀和机会成本会慢慢侵蚀购买力；如果把干火药换成高波动长久期国债，一旦碰上 2022 年那样的加息冲击反而会先亏掉本金。常态防线因此把待命资金停在 1—3 个月超短美债（如 **SPDR Bloomberg 1–3 Month T-Bill ETF**（BIL）[^bil] 或直接持有国库券），让干火药自带票息收益且久期近乎为零。

<span data-text-versions id="nb-m03-text-yield">评估一笔权益机会值不值得扣动扳机时，组合规则使用美联储 FRED 每日公布的五档具名利率作为零权益风险或低信用风险对照，其中 13 周国库券银行贴现率 `DTB3` 须先通过 \(\text{yield\_pct} = \frac{365 \cdot dr}{360 - 91 \cdot dr} \times 100\) 换算为票息等价收益率（`dr = DTB3 / 100`）才能与国债及企业债同台比较<span data-text-detail>（参考 `tools/yields.py`：观测数据按 `T − 1` 日历日发布滞后规则生效，即研究日仅读取上一工作日之前已公开的利率读数。截至 2026-11-03 基准，`DTB3` 为 4.00% 银行贴现率，折合 4.097% 票息等价收益；`DGS2`、`DGS10`、`DAAA` 与 `DBAA` 共同刻画短中长无风险及信用曲线梯度）</span>。[^fred-dtb3]<sup>，</sup>[^fred-dgs10]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-yields">
<div class="ff-head"><p class="ff-title">生息干火药与五档基准标尺（2026-11-03 研究基准）</p><span class="ff-sub">未买股票的钱停在 DTB3 短债生息，所有权益路径年化回报须先跨过这组事实标尺</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="五档命名收益率基准（2026-10-29 观测，2026-11-03 可知）：DTB3 3个月国库券票息等价 4.097%（由银行贴现率 4.00% 经 365×dr/(360−91×dr)×100 折算）；DGS2 2年期美债 4.61%；DGS10 10年期美债 4.98%；DAAA 级企业债 5.98%；DBAA 级企业债 6.47%。配合被投公司自身的资产负债表生存缓冲（排除短期再融资脆弱标的），在常态下零保费托住组合流动性。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <text x="24" y="32" font-size="12.5" font-weight="700" fill="#22392f">零权益风险基准</text>
  <text x="24" y="64" font-size="12" fill="#3c4c44">DTB3（3M 短债）</text>
  <rect x="164" y="50" width="246" height="18" rx="4" fill="#23695a"/>
  <text x="420" y="64" font-size="12.5" font-weight="700" fill="#23695a">4.097%（干火药底座）</text>
  <text x="24" y="92" font-size="12" fill="#3c4c44">DGS2（2Y 国债）</text>
  <rect x="164" y="78" width="277" height="18" rx="4" fill="#518778"/>
  <text x="451" y="92" font-size="12.5" font-weight="700" fill="#3c4c44">4.61%</text>
  <text x="24" y="120" font-size="12" fill="#3c4c44">DGS10（10Y 国债）</text>
  <rect x="164" y="106" width="299" height="18" rx="4" fill="#7ba895"/>
  <text x="473" y="120" font-size="12.5" font-weight="700" fill="#3c4c44">4.98%</text>
  <text x="24" y="148" font-size="12" fill="#3c4c44">DAAA（Aaa 企业债）</text>
  <rect x="164" y="134" width="359" height="18" rx="4" fill="#c2925e"/>
  <text x="533" y="148" font-size="12.5" font-weight="700" fill="#8f6033">5.98%</text>
  <text x="24" y="176" font-size="12" fill="#3c4c44">DBAA（Baa 企业债）</text>
  <rect x="164" y="162" width="388" height="18" rx="4" fill="#a8743f"/>
  <text x="562" y="176" font-size="12.5" font-weight="700" fill="#8f6033">6.47%</text>
  <rect x="576" y="22" width="130" height="82" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.2"/>
  <text x="641" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">标尺功能</text>
  <text x="641" y="64" text-anchor="middle" font-size="11" fill="#3c4c44">只当机会成本事实</text>
  <text x="641" y="82" text-anchor="middle" font-size="11" fill="#3c4c44">不作机械硬门槛</text>
  <text x="641" y="95" text-anchor="middle" font-size="11" fill="#5e6d65">T−1 日历日滞后</text>
</svg>
</div>
<figcaption>生息短债的另一半防守来自持仓公司自身的资产负债表缓冲：避免在信用收紧前把头寸暴露于高再融资依赖的标的。</figcaption>
</figure>

生息干火药解决“账户层有没有子弹、会不会被迫割肉”，个股层面的生存缓冲同样不可或缺。按照[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)的口径，若被投企业扣除资本开支后已落入 `Ponzi` 区间、账上自由现金流撑不住 12 个月到期本息，那么哪怕组合层面留了短债，单一信用事件仍可能直接击穿单票本金。把脆弱资产先从重仓清单筛出去，常态防线才算真正闭合。

## 警戒期战术对冲：交错张力、IV 状态与路径锚点 {#nb-m03-tactical-hedge}

<span data-text-versions id="nb-m03-text-hurdle">只有当 [Market Graph 2.0](/zh/notebook/market-graph-three-statements/) 的交错对账（`reconciliations.toml`）持续亮起黄红灯——例如上下游资本开支与卖方收入增速撕裂的 `R.AI-BUYER-SELLER`，或买家经营现金流与利润背离的 `R.AI-INCOME-VS-CASHFLOW`——组合才把状态切入**警戒期**。此时是否买入对冲以及选择哪种工具，不再凭主观恐慌，而是受两条硬指标约束：隐含波动率（IV）所处的定价水位，以及预期补偿能否盖过保护成本与税费摩擦，即 \(\mathbb{E}[\text{对冲赔付}] > \text{保护成本} + \text{税费与交易摩擦}\)<span data-text-detail>（以 **Amazon.com, Inc.**（AMZN）路径森林分布为例，截至 2026-11-09 采样 `n = 256` 次拉丁超立方抽样给出均值 292.68 美元、凸性 +7.64 美元、`p10` 154.40 美元、`p50` 293.30 美元、`p90` 419.97 美元，现价 250.69 美元位于第 35.8 百分位。若执行警戒期对冲，保护下限和减仓锚点可直接对齐 `p10` 与路径 `A1` 的 `would_change_my_mind` 触发条件——2027-07-31 前 AWS 营业利润率连续两季低于 33%）</span>。[^amzn-q3]<sup>，</sup>[^oic-strat]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-hedge">
<div class="ff-head"><p class="ff-title">警戒期战术对冲选择矩阵：交错张力 × IV 水位 × 路径锚点</p><span class="ff-sub">同一套保护需求，在低 IV 与高 IV 下对应的划算工具完全不同</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="警戒期战术对冲选择矩阵：横轴区分隐含波动率 IV 处于低位还是高位，纵轴区分保留上行空间与允许让渡或对称锁仓。低 IV 且需保留上行时选熊市看跌价差 Put Spread（买高行权 Put 并卖低行权 Put，压低权利金耗损）；高 IV 且愿意封顶上行时选领口策略 Collar（用卖出虚值 Call 权利金补贴买入 Put，甚至零净保费，上行封顶锚定在路径 p90 附近）；高 IV 且仅让渡极远端上行或承接浅回撤时选海鸥期权 Seagull；IV 极贵、基差友好且持仓相关性极高时改用股指或标的期货空头（无 Vega 溢价但须备足盯市保证金）。全部工具都须满足预期补偿大于保护成本加税费交易摩擦，并在触发 would_change_my_mind 或张力解除时撤除。">
<svg viewBox="0 0 720 230" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="132" y="12" width="278" height="30" rx="6" fill="#eef3ec"/>
  <text x="271" y="32" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">低 IV 区间（期权保险便宜）</text>
  <rect x="424" y="12" width="280" height="30" rx="6" fill="#f5ebdf"/>
  <text x="564" y="32" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">高 IV 区间（单买 Put 极贵）</text>
  <rect x="14" y="52" width="108" height="78" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.2"/>
  <text x="68" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">保留完整或</text>
  <text x="68" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">大部分上行</text>
  <rect x="132" y="52" width="278" height="78" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="271" y="75" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">Put Spread（熊市价差）</text>
  <text x="271" y="96" text-anchor="middle" font-size="11.5" fill="#3c4c44">买现价下方 Put ＋ 卖更低行权 Put（锚 p10）</text>
  <text x="271" y="116" text-anchor="middle" font-size="11.5" fill="#5e6d65">降低 Theta 耗损，不封顶组合上行收益</text>
  <rect x="424" y="52" width="280" height="78" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="564" y="75" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">Seagull（三腿海鸥结构）</text>
  <text x="564" y="96" text-anchor="middle" font-size="11.5" fill="#3c4c44">Put Spread 叠加卖出远端虚值 Call（近 p90）</text>
  <text x="564" y="116" text-anchor="middle" font-size="11.5" fill="#5e6d65">用低赔率极值上行补贴近端保护预算</text>
  <rect x="14" y="140" width="108" height="78" rx="8" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.2"/>
  <text x="68" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">可封顶上行</text>
  <text x="68" y="192" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">或对称降贝塔</text>
  <rect x="132" y="140" width="278" height="78" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="271" y="163" text-anchor="middle" font-size="13.5" font-weight="700" fill="#22392f">股指 ／ 标的期货空头</text>
  <text x="271" y="184" text-anchor="middle" font-size="11.5" fill="#3c4c44">零波动率溢价、线性对称对冲贝塔暴露</text>
  <text x="271" y="204" text-anchor="middle" font-size="11.5" fill="#b5483a">须预留保证金防逐日盯市反向挤兑</text>
  <rect x="424" y="140" width="280" height="78" rx="8" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="564" y="163" text-anchor="middle" font-size="13.5" font-weight="700" fill="#8f6033">Collar（领口零净成本保护）</text>
  <text x="564" y="184" text-anchor="middle" font-size="11.5" fill="#3c4c44">买保护 Put ＋ 卖备兑 Call 对冲高 IV 贵价</text>
  <text x="564" y="204" text-anchor="middle" font-size="11.5" fill="#5e6d65">适合高拥挤期过渡，而非基本面已证伪仓位</text>
</svg>
</div>
<figcaption>期权买方保证金上限与期货逐日盯市机制见《保证金、对冲与期间现金》；各结构定价与策略边界见期权专题。</figcaption>
</figure>

这里有个最常踩空的执行区分：如果 `would_change_my_mind` 条件已经触发、基本面理由证伪，正确动作是直接减仓甚至清仓，而不是给坏生意套上 `Collar` 拖延认错；战术对冲只用于覆盖基本面尚未证伪、但系统性信用或估值张力逼近临界区的过渡窗口。具体的期权敏感度定价与多腿交收细节可转读[期权与期货专题](/zh/notebook/#topic-G)，保证金盯市划转见[《保证金、对冲与期间现金》](/zh/notebook/settlement-margin-cash/)，而决定是否机械再平衡或让拐点赢家奔跑的后续调仓纪律，则承接至[组合再平衡专题](/zh/notebook/#topic-M)。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。
[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。
[^forest-boundary]: `investing-forest` 方法约定 `AGENTS.md` 与 `methods/forest.md`：条件目标价与回报区间仅为研究陈述，不输出组合权重或交易下单指令。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交；另结合生态位方法记录 `methods/changes/2026-11-05-niche-layer.md` 与 `niches/advanced-node/forest.json`（含 `ERPNov26` 隐含 ERP 3.92%）。
[^asml-q3]: ASML Holding N.V.，[Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交。
[^intc-q3]: Intel Corporation，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)，2026-10-30 提交。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测 4.00%（折算 4.097%）；结合 `tools/yields.py` 滞后逻辑与 DGS2（4.61%）。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债基准。
[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交；结合路径森林 `forests/AMZN/forest.json`（`n = 256` LHS 抽样均值 292.68 美元、p10 154.40 美元、p90 419.97 美元及路径 `A1` `would_change_my_mind` 边界）。
[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。


## Sources
- [OCC：ETF Options](https://www.theocc.com/clearance-and-settlement/clearing/etf-options): OCC：ETF Options，标准合约单位、美式行权与实物交付；CME：Micro E-mini FAQ，MES 每点 5 美元及合约月份。
- [CME：Micro E-mini FAQ](https://www.cmegroup.com/articles/faqs/micro-e-mini-equity-index-futures-frequently-asked-questions.html): OCC：ETF Options，标准合约单位、美式行权与实物交付；CME：Micro E-mini FAQ，MES 每点 5 美元及合约月份。
- [OIC：All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en): OIC：The Impact of T+1 on Options，交易权利金与行权交收；OIC：All Strategies，现金担保看跌等资金关系。
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [ASML Holding N.V. FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/asml-20251231.htm): ASML Holding N.V.
- [Taiwan Semiconductor Manufacturing Company FY2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1046179/000162828026025362/tsm-20251231.htm): TSMC
- [Intel Corporation：Q4 & Full-Year 2025 业绩公告（Form 8-K EX-99.1，截至 2025-12-27）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000009/q425earningsrelease.htm): Intel 2025 财年业绩公告（2026-01-22 提交 SEC）：FY2025 净收入 52,853 M 美元（FY2024 为 53,101 M）、毛利率 34.8%（FY2024 为 32.7%）、研发与管销费用合计 18,398 M（FY2024 为 22,053 M）、重组及其他费用 2,191 M（FY2024 为 6,970 M）、合并 GAAP 营业亏损 −2,214 M（FY2024 为 −11,678 M）。分部层面，FY2025 Intel Products 营业利润 +12,739 M（营业利润率 25.9%），而晶圆代工部门 Intel Foundry 收入 17,826 M、成本与费用 28,144 M、营业亏损 −10,318 M（FY2024 亏损 −13,291 M），期末不动产厂房及设备净值 105,414 M 美元。
- [Amazon.com, Inc.：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第 3 季度 Form 10-Q（2026-10-30 提交 SEC）：披露 AWS 营业利润率、资本开支与未起租数据中心租赁承诺，用于检验路径森林 A1–A4 假设及对手盘复盘。
- [ASML Holding N.V.：Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第 3 季度 Form 6-K 报表（2026-10-14 提交 SEC）：披露 EUV 与 High-NA 光刻系统交付、非流动合同负债（93.0 亿欧元，单季增 57.3 亿欧元）与营运资金对现金流的影响。
- [Aswath Damodaran：Implied Equity Risk Premium（November 2026）](https://pages.stern.nyu.edu/~adamodar/pc/implprem/ERPNov26.xlsx): NYU Stern Aswath Damodaran 2026 年 11 月隐含股权风险溢价（ERP）数据表与求解框架，对应 S&P 500 指数隐含 ERP（约 3.92%）与稳态增长率参数。
- [FRED：Moody's Seasoned Aaa Corporate Bond Yield（DAAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DAAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Aaa 级企业债收益率（DAAA）：2026-10-29 观测值为 5.98%，用于比较高等级企业债与股权预期回报。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield（DBAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Baa 级企业债收益率（DBAA）：2026-10-29 观测值为 6.47%，用于对照信用下沉门槛与股权风险溢价补偿。
- [FRED：Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 10 年期固定期限美国国债收益率（DGS10）：2026-10-29 观测值为 4.98%，用作长久期无风险收益率与股权风险溢价对照基准。
- [FRED：Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity（DGS2）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 2 年期固定期限美国国债收益率（DGS2）：2026-10-29 观测值为 4.61%，用作短中期无违约机会成本对照基准。
- [FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 3 个月美国国库券二级市场银行贴现率（DTB3）：2026-10-29 观测值为 4.00%（银行贴现口径），按票息等价收益率公式 365·dr/(360−91·dr)×100 折算为 4.097%，于观测日次一工作日（T−1 日历日滞后规则）进入研究可知基准。
- [Intel Corporation：Q3 2026 Form 10-Q（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm): Intel 2026 年第 3 季度 Form 10-Q（2026-10-30 提交 SEC）：披露美国本土先进制程晶圆厂建设进度、代工分部损益及在地缘冲突情景下作为美国本土替代产能的定位。
- [Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm): TSMC 2026 年第 3 季度 Form 6-K 业绩简报（2026-10-15 提交 SEC）：披露先进制程占比、晶圆产能爬坡、毛利率表现及客户预收货款与长期产能安排。
- [State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm): SEC EDGAR 披露的 BIL 摘要招募说明书（2025-10-31）：跟踪剩余期限 1 至 3 个月的美国短期国库券指数，总费用率约 0.14%。
- [Stanley Druckenmiller：Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/): Stanley Druckenmiller 2015 年 1 月在 Lost Tree Club 的公开演讲记录：阐述高赔率机会下的集中下注与紧盯风险，以及横跨股票、债券、商品与外汇的多资产选择思路。
- [Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992): Stanley Druckenmiller 复盘从 George Soros 学到的仓位与止损原则：决定长期业绩的并非单纯胜率，而是看对时给足仓位、看错时迅速止损离场。
- [AQR Capital Management（2020 / 2022）：Tail Risk Hedging — Fast vs Slow Drawdowns](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies): AQR 尾部对冲研究系列（含《Tail Risk Hedging: Contrasting Put and Trend Strategies》与《Should Your Portfolio Protection Work Fast or Slow?》）：对比直接买入深度虚值 Put 与跨资产趋势跟踪，指出期权在 2020 年 3 月这类极速闪崩中爆发力强，但在 2022 年这类持续缓慢下跌中因隐含波动率未暴涨而表现受限。
- [Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts): 发表于 The Journal of Alternative Investments（2018）：实证检验标普 500 保护性看跌期权策略，指出股指期权长期存在波动率风险溢价且受到期路径依赖制约，机械滚动买入看跌期权在多数环境下弱于直接降低股票仓位或分散配置。

## Content relations
```json
[
  {
    "from": "zh-portfolio-two-layer-protection",
    "relation": "part_of",
    "to": "topic-M",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [保证金、对冲与期间现金](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [对手盘分析、四分法防火墙与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
