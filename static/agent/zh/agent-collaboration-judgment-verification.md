# Agent 协作分工：机制判断与事实核对

界定研究者、Agent 与确定性程序在广谱一手基本面研究中的职责边界：拆开原始摘录、程序验算与主观判断三层底稿，建立按 SEC 提交日截断的防穿越机制、五档披露读数质量标记、电话会原话时态核验与价格污染清理门，衔接跨公司三表对账。

Entry: zh-agent-collaboration-judgment-verification | Node: NB-I01 | Language: zh | Editorial revision: 2026-12-02

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷七开篇 NB-I01《Agent 协作分工：机制判断与事实核对》，承接 NB-A05 价格防火墙、NB-E06 盈利质量与 NB-F06 对手盘复核，为 NB-I02 跨公司三表对账与 NB-J03 前向复盘确立人机与程序分工底盘。全篇分四节：一、三方协作边界（#nb-i01-triad-boundary）：厘清研究者（提出决定性问题、商业机制推理、非价格权重与仓位主权）、Agent（广谱扫描 SEC 原件、抽取表外附注、定位电话会原话与起草反方钢人初稿）与确定性程序（提交日截断、Inline XBRL 解析、三表恒等式与权重闭合复算）的职责划分，拒把商业判断交给死板量化公式，也拒让语言模型凭记忆裸算比率。二、结构化三层底稿（#nb-i01-layered-dossier）：以切换图对比“直接让 Agent 裸写综合投研报告”（引发 UNH 附注幻觉、CAT 铁路分部重分类误读为剥离、NVDA 漏抓 341.43 亿美元流动有价债）与“一手原件摘录层＋程序验算层＋机制判断层”三层分离流水线。三、截止日冻结与五档披露质量标记（#nb-i01-cutoff-quality）：严格按 SEC 文件公开提交日（filing_date）而非会计期末截断防后见穿越，并建立直接申报、口径代理（CRWV 61.8 亿 vs 75.13 亿短债）、年度／滚动折算（CRWV 67% vs 36% 频率差）、重分类断点（CAT 铁路调入 RI）与未单列披露（未知绝不补零）五档质量标记。四、电话会原话定位与价格隔离核查（#nb-i01-transcript-firewall）：要求电话会摘录绑定逐字引文、发言人、已交付／在建／意向三态标签及 10-Q 报表勾稽，并在提交研究者定权重前清理混入文本的卖方目标价、倍数点评与涨跌叙事，衔接到 NB-I02。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-i01-sec-ixbrl",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/structureddata/inline-xbrl"
      },
      "required_unit": {
        "locator": "Inline XBRL 机读标签与人读原始财报统一结构及 EDGAR 披露规范。",
        "scope": "核对自动化脚本提取 XBRL 科目与回查原始 HTML 附注文本之间的对应关系及标签换代边界。",
        "purpose": "支撑 Agent 原件定位与确定性程序自动复算恒等式的底层数据分工。"
      },
      "title": "SEC：Inline XBRL Structured Data Overview",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2026-12-02 核对 SEC"
    },
    {
      "source_id": "nb-a05-sec-regfd",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/rules/final/33-7881.htm"
      },
      "required_unit": {
        "locator": "Section II.B（Regulation FD 公平披露原则与业绩电话会公开信息范围）。",
        "scope": "核对上市公司业绩电话会与正式申报文件的公开披露时点约束。",
        "purpose": "为材料截止日冻结与电话会原话提取设定合规时间边界。"
      },
      "title": "SEC Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD & Rule 10b5-1）",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2000-08-15"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 16（Rail 业务由 P&E 内部重分类至 RI）与 MD&A 1.5 GW 发动机扩产计划表述。",
        "scope": "核对重分类断点标记与电话会／MD&A 时态核验（区分远期规划与已交付产出）。",
        "purpose": "演示 Agent 裸写综合报告时常见的重分类误读与时态混淆如何被结构化工作流拦下。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d05-nvda-10q-q2fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm"
      },
      "required_unit": {
        "locator": "Condensed Consolidated Balance Sheets（Cash and cash equivalents 224.43 亿美元与 Marketable securities / DebtSecuritiesCurrent 341.43 亿美元）。",
        "scope": "核对程序自动恒等式与人工原件抽检如何发现 XBRL 科目遗漏导致的净现金误判。",
        "purpose": "说明确定性脚本须同原始报表首页核对才能守住广谱研究精度。"
      },
      "title": "NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）",
      "authors": [
        "NVIDIA Corporation"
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
        "locator": "Form 10-Q 分部消抵与医疗赔付准备金附注结构。",
        "scope": "核对高复杂度财报中逐条绑定 SEC 文件表项、拦截二手摘录编造出处的必要性。",
        "purpose": "验证结构化一手事实底稿对控制模型幻觉的关键作用。"
      },
      "title": "UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "UnitedHealth Group Incorporated"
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

