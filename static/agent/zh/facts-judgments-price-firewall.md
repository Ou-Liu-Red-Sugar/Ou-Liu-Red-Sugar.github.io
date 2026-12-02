# 事实、判断与“价格不进权重”

建立可核对事实、定量计算与显式判断的三层研究底稿，界定现价、市场共识与资金流进入估值分析的四条受控通道及“价格不进权重”原则，并说明为何用多路径加显式余量替代机械四档情景、用事后基本面价值复核替代股价回测。

Entry: zh-facts-judgments-price-firewall | Node: NB-A05 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-A05《事实、判断与“价格不进权重”》，承接 NB-A01 的研究方法、NB-A03 的预期对照、NB-P01 的组合边界及 NB-E06 的盈利质量体检，为卷五多路径估值与投资判断奠定证据分层与价格隔离纪律。全篇分四节：一、账本分层（#nb-a05-layers）：区分可核对事实（严守研究截止日，依 SEC Reg FD 对称披露）、定量推算与显式机制判断，警示多家机构同源转引伪装成独立印证，并配四层隔离与价格防火墙图。二、价格不进权重（#nb-a05-price-channels）：明确现价、共识与资金流进入估值分析的四条合法受控通道——（1）条件回报计算与 DTB3 短债等替代收益对照；（2）卖方共识经营局面覆盖完整性检验；（3）对手盘价差拆解；（4）折现率与 Minsky 投机／庞氏型企业的再融资条款，并区分二级市场情绪波动与融资反身性约束。三、告别固定情景模板与历史回测（#nb-a05-anti-preset）：解释为何不用机械四档情景模板而改由真实经营瓶颈展开 1–3 年路径加显式余量（∑w_i + r = 1），并用切换图对比历史股价回测的过拟合陷阱与事后基本面价值复核闭环。四、财报实证（#nb-a05-empirical）：以 AMZN（现价 250.69 美元对比加权价值 292.68 美元）与 CAT（现价 623.94 美元对比加权价值 340.20 美元）演示非价格事实与价格通道的隔离运用。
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

前文在[《Agent 时代的基本面投资》](/zh/notebook/investment-returns/)确立了“读清楚业务现在在哪里、市场现在押在哪条路径上”两个核心问题，在[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)与[《资本配置、激励与每股结果》](/zh/notebook/capital-allocation-incentives-per-share/)完成了财务口径清洗与每股回报体检。要把大规模 Agent 研究接进组合决策，需要先将事实与判断拆成两本账，并把市场价格挡在路径权重之外。

## 事实、推断与判断的账本分层 {#nb-a05-layers}

研究里最常见的问题，是把原始记录、推算结果和主观猜测揉进同一句话里。一旦后续新消息落地，读者根本分不清究竟是原始数据看错了、公式算错了，还是对竞争格局的判断错了。按信息性质把每一项输入拆进三层账本，能把可核查部分与可证伪部分彻底分开：

1. **可核对事实**：截至研究日已公开的 SEC 报表科目、Regulation FD 电话会原话与宏观序列，逐条标明出处与披露日，隔绝后见信息。[^sec-regfd]
2. **定量推算**：由已核实的事实与公开公式直接算出的周转率、覆盖倍数与折现现值，同一组输入可精确复算。
3. **显式机制判断**：对业务演化路径、敏感区间与权重的因果推演，同步写明未来触发改主意的经营信号。

