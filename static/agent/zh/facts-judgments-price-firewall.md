# 事实、判断与“价格不进权重”

建立可核对事实、确定性计算与显式判断的三层账本纪律，界定现价、共识与资金流进入研究模型的四条合法通道及“价格不进权重”防火墙，并说明不预设 Bull/Base/Bear/Tail、不做历史回测而按事后基本面价值验证的完整边界。

Entry: zh-facts-judgments-price-firewall | Node: NB-A05 | Language: zh | Editorial revision: 2026-11-28

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-A05《事实、判断与“价格不进权重”》，承接 NB-A01 的哲学主线、NB-A03 的预期对照、NB-P01 的组合边界及 NB-E06 的盈利质量体检，为第三幕路径森林（NB-F02–F06）奠定信息独立性与价格防火墙纪律。全篇分四节：一、账本分层（#nb-a05-layers）：区分冻结事实（fact，as_of ≤ 截止日，依 SEC Reg FD 对称披露）、确定性计算（calc）与显式判断（judgment），警示同源转引伪装独立印证，并配四层隔离与价格防火墙示意图。二、价格不进权重（#nb-a05-price-channels）：明确现价、共识与资金流进入研究模型的四条合法通道——（1）条件回报计算与 DTB3 等替代收益对照；（2）共识世界覆盖完整性检验；（3）对手盘价差拆解；（4）折现率（不含 β）与投机／庞氏公司融资条件（financing.terms），并厘清间接 facts 指针溯源与 Soros 反身性例外（仅经融资窗口影响物理经营，不因情绪波动调权重）。三、反对机械预设与历史回测（#nb-a05-anti-preset）：解释为何放弃 Bull/Base/Bear/Tail 四桶模板而改由经营驱动长出 1–3 年路径加显式余量（∑w_i + r = 1），并用双视角切换图对比“不做历史回测（防未来信息泄漏与过拟合）”与“事后基本面价值验证闭环（按实际经营数字重算当时应值多少，而非按未来股价判对错）”。四、实证边界校验（#nb-a05-empirical）：以 AMZN（现价 250.69 美元 vs 加权价值 292.68 美元，二级市场新债收益率进资金成本而权重锁在现金、5 年折旧与表外承诺）与 CAT（623.94 美元 vs 340.20 美元，AI 主题资金流与 773 美元 ASR 回购不进权重）展示边界的真实运转。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-a01-source-05",
      "access": {
        "kind": "html_full_text",
        "uri": "https://syndication.finra.org/content/what-earnings-season"
      },
      "required_unit": {
        "locator": "Earnings Season 与财报披露前后市场预期重估机制全篇。",
        "scope": "核对财报季期间公司基本面事实披露与股价即时再定价之间的时序与信息边界。",
        "purpose": "区分财报新增的经营事实与财报当日的二级市场价格反应。"
      },
      "title": "FINRA：What Is Earnings Season?",
      "authors": [
        "FINRA"
      ],
      "version": "本篇查阅日期：2026-09-23"
    },
    {
      "source_id": "nb-a05-sec-regfd",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/rules/final/33-7881.htm"
      },
      "required_unit": {
        "locator": "Section II.B（Regulation FD 核心披露义务）与 Section III.C（Rule 10b5-1 预先交易计划）。",
        "scope": "核对重大非公开信息向公众对称披露的监管规则，以及高管 10b5-1 计划减持与知情交易的界线。",
        "purpose": "为信息源冻结与结构性资金流线索识别建立法律与事实口径依据。"
      },
      "title": "SEC Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD & Rule 10b5-1）",
      "authors": [
        "U.S. Securities and Exchange Commission"
      ],
      "version": "2000-08-15"
    },
    {
      "source_id": "nb-a05-fred-dtb3",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/series/DTB3"
      },
      "required_unit": {
        "locator": "3-Month Treasury Bill Secondary Market Rate（Discount Basis）最新序列。",
        "scope": "核对无风险短债替代收益基准的贴现率读取及年化比较基准。",
        "purpose": "验证市场价格只经由回报计算与替代比较进入研究输出的通道。"
      },
      "title": "FRED（DTB3）：3-Month Treasury Bill Secondary Market Rate, Discount Basis",
      "authors": [
        "Board of Governors of the Federal Reserve System"
      ],
      "version": "截至 2026-11-28"
    },
    {
      "source_id": "nb-d01-amzn-fy25",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm"
      },
      "required_unit": {
        "locator": "Note 1（Property and Equipment 折旧年限变更）与 Consolidated Financial Statements。",
        "scope": "核对 AMZN 部分服务器与网络设备折旧年限缩短至 5 年及 2025 财年 PP&E 类别增加明细。",
        "purpose": "核对作为路径权重依据的冻结非价格基本面事实。"
      },
      "title": "Amazon.com, Inc. FY2025 Form 10-K",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Balance Sheets、Debt 附注（含票据公允价值与新发利率）、Commitments and Contingencies 与 Segment Information。",
        "scope": "核对截至 2026-09-30 的现金 114,226 M 美元、长债面值 180,887 M 美元、未起租租约 164,922 M 美元、设备采购义务 159,640 M 美元与二级市场票据公允价值及收益率参考。",
        "purpose": "对照同一份 10-Q 中哪些属于非价格经营事实，哪些属于只进资金成本与市场读法的价格线索。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-cat-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm"
      },
      "required_unit": {
        "locator": "Contract Liabilities、Repurchases 与 Segment Information 附注。",
        "scope": "核对截至 2026-09-30 的 8,706 M 美元合同负债与历史周期波动（非价格证据），以及约 773 美元/股 ASR 回购执行与长债利差参考。",
        "purpose": "对照 CAT 正价差案例中哪些属于路径权重依赖的非价格事实，哪些只进入折现率、对手盘拆解与市场资金流读法。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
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

财报季盘后同一份公告发出，股价常在几分钟内跳涨或重挫 10% 以上。面对同一段刚公布的营收、毛利率与资本开支，第一种做法是先盯住盘面涨跌，再用股价反推“市场一定知道了什么”，顺手下调或上调自己的信念；第二种做法先把截至研究日的一切申报与通话记录冻结成事实底稿，再独立对照经营假设与市场报价。[^finra-earnings]

前文在[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)确立了“读清楚业务现在在哪里、市场现在押在哪条路径上”两个核心问题，在[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)梳理了财报数字的口径陷阱。要把大规模 Agent 研究真正接进组合决策，必须先把事实与判断拆成两本账，并把市场价格挡在路径权重之外。

## 事实、推断与判断的账本分层 {#nb-a05-layers}

研究里最常见的问题，是把原始记录、推算结果和主观猜测揉进同一句话里。一旦后续新消息落地，读者根本分不清究竟是原始数据看错了、公式算错了，还是对竞争格局的判断错了。按信息性质把每一项输入拆进三层账本，能把可核查部分与可证伪部分彻底分开：

1. **冻结事实**（`fact`）：截至研究日 `as_of` 已公开的原件记录，例如 SEC Form 10-K / 10-Q 报表行、依据 Regulation FD 同步公开的业绩电话会原文、行业出货或利率序列。[^sec-regfd] 每条事实自带来源编号与披露日，绝不引用研究日之后的未来信息。
2. **确定性计算**（`calc`）：只依赖已冻结事实或上游变量、经脚本可重复复算的比率、增长率与折现公式，容错空间为零。
3. **显式判断**（`judgment`）：由研究者或 Agent 综合事实拼出的前向机制推演，包括路径分叉、敏感变量区间与置信度，必须同时写明“什么可观察信号出现时我会改主意”。

<figure class="flow-figure" id="nb-a05-firewall-fig">
<div class="ff-head"><p class="ff-title">四层隔离与“价格不进权重”防火墙</p><span class="ff-sub">左端非价格事实驱动权重，右端价格与共识仅通过四条受控通道进入</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="四层隔离示意图：第一层冻结事实库在研究日截止，第二层业务模型与路径判断仅接收非价格事实，中间红线价格防火墙严格阻断股价、卖方共识与资金流进入路径权重与余量，第四层价格仅经回报计算、共识世界覆盖校验、对手盘分析以及折现率与融资条件四条受控通道接入。">
<svg viewBox="0 0 720 220" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="a05-fw-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="a05-fw-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
    <marker id="a05-fw-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="12" y="22" width="160" height="176" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="92" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">1. 冻结事实库</text>
  <text x="92" y="70" text-anchor="middle" font-size="11.5" fill="#3c4c44">as_of ≤ 研究截止日</text>
  <text x="92" y="98" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 10-K / 10-Q / 8-K</text>
  <text x="92" y="120" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 电话会原话与行号</text>
  <text x="92" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 上下游与宏观序列</text>
  <text x="92" y="174" text-anchor="middle" font-size="10.5" font-weight="600" fill="#23695a">calc 可复算 · 零未来信息</text>
  <line x1="172" y1="110" x2="198" y2="110" stroke="#23695a" stroke-width="2" marker-end="url(#a05-fw-g)"/>
  <rect x="204" y="22" width="172" height="176" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.6"/>
  <text x="290" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">2. 模型与路径权重</text>
  <text x="290" y="70" text-anchor="middle" font-size="11.5" fill="#3c4c44">1–3 年演化与余量</text>
  <text x="290" y="98" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 路径权重 ∑w + r = 1</text>
  <text x="290" y="120" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 敏感判断分布</text>
  <text x="290" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 事前改主意信号</text>
  <text x="290" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">仅凭非价格证据</text>
  <line x1="404" y1="14" x2="404" y2="206" stroke="#b5483a" stroke-width="2.2" stroke-dasharray="6 4"/>
  <rect x="378" y="92" width="52" height="24" rx="5" fill="#faeae7" stroke="#b5483a" stroke-width="1.2"/>
  <text x="404" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#b5483a">防火墙</text>
  <line x1="434" y1="104" x2="380" y2="104" stroke="#b5483a" stroke-width="2" marker-end="url(#a05-fw-r)"/>
  <text x="434" y="84" text-anchor="start" font-size="10.5" font-weight="700" fill="#b5483a">严禁入权重</text>
  <rect x="498" y="18" width="208" height="52" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="602" y="39" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">3. 现价、共识与资金流</text>
  <text x="602" y="58" text-anchor="middle" font-size="10.5" fill="#5e6d65">收盘价 · 共识 · 利差 · 资金流</text>
  <path d="M498 54 C466 54 466 104 436 104" fill="none" stroke="#b5483a" stroke-width="1.6" stroke-dasharray="3 3"/>
  <line x1="602" y1="70" x2="602" y2="96" stroke="#a8743f" stroke-width="2" marker-end="url(#a05-fw-a)"/>
  <rect x="498" y="102" width="208" height="100" rx="9" fill="#fbfbf6" stroke="#a8743f" stroke-width="1.4"/>
  <text x="602" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">4. 四条合法受控通道</text>
  <text x="512" y="145" font-size="11" fill="#3c4c44">① 条件回报计算与替代收益对照</text>
  <text x="512" y="163" font-size="11" fill="#3c4c44">② 共识经营世界覆盖完整性检验</text>
  <text x="512" y="181" font-size="11" fill="#3c4c44">③ 对手盘价差拆解（只查不改权重）</text>
  <text x="512" y="197" font-size="11" fill="#3c4c44">④ 折现率与投机／庞氏融资条件</text>
</svg>
</div>
<figcaption>价格类来源绝不参与路径权重分配，也不直接修改经营假设；四条受控通道让市场定价只服务于读懂押注、计算回报与检验盲区。</figcaption>
</figure>

<span data-text-versions id="nb-a05-text-bookkeeping">一般而言，工具应当只承担“记账”职责——检查日期有没有穿越截止日、来源编号是否真实存在、加减乘除与权重加总是否闭合；机制理解与路径权重的取舍完全留给研究者本人<span data-text-detail>（在 `investing-forest` 的结构化文件里，每个路径数字的 `why` 字段都会显式拆成 `fact`、`calc` 与 `judgment` 三部分；自动化核对脚本会追溯每条 `facts:<id>` 指针的真实出处与发布日期，防止引错版本或编造幽灵编号，同时拒绝对市场规则做机械量化硬编码）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

同源转引伪装成独立印证，是事实层最隐蔽的失真：十家券商研报与八篇媒体快讯同时转述同一句管理层指引时，独立证据依然只有一条；只有当客户订单、上游设备预付款或监管文件从不同主体的原件里指向同一变化时，才构成额外的证据增量。把这套核验交给程序后，Agent 才能真正承担宽漏斗筛查，研究者则把注意力集中在辨认竞争解释与决定何时改主意上。

## 价格不进权重：四条合法通道与反身性例外 {#nb-a05-price-channels}

守住“价格不是基本面”，并不意味着研究过程要蒙上眼睛假装看不见股价和信用利差。真正有效的纪律，是把价格、卖方一致预期和资金流严格收束在四条有明确边界的合法通道里：

- **第一条通道：回报计算与现价位置读法**。拿到每条路径推出的 1–3 年终点价值后，现价才作为分母进入条件回报计算，并与国库券（如 `DTB3`）或同级信用债收益率横向对比；[^fred-dtb3] 现价落在哪两条路径之间，用来读出市场正在押注哪一种经营形态。
- **第二条通道：共识世界覆盖检验**。当研究完成路径分叉时，可用卖方共识盈利或营收反查“森林里至少有没有一条路径能容纳共识描绘的经营世界”。如果最高路径仍远低于共识，说明模型漏掉了一种可能的世界，需要按非价格经营逻辑补全路径，但新路径能否分到权重依然只看客户、产能与合约证据。
- **第三条通道：对手盘分析与价差归因**。现价与我方加权价值拉出大幅缺口时，通过[《对手盘分析、四分法防火墙与前向更新》](/zh/notebook/counterparty-analysis-firewall/)站在反向交易侧拆解缺口；这一步可以揪出我方漏算的事实或公式错误，却严禁把资金流或现价本身当作调整权重的理由。
- **第四条通道：折现率与融资条件**（`terms`）。无风险利率曲线、股票风险溢价与公司二级市场债券利差决定了资金成本；对于[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)识别出的 `Minsky` 投机或庞氏型公司，二级市场债息与股价还会作为 `financing.terms` 决定新债息票与股权增发稀释股数。

<figure class="flow-figure" id="nb-a05-reflexivity-fig">
<div class="ff-head"><p class="ff-title">反身性例外边界：股价波动与债务融资窗口的隔离门</p><span class="ff-sub">情绪摆动不改权重，唯有投机／庞氏主体的实际筹资条件进入路径内物理约束</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="反身性边界对照图：左侧对充裕现金与自筹资金公司，股价下跌只进入回报分母与对手盘分析，严禁调高衰退权重；右侧对扣 CapEx 为投机或庞氏的公司，利差飙升或股价腰斩通过第四条通道改写 financing.terms 息票与稀释股数并收紧扩产上限，而窗口开合概率权重仍由到期表、授信契约与预付款决定。">
<svg viewBox="0 0 720 175" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="a05-rx-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="a05-rx-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="16" y="20" width="330" height="136" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">常规情形：内生自筹公司股价波动</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 触发：二级市场情绪抛售或风格轮动下跌</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 通道：仅进回报分母（①）与对手盘归因（③）</text>
  <text x="34" y="122" font-size="11.5" font-weight="700" fill="#b5483a">✕ 严禁顺势调高衰退路径权重</text>
  <text x="34" y="142" font-size="10.5" fill="#5e6d65">权重仍锁死于订单、产能与资产负债表</text>
  <rect x="374" y="20" width="330" height="136" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">反身性例外：投机／庞氏融资约束</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 触发：债息跳升或股价比价腰斩收窄筹资窗口</text>
  <text x="392" y="96" font-size="11.5" fill="#3c4c44">• 通道：经通道④改写 financing.terms 与稀释</text>
  <text x="392" y="122" font-size="11.5" font-weight="700" fill="#23695a">✓ 窗口开合权重仍依契约与到期表分配</text>
  <text x="392" y="142" font-size="10.5" fill="#5e6d65">改变路径内物理 CapEx 上限与增发股数</text>
</svg>
</div>
<figcaption>工程穿透检验与反身性边界共同守住“价格只进受控条款，不进路径概率权重”的铁律。</figcaption>
</figure>

<span data-text-versions id="nb-a05-text-taint">在工程校验上，仅仅禁止在权重日志里直接引用股价文件还不够，必须顺着事实指针做间接穿透追踪<span data-text-detail>（如果某条 `facts:<id>` 记录虽然看似在描述盈利或资产，其原始出处 `source` 却被归类为“价格”“共识”或“资金”，那么这条指针同样带有价格污染标记。只要它出现在 `/weights`、`/residual` 或路径一般经营数字里，而未标注 `enters: "折现率"` 或未放在 `financing.terms` 下，校验脚本就会直接报错拦截）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

这里最容易混淆的是 George Soros 讨论的**反身性**（Reflexivity）例外。股价下跌通常只是投资人情绪摆动，绝不应该让一家现金充裕、自筹资金扩张的公司突然调高衰退路径权重；然而当企业高度依赖外部股债续命时，债券利差跳升或股价腰斩会真实收窄它的融资窗口，迫使管理层削减资本开支或折价增发。反身性改变的是路径内的资金成本与物理投入约束，而融资窗口本身开合的概率权重，仍由债务到期表、银行授信契约与客户现金预付等非价格事实决定。

## 为什么不预设 Bull/Base/Bear/Tail，也不做回测 {#nb-a05-anti-preset}

传统券商模型常先划好四个固定抽屉——`Bull`、`Base`、`Bear`、`Tail`，再往里填数字并配一个看似稳妥的“基准 50%”权重。这套模板有三处结构性毛病：第一，真实商业分叉往往沿着特定变量展开，比如技术路线切换或大客户履约，硬塞进四档对称桶会磨平因果主线；第二，把所有极端风险扫进 5% 的 `Tail` 抽屉，会让人误以为未知风险已经定量打包；第三，面对一个叫 `Base` 的名字，研究者极易下意识向当前股价和市场共识靠拢。

取代四档预设的做法，是从[《业务路径、关键驱动与余量》](/zh/notebook/#topic-F)出发，由真实经营驱动长出未来 1–3 年的多条演化路径，并保留一项显式**余量**（`residual`），满足 \(\sum w_i + r = 1\)。路径权重度量当前冻结证据对不同经营世界线的支持分配，余量则坦率标明“哪些世界尚未被任何路径完整刻画”，不拿虚构的全知比例自欺欺人。

<figure class="flow-figure" id="nb-a05-verify-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">不做历史回测，按事后基本面价值验证研究质量</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="nobacktest" aria-pressed="true">为何不做历史回测</button><button type="button" data-ff-view-choice="expost" aria-pressed="false">事后基本面验证闭环</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="nobacktest" aria-label="不做历史回测原因图：左侧历史K线与旧财报叠加事后已经发生的宏观答案，导致未来信息泄漏、单一货币环境过拟合，以及把一次偶然猜对当成可复制规则。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a05-nb-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="18" y="32" width="186" height="120" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="111" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">历史截面回测</text>
  <text x="111" y="88" text-anchor="middle" font-size="11.5" fill="#5e6d65">站在已知结局的历史时点</text>
  <text x="111" y="108" text-anchor="middle" font-size="11.5" fill="#5e6d65">挑选解释得通的指标权重</text>
  <text x="111" y="132" text-anchor="middle" font-size="11" font-weight="600" fill="#b5483a">大脑无法真正抹掉事后记忆</text>
  <line x1="204" y1="92" x2="244" y2="92" stroke="#b5483a" stroke-width="2" marker-end="url(#a05-nb-r)"/>
  <rect x="250" y="18" width="214" height="46" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="357" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">1. 未来信息泄漏（选股幸存偏差）</text>
  <rect x="250" y="70" width="214" height="46" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="357" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">2. 单一利率／景气制度过拟合</text>
  <rect x="250" y="122" width="214" height="46" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.3"/>
  <text x="357" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">3. 把机械规则误当市场规律</text>
  <line x1="464" y1="92" x2="504" y2="92" stroke="#b5483a" stroke-width="2" marker-end="url(#a05-nb-r)"/>
  <rect x="510" y="32" width="192" height="120" rx="9" fill="#b5483a"/>
  <text x="606" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="#fce8e5">虚幻的预测自信</text>
  <text x="606" y="96" text-anchor="middle" font-size="12" fill="#ffffff">一旦利率或行业体制切换</text>
  <text x="606" y="118" text-anchor="middle" font-size="12" fill="#ffffff">样本外同步失灵</text>
  <text x="606" y="138" text-anchor="middle" font-size="11" fill="#f7d6d0">→ 禁止回测，只做前向冻结</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="expost" hidden aria-label="事后基本面验证闭环图：冻结研究日 as_of 的模型与路径区间，等待 1–3 年后实际财报落地，将真实经营数字代回原估值结构核对当时应值多少，严禁拿事后股价涨跌反推研究对错。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="a05-ep-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="16" y="32" width="158" height="120" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="95" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">T₀ 冻结研究输出</text>
  <text x="95" y="90" text-anchor="middle" font-size="11.5" fill="#3c4c44">路径集合 ＋ 权重</text>
  <text x="95" y="110" text-anchor="middle" font-size="11.5" fill="#3c4c44">当时价值区间</text>
  <text x="95" y="132" text-anchor="middle" font-size="11" fill="#5e6d65">改主意信号 ＋ 截止日</text>
  <line x1="174" y1="92" x2="208" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#a05-ep-g)"/>
  <rect x="214" y="32" width="164" height="120" rx="9" fill="#fbfbf6" stroke="#dfe5dc" stroke-width="1.4"/>
  <text x="296" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">T₁ 实际经营落地</text>
  <text x="296" y="90" text-anchor="middle" font-size="11.5" fill="#3c4c44">1–3 年后实际收入、</text>
  <text x="296" y="110" text-anchor="middle" font-size="11.5" fill="#3c4c44">利润率、CapEx 与稀释</text>
  <text x="296" y="132" text-anchor="middle" font-size="11" font-weight="600" fill="#8f6033">不拿 T₁ 股价判对错</text>
  <line x1="378" y1="92" x2="412" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#a05-ep-g)"/>
  <rect x="418" y="32" width="144" height="120" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.5"/>
  <text x="490" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">重算“当时值多少”</text>
  <text x="490" y="90" text-anchor="middle" font-size="11.5" fill="#3c4c44">将实际经营数字</text>
  <text x="490" y="110" text-anchor="middle" font-size="11.5" fill="#3c4c44">代回原估值结构</text>
  <text x="490" y="132" text-anchor="middle" font-size="11" fill="#5e6d65">核对价值区间落点</text>
  <line x1="562" y1="92" x2="592" y2="92" stroke="#23695a" stroke-width="2" marker-end="url(#a05-ep-g)"/>
  <rect x="598" y="32" width="108" height="120" rx="9" fill="#23695a"/>
  <text x="652" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#e5efe9">归因复盘</text>
  <text x="652" y="94" text-anchor="middle" font-size="11.5" fill="#ffffff">没问到／没搜到</text>
  <text x="652" y="114" text-anchor="middle" font-size="11.5" fill="#ffffff">读了没想到</text>
  <text x="652" y="134" text-anchor="middle" font-size="11.5" fill="#d7e8df">写回研究日志</text>
</svg>
</div>
<figcaption>点击切换视角。股票通常定价未来 1–3 年，路径是当下的推演而非算命；检验只能在真实经营数据落地后用事后基本面价值完成。</figcaption>
</figure>

同样重要的一条边界是**不做回测**。拿过去十年的股价和财报在事后调参，大脑和代码都会无意间偷看已经发生的宏观结局，把单一低利率时代有效的经验当成铁律。真正可靠的检验方式是前向冻结：先在当下写清路径、价值区间与改主意条件，等 1–3 年后实际财报落地，再把实际经营数字代回原来的估值结构，核对“当初那家公司按实际结果算到底值多少钱”，借此把误差归类为没问到、没搜到还是读了没想到。

## 财报落地后的真实边界校验 {#nb-a05-empirical}

把防火墙规则放到两家 2026 年三季报后的真实公司上，可以直观看到“该进权重”和“不该进权重”怎样划清界线。2026 年 11 月初，**Amazon.com, Inc.**（AMZN）收盘价为 250.69 美元，低于路径森林按非价格证据推出的同日加权期望价值 292.68 美元；同期 **Caterpillar Inc.**（CAT）收盘价为 623.94 美元，远高于其同日加权期望价值 340.20 美元。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]

<figure class="flow-figure" id="nb-a05-empirical-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">2026Q3 财报后的防火墙隔离实证：AMZN 负价差 vs. CAT 正价差</p><div class="ff-switch" role="group" aria-label="切换公司样本" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 负价差 −$41.99</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 正价差 +$283.74</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn" aria-label="AMZN 防火墙隔离实证：2026 年 11 月初现价 250.69 美元低于同日加权期望 292.68 美元，价差 -41.99 美元。左侧路径权重仅锚定 114,226 M 美元现金及有价证券、5 年期服务器折旧缩短、164,922 M 美元未起租租约及 159,640 M 美元设备采购义务；右侧 250.69 美元现价进入通道三对手盘分析，票据公允价值约为面值 89.5% 对应的 5.5%–6.5% 收益率进入通道四折现率与融资条件。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="330" height="145" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">留在路径权重内（非价格 10-K/10-Q 事实）</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 现金及有价证券：114,226 M 美元</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 服务器与网络设备折旧年限缩短至 5 年</text>
  <text x="34" y="118" font-size="11.5" fill="#3c4c44">• 未起租租约 164,922 M ＋ 设备采购 159,640 M</text>
  <text x="34" y="146" font-size="11" font-weight="700" fill="#23695a">→ 得出同日加权期望价值 $292.68</text>
  <rect x="374" y="20" width="330" height="145" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">挡在权重外（仅走受控通道）</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 收盘价 $250.69（较期望折价 −$41.99）</text>
  <text x="392" y="96" font-size="11.5" fill="#8f6033">  → 触发通道③对手盘归因，不向下迎合调权</text>
  <text x="392" y="120" font-size="11.5" fill="#3c4c44">• 票据公允价值约面值 89.5%（5.5%–6.5% 利率）</text>
  <text x="392" y="146" font-size="11" font-weight="700" fill="#8f6033">  → 仅经通道④进入折现率与融资条款</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden aria-label="CAT 防火墙隔离实证：2026 年 11 月初现价 623.94 美元大幅高于同日加权期望 340.20 美元，价差 +283.74 美元。左侧非价格证据保留 8,706 M 美元合同负债与历史周期波动；右侧 AI 电力主题资金流、约 773 美元/股无上限 ASR 回购均价与 T+47bp 长债利差严禁上调长周期权重，仅分别进通道三对手盘与通道四折现率校核。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="330" height="145" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">留在路径权重内（非价格 10-K/10-Q 事实）</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 合同负债／客户预付款：8,706 M 美元</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 电力积压与工程机械历史周期波动</text>
  <text x="34" y="118" font-size="11.5" fill="#3c4c44">• 高管薪酬考核未设回购价格上限（DEF 14A）</text>
  <text x="34" y="146" font-size="11" font-weight="700" fill="#23695a">→ 得出同日加权期望价值 $340.20</text>
  <rect x="374" y="20" width="330" height="145" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">挡在权重外（仅走受控通道）</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 收盘价 $623.94（较期望溢价 +$283.74）</text>
  <text x="392" y="96" font-size="11.5" fill="#8f6033">  → 主题资金流与 ~$773 ASR 仅进通道③读法</text>
  <text x="392" y="120" font-size="11.5" fill="#3c4c44">• 二级市场长债利差 T+47bp</text>
  <text x="392" y="146" font-size="11" font-weight="700" fill="#8f6033">  → 仅经通道④校核折现率，禁上调长周期权重</text>
</svg>
</div>
<figcaption>点击切换两家实证。正负价差都只触发受控通道检查，不反向改写非价格证据支持的路径权重。</figcaption>
</figure>

面对 41.99 美元的负价差，AMZN 路径森林并不把权重往悲观端挪动去“迎合”盘面报价，而是触发第三条通道进入对手盘分析，并将同一份 10-Q 的票据公允价值与收益率严格留给第四条通道。对称地，CAT 出现 283.74 美元正价差时，主题资金流与无价格上限回购均价也不得污染长周期权重，其余价差拆给带截止日的裁判信号与资金流读法。[^amzn-fy25]<sup>，</sup>[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]

这些冻结后的事实与跨表关系最终会沉淀进[《路径森林与 Market Graph 2.0：开放实验框架》](/zh/notebook/market-graph-three-statements/)与[《对手盘复盘、数据除错与前向迭代》](/zh/notebook/post-mortem-firewall-debugging/)，下一篇继续看如何把企业级价值经完整索取权桥接到每一股普通股。

[^finra-earnings]: FINRA，[What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，2026-09-23 查阅，关于季度财报披露与市场预期重估的说明。
[^sec-regfd]: U.S. Securities and Exchange Commission，[Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD & Rule 10b5-1）](https://www.sec.gov/rules/final/33-7881.htm)，2000-08-15 发布。
[^fred-dtb3]: Board of Governors of the Federal Reserve System / FRED，[3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/series/DTB3)，截至 2026-11-28。
[^amzn-fy25]: Amazon.com, Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)，2026-02-06 提交，Note 1 关于部分服务器与网络设备折旧年限由 6 年调至 5 年及 2025 年 PP&E 类别增加明细。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），资产负债表、债务与票据公允价值附注及表外承诺。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），合同负债、回购授权与分部业绩。


## Sources
- [FINRA：What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season): 本篇采用的公开资料：FINRA：What Is Earnings Season?。具体采用范围见文章脚注与 Agent 阅读材料。
- [FRED（DTB3）：3-Month Treasury Bill Secondary Market Rate, Discount Basis](https://fred.stlouisfed.org/series/DTB3): 圣路易斯联储 FRED 公布的 3 个月美国国库券二级市场贴现收益率基准序列，用于折算无风险短债替代收益与组合防线机会成本。
- [SEC Final Rule Release No. 33-7881：Selective Disclosure and Insider Trading（Regulation FD & Rule 10b5-1）](https://www.sec.gov/rules/final/33-7881.htm): 美国证监会（SEC）公平披露规则（Regulation FD）与 10b5-1 预先交易计划规则终稿，界定上市公司重大非公开信息的对称公开要求及高管按预设 10b5-1 计划减持的监管边界。
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。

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
- [Agent 时代的基本面投资](https://ou-liu-red-sugar.github.io/zh/notebook/investment-returns/)
- [亏损、波动与持有能力](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)
- [盈利质量与可比口径](https://ou-liu-red-sugar.github.io/zh/notebook/earnings-quality-comparability/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [对手盘分析、四分法防火墙与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