沿着前六卷建立的方法，评估一家大型公司往往要同时翻阅它和上下游七八家企业的年报、季报、重大事项公告与电话会记录。单靠个人肉眼精读，很容易因为精力耗尽只盯住熟悉的两三家公司；可一旦把研究交给自动化工具，又常滑向两种极端——要么把商业壁垒压缩成死板的量化打分公式，要么直接扔一句“帮我写一份深度投研报告”给 Agent，换回一篇行文流畅、却暗藏编造附注与算术硬伤的二手拼贴稿。

承接[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)的证据分层、[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)的财报清洗，以及[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)的复核框架，本篇作为卷七的起点，明确界定**研究者、Agent 与确定性程序**在广谱一手研究里的职责边界。

## 研究者、Agent 与确定性程序的三方分工 {#nb-i01-triad-boundary}

在基本面研究里，把人类、Agent 与确定性代码混成一团使用，往往会把三者各自的短板叠加在一起：语言模型擅长跨文档阅读与抽取结构，却容易在多步加减乘除与长串附注页码上出现幻觉；程序代码算得零误差且严守时间截断，却读不懂新合同条款里的议价权转移；研究者善于洞察商业机制与取舍赔率，覆盖宽度却远不及工具。

让三方各守一摊、互不越界，广谱研究才能同时兼顾覆盖面与可核查精度：

<figure class="flow-figure" id="nb-i01-triad-fig">
<div class="ff-head"><p class="ff-title">广谱一手研究的三方协作契约：机制判断、广谱检索与确定性验算</p><span class="ff-sub">每类工作交给最不容易出错的执行者，不把商业推理交给公式，也不把算账交给语言模型</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 202" role="img" aria-label="三方协作边界图：左侧研究者负责提出决定性商业问题、定义 1 至 3 年路径瓶颈、分配非价格权重、敲定双向证伪门槛与账户仓位决策；中间 Agent 负责广谱检索 SEC 10-K/10-Q/8-K/DEF 14A 原件、定位表外租约与担保附注、摘录电话会原话并起草反方钢人论证；右侧确定性程序负责按披露日硬截断防穿越、依 Inline XBRL（内嵌式可扩展商业报告语言，将人读财报与机读标签合一）词典抓取结构化字段、自动复算三表恒等式与权重加总、执行美元加权汇总与价差闭合验算。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="218" height="166" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="123" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">研究者 · 机制与决策</text>
  <text x="28" y="72" font-size="11" fill="#22392f">• 提出决定性商业卡点问题</text>
  <text x="28" y="94" font-size="11" fill="#22392f">• 界定路径分叉与竞争壁垒</text>
  <text x="28" y="116" font-size="11" fill="#22392f">• 凭非价格事实定权重与余量</text>
  <text x="28" y="138" font-size="11" fill="#22392f">• 拍板账户门槛与仓位取舍</text>
  <text x="123" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#23695a">不允许外包给因子打分表</text>
  <rect x="251" y="18" width="218" height="166" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="360" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">Agent · 广谱一手检索</text>
  <text x="265" y="72" font-size="11" fill="#22392f">• 批量扫描多公司 SEC 原件</text>
  <text x="265" y="94" font-size="11" fill="#22392f">• 抽取表外租约、担保与口径差</text>
  <text x="265" y="116" font-size="11" fill="#22392f">• 定位电话会原话与发言时态</text>
  <text x="265" y="138" font-size="11" fill="#22392f">• 依据原件起草对手盘钢人稿</text>
  <text x="360" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b5483a">不允许凭记忆裸算财务比率</text>
  <rect x="488" y="18" width="218" height="166" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="597" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">确定性程序 · 算术与时间门</text>
  <text x="502" y="72" font-size="11" fill="#22392f">• 按提交日硬过滤防后见穿越</text>
  <text x="502" y="94" font-size="11" fill="#22392f">• 解析 Inline XBRL 科目与单位</text>
  <text x="502" y="116" font-size="11" fill="#22392f">• 复算三表恒等式与 Minsky 覆盖</text>
  <text x="502" y="138" font-size="11" fill="#22392f">• 核对 ∑w_i + r = 1 与瀑布闭合</text>
  <text x="597" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22392f">同输入必得完全相同复算值</text>