<figure class="flow-figure" id="nb-a05-firewall-fig">
<div class="ff-head"><p class="ff-title">四层隔离与“价格不进权重”防火墙</p><span class="ff-sub">左端非价格事实驱动权重，右端价格与共识仅通过四条受控通道进入</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 220" role="img" aria-label="四层隔离示意图：第一层冻结事实库在研究日截止，第二层业务模型与路径判断仅接收非价格事实，中间红线价格防火墙严格阻断股价、卖方共识与资金流进入路径权重与余量，第四层价格仅经回报计算、共识世界覆盖校验、对手盘分析以及折现率与融资条件四条受控通道接入。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="a05-fw-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="a05-fw-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
    <marker id="a05-fw-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="12" y="22" width="160" height="176" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="92" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">1. 冻结事实库</text>
  <text x="92" y="70" text-anchor="middle" font-size="11.5" fill="#3c4c44">严守研究截止日</text>
  <text x="92" y="98" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 10-K / 10-Q / 8-K</text>
  <text x="92" y="120" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 电话会原话与行号</text>
  <text x="92" y="142" text-anchor="middle" font-size="11.5" fill="#5e6d65">· 上下游与宏观序列</text>
  <text x="92" y="174" text-anchor="middle" font-size="10.5" font-weight="600" fill="#23695a">公式可复算 · 零后见信息</text>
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
  <path d="M498 54 C476 54 476 104 462 104" fill="none" stroke="#b5483a" stroke-width="1.6" stroke-dasharray="3 3"/>
  <line x1="464" y1="104" x2="434" y2="104" stroke="#b5483a" stroke-width="2" marker-end="url(#a05-fw-r)"/>
  <text x="438" y="84" text-anchor="start" font-size="10.5" font-weight="700" fill="#b5483a">不进路径权重</text>
  <rect x="498" y="18" width="208" height="52" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.3"/>
  <text x="602" y="39" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">3. 现价、共识与资金流</text>
  <text x="602" y="58" text-anchor="middle" font-size="10.5" fill="#5e6d65">收盘价 · 共识 · 利差 · 资金流</text>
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

<span data-text-versions id="nb-a05-text-bookkeeping">在人机协作分工里，程序与电子表格适合承担严格的“记账”工作——核对资料披露日期是否早于研究时点、引用的财报数字能否在原件里定位、加减乘除与路径权重加总是否闭合；至于一门生意的壁垒强弱和各条路径的权重分配，则留给研究者根据商业逻辑拍板<span data-text-detail>（把事实出处、公式步骤与机制假设拆开留档，等到一两年后财报揭晓时，就能一眼看清当初的偏差究竟出在读错附注口径、算错资本成本，还是高估了客户留存，不至于用模糊的事后印象掩盖真实错因）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

同源转引伪装成独立印证，是事实层最隐蔽的失真：十家券商研报与八篇媒体快讯同时转述同一句管理层指引时，独立证据依然只有一条；只有当客户订单、上游设备预付款或监管文件从不同主体的原件里指向同一变化时，才构成额外的证据增量。把这套核验交给程序后，Agent 才能真正承担宽漏斗筛查，研究者则把注意力集中在辨认竞争解释与决定何时改主意上。

## 价格不进权重：四条合法通道与反身性例外 {#nb-a05-price-channels}

守住“价格不是基本面”，并不意味着研究过程要蒙上眼睛假装看不见股价和信用利差。真正有效的纪律，是把价格、卖方一致预期和资金流严格收束在四条有明确边界的合法通道里：

- **条件回报与位置反读**：拿到各路径终点价值后，现价作为分母计算条件回报并与短期国库券（`DTB3`）横向对比，同时标出市场正押注哪一段经营区间。[^fred-dtb3]
- **共识世界覆盖检验**：用卖方一致预期反查现有路径是否漏掉了市场共识描绘的经营世界；若漏掉则按非价格逻辑补出分支，权重仍只看订单与产能证据。
- **对手盘价差拆解**：现价与加权价值拉出明显裂口时，经[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)排查己方漏算，不拿现价或资金流本身挪动权重。
- **折现率与再融资条款**：债市利差与股价经[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)进入折现率，并决定 Minsky 投机或庞氏型企业的新债票息与增发稀释股数。
- **逆向选择异常跌幅冻结门（风控加锁）**：价格不进权重并不等于无视准公开先导信息。面对如卷一[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)中 Fiserv（FISV）相对行业 ETF 连续深跌的局面——当个股在缺乏同业共振下持续大幅跑输行业时，市场可能已提前一至两个季度嗅到财报尚未落地的经营恶化。此时应**暂停逆势加仓**、临时扩大未知余量 \(r\) 并启动渠道与客户非财报核查，待下一季原件证伪或证实后再动仓位。

<figure class="flow-figure" id="nb-a05-reflexivity-fig">
<div class="ff-head"><p class="ff-title">反身性例外边界：股价波动与债务融资窗口的隔离门</p><span class="ff-sub">情绪摆动不改权重，唯有投机／庞氏主体的实际筹资条件进入路径内物理约束</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 175" role="img" aria-label="反身性边界对照图：左侧对充裕现金与自筹资金公司，股价下跌只进入回报分母与对手盘分析，不随跌势调高衰退权重；右侧对扣 CapEx 为投机或庞氏的公司，利差飙升或股价腰斩通过第四条通道改写新债票息与增发稀释股数并收紧扩产上限，而窗口开合概率权重仍由到期表、授信契约与预付款决定。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="a05-rx-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="a05-rx-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="16" y="20" width="330" height="136" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">常规情形：内生自筹公司股价波动</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 触发：二级市场情绪抛售或风格轮动下跌</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 通道：仅进回报分母（①）与对手盘归因（③）</text>
  <text x="34" y="122" font-size="11.5" font-weight="700" fill="#b5483a">✕ 切忌顺势调高衰退路径权重</text>
  <text x="34" y="142" font-size="10.5" fill="#5e6d65">权重仍锁死于订单、产能与资产负债表</text>
  <rect x="374" y="20" width="330" height="136" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">反身性例外：投机／庞氏融资约束</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 触发：债息跳升或股价比价腰斩收窄筹资窗口</text>
  <text x="392" y="96" font-size="11.5" fill="#3c4c44">• 通道：经通道④改写新债利率与增发稀释股数</text>
  <text x="392" y="122" font-size="11.5" font-weight="700" fill="#23695a">✓ 窗口开合权重仍依契约与到期表分配</text>
  <text x="392" y="142" font-size="10.5" fill="#5e6d65">改变路径内物理 CapEx 上限与增发股数</text>
</svg>
</div>
<figcaption>区分普通情绪波动与再融资约束，才能既看清股债成本对扩产企业的真实制约，又不让股价涨跌篡改基本面权重。</figcaption>
</figure>

<span data-text-versions id="nb-a05-text-taint">实际研究里，除了直接看 K 线图改预期，更隐蔽的干扰来自披着基本面外衣的间接价格信号<span data-text-detail>（例如某篇行业评论看似在论证下游景气高涨，细查其核心依据却只是“板块估值倍数集体抬升”或“多家券商上调目标价”。一旦把这类由二级市场情绪派生的二手结论当成经营证据塞进模型，表面上在做独立推演，实质上仍是顺着近期涨跌随波逐流）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

这里最容易混淆的是 George Soros 讨论的**反身性**（Reflexivity）例外。股价下跌通常只是投资人情绪摆动，绝不应该让一家现金充裕、自筹资金扩张的公司突然调高衰退路径权重；然而当企业高度依赖外部股债续命时，债券利差跳升或股价腰斩会真实收窄它的融资窗口，迫使管理层削减资本开支或折价增发。反身性改变的是路径内的资金成本与物理投入约束，而融资窗口本身开合的概率权重，仍由债务到期表、银行授信契约与客户现金预付等非价格事实决定。

## 为什么不套固定情景模板，也不做股价回测 {#nb-a05-anti-preset}

传统卖方报告习惯先摆好乐观、基准、悲观、极端（Bull / Base / Bear / Tail）四个对称抽屉，往往让“基准情景”不自觉地向当前股价靠拢，并用 5% 的尾部桶掩盖真实未知风险（四档模板的完整拆解与余量数学留到下篇[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)展开）。

更贴合经营现实的做法，是从[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)出发，顺着具体业务瓶颈推演未来 1–3 年的几条演化路径，同时单列一项显式**余量** \(r\)，满足 \(\sum w_i + r = 1\)。路径权重度量当前冻结证据对不同经营世界线的支持分配，余量则坦率标明“哪些世界尚未被任何路径完整刻画”，不拿虚构的全知比例自欺欺人。