</svg>
</div>
<figcaption>把“找原件”“做算术”“下判断”拆给三类执行者后，研究扩展到数十家上下游公司时依然能逐笔回溯。</figcaption>
</figure>

按这张契约运转，Agent 承担的是把十份 10-K 与电话会摊平到研究者案头的“广谱调研员”，确定性脚本充当冷酷无情的“复算会计”，而关于一门生意护城河深浅、产能消化节奏和该不该扣动交易扳机的最终主权，始终掌握在研究者手里。

## 结构化三层底稿与裸写研报实证对照 {#nb-i01-layered-dossier}

传统单文件研究报告把原始数据、计算过程和投资观点揉在同一段散文里。一旦让 Agent 照这种格式“一键生成”复杂公司分析，哪怕文中混进了一个错误的附注数字或一处过时的会计口径，流畅的修辞也会把它严密包住，肉眼通读极难察觉。

<span data-text-versions id="nb-i01-text-dossier">更稳妥的防错做法，是把单家公司的研究底稿物理拆成**三层独立文件**——一手原件摘录层、确定性程序验算层与机制判断留档层——让出处核对、数学复算与商业推理各自独立验收<span data-text-detail>（第一层每条数据强制绑定 SEC EDGAR 申报文件、附注编号、会计期间与原文定位，隔绝二手媒体转述；第二层依据统一 Inline XBRL 词典自动重算资产负债表平衡、自由现金流调节、索取权桥接与路径加权期望，恒等式偏差直接报错停机；第三层专供研究者留档路径权重依据与双向证伪指标）</span>。[^sec-ixbrl]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-i01-workflow-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">复杂财报协作实证：直接让 Agent 写综合研报 vs. 三层结构化底稿</p><div class="ff-switch" role="group" aria-label="切换协作模式" hidden><button type="button" data-ff-view-choice="monolith" aria-pressed="true">高风险做法：一键裸写综合研报</button><button type="button" data-ff-view-choice="layered" aria-pressed="false">稳健做法：原件定位＋程序验算＋机制留档</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="monolith">
<svg viewBox="0 0 720 192" role="img" aria-label="反例：直接让 Agent 写综合投研报告的三处典型失效——在 UnitedHealth Group（UNH）这类复杂准备金财报上容易拼凑或张冠李戴附注出处；在 Caterpillar（CAT）上误把内部铁路分部重分类写成资产剥离；在 NVIDIA（NVDA）上沿用窄口径现金漏算 341.43 亿美元流动有价债务证券，把净现金龙头倒算成净负债。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="i01-mn-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="14" y="28" width="176" height="136" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="102" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">单一指令裸写研报</text>
  <text x="102" y="84" text-anchor="middle" font-size="11" fill="#3c4c44">事实、心算比率、观点</text>
  <text x="102" y="104" text-anchor="middle" font-size="11" fill="#3c4c44">混在同一篇流畅散文里</text>
  <text x="102" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b5483a">读着顺畅 · 极难验错</text>
  <line x1="190" y1="96" x2="224" y2="96" stroke="#b5483a" stroke-width="2" marker-end="url(#i01-mn-r)"/>
  <rect x="230" y="16" width="476" height="48" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="246" y="38" font-size="11.5" font-weight="700" fill="#b5483a">UNH 复杂附注失真：二手摘要拼凑，容易张冠李戴乃至编造无法定位的附注出处</text>
  <text x="246" y="56" font-size="10.5" fill="#5e6d65">缺少行号与申报表项绑定，审稿时难辨真假</text>
  <rect x="230" y="72" width="476" height="48" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="246" y="94" font-size="11.5" font-weight="700" fill="#b5483a">CAT 分部与时态误读：把铁路内部分部重划写成“资产剥离”，夸大估值偏差</text>
  <text x="246" y="112" font-size="10.5" fill="#5e6d65">反方论述为了凑圆价差顺手模糊时态</text>
  <rect x="230" y="128" width="476" height="48" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="246" y="150" font-size="11.5" font-weight="700" fill="#b5483a">NVDA 科目漏算：漏读 341.43 亿流动有价债，将净现金龙头误判为净负债</text>
  <text x="246" y="168" font-size="10.5" fill="#5e6d65">缺少资产负债表前四行交叉恒等式校核</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="layered" hidden>
<svg viewBox="0 0 720 192" role="img" aria-label="正例：三层结构化研究底稿流水线。第一层一手原件摘录逐条绑定 SEC 申报编号、表名、行号与提交日，查无实据一律退回；第二层确定性脚本自动复算三表恒等式、广义现金（补齐 NVDA DebtSecuritiesCurrent）、双口径 Minsky 与瀑布闭合，发现异常即停机报警；第三层独立机制判断底稿记录非价格权重、余量与双向观察指标，供事后复盘逐层溯源。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="i01-ly-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="20" width="206" height="152" rx="9" fill="#fbfbf6" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="117" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">第一层：一手原件底稿</text>
  <text x="28" y="74" font-size="11" fill="#3c4c44">• 绑定 10-K / 10-Q / 8-K</text>
  <text x="28" y="96" font-size="11" fill="#3c4c44">• 注明表名、附注与期间</text>
  <text x="28" y="118" font-size="11" fill="#23695a">• 查无原件定位一律退回</text>
  <text x="117" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#23695a">拦下 UNH 幻觉与 CAT 误读</text>
  <line x1="220" y1="96" x2="252" y2="96" stroke="#23695a" stroke-width="2" marker-end="url(#i01-ly-g)"/>
  <rect x="258" y="20" width="206" height="152" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="361" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">第二层：程序验算底稿</text>
  <text x="272" y="74" font-size="11" fill="#3c4c44">• 自动复算三表恒等式</text>
  <text x="272" y="96" font-size="11" fill="#3c4c44">• 校验广义现金与全口径债</text>
  <text x="272" y="118" font-size="11" fill="#23695a">• 验算 ∑w_i + r = 1 闭合</text>
  <text x="361" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#23695a">补回 NVDA 341.4 亿短投</text>
  <line x1="464" y1="96" x2="496" y2="96" stroke="#23695a" stroke-width="2" marker-end="url(#i01-ly-g)"/>
  <rect x="502" y="20" width="204" height="152" rx="9" fill="#23695a"/>
  <text x="604" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">第三层：机制判断底稿</text>
  <text x="516" y="74" font-size="11" fill="#e5efe9">• 因果路径与瓶颈权重</text>
  <text x="516" y="96" font-size="11" fill="#e5efe9">• 带截止日双向证伪线</text>
  <text x="516" y="118" font-size="11" fill="#e5efe9">• 事前冻结供 1–3 年复盘</text>
  <text x="604" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7e8df">错因可精确落到具体哪一层</text>