<figure class="flow-figure" id="nb-a05-verify-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">拒绝事后拟合股价回测，按事后基本面价值验证研究质量</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="nobacktest" aria-pressed="true">为何拒绝事后拟合回测</button><button type="button" data-ff-view-choice="expost" aria-pressed="false">事后基本面验证闭环</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="nobacktest">
<svg viewBox="0 0 720 185" role="img" aria-label="拒绝事后调参股价回测原因图：左侧历史 K 线与旧财报叠加事后已经发生的宏观答案，导致未来信息泄漏、单一货币环境过拟合，以及把一次偶然猜对当成可复制规则；仅严格按公开提交日截断的历史基本面盲测与前向冻结具备检验价值。" xmlns="http://www.w3.org/2000/svg">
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
  <text x="606" y="138" text-anchor="middle" font-size="11" fill="#f7d6d0">→ 禁事后拟合，只做截断盲测／前向</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="expost" hidden>
<svg viewBox="0 0 720 185" role="img" aria-label="事后基本面验证闭环图：冻结研究时点的模型与路径区间，等待 1–3 年后实际财报落地，将真实经营数字代回原估值结构核对当时应值多少，切忌拿事后股价涨跌反推研究对错。" xmlns="http://www.w3.org/2000/svg">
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
<figcaption>点击切换视角。市场既对未来 1–3 年经营兑现高频重定价，也会在长久期成长股上把远期格局与利率变动一次性折回当下，路径是当下的推演而非算命；检验只能在真实经营数据落地后用事后基本面价值完成。</figcaption>
</figure>

同样重要的一条边界是**拒绝事后调参的股价拟合回测**。拿过去十年的股价和财报反复调参，大脑和代码都会无意间偷看已经发生的宏观结局，把单一低利率时代有效的经验当成铁律；若要借助历史周期训练框架，只允许严格按财报公开提交日（`filing_date`）截断输入、屏蔽后续信息的**历史闭环基本面盲测**（详见卷七[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/#nb-j03-forward-review)）。日常研究则坚持前向冻结：先在当下写清路径、价值区间与改主意条件，等 1–3 年后实际财报落地，再把实际经营数字代回原来的估值结构，核对“当初那家公司按实际结果算到底值多少钱”，借此把误差归类为没问到、没搜到还是读了没想到。

## 财报落地后的真实边界校验 {#nb-a05-empirical}

把防火墙规则放到 2026 年三季报后的两家真实公司上，可以直观看到边界如何运转。2026 年 11 月初，Amazon（AMZN）收盘价 250.69 美元，低于非价格经营证据推算的同日加权初稿 292.68 美元（下篇[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)补扣 10% 未知余量后的审定基准为 277.82 美元，依然高于同日现价）；同期 Caterpillar（CAT）收盘价 623.94 美元，显著高于其同日加权价值 340.20 美元。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]

<figure class="flow-figure" id="nb-a05-empirical-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">2026 Q3 财报后的防火墙隔离实证：AMZN 负价差 vs. CAT 正价差</p><div class="ff-switch" role="group" aria-label="切换公司样本" hidden><button type="button" data-ff-view-choice="amzn" aria-pressed="true">AMZN · 负价差 −41.99 美元</button><button type="button" data-ff-view-choice="cat" aria-pressed="false">CAT · 正价差 +283.74 美元</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="amzn">
<svg viewBox="0 0 720 185" role="img" aria-label="AMZN 防火墙隔离实证：2026 年 11 月初现价 250.69 美元低于同日加权初稿 292.68 美元（补扣 10% 余量后审定基准 277.82 美元），按初稿计价差 −41.99 美元。左侧路径权重仅锚定 1,142.3 亿美元现金及有价证券、5 年期服务器折旧缩短、1,649.2 亿美元未起租租约及 1,596.4 亿美元设备采购义务；右侧 250.69 美元现价进入通道三对手盘分析，票据公允价值约为面值 89.5% 对应的 5.5%–6.5% 收益率进入通道四折现率与融资条件。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="330" height="145" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">留在路径权重内（非价格 10-K/10-Q 事实）</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 现金及有价证券：1,142.3 亿美元</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 服务器与网络设备折旧年限缩短至 5 年</text>
  <text x="34" y="118" font-size="11.5" fill="#3c4c44">• 未起租租约 1,649.2 亿 ＋ 设备采购 1,596.4 亿</text>
  <text x="34" y="146" font-size="11" font-weight="700" fill="#23695a">→ 加权初稿 $292.68（补扣余量后 $277.82）</text>
  <rect x="374" y="20" width="330" height="145" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">挡在权重外（仅走受控通道）</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 收盘价 $250.69（较期望折价 −$41.99）</text>
  <text x="392" y="96" font-size="11.5" fill="#8f6033">  → 触发通道③对手盘归因，不向下迎合调权</text>
  <text x="392" y="120" font-size="11.5" fill="#3c4c44">• 票据公允价值约面值 89.5%（5.5%–6.5% 利率）</text>
  <text x="392" y="146" font-size="11" font-weight="700" fill="#8f6033">  → 仅经通道④进入折现率与融资条款</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="cat" hidden>