</svg>
</div>
<figcaption>点击切换两种协作流程。UnitedHealth Group（UNH）、Caterpillar（CAT）与 NVIDIA（NVDA）的实证纠错均源于把原件定位与程序复算从散文中独立拆出（具体九类财报口径排雷细案集中收在收官篇<a href="/zh/notebook/forward-review-accounting-traps/">《事前留档、口径排雷与前向基本面复盘》</a>，本篇聚焦分工契约本身）。</figcaption>
</figure>

这三层分开以后，审核效率反而成倍提高：研究者不再需要逐字怀疑一篇两万字长文里的每个百分比，可优先抽检第一层原件链接与第二层恒等式报警，把主要精力收回第三层的商业机制推演上。不过这套分工仍有两道不能放手的边界：一是**程序恒等式能抓算术错，抓不住 Agent 对未入表文字附注的静默漏读**（如隐藏的债务契约触发条款、SPV 担保或管理层口径微调，抽出的数字本身完全配平），重大仓位仍需人工定向精读关键附注；二是 **Inline XBRL 与季度 Reg FD 属美股本土标准**，港股、A 股、欧洲及日韩市场常见半年报 PDF 与较稀疏的机器标签，取数颗粒度与披露时滞需因地制宜。[^unh-q3]<sup>，</sup>[^cat-q3]<sup>，</sup>[^nvda-q2]

## 截止日冻结与五档披露质量标记 {#nb-i01-cutoff-quality}

在跨公司或多时点研究里，两类技术隐患最容易在无声中破坏可信度：**后见信息穿越**与**口径颗粒度混为一谈**。

<span data-text-versions id="nb-i01-text-regfd">先说时间边界。每一份 SEC 申报都有两个不同日期——**会计期末**（`period_end`）与**公开提交日**（`filing_date`）；确定性程序一律按 `filing_date <= 研究截止日` 设立硬过滤门，绝不提前读入尚未公开的报表<span data-text-detail>（例如同样截至 `2026-09-30` 的三季报，Amazon（AMZN）提交日为 `2026-10-30`，CAT 为 `2026-11-04`；依据美国 SEC Regulation FD 公平信息披露规则，上市公司不得向少数机构提前泄露重大未公开信息，因此在 10 月中旬做截面研究时，即便三季度已结束，系统也须拦截 11 月初才披露的季报）</span>。[^sec-regfd]<sup>，</sup>[^finra-earnings]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

再说披露质量。现实财报从来不是整齐划一的数据库，各家公司在客户集中度、债务到期拆分或细分毛利上的披露深度千差万别。让 Agent 和脚本在入库时给每一条数值显式贴上**五档质量标记**，就能防止模糊代理伪装成精确事实：

<figure class="flow-figure" id="nb-i01-quality-fig">
<div class="ff-head"><p class="ff-title">披露读数五档质量标记谱系：从直接申报到“未知不补零”</p><span class="ff-sub">程序与 Agent 入库时必须显式标注数据成色，禁止静默用零或粗糙代理冒充一手直出</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 202" role="img" aria-label="五档披露质量标记谱系：一、直接申报（Reported），主表或附注直出且绑定行号，可直接进算；二、口径代理（Proxy），如 CoreWeave（CRWV）主表一年到期债 61.8 亿美元代理附注追索与非追索全口径 75.13 亿美元，须明示替代式并优先补查附注；三、年度或滚动折算（Annualized / TTM），拼接年报与季报须标明报告期频率，防年报 67% 客户集中度覆盖 Q2 单季 36%；四、重分类断点（Reclassification Break），如 CAT 铁路业务由 P&amp;E 调入 RI，强制在断点处切开历史同比；五、未单列披露（Undisclosed），严格保留未知标记，绝不静默填 0 伪造行业加总。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="14" width="692" height="32" rx="6" fill="#f3f8f4" stroke="#23695a" stroke-width="1.2"/>
  <text x="28" y="34" font-size="11.5" font-weight="700" fill="#23695a">① 直接申报（Reported）</text>
  <text x="210" y="34" font-size="11" fill="#22392f">主表或附注原文直出，绑定提交日与表项名称 → 直接进入恒等式复算</text>
  <rect x="14" y="52" width="692" height="32" rx="6" fill="#fbfbf6" stroke="#b9d0c2" stroke-width="1.2"/>
  <text x="28" y="72" font-size="11.5" font-weight="700" fill="#22392f">② 口径代理（Proxy）</text>
  <text x="210" y="72" font-size="11" fill="#3c4c44">显式写明替代公式与偏差方向（例：CRWV 主表短债 61.8 亿 vs 附注全口径 75.13 亿）</text>
  <rect x="14" y="90" width="692" height="32" rx="6" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.2"/>
  <text x="28" y="110" font-size="11.5" font-weight="700" fill="#8f6033">③ 年度／滚动折算（TTM）</text>
  <text x="210" y="110" font-size="11" fill="#3c4c44">跨季报年报拼接必标频率，防旧年报口径覆盖新季报（例：CRWV 67% vs 36%）</text>
  <rect x="14" y="128" width="692" height="32" rx="6" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.2"/>
  <text x="28" y="148" font-size="11.5" font-weight="700" fill="#8f6033">④ 重分类断点（Break）</text>
  <text x="210" y="148" font-size="11" fill="#3c4c44">分部或口径变更处强制切断前后同比（例：CAT 铁路业务从 P&amp;E 调入 RI）</text>
  <rect x="14" y="166" width="692" height="32" rx="6" fill="#faeae7" stroke="#b5483a" stroke-width="1.3"/>
  <text x="28" y="186" font-size="11.5" font-weight="700" fill="#b5483a">⑤ 未单列披露（Unknown）</text>
  <text x="210" y="186" font-size="11" fill="#b5483a">严守“未知绝不按 0 填补”，如实记录披露盲区并输出行业覆盖率</text>
</svg>
</div>
<figcaption>把五档质量标签固化在数据表字段里，后续做跨公司汇总与异常预警时，就能一眼看清缺口究竟来自真风险还是统计盲区。</figcaption>
</figure>