<svg viewBox="0 0 720 185" role="img" aria-label="CAT 防火墙隔离实证：2026 年 11 月初现价 623.94 美元大幅高于同日加权期望 340.20 美元，价差 +283.74 美元。左侧非价格证据保留 87.06 亿美元合同负债与历史周期波动；右侧 AI 电力主题资金流、约 773 美元/股无上限 ASR 回购均价与 同期限美债收益率 + 47 bp 长债利差切忌上调长周期权重，仅分别进通道三对手盘与通道四折现率校核。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="20" width="330" height="145" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="181" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">留在路径权重内（非价格 10-K/10-Q 事实）</text>
  <text x="34" y="74" font-size="11.5" fill="#3c4c44">• 合同负债／客户预付款：87.06 亿美元</text>
  <text x="34" y="96" font-size="11.5" fill="#3c4c44">• 电力积压与工程机械历史周期波动</text>
  <text x="34" y="118" font-size="11.5" fill="#3c4c44">• 高管薪酬考核未设回购价格上限（DEF 14A）</text>
  <text x="34" y="146" font-size="11" font-weight="700" fill="#23695a">→ 得出同日加权期望价值 $340.20</text>
  <rect x="374" y="20" width="330" height="145" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="539" y="46" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">挡在权重外（仅走受控通道）</text>
  <text x="392" y="74" font-size="11.5" fill="#3c4c44">• 收盘价 $623.94（较期望溢价 +$283.74）</text>
  <text x="392" y="96" font-size="11.5" fill="#8f6033">  → 主题资金流与 ~$773 ASR 仅进通道③读法</text>
  <text x="392" y="120" font-size="11.5" fill="#3c4c44">• 二级市场长债利差 同期限美债收益率 + 47 bp</text>
  <text x="392" y="146" font-size="11" font-weight="700" fill="#8f6033">  → 仅经通道④校核折现率，禁上调长周期权重</text>
</svg>
</div>
<figcaption>点击切换两家实证（金额单位：亿美元；每股价值单位：美元）。正负价差都只触发受控通道检查，不反向改写路径权重。</figcaption>
</figure>

面对 41.99 美元的折价，对 AMZN 的基本面推演并不为了迎合盘面报价而下调路径权重，而是通过第三条通道进入对手盘拆解，同时将同一份 10-Q 披露的票据公允价值与二级市场收益率留在第四条通道核算资金成本。对称地，CAT 出现 283.74 美元正价差时，主题资金流与无价格上限回购均价也不得污染长周期权重，其余价差拆给带截止日的裁判信号与资金流读法。[^amzn-fy25]<sup>，</sup>[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]

当单家公司的事实底稿与跨公司上下游账目连成一体时，这套隔离原则还会延伸到卷七[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)与[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)；守住非价格证据防火墙后，接下来在[《业务路径、关键驱动与余量》](/zh/notebook/business-paths-drivers-remainder/)拆解如何从在手合同与物理瓶颈展开 1–3 年业务演化路径，并为未知风险保留显式余量。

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
- [业务路径、关键驱动与余量](https://ou-liu-red-sugar.github.io/zh/notebook/business-paths-drivers-remainder/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