<span data-text-versions id="nb-i01-text-quality">其中最容易被忽视的是第二档与第五档的交叉隐患<span data-text-detail>（以 CoreWeave（CRWV）为例：若自动化脚本只读取主表 XBRL 简项标签，会抓到 61.8 亿美元的一年内到期债务代理值，漏掉债务附注 Note 10 中追索与非追索合并后的 75.13 亿美元全口径；而一旦在程序里强制标注“主表代理，待附注核实”，研究者在触碰偿债红线前就会立刻翻开附注补齐 13.33 亿美元差额。同样地，某家供应商未披露客户预付款时保留“未单列”标记，才能避免跨公司汇总把缺数当成零预收）</span>。[^crwv-q2]<sup>，</sup>[^crwv-10k]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 电话会原话定位与价格隔离核查 {#nb-i01-transcript-firewall}

除正式财务报表外，业绩电话会问答是捕捉产能交期、涨价阻力与客户心态变化的重要窗口。可管理层在口头表达里常常夹杂修饰与远期愿景，Agent 摘要一不小心就会把“我们正在筹划 2027 年爬坡的新产线”浓缩成“新增产能已开始贡献营收”。

让电话会材料安全进入研究流程，需要过两道闸门：第一道是**原话与时态核验**——每条电话会摘录必须保留逐字原话、发言人职位、明确的时态标签（区分“已确认交付”、“在建爬坡”与“远期意向”），并标明它能否在 10-Q 预付款、资本开支或采购承诺里找到报表印证（例如核查 CAT 1.5 GW 发动机扩产计划尚处起步爬坡阶段，并未在当季完成交付）；第二道是**价格污染隔离检查**——在把 Agent 整理的简报与反方钢人初稿交给研究者定权重之前，程序与人工先扫除所有混入正文的卖方目标价、估值倍数变化、资金流猜测及近期股价涨跌幅表述，只留纯非价格一手事实。

<figure class="flow-figure" id="nb-i01-gate-fig">
<div class="ff-head"><p class="ff-title">电话会原话核验与入权前价格隔离清洗门</p><span class="ff-sub">先锁死原话时态与报表勾稽，再剔除价格信号污染，才能把干净材料交给权重与跨表环节</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 186" role="img" aria-label="电话会原话核验与价格隔离门流向图：左侧输入业绩电话会实录、新闻稿与外部摘要；中间第一道门执行原话四字段封装（逐字引文、发言人身份、已交付／在建／意向三态标签、与 10-Q 预付款及采购承诺的勾稽核对）；第二道门执行价格污染隔离清洗，剥离混入文本的卖方目标价、近期涨跌与估值倍数评论；右侧输出洁净的非价格事实包，分别送入个股路径权重评定与下一篇跨公司三表对账网。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="i01-gt-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="24" width="158" height="138" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="93" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#22392f">原始口头与公开文本</text>
  <text x="28" y="80" font-size="10.5" fill="#3c4c44">• Reg FD 业绩电话会</text>
  <text x="28" y="102" font-size="10.5" fill="#3c4c44">• 投资者日与 8-K 简报</text>
  <text x="28" y="124" font-size="10.5" fill="#5e6d65">• 上下游同行口径对比</text>
  <line x1="172" y1="93" x2="196" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#i01-gt-g)"/>
  <rect x="202" y="18" width="176" height="150" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="290" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">闸门一：原话与时态</text>
  <text x="216" y="70" font-size="10.5" fill="#22392f">1. 逐字原话＋发言人职位</text>
  <text x="216" y="92" font-size="10.5" fill="#22392f">2. 区分已交付／在建／意向</text>
  <text x="216" y="114" font-size="10.5" fill="#22392f">3. 核对 10-Q 预收或采购</text>
  <text x="290" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#23695a">防远期规划混成即期业绩</text>
  <line x1="378" y1="93" x2="402" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#i01-gt-g)"/>
  <rect x="408" y="18" width="158" height="150" rx="9" fill="#faeae7" stroke="#b5483a" stroke-width="1.4"/>
  <text x="487" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">闸门二：价格清理</text>
  <text x="420" y="72" font-size="10.5" fill="#3c4c44">✕ 剥离卖方目标价</text>
  <text x="420" y="94" font-size="10.5" fill="#3c4c44">✕ 剥离近期涨跌叙事</text>
  <text x="420" y="116" font-size="10.5" fill="#3c4c44">✕ 剥离倍数扩张点评</text>
  <text x="487" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b5483a">守住非价格权重红线</text>
  <line x1="566" y1="93" x2="590" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#i01-gt-g)"/>
  <rect x="596" y="28" width="110" height="130" rx="9" fill="#23695a"/>
  <text x="651" y="64" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">洁净事实包</text>
  <text x="651" y="94" text-anchor="middle" font-size="10.5" fill="#e5efe9">入路径权重</text>
  <text x="651" y="114" text-anchor="middle" font-size="10.5" fill="#e5efe9">入反方钢人</text>
  <text x="651" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7e8df">入跨表对账</text>
</svg>
</div>
<figcaption>先验原话时态、再清价格污染，能保证交给研究者和反方钢人论证的每一条线索都既真实可溯，又不夹带盘面情绪。</figcaption>
</figure>

至此，单家公司从 SEC 原件抽取、程序复算、质量标定到电话会清洗的人机协作规矩全部立稳。下一篇[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)将把这套分工一次性扩展到整条上下游产业链，用几十份财报织成客观的跨公司对账网，最后在[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)完成全书收束。

[^sec-ixbrl]: U.S. Securities and Exchange Commission，[Inline XBRL Structured Data Overview](https://www.sec.gov/structureddata/inline-xbrl)，2026-12-02 查阅，关于机读 XBRL 标签与人读财务报表统一披露及 EDGAR 数据核对的官方规范。
[^unh-q3]: UnitedHealth Group Incorporated，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm)，2026-11-03 提交，复杂医疗保险分部消抵与准备金附注结构。
[^cat-q3]: Caterpillar Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)（2026-11-04，Note 16 分部重分类与 1.5 GW 产能计划）及 [Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm)。
[^nvda-q2]: NVIDIA Corporation，[Q2 FY2027 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)，2026-08-26 提交，资产负债表现金及等价物（224.43 亿美元）与流动有价债务证券（341.43 亿美元）。
[^sec-regfd]: U.S. Securities and Exchange Commission，[Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD）](https://www.sec.gov/rules/final/33-7881.htm)，2000-08-15 发布。
[^finra-earnings]: FINRA，[What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，2026-09-23 查阅，关于季度财报公布日与市场重估时序的说明。
[^crwv-q2]: CoreWeave, Inc.，[Q2 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，Note 2（Q2 单季客户集中度 36%）与 Note 10（合并追索与非追索一年内到期债务 75.13 亿美元）。
[^crwv-10k]: CoreWeave, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm)，2026-03-02 提交，2025 年度客户集中度 67.0%，与季报口径对照。


## Sources
- [FINRA：What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season): 本篇采用的公开资料：FINRA：What Is Earnings Season?。具体采用范围见文章脚注与 Agent 阅读材料。
- [SEC Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD & Rule 10b5-1）](https://www.sec.gov/rules/final/33-7881.htm): 美国证监会（SEC）公平披露规则（Regulation FD）与 10b5-1 预先交易计划规则终稿，界定上市公司重大非公开信息的对称公开要求及高管按预设 10b5-1 计划减持的监管边界。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [SEC：Inline XBRL Structured Data Overview](https://www.sec.gov/structureddata/inline-xbrl): 美国证券交易委员会（SEC）关于 Inline XBRL 结构化财务申报规范、机读标签与人读原件统一及 EDGAR 检索口径的官方说明。
- [Caterpillar Inc.：Q2 2026 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000046/cat-20260630.htm): Caterpillar 2026 年第 2 季度 Form 10-Q（2026-08-05 提交 SEC）：配合 Q3 Form 10-Q 核对 Rail 分部重分类与产能重启时态表述，验证对手盘“剥离”误读与裁判修正。
- [CoreWeave, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm): CoreWeave 2025 财年年报（2026-03-02 提交 SEC）：披露年度客户集中度 67.0%，与 2026 年 Q2 Form 10-Q 的 36% 形成年报—季报频率错配除错样本。
- [UnitedHealth Group Incorporated：Q3 2026 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/731766/000073176626000266/unh-20260930.htm): UnitedHealth Group 2026 年第 3 季度 Form 10-Q（2026-11-03 提交 SEC）：用于说明复杂分部与准备金附注研读中逐条回查 SEC 原始披露定位、防范二手摘录失真的核验方法。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。

## Content relations
```json
[
  {
    "from": "zh-agent-collaboration-judgment-verification",
    "relation": "part_of",
    "to": "topic-I",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [盈利质量与可比口径](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [组合再平衡、持续跟踪与复盘](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-rebalancing-tracking-review/)
- [跨公司三表印证与产业链对账](https://ou-liu-red-sugar.github.io/zh/notebook/cross-company-three-statements/)
- [事前留档、口径排雷与前向基本面复盘](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)
